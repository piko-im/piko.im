"""Serve the lesson player inside piko.

The player itself is a static bundle (``static/lesson_player``): markdown lessons,
a code editor, and Python running in the browser. This module gives it the things
piko knows and the browser cannot:

* a full-screen page to open a lesson on, with a way back to the map,
* the lesson itself, read from piko's own ``lessons`` rows,
* the reader's real state, so the player never guesses at progress,
* somewhere to keep the code they have typed.

Progress stays piko's. Completion writes through the existing route
(``/learn/<track>/<unit>/<lesson>/complete``), which already records
``LessonProgress``, awards XP and advances the enrollment. The only thing this
module stores is the working code, in ``lesson_work``.
"""

import json
import os

from flask import (Blueprint, abort, current_app, jsonify, redirect,
                   render_template, request, send_from_directory, url_for)
from sqlalchemy.orm import joinedload

from ..csrf import token as csrf_token
from ..models import (PUBLISHED, Enrollment, Lesson, LessonProgress, LessonWork,
                      Track, Unit, db)
from ..progress import level_progress
from ..session import current_user, login_required


def _player_dir():
    return os.path.join(current_app.static_folder, "lesson_player")


def _primary_enrollment(user):
    return db.session.execute(
        db.select(Enrollment)
        .options(joinedload(Enrollment.track))
        .where(Enrollment.user_id == user.id, Enrollment.is_primary.is_(True))
    ).scalar_one_or_none()


def _fallback_track():
    """A reader who has not been enrolled yet still gets the first track.

    Nothing is written for them; the player is read-only until they finish
    something, and finishing is what enrolls them through the normal route.
    """
    return db.session.execute(
        db.select(Track).order_by(Track.position, Track.id).limit(1)
    ).scalar_one_or_none()


def _track_for(user):
    enrollment = _primary_enrollment(user)
    if enrollment is not None:
        return enrollment.track, enrollment
    return _fallback_track(), None


def _completed_slugs(user, track):
    rows = db.session.execute(
        db.select(Lesson.slug)
        .join(Unit, Unit.id == Lesson.unit_id)
        .join(LessonProgress, LessonProgress.lesson_id == Lesson.id)
        .where(Unit.track_id == track.id, LessonProgress.user_id == user.id,
               Lesson.status == PUBLISHED)
    ).scalars()
    return list(rows)


def _track_lessons(track):
    """Every lesson in the track, in the order the reader meets them."""
    return db.session.execute(
        db.select(Lesson, Unit)
        .join(Unit, Unit.id == Lesson.unit_id)
        .where(Unit.track_id == track.id, Lesson.status == PUBLISHED)
        .order_by(Unit.position, Lesson.position, Lesson.id)
    ).all()


def _index_of(rows, lesson_id):
    """Where a lesson sits in the track the reader meets it in."""
    for index, (lesson, _unit) in enumerate(rows):
        if lesson.id == lesson_id:
            return index
    return None


def _next_slug(rows, index):
    if index is None or index + 1 >= len(rows):
        return None
    return rows[index + 1][0].slug


def _lesson_payload(rows, lesson, unit, index):
    """One lesson as the player's own page needs it."""
    return {
        "slug": lesson.slug,
        "title": lesson.title,
        "kind": lesson.kind,
        "unit": unit.slug,
        "unitTitle": unit.title,
        "index": index,
        "count": len(rows),
    }


def _current_lesson(enrollment, rows, completed):
    """The lesson the reader is up to: theirs if it still exists, else the first
    one they have not finished, else the first one in the track."""
    if enrollment is not None and enrollment.current_lesson is not None:
        wanted = enrollment.current_lesson.slug
        for lesson, _unit in rows:
            if lesson.slug == wanted:
                return lesson
    for lesson, _unit in rows:
        if lesson.slug not in completed:
            return lesson
    return rows[0][0] if rows else None


def finished_count(user):
    """How many lessons the reader has finished in the track they are on.

    The map draws one node per lesson, and the node the reader is up to is the
    one after the last finished lesson, so this is the number the map needs.
    """
    track, _enrollment = _track_for(user)
    if track is None:
        return 0
    return len(_completed_slugs(user, track))


def map_nodes(user):
    """The wood draws one node per lesson, in the order the reader meets them.

    Node *n* is lesson *n*, and the node the reader is up to is the one after the
    lessons they have finished, so that index is the number they have finished.
    The page needs both to open the right lesson from the right node: the map
    itself gives each node an index and nothing else.
    """
    track, _enrollment = _track_for(user)
    if track is None:
        return {"slugs": [], "active": 0}
    rows = _track_lessons(track)
    completed = set(_completed_slugs(user, track))
    return {
        "slugs": [lesson.slug for lesson, _unit in rows],
        "active": len(completed),
    }


def _work_row(user, lesson_id):
    return db.session.execute(
        db.select(LessonWork)
        .where(LessonWork.user_id == user.id, LessonWork.lesson_id == lesson_id)
    ).scalar_one_or_none()


def player_state(user):
    """Everything the player needs to draw itself, and nothing it can change."""
    track, enrollment = _track_for(user)
    if track is None:
        return {"track": None, "csrfToken": csrf_token(), "completedLessons": [],
                "currentLesson": None, "lesson": None, "code": "", "next": None}

    rows = _track_lessons(track)
    completed = _completed_slugs(user, track)
    current = _current_lesson(enrollment, rows, set(completed))
    level = level_progress(user.xp_total or 0)

    index = None
    next_slug = None
    lesson_payload = None
    code = ""
    if current is not None:
        index = _index_of(rows, current.id)
        next_slug = _next_slug(rows, index)
        unit = [u for lesson, u in rows if lesson.id == current.id][0]
        lesson_payload = _lesson_payload(rows, current, unit, index)
        work = _work_row(user, current.id)
        code = work.code if work is not None else ""

    return {
        "track": track.slug,
        "trackTitle": track.title,
        "csrfToken": csrf_token(),
        "completedLessons": completed,
        "currentLesson": current.slug if current is not None else None,
        "next": next_slug,
        "lesson": lesson_payload,
        "code": code,
        "xp": user.xp_total or 0,
        "level": level.get("level") if isinstance(level, dict) else None,
        "streakDays": user.streak_days or 0,
    }


def _lesson_in_track(track, lesson_slug):
    """Only open a lesson that is really in this reader's track."""
    row = db.session.execute(
        db.select(Lesson.id)
        .join(Unit, Unit.id == Lesson.unit_id)
        .where(Unit.track_id == track.id, Lesson.slug == lesson_slug)
    ).first()
    return row is not None


def _lesson_row(track, slug):
    return db.session.execute(
        db.select(Lesson, Unit)
        .join(Unit, Unit.id == Lesson.unit_id)
        .where(Unit.track_id == track.id, Lesson.slug == slug)
    ).first()


# ---------------------------------------------------------------- the content
#
# The player bundle asks for its lessons the way it always has: an index at
# content/index.json and one markdown file per lesson. Both are answered from
# piko's rows here, so the lesson text lives in the database and not in the
# bundle.

def player_index(track):
    rows = _track_lessons(track)
    units = {}
    order = []
    lessons = []
    for lesson, unit in rows:
        if unit.slug not in units:
            units[unit.slug] = {
                "number": unit.position,
                "title": unit.title,
                "slug": unit.slug,
                "position": unit.position,
                "lessons": [],
                "lessonTitles": [],
            }
            order.append(unit.slug)
        units[unit.slug]["lessons"].append(lesson.slug)
        units[unit.slug]["lessonTitles"].append(lesson.title)
        lessons.append({
            "slug": lesson.slug,
            "file": lesson.slug + ".md",
            "title": lesson.title,
            "number": lesson.position,
            "order": lesson.position,
            "unit": unit.position,
            "unitSlug": unit.slug,
            "track": track.slug,
            "problem": lesson.problem.slug if lesson.problem is not None else None,
            "minutes": 5,
            "tags": [],
        })
    return {
        "generatedAt": None,
        "course": {
            "title": track.title,
            "short": (track.title or "")[:2].upper(),
            "description": track.description or "",
            "track": track.slug,
        },
        "units": [units[slug] for slug in order],
        "lessons": lessons,
    }


def player_markdown(lesson, unit):
    """One lesson as the markdown the player already knows how to read.

    The front matter carries what the player needs to draw the page; the body is
    piko's ``body_md`` untouched.
    """
    front = [
        "---",
        "title: " + json.dumps(lesson.title),
        "unit: %d" % unit.position,
        "unitTitle: " + json.dumps(unit.title),
        "order: %d" % lesson.position,
        "kind: " + json.dumps(lesson.kind or "reading"),
        "---",
        "",
    ]
    return "\n".join(front) + (lesson.body_md or "")


def register(bp: Blueprint) -> None:
    """Attach the player's routes to the existing learn blueprint."""

    @bp.route("/player/")
    @login_required
    def player_page():
        """A lesson as its own full-screen page, with a way back to the map."""
        user = current_user()
        state = player_state(user)
        track, _enrollment = _track_for(user)
        if state.get("track") is None or track is None:
            return redirect(url_for("learn.index"))
        # The map hands in the lesson it wants opened, by slug. Only a lesson
        # that is really in this reader's track opens: a slug from anywhere else
        # answers 404 rather than opening some other lesson in its place.
        wanted = (request.args.get("lesson") or "").strip()
        if wanted:
            row = _lesson_row(track, wanted)
            if row is None:
                abort(404)
            lesson, unit = row
            rows = _track_lessons(track)
            index = _index_of(rows, lesson.id)
            work = _work_row(user, lesson.id)
            state["currentLesson"] = lesson.slug
            state["lesson"] = _lesson_payload(rows, lesson, unit, index)
            state["next"] = _next_slug(rows, index)
            state["code"] = work.code if work is not None else ""
        # The lesson's own markdown rides along with the page. The player would
        # otherwise ask for the index and then the lesson before it can draw
        # anything, and both answers are already in hand here.
        opening = state.get("lesson") or {}
        if opening.get("slug"):
            row = _lesson_row(track, opening["slug"])
            if row is not None:
                state["lessonMarkdown"] = player_markdown(row[0], row[1])
        return render_template("learn/player.html", state=state,
                               back_href=url_for("dashboard.index"))

    @bp.route("/player/app/")
    @bp.route("/player/app/<path:filename>")
    @login_required
    def player_app(filename="index.html"):
        """The player bundle, served from static/lesson_player/.

        Its content is the exception: the index and the lesson markdown are
        answered from the database, so a lesson lives in piko.
        """
        if filename == "content/index.json":
            track, _enrollment = _track_for(current_user())
            if track is None:
                return jsonify({"course": {"title": "No lessons yet"},
                                "units": [], "lessons": []})
            return jsonify(player_index(track))
        if filename.startswith("content/lessons/"):
            name = filename[len("content/lessons/"):]
            slug = name[:-3] if name.endswith(".md") else name
            track, _enrollment = _track_for(current_user())
            if track is None:
                return ("", 404)
            row = _lesson_row(track, slug)
            if row is None:
                return ("", 404)
            lesson, unit = row
            return current_app.response_class(player_markdown(lesson, unit),
                                              mimetype="text/markdown")
        return send_from_directory(_player_dir(), filename)

    @bp.route("/player/state/")
    @login_required
    def player_state_json():
        """For a page that would rather fetch state than be handed it."""
        return jsonify(player_state(current_user()))

    @bp.route("/player/code/", methods=["POST"])
    @login_required
    def player_code():
        """Keep the code the reader has typed, one row per reader per lesson."""
        user = current_user()
        payload = request.get_json(silent=True) or request.form
        slug = (payload.get("lesson") or "").strip()
        code = payload.get("code")
        if not slug or code is None:
            return jsonify({"saved": False, "error": "lesson and code are required"}), 400
        track, _enrollment = _track_for(user)
        if track is None:
            return jsonify({"saved": False, "error": "no track"}), 404
        row = _lesson_row(track, slug)
        if row is None:
            return jsonify({"saved": False, "error": "no such lesson"}), 404
        lesson, _unit = row
        work = _work_row(user, lesson.id)
        if work is None:
            work = LessonWork(user_id=user.id, lesson_id=lesson.id, code=code)
            db.session.add(work)
        else:
            work.code = code
        db.session.commit()
        return jsonify({"saved": True, "lesson": slug, "at": work.updated_at.isoformat()})
