"""The one road a row takes from draft to live.

Three callers walk it: the author form (draft -> review), the admin review
queue (review -> published), and ``flask import-lessons``, which has to do
both because nobody clicked anything. Spelling the steps out in each place is
how a bulk import ends up flipping a status column and skipping the checks
that keep an unpublished unit from going live under a published course.
"""

from .. import contentcache, notify
from ..models import DRAFT, PUBLISHED, REVIEW, _utcnow, db
from . import blockers

try:                                    # url_for needs an app context
    from flask import url_for
except ImportError:                     # pragma: no cover - flask is a hard dep
    url_for = None


def public_url(kind, row):
    """Where the author should land. The admin queue 403s for them."""
    try:
        if kind == "problem":
            return url_for("problems.page", slug=row.slug)
        if kind == "track":
            return url_for("learn.track", track_slug=row.slug)
        if kind == "lesson" and row.unit is not None and row.unit.track is not None:
            return url_for("learn.lesson", track_slug=row.unit.track.slug,
                           unit_slug=row.unit.slug, lesson_slug=row.slug)
        return url_for("authors.index")
    except Exception:
        # A CLI has an app context but no request; an absolute URL is not
        # worth failing a publish over.
        return ""


def submit(kind, row):
    """DRAFT -> REVIEW. Returns (ok, message).

    The blockers are the author's own sanity checks: an empty body, a quiz
    with no questions, a code lesson with no problem.
    """
    if row.status != DRAFT:
        return True, "%s is already %s" % (row.slug, row.status)

    stop = blockers.problems(kind, row)
    if stop:
        return False, " ".join(stop)

    row.status = REVIEW
    row.submitted_at = _utcnow()
    row.review_note = ""            # the old rejection no longer applies
    db.session.commit()
    return True, "Sent for review."


def publish(kind, row, email=True):
    """REVIEW -> PUBLISHED, but only under a published parent.

    ``email`` is off for the CLI: a bulk import should not send the author a
    notification for every row it touches.
    """
    if row.status == PUBLISHED:
        return True, "%s is already published" % row.slug

    waiting = blockers.waiting_on(kind, row)
    if waiting:
        return False, "Publish %s first." % " and ".join(waiting)

    row.status = PUBLISHED
    row.published_at = _utcnow()
    row.review_note = ""
    db.session.commit()
    contentcache.drop("learn:")
    if row.created_by is not None:
        notify.send(row.created_by, "published",
                    "%s is live" % row.title,
                    "An editor published your %s." % kind,
                    url=public_url(kind, row), email=email)
    return True, "Published."
