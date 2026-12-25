"""Focus mode: the app ships the dashboard and nothing else for learners.

Every other feature - lessons, problems, arena, contests, community, billing,
the tutor - stays in the repository and keeps its code, its routes and its
templates. A learner simply cannot reach it: anything whose blueprint is not
named in OPEN_BLUEPRINTS is answered with the dashboard instead.

Admins are exempt, so the team can still open every page while it is parked,
and turning a feature back on is one line in OPEN_BLUEPRINTS.

Nothing here deletes or migrates anything. Flip FOCUS_MODE off in the
environment (or delete the install call in app.py) and the app is exactly what
it was.
"""

import os

from flask import jsonify, redirect, request, url_for

from .admin_gate import is_admin
from .session import current_user

# Blueprints a learner may still use: signing in, finishing onboarding, the
# dashboard itself, their own account settings, and the public pages.
OPEN_BLUEPRINTS = frozenset({
    "auth",
    "accounts",
    "onboarding",
    "studio",
    "dashboard",
    "profile",
    "admin",
    "health",
    "legal",
    "blog",
    # The dashboard's own buttons open these, so they are reachable again:
    # practice, the paths, the wallet, notifications.
    "problems",
    "learn",
    "gamify",
    "notifications",
})

# Endpoints outside any blueprint (the landing assets, the error handler) and
# static files are always open.
def _is_open(blueprint):
    return blueprint is None or blueprint in OPEN_BLUEPRINTS


def _wants_json():
    if request.path.startswith("/api/"):
        return True
    best = request.accept_mimetypes.best
    return best == "application/json" and \
        request.accept_mimetypes[best] > request.accept_mimetypes["text/html"]


def enabled():
    """Focus mode is on unless the environment says otherwise."""
    return os.environ.get("FOCUS_MODE", "on").strip().lower() not in ("off", "0", "false")


def install(app):
    @app.before_request
    def _focus_mode():
        if not enabled() or _is_open(request.blueprint):
            return None

        user = current_user()
        if user is not None and is_admin(user):
            return None

        if _wants_json():
            return jsonify(error="Not available yet.",
                           detail="This part of piko is switched off for now."), 404

        # A learner who follows an old link lands on the dashboard, which is
        # the only screen the app offers them right now.
        return redirect(url_for("dashboard.index"))
