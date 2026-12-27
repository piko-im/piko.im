"""The plan onboarding: the piko onboarding flow, inside the app.

The flow itself is the standalone React build served from static/studio/ -
the same app that runs at piko-onboarding.vercel.app. This blueprint only
decides who sees it and records that they finished it.

It is the last gate before the dashboard. Username and interests come first
(accounts.onboarding), then the questionnaire (onboarding.page), because that
is what writes the enrollment and the starting lesson. This flow closes the
setup with the plan the new account starts on.
"""

import os

from flask import (Blueprint, current_app, jsonify, redirect, render_template,
                   request, session, url_for)

from .. import avatar as avatar_art
from ..models import _utcnow, db
from ..session import current_user, is_safe_next, login_required

studio_bp = Blueprint("studio", __name__)

# The answers the flow collects. Anything else is dropped rather than stored,
# so a hand-made request cannot put junk in the column.
# Set when the avatar step has been shown in this session, so a refresh or a
# skip cannot bounce anyone back into it.
AVATAR_PROMPTED = "avatar_prompted"

DAY_CHOICES = ("90", "180", "365", "now", "none")
WHEN_CHOICES = ("morning", "afternoon", "evening", "late night")


def clean_answers(payload):
    """Pull the plan out of a request body, or raise ValueError."""
    if not isinstance(payload, dict):
        raise ValueError("Expected an answers object.")

    days = payload.get("days")
    if days not in DAY_CHOICES:
        raise ValueError("Pick a date first.")

    when = payload.get("when")
    if when not in WHEN_CHOICES:
        raise ValueError("Pick a time of day first.")

    plan = {"days": days, "when": when}

    # How many problems a day the plan screen worked out. Optional: the flow
    # sends it, but nothing depends on it being there.
    per_day = payload.get("per_day")
    if per_day is not None:
        try:
            per_day = int(per_day)
        except (TypeError, ValueError):
            raise ValueError("Expected a number of problems a day.")
        if not 1 <= per_day <= 50:
            raise ValueError("Expected a number of problems a day.")
        plan["per_day"] = per_day

    return plan


def asset_version():
    """The bundle's timestamp, for the page's cache-busting query.

    The flow is one file that gets replaced whole, so the mtime is a good
    enough version: a rebuild always changes it.
    """
    path = os.path.join(current_app.static_folder, "studio", "onboarding.js")
    try:
        return int(os.path.getmtime(path))
    except OSError:
        return 0


def has_avatar(user):
    return isinstance((user.equipped or {}).get("avatar"), dict)


def wants_avatar(user):
    """Whether signing in should land on the avatar step first.

    After the flow, once per session, and never for someone who already has
    a face - that is what keeps it from turning into a loop.
    """
    return (user is not None
            and not has_avatar(user)
            and not user.needs_studio_onboarding
            and not session.get(AVATAR_PROMPTED))


def _with_next(endpoint, nxt):
    return url_for(endpoint, next=nxt) if nxt else url_for(endpoint)


def destination(user, nxt=None):
    """Where the user goes once the flow is behind them."""
    if user.needs_onboarding:
        return url_for("accounts.onboarding", next=nxt) if nxt else \
            url_for("accounts.onboarding")
    if user.needs_questionnaire:
        return url_for("onboarding.page")
    return nxt if is_safe_next(nxt) else url_for("dashboard.index")


@studio_bp.route("/onboarding/studio/")
def page():
    user = current_user()
    nxt = request.args.get("next")

    # Signing up starts here now. The same flow runs with no account, and at
    # the end it posts what it collected to the guest endpoint and sends the
    # person to the signup form with it waiting in their session.
    if request.args.get("signup") == "1" and user is None:
        return render_template("onboarding_studio.html", user=None, preview=False,
                               guest=True, next_url=url_for("accounts.signup"),
                               asset_version=asset_version())

    # The demo, for anyone: the landing page's "Try it out" opens this. Same
    # screens, no account, and nothing is recorded - the page carries no
    # completion URL, so the flow never posts.
    if request.args.get("preview") == "1":
        return render_template("onboarding_studio.html", user=user, preview=True,
                               next_url=url_for("dashboard.index"),
                               asset_version=asset_version())

    if user is None:
        return redirect(url_for("auth.login_page", next=request.path))
    if not user.needs_studio_onboarding:
        return redirect(destination(user, nxt))

    # The bundle finishes by navigating to PIKO_STUDIO.nextUrl; it posts the
    # plan to completeUrl and never reads that response. So the handover to
    # the avatar step is nextUrl: the plan is already saved by the time the
    # browser follows it, and nothing here can lose it.
    after = destination(user, nxt)
    if not has_avatar(user):
        after = url_for("studio.avatar_page", next=after)
    return render_template("onboarding_studio.html", user=user, preview=False,
                           next_url=after,
                           asset_version=asset_version())


@studio_bp.route("/api/onboarding/studio/guest", methods=["POST"])
def guest_complete():
    """Hold what a signed-out run of the flow collected until signup.

    The flow posts only what it has: how many days they have and when in the
    day they can work. It goes in the session, and accounts.signup hands it to
    the account it creates.
    """
    payload = request.get_json(silent=True)
    try:
        session["guest_plan"] = clean_answers(payload)
    except ValueError as exc:
        return jsonify(error=str(exc)), 400
    return jsonify(ok=True, redirect=url_for("accounts.signup"))


@studio_bp.route("/onboarding/avatar/")
def avatar_page():
    """The last step of the flow: the face that follows them around piko."""
    user = current_user()
    if user is None:
        return redirect(url_for("auth.login_page", next=request.path))

    nxt = request.args.get("next")
    session[AVATAR_PROMPTED] = True
    spec = (user.equipped or {}).get("avatar")
    if not isinstance(spec, dict):
        spec = avatar_art.seeded_spec(user.username or user.email or str(user.id))

    return render_template(
        "avatar_step.html",
        user=user,
        spec=spec,
        sprites_url=url_for("static", filename="avatar/sprites.json"),
        save_url=_with_next("studio.avatar_save", nxt),
        skip_url=_with_next("studio.avatar_skip", nxt),
        next_url=nxt if is_safe_next(nxt) else url_for("dashboard.index"),
    )


@studio_bp.route("/api/onboarding/avatar", methods=["POST"])
@login_required
def avatar_save():
    user = current_user()
    payload = request.get_json(silent=True) or {}
    spec = avatar_art.clean_spec(payload.get("avatar"),
                                 user.username or user.email or "")
    user.equipped = {**(user.equipped or {}), "avatar": spec}
    user.avatar_url = url_for("onboarding.avatar_svg", user_id=user.id,
                              v=avatar_art.tag(spec))
    db.session.commit()
    nxt = request.args.get("next")
    return jsonify(ok=True,
                   redirect=nxt if is_safe_next(nxt) else url_for("dashboard.index"))


@studio_bp.route("/api/onboarding/avatar/skip", methods=["POST"])
@login_required
def avatar_skip():
    session[AVATAR_PROMPTED] = True
    nxt = request.args.get("next")
    return jsonify(ok=True,
                   redirect=nxt if is_safe_next(nxt) else url_for("dashboard.index"))


@studio_bp.route("/api/onboarding/studio/complete", methods=["POST"])
@login_required
def complete():
    user = current_user()

    # Finishing twice is not an error: the flow may be open in two tabs, and
    # a reload after the post should still land on the dashboard.
    if not user.needs_studio_onboarding:
        return jsonify(ok=True, redirect=destination(user))

    try:
        plan = clean_answers(request.get_json(silent=True))
    except ValueError as exc:
        return jsonify(error=str(exc)), 400

    user.studio_plan = plan
    user.studio_onboarded_at = _utcnow()
    db.session.commit()

    return jsonify(ok=True, redirect=destination(user))
