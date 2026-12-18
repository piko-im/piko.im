"""The plan onboarding: answers in, completion flag out."""

import pytest
from flask import Flask

from server.onboarding.studio import clean_answers, destination


class StubUser:
    def __init__(self, needs_onboarding=False, needs_questionnaire=False):
        self.needs_onboarding = needs_onboarding
        self.needs_questionnaire = needs_questionnaire


@pytest.fixture
def app():
    app = Flask(__name__)
    app.add_url_rule("/", "dashboard.index", lambda: "")
    app.add_url_rule("/onboarding/", "accounts.onboarding", lambda: "")
    app.add_url_rule("/onboarding/start/", "onboarding.page", lambda: "")
    app.add_url_rule("/onboarding/studio/", "studio.page", lambda: "")
    return app


def test_clean_answers_keeps_the_plan():
    plan = clean_answers({"days": "90", "when": "evening", "per_day": "4"})
    assert plan == {"days": "90", "when": "evening", "per_day": 4}


def test_clean_answers_drops_anything_else():
    plan = clean_answers({"days": "now", "when": "late night", "email": "a@b.c"})
    assert plan == {"days": "now", "when": "late night"}


@pytest.mark.parametrize("payload", [
    None,
    "90",
    {"when": "evening"},
    {"days": "tomorrow", "when": "evening"},
    {"days": "90", "when": "midnight"},
    {"days": "90", "when": "evening", "per_day": "lots"},
    {"days": "90", "when": "evening", "per_day": 0},
])
def test_clean_answers_rejects_junk(payload):
    with pytest.raises(ValueError):
        clean_answers(payload)


def test_destination_follows_the_setup_steps(app):
    with app.test_request_context("/onboarding/studio/"):
        assert destination(StubUser(needs_onboarding=True)) == "/onboarding/"
        assert destination(StubUser(needs_questionnaire=True)) == "/onboarding/start/"
        assert destination(StubUser()) == "/"


def test_destination_keeps_a_safe_next_and_refuses_a_foreign_one(app):
    with app.test_request_context("/onboarding/studio/"):
        assert destination(StubUser(), "/profile/me/") == "/profile/me/"
        assert destination(StubUser(), "https://elsewhere.example/x") == "/"
