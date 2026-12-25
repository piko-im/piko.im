"""The wood: the course map, one stump per unit.

The dashboard's home is Fallout's own path. This page is the same idea drawn by
piko itself, from piko's own units, so a unit can be opened without the reader
leaving the map. It is a separate route on purpose: switching the dashboard home
to it is a one-line change in ``dashboard.index``, and that line is not in this
change.
"""

from flask import redirect, render_template, url_for
from sqlalchemy.orm import selectinload

from ..content import may_see
from ..csrf import token as csrf_token
from ..models import Enrollment, LessonProgress, Track, Unit, db
from ..session import current_user, login_required
from . import worldmap


def _enrollment(user):
    return db.session.execute(
        db.select(Enrollment)
        .options(
            selectinload(Enrollment.track)
            .selectinload(Track.units)
            .selectinload(Unit.lessons)
        )
        .where(Enrollment.user_id == user.id, Enrollment.is_primary.is_(True))
    ).scalar_one_or_none()


def wood_state(user):
    """One stump per unit, in order, with the reader's real position."""
    enrollment = _enrollment(user)
    if enrollment is None:
        return {"track": None, "units": [], "current": None, "nextLesson": None, "csrfToken": csrf_token()}

    track = enrollment.track
    done_ids = set(db.session.execute(
        db.select(LessonProgress.lesson_id).where(LessonProgress.user_id == user.id)
    ).scalars())

    structure = worldmap.structure(track, user)
    unlocked = worldmap.open_ids(structure, done_ids)

    units = []
    for unit in track.units:
        if not may_see(unit, user):
            continue
        lessons = [lesson for lesson in unit.lessons if may_see(lesson, user)]
        if not lessons:
            continue
        units.append({
            "slug": unit.slug,
            "title": unit.title,
            "done": all(lesson.id in done_ids for lesson in lessons),
            "locked": unit.id not in unlocked,
            "lessons": [
                {"slug": lesson.slug, "title": lesson.title, "done": lesson.id in done_ids}
                for lesson in lessons
            ],
        })

    current = next((unit for unit in units if not unit["done"] and not unit["locked"]), None)
    if current is None:
        current = units[-1] if units else None

    next_lesson = None
    if current is not None:
        unfinished = next((lesson for lesson in current["lessons"] if not lesson["done"]), None)
        next_lesson = unfinished or current["lessons"][0]

    return {
        "track": {"slug": track.slug, "title": track.title, "description": track.description},
        "units": units,
        "current": current["slug"] if current else None,
        "nextLesson": next_lesson["slug"] if next_lesson else None,
        "csrfToken": csrf_token(),
    }


def register(bp) -> None:
    @bp.route("/wood/")
    @login_required
    def wood_page():
        state = wood_state(current_user())
        if not state["units"]:
            return redirect(url_for("learn.index"))
        return render_template("learn/wood.html", wood=state)
