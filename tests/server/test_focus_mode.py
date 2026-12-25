"""Focus mode: the gate that parks the rest of the app.

The suite runs with focus mode off (see tests/conftest.py) because it tests
the app's surface, not one deployment posture. These tests turn it back on
and check the gate itself.
"""

import pytest


@pytest.fixture()
def focus_on(monkeypatch):
    monkeypatch.setenv("FOCUS_MODE", "on")


def test_parked_page_sends_a_learner_to_the_dashboard(client, focus_on):
    # Contests are parked. Practice is not: the dashboard's own buttons open
    # it, so it was added to OPEN_BLUEPRINTS with the new dashboard, and that
    # is what this test used to check by accident.
    response = client.get("/contests/")
    assert response.status_code == 302
    assert response.headers["Location"].endswith("/")


def test_pages_the_dashboard_opens_stay_reachable(client, focus_on):
    # The dashboard's rail opens these in a panel over the path, so they have
    # to answer a learner even with focus mode on.
    assert client.get("/problems/").status_code == 200


def test_parked_api_answers_404_for_json(client, focus_on):
    response = client.get("/api/v1/me", headers={"Accept": "application/json"})
    assert response.status_code == 404
    assert response.get_json()["error"] == "Not available yet."


def test_open_pages_still_answer(client, focus_on):
    # Signing in and the account pages are the way out, so they stay open.
    assert client.get("/login/").status_code == 200
    assert client.get("/terms").status_code == 200


def test_the_gate_is_off_when_the_environment_says_so(client, monkeypatch):
    monkeypatch.setenv("FOCUS_MODE", "off")
    # Whatever the page is, it is no longer answered with the dashboard.
    response = client.get("/problems/")
    assert not (response.status_code == 302
                and response.headers["Location"].endswith("/"))
