"""The avatar maker: the art data, the seed, and the SVG the app serves.

Nothing here needs a database: the whole thing is data and drawing.
"""

import pytest

from server import avatar
from server.onboarding import steps

CHARS = set("pdlowskrtma")


def ids(slot_key):
    return {option["id"] for option in avatar.SLOTS[slot_key]["options"]}


def test_the_seed_is_complete_and_stable():
    spec = avatar.seeded_spec("aryan")
    assert set(spec) == set(avatar.SLOT_ORDER)
    assert spec == avatar.seeded_spec("aryan")
    for key, value in spec.items():
        assert value in ids(key)


def test_different_seeds_land_on_different_faces():
    faces = {tuple(sorted(avatar.seeded_spec("user-%d" % i).items()))
             for i in range(200)}
    assert len(faces) == 200


def test_a_random_face_usually_has_no_accessories():
    specs = [avatar.seeded_spec("seed-%d" % i) for i in range(400)]
    bare = sum(1 for spec in specs if spec["glasses"] == "none")
    assert bare > len(specs) * 0.55


def test_clean_spec_keeps_what_it_knows_and_fills_the_rest():
    spec = avatar.clean_spec({"hair": "curls", "skin": "not-a-tone"}, "aryan")
    assert spec["hair"] == "curls"
    assert spec["skin"] == avatar.seeded_spec("aryan")["skin"]
    assert avatar.clean_spec(None, "aryan") == avatar.seeded_spec("aryan")
    assert avatar.clean_spec("nonsense", "aryan") == avatar.seeded_spec("aryan")


def test_every_part_fits_the_grid():
    for key in avatar.SLOT_ORDER:
        slot = avatar.SLOTS[key]
        assert len(slot["options"]) >= 2, key
        for option in slot["options"]:
            for (y, x0, x1, char) in option.get("px", []):
                assert 0 <= y < avatar.GRID, (key, option["id"])
                assert 0 <= x0 <= x1 < avatar.GRID, (key, option["id"])
                assert char in CHARS, (key, option["id"], char)


def test_the_face_is_fully_painted():
    spec = avatar.seeded_spec("aryan")
    grid = avatar.compose(spec)
    assert len(grid) == avatar.GRID
    assert all(len(row) == avatar.GRID for row in grid)
    # The background layer covers the canvas, so nothing is left unpainted.
    assert all(cell for row in grid for cell in row)


def test_changing_one_part_changes_the_picture():
    base = avatar.seeded_spec("aryan")
    other = dict(base, hair="afro" if base["hair"] != "afro" else "bob")
    assert avatar.compose(base) != avatar.compose(other)


def test_the_svg_stays_pixel_art():
    body = avatar.svg(avatar.seeded_spec("aryan"))
    assert body.startswith("<svg")
    assert body.endswith("</svg>")
    assert 'shape-rendering="crispEdges"' in body
    assert body.count("<rect") > 40          # runs, not one rect per pixel


def test_the_tag_changes_with_the_spec():
    spec = avatar.seeded_spec("aryan")
    assert avatar.tag(spec) == avatar.tag(dict(spec))
    assert avatar.tag(spec) != avatar.tag(avatar.seeded_spec("someone else"))


def test_the_avatar_step_is_the_last_question_and_needs_a_spec():
    last = steps.STEPS[-1]
    assert last.key == "avatar"
    assert last.kind == "avatar"
    with pytest.raises(steps.AnswerError):
        steps.validate(last, "a nice smile")
    assert steps.validate(last, {"hair": "curls"})["hair"] == "curls"
