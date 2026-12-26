"""A node on the wood is a lesson, and a lesson opens only itself.

The map's nodes carry no lesson identity at all: Fallout draws one repeated strip
and gives each node an index. So piko hands the page the track in order and the
node the reader is up to, and the player opens a lesson only when it is really in
that reader's track. These tests pin both halves of that: the page is given the
right list, and a slug from outside the track opens nothing at all.
"""

import json
import re

import pytest

pytestmark = pytest.mark.db


@pytest.fixture()
def reader(ctx, client):
    """A reader two lessons into a three lesson track, signed in."""
    from server.models import (Enrollment, Lesson, LessonProgress, Track, Unit,
                               User, db)

    user = User(email="map-reader@test.local", name="Map reader", username="mapreader")
    db.session.add(user)
    db.session.flush()

    track = Track(slug="map-test-track", title="Map test track", position=97)
    db.session.add(track)
    db.session.flush()

    unit = Unit(track_id=track.id, slug="unit-one", title="Unit one", position=0)
    db.session.add(unit)
    db.session.flush()

    lessons = []
    for position, slug in enumerate(["first-step", "second-step", "third-step"]):
        lesson = Lesson(unit_id=unit.id, slug=slug, position=position,
                        title="Lesson " + slug, body_md="The body of " + slug + ".")
        db.session.add(lesson)
        lessons.append(lesson)
    db.session.flush()

    db.session.add(Enrollment(user_id=user.id, track_id=track.id, is_primary=True,
                              current_lesson_id=lessons[2].id))
    for lesson in lessons[:2]:
        db.session.add(LessonProgress(user_id=user.id, lesson_id=lesson.id))
    db.session.commit()

    with client.session_transaction() as session:
        session["user_id"] = user.id

    yield {"user": user, "track": track, "lessons": lessons}

    db.session.execute(db.delete(LessonProgress).where(LessonProgress.user_id == user.id))
    db.session.execute(db.delete(Enrollment).where(Enrollment.user_id == user.id))
    db.session.execute(db.delete(Lesson).where(Lesson.unit_id == unit.id))
    db.session.execute(db.delete(Unit).where(Unit.id == unit.id))
    db.session.execute(db.delete(Track).where(Track.id == track.id))
    db.session.execute(db.delete(User).where(User.id == user.id))
    db.session.commit()


def map_lessons(response):
    html = response.get_data(as_text=True)
    match = re.search(
        r'<script type="application/json" id="piko-map-lessons">(.*?)</script>',
        html, re.S)
    assert match, "the map page did not hand the track over"
    return json.loads(match.group(1))


def player_state(response):
    """The state the player page hands the frame.

    Read with a real JSON decoder rather than a regex: the state now carries the
    lesson's own markdown, and a lesson whose text happens to hold ``};`` would
    cut a non-greedy pattern short.
    """
    html = response.get_data(as_text=True)
    marker = html.find("var state = ")
    assert marker != -1, "the player page did not hand its state over"
    start = html.index("{", marker)
    state, _end = json.JSONDecoder().raw_decode(html[start:])
    return state


def test_the_map_is_given_the_track_in_the_order_the_reader_meets_it(client, reader):
    page = client.get("/clone/")
    assert page.status_code == 200
    handed = map_lessons(page)
    assert handed["slugs"] == ["first-step", "second-step", "third-step"]
    # The node the reader is up to is the one after the lessons they finished.
    assert handed["active"] == 2


def test_a_finished_lesson_opens_its_own_lesson(client, reader):
    page = client.get("/learn/player/?lesson=first-step")
    assert page.status_code == 200
    state = player_state(page)
    assert state["lesson"]["slug"] == "first-step"
    assert state["lesson"]["title"] == "Lesson first-step"
    # The page it lands on is that lesson, not the one the reader is up to.
    assert state["currentLesson"] == "first-step"
    assert state["lesson"]["index"] == 0
    assert state["lesson"]["count"] == 3


def test_the_lesson_asked_for_is_the_one_the_reader_is_up_to(client, reader):
    # The node the reader is on still opens the lesson they are on.
    page = client.get("/learn/player/?lesson=third-step")
    assert page.status_code == 200
    assert player_state(page)["lesson"]["slug"] == "third-step"


def test_a_lesson_outside_the_track_opens_nothing(client, reader):
    page = client.get("/learn/player/?lesson=not-in-this-track")
    assert page.status_code == 404
    html = page.get_data(as_text=True)
    # Nothing else was opened in its place: no player, no other lesson's words.
    assert 'id="piko-player"' not in html
    assert "The body of" not in html


def test_an_empty_lesson_slug_still_opens_the_readers_own_lesson(client, reader):
    # A map with no lesson on the node it points at sends nothing, and that is
    # not an error: the reader gets the lesson they are up to.
    page = client.get("/learn/player/?lesson=")
    assert page.status_code == 200
    assert player_state(page)["lesson"]["slug"] == "third-step"


def test_the_page_carries_the_lesson_so_the_player_can_paint_it_first(client, reader):
    # The player would otherwise ask for the index and then the lesson before it
    # can draw anything. Both answers are already in hand on the server, so the
    # page hands the lesson over with everything else.
    page = client.get("/learn/player/?lesson=first-step")
    assert page.status_code == 200
    handed = player_state(page)
    assert handed["lesson"]["slug"] == "first-step"
    assert handed["lessonMarkdown"].startswith("---")
    assert "title: \"Lesson first-step\"" in handed["lessonMarkdown"]
    assert "The body of first-step." in handed["lessonMarkdown"]


def test_the_lesson_handed_over_is_the_one_the_reader_is_up_to(client, reader):
    page = client.get("/learn/player/?lesson=")
    assert page.status_code == 200
    handed = player_state(page)
    assert handed["lesson"]["slug"] == "third-step"
    assert "The body of third-step." in handed["lessonMarkdown"]
