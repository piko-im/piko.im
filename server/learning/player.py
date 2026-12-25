"""Serve the lesson player inside piko.

The player itself is a static bundle (``static/lesson_player``): markdown lessons,
a code editor, and Python running in the browser. This module gives it three
things from piko that the browser cannot know on its own:

* a chrome-free page to sit inside a dashboard panel,
* the files themselves,
* the reader's real state, so the player never guesses at progress.

Progress stays piko's. The player writes through the existing routes
(``/learn/<track>/<unit>/<lesson>/complete`` and ``/problems/<slug>/submit``);
nothing here invents a second progress store.
"""

import os

from flask import (Blueprint, current_app, jsonify, redirect, render_template,
                   request, send_from_directory, url_for)
from sqlalchemy.orm import joinedload

from ..csrf import token as csrf_token
from ..models import Enrollment, Lesson, LessonProgress, Track, Unit, db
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


def _completed_slugs(user, track):
    rows = db.session.execute(
        db.select(Lesson.slug)
        .join(Unit, Unit.id == Lesson.unit_id)
        .join(LessonProgress, LessonProgress.lesson_id == Lesson.id)
        .where(Unit.track_id == track.id, LessonProgress.user_id == user.id)
    ).scalars()
    return list(rows)


def player_state(user):
    """Everything the player needs to draw itself, and nothing it can change."""
    enrollment = _primary_enrollment(user)
    if enrollment is None:
        return {"track": None, "csrfToken": csrf_token(), "completedLessons": [], "currentLesson": None}

    track = enrollment.track
    level = level_progress(user.xp_total or 0)
    return {
        "track": track.slug,
        "csrfToken": csrf_token(),
        "completedLessons": _completed_slugs(user, track),
        "currentLesson": (
            enrollment.current_lesson.slug if enrollment.current_lesson is not None else None
        ),
        "xp": user.xp_total or 0,
        "level": level.get("level") if isinstance(level, dict) else None,
        "streakDays": user.streak_days or 0,
    }


def _lesson_in_track(user, track_slug, lesson_slug):
    """Only open a lesson that is really in this reader's track."""
    row = db.session.execute(
        db.select(Lesson.id)
        .join(Unit, Unit.id == Lesson.unit_id)
        .join(Track, Track.id == Unit.track_id)
        .where(Track.slug == track_slug, Lesson.slug == lesson_slug)
    ).first()
    return row is not None


def register(bp: Blueprint) -> None:
    """Attach the player's three routes to the existing learn blueprint."""

    @bp.route("/player/")
    @login_required
    def player_page():
        """The panel page: the player in an iframe, no site chrome around it."""
        user = current_user()
        state = player_state(user)
        if state.get("track") is None:
            return redirect(url_for("learn.index"))
        # The wood hands in the lesson it wants opened; anything else falls back
        # to the reader's current lesson.
        wanted = request.args.get("lesson")
        if wanted and _lesson_in_track(user, state["track"], wanted):
            state["currentLesson"] = wanted
        return render_template("learn/player.html", state=state)

    @bp.route("/player/app/")
    @bp.route("/player/app/<path:filename>")
    @login_required
    def player_app(filename="index.html"):
        """The player bundle, served from static/lesson_player/."""
        return send_from_directory(_player_dir(), filename)

    @bp.route("/player/state/")
    @login_required
    def player_state_json():
        """For a panel that would rather fetch state than be handed it."""
        return jsonify(player_state(current_user()))
