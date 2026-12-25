import os

from flask import (Blueprint, current_app, jsonify, redirect, render_template,
                   send_from_directory, url_for)
from .achievements import describe
from sqlalchemy.orm import joinedload, selectinload

from .models import (Enrollment, Lesson, LessonProgress, Submission, Track, Unit,
                     XpEvent, db, earned_rows, recent_freeze_uses)
from .content import may_see
from .progress import level_progress, user_today, MAX_FREEZES, streak_state
from .session import current_user, login_required
from .validators import DAILY_GOAL_CHOICES
from .activity import heatmap
from . import companion, economy, mastery, potd, quests, rivals, seasons, recommend
from .learning import worldmap

dashboard_bp = Blueprint("dashboard", __name__)


def _stats(user):
    row = db.session.execute(db.select(
        db.select(db.func.count()).select_from(LessonProgress)
          .where(LessonProgress.user_id == user.id).scalar_subquery(),
        db.select(db.func.count(db.distinct(Submission.problem_id)))
          .where(Submission.user_id == user.id,
                 Submission.verdict == "accepted").scalar_subquery(),
        db.select(db.func.count()).select_from(Submission)
          .where(Submission.user_id == user.id).scalar_subquery(),
    )).one()
    return {
        "lessons_done": row[0] or 0,
        "problems_solved": row[1] or 0,
        "submissions": row[2] or 0,
    }


def _primary_enrollment(user):
    # Eagerly fetch the track's units and the current lesson's unit for the
    # dashboard's current/upcoming unit labels.
    enrollment = db.session.execute(
        db.select(Enrollment)
        .options(selectinload(Enrollment.track).selectinload(Track.units),
                 joinedload(Enrollment.current_lesson).joinedload(Lesson.unit))
        .where(
            Enrollment.user_id == user.id,
            Enrollment.is_primary.is_(True),
        )
    ).scalar_one_or_none()
    if enrollment is None:
        return None

    lesson = enrollment.current_lesson
    unit = lesson.unit if lesson is not None else None
    upcoming_unit = None
    if unit is not None:
        visible_units = [candidate for candidate in enrollment.track.units
                         if may_see(candidate, user)]
        for index, candidate in enumerate(visible_units):
            if candidate.id == unit.id and index + 1 < len(visible_units):
                upcoming_unit = visible_units[index + 1]
                break

    return {
        "track_row": enrollment.track,
        "track": {
            "slug": enrollment.track.slug,
            "title": enrollment.track.title,
            "description": enrollment.track.description,
        },
        "unit": (
            {"slug": unit.slug, "title": unit.title}
            if unit is not None else None
        ),
        "upcoming_unit": (
            {"slug": upcoming_unit.slug, "title": upcoming_unit.title}
            if upcoming_unit is not None else None
        ),
        "lesson": (
            {
                "id": lesson.id,
                "slug": lesson.slug,
                "title": lesson.title,
                "kind": lesson.kind,
                "xp": lesson.xp,
            }
            if lesson is not None else None
        ),
        "started_at": enrollment.started_at,
    }


def _activity(user, limit=8):
    events = db.session.execute(
        db.select(XpEvent)
        .where(XpEvent.user_id == user.id)
        .order_by(XpEvent.created_at.desc())
        .limit(limit)
    ).scalars().all()
    labels = {
        "lesson": "Lesson",
        "problem": "Problem",
        "streak": "Streak bonus",
        "admin": "Bonus",
        "quiz": "Quiz",
    }
    return [
        {
            "amount": event.amount,
            "label": labels.get(event.reason)
            or (event.reason or "xp").replace("_", " ").capitalize(),
            "reason": event.reason,
            "ref": event.ref,
            "at": event.created_at,
        }
        for event in events
    ]


def _world_for(user, track):
    """The region minimap for the primary track. Structure is cached content,
    so this costs one query for the learner's own progress."""
    if track is None:
        return None
    done_ids = set(db.session.execute(
        db.select(LessonProgress.lesson_id)
        .where(LessonProgress.user_id == user.id)).scalars())
    return worldmap.build(worldmap.structure(track, user), done_ids)


def _dashboard_data(user):
    today = user_today(user)
    # One evaluation of the quest board, shared between the payout and
    # the render.
    _, board = quests.sync_board(user, today)
    # One grouped query replaces the old pass over every XpEvent row, and
    # serves the heatmap from the same result.
    grid = heatmap(user)
    today_xp = grid["today_xp"]

    progress = level_progress(user.xp_total or 0)
    topics = mastery.for_user(user)
    current = _primary_enrollment(user)
    # How many of the reader's track lessons they have actually finished. The
    # map marks a stump Completed from this number and nothing else, so a reader
    # who has finished nothing sees nothing finished.
    finished = 0
    if current is not None:
        finished = db.session.execute(
            db.select(db.func.count(db.distinct(LessonProgress.lesson_id)))
            .select_from(LessonProgress)
            .join(Lesson, Lesson.id == LessonProgress.lesson_id)
            .join(Unit, Unit.id == Lesson.unit_id)
            .where(LessonProgress.user_id == user.id,
                   Unit.track_id == current["track_row"].id)
        ).scalar() or 0
    return {
        "completed_lessons": int(finished or 0),
        "user": user,
        "progress": progress,
        "stats": _stats(user),
        "current": current,
        "world": _world_for(user, current["track_row"] if current else None),
        "activity": _activity(user),
        "daily_goal": {
            "target_xp": user.daily_goal_xp or 0,
            "earned_xp": today_xp,
            "remaining_xp": max((user.daily_goal_xp or 0) - today_xp, 0),
        },
        "heatmap": grid,
        "streak": streak_state(user, today),
        "freeze_uses": recent_freeze_uses(user),
        "max_freezes": MAX_FREEZES,
        "achievements": describe([r.key for r in earned_rows(user, limit=6)]),
        "next_up": recommend.next_problem(user),
        "quests": board,
        "potd": potd.card(user),
        "goal_choices": DAILY_GOAL_CHOICES,
        "companion": companion.state(user, today_xp, user.streak_days or 0),
        "coins": economy.balance(user),
        "mastery": topics[:6],
        "rusty": mastery.rusty(user, rows=topics),
        "half_life": int(mastery.HALF_LIFE_DAYS),
        "combo": {"now": user.solve_combo or 0, "best": user.combo_best or 0},
        "season": seasons.card(user),
        "rival": rivals.card(user),
    }


def _json_potd(card):
    if card is None:
        return None
    problem = card["problem"]
    return {**card, "day": card["day"].isoformat(),
            "problem": {"slug": problem.slug, "title": problem.title,
                        "difficulty": problem.difficulty, "xp": problem.xp}}


def _json_data(data):
    current = data["current"]
    if current is not None:
        # track_row carries the ORM object for the minimap; it never serialises.
        current = {
            **{k: v for k, v in current.items() if k != "track_row"},
            "started_at": (
                current["started_at"].isoformat()
                if current["started_at"] else None
            ),
        }
    out = {
        "user": {
            "id": data["user"].id,
            "name": data["user"].name,
            "username": data["user"].username,
            "email": data["user"].email,
            "avatar_url": data["user"].avatar_url,
        },
        "progress": data["progress"],
        "stats": data["stats"],
        "current": current,
        "daily_goal": data["daily_goal"],
        "activity": [
            {**row, "at": row["at"].isoformat() if row["at"] else None}
            for row in data["activity"]
        ],
        "streak": data["streak"],
        "quests": {**data["quests"], "day": data["quests"]["day"].isoformat()},
        "potd": _json_potd(data["potd"]),
    }

    out["companion"] = data["companion"]
    out["coins"] = data["coins"]
    out["combo"] = data["combo"]
    out["mastery"] = [
        {"topic": m["topic"], "value": m["value"], "band": m["band"],
         "fraction": m["fraction"], "faded": m["faded"]}
        for m in data["mastery"]
    ]
    out["rusty"] = [r["topic"] for r in data["rusty"]]

    season = data.get("season")
    out["season"] = None if season is None else {
        "name": season["season"].name,
        "score": season["score"],
        "tier": season["tier"],
        "next": season["next"],
        "days_left": season["days_left"],
    }

    rival = data.get("rival")
    if rival is None or rival.get("waiting"):
        out["rival"] = {"waiting": True} if rival else None
    else:
        out["rival"] = {
            "waiting": False,
            "ghost": rival["ghost"],
            "yours": rival["yours"],
            "theirs": rival["theirs"],
            "leading": rival["leading"],
            "opponent": (rival["opponent"].username
                         if rival["opponent"] else None),
        }
    return out


@dashboard_bp.route("/")
def index():
    user = current_user()
    if user is None:
        return render_template("index.html")
    if user.needs_onboarding:
        return redirect(url_for("accounts.onboarding", next=url_for("dashboard.index")))
    if user.needs_questionnaire:
        return redirect(url_for("onboarding.page"))
    if user.needs_studio_onboarding:
        return redirect(url_for("studio.page", next=url_for("dashboard.index")))
    # Aryan asked for the Fallout dashboard to be the dashboard, so this is
    # their page. The ported one it replaced is still one route away at
    # /dashboard-old/, and /clone/ serves this same page, so a revert is a
    # one-line change to this return.
    return render_template("path_clone.html", **_dashboard_data(user))


@dashboard_bp.route("/<any(clouds,grass,bgm,icon,critters,sfx,dialogueaudio,onboarding,landing,path,border):folder>/<path:name>")
def fallout_asset(folder, name):
    """The cloned page asks for its art at the site root, the way their app serves it."""
    return send_from_directory(os.path.join(current_app.static_folder, "fallout", folder), name)


# Their page also asks for a handful of files at the site root. Werkzeug's any()
# converter cannot carry a hyphen, so each of these gets a rule of its own.
_ROOT_ASSETS = ("envelope.webp", "fire.svg", "frozen-fire.svg", "gold.webp",
                "koifish.webp", "click.wav", "dialogbox.svg", "streakicon.svg")


def _root_asset(name):
    def view():
        return send_from_directory(os.path.join(current_app.static_folder, "fallout"), name)
    view.__name__ = "fallout_root_" + name.replace(".", "_").replace("-", "_")
    return view


for _name in _ROOT_ASSETS:
    dashboard_bp.add_url_rule("/" + _name, view_func=_root_asset(_name))


@dashboard_bp.route("/fonts/<path:name>")
def fonts(name):
    """Fallout's stylesheet asks for /fonts/...; serve them from our copy."""
    return send_from_directory(os.path.join(current_app.static_folder, "fallout", "fonts"), name)


@dashboard_bp.route("/clone/")
@login_required
def path_clone():
    """The same page the dashboard serves, kept as the way back."""
    return render_template("path_clone.html", **_dashboard_data(current_user()))


@dashboard_bp.route("/dashboard-old/")
@login_required
def dashboard_old():
    """The ported dashboard that lived on / before the clone replaced it."""
    return render_template("dashboard.html", **_dashboard_data(current_user()))


@dashboard_bp.route("/island/")
@login_required
def island():
    """The game, kept whole and one button away from the dashboard."""
    return render_template("island.html", user=current_user())


@dashboard_bp.route("/api/dashboard")
@login_required
def api():
    return jsonify(_json_data(_dashboard_data(current_user())))

    