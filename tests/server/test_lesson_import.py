"""The folder importer, end to end.

Every test writes its own lesson files into tmp_path and runs the real CLI, so
what is pinned here is the command an author types, not a helper behind it.
"""

import json
import textwrap

import pytest

pytestmark = pytest.mark.db

READING = """\
title: A first reading
slug: first-reading
kind: reading
position: 1
track: import-test-course
track_title: Import test course
unit: import-test-unit
unit_title: Import test unit

Stacks are **last in, first out**.

## A heading

```python
stack = []
```
"""

QUIZ = """\
title: A first quiz
slug: first-quiz
kind: quiz
position: 2
track: import-test-course
unit: import-test-unit

Two questions, then the point.

```quiz
? What does a stack do?
+ Last in, first out
- First in, first out
! The last thing pushed is the first popped.

? Which is O(1) on a stack?
+ push
- search
```
"""

CODE = """\
title: A first code lesson
slug: first-code
kind: code
position: 3
track: import-test-course
unit: import-test-unit

Read two numbers and print their sum.

```problem
slug: import-test-sum
title: Sum two numbers
difficulty: easy
topic: arrays
```

```statement
Print `a + b`.
```

```solution python
a, b = map(int, input().split())
print(a + b)
```

```test sample
2 3
--- expected
5
```

```test hidden
-4 10
--- expected
6
```

```hint
input() gives you one line.
```
"""


def _folder(tmp_path, files):
    for name, text in files.items():
        (tmp_path / name).write_text(textwrap.dedent(text), encoding="utf-8")
    return tmp_path


@pytest.fixture()
def cli(flask_app, monkeypatch):
    monkeypatch.setenv("PIKO_ENV", "development")
    return flask_app.test_cli_runner()


def _run(cli, folder, *args):
    return cli.invoke(args=("import-lessons", str(folder)) + args)


def _counts():
    from server.models import (Lesson, LessonChoice, LessonQuestion, Problem,
                               Track, Unit, db)

    def count(model):
        return db.session.execute(
            db.select(db.func.count()).select_from(model)).scalar()

    return {model.__name__: count(model)
            for model in (Track, Unit, Lesson, LessonQuestion, LessonChoice,
                          Problem)}


def _rows():
    from server.models import Lesson, db

    return {lesson.slug: (lesson.title, lesson.kind, lesson.body_md,
                          lesson.position, lesson.status, lesson.problem_id)
            for lesson in db.session.execute(db.select(Lesson)).scalars()}


def test_import_creates_each_kind(ctx, cli, tmp_path):
    from server.models import (Lesson, LessonQuestion, Problem, Track, Unit,
                               db)

    folder = _folder(tmp_path, {"01-reading.md": READING,
                                "02-quiz.md": QUIZ,
                                "03-code.md": CODE})
    result = _run(cli, folder)
    assert result.exit_code == 0, result.output
    assert "7 created, 0 updated" in result.output

    track = db.session.execute(
        db.select(Track).filter_by(slug="import-test-course")).scalar_one()
    assert track.title == "Import test course"
    unit = db.session.execute(
        db.select(Unit).filter_by(track_id=track.id,
                                  slug="import-test-unit")).scalar_one()
    assert unit.title == "Import test unit"

    lessons = db.session.execute(
        db.select(Lesson).filter_by(unit_id=unit.id)
        .order_by(Lesson.position)).scalars().all()
    assert [lesson.slug for lesson in lessons] == [
        "first-reading", "first-quiz", "first-code"]
    assert [lesson.kind for lesson in lessons] == ["reading", "quiz", "code"]
    assert all(lesson.status == "draft" for lesson in lessons)

    # The quiz block became real questions, one right answer each.
    quiz = lessons[1]
    questions = db.session.execute(
        db.select(LessonQuestion).filter_by(lesson_id=quiz.id)
        .order_by(LessonQuestion.position)).scalars().all()
    assert len(questions) == 2
    assert questions[0].explanation.startswith("The last thing pushed")
    assert sum(1 for choice in questions[0].choices if choice.is_correct) == 1
    assert [choice.text for choice in questions[0].choices] == [
        "Last in, first out", "First in, first out"]

    # The problem block became a problem, and the lesson points at it.
    problem = db.session.execute(
        db.select(Problem).filter_by(slug="import-test-sum")).scalar_one()
    assert problem.statement_md.strip() == "Print `a + b`."
    assert [test.is_sample for test in problem.tests] == [True, False]
    assert problem.tests[0].stdin == "2 3\n"
    assert problem.tests[0].expected_stdout == "5\n"
    assert problem.reference_language == "python"
    assert [hint.body_md for hint in problem.hints] == [
        "input() gives you one line."]
    assert lessons[2].problem_id == problem.id

    # The body is the file minus the importer's own blocks.
    assert "```problem" not in lessons[2].body_md
    assert "```python" in lessons[0].body_md


def test_second_run_changes_nothing(ctx, cli, tmp_path):
    folder = _folder(tmp_path, {"01-reading.md": READING,
                                "02-quiz.md": QUIZ,
                                "03-code.md": CODE})
    assert _run(cli, folder).exit_code == 0
    before, lessons_before = _counts(), _rows()

    second = _run(cli, folder)
    assert second.exit_code == 0, second.output
    assert "0 created, 0 updated" in second.output
    assert _counts() == before
    assert _rows() == lessons_before


def test_dry_run_writes_nothing(ctx, cli, tmp_path):
    folder = _folder(tmp_path, {"01-reading.md": READING,
                                "02-quiz.md": QUIZ,
                                "03-code.md": CODE})
    before = _counts()
    result = _run(cli, folder, "--dry-run")
    assert result.exit_code == 0, result.output
    assert "dry run, nothing written" in result.output
    assert _counts() == before


def test_an_edited_file_updates_in_place(ctx, cli, tmp_path):
    from server.models import Lesson, db

    folder = _folder(tmp_path, {"01-reading.md": READING})
    assert _run(cli, folder).exit_code == 0

    (folder / "01-reading.md").write_text(
        READING.replace("last in, first out", "LAST IN, FIRST OUT"),
        encoding="utf-8")
    result = _run(cli, folder)
    assert result.exit_code == 0, result.output
    assert "1 updated" in result.output
    assert "body_md" in result.output

    lesson = db.session.execute(
        db.select(Lesson).filter_by(slug="first-reading")).scalar_one()
    assert "LAST IN, FIRST OUT" in lesson.body_md
    assert db.session.execute(
        db.select(db.func.count()).select_from(Lesson)
        .where(Lesson.slug == "first-reading")).scalar() == 1


REUSES = """\
title: Reuses a problem
slug: code-reuses
kind: code
position: 4
track: import-test-course
unit: import-test-unit
problem: import-test-existing

The problem is already out there; this lesson just points at it.
"""


def test_publish_walks_course_unit_lesson(ctx, cli, tmp_path):
    from server.models import (PUBLISHED, Lesson, Problem, Track, Unit, _utcnow,
                               db)

    # A problem the judge already verified, as prod would have it.
    existing = Problem(slug="import-test-existing", title="Already verified",
                       statement_md="Print 1.", status=PUBLISHED,
                       published_at=_utcnow(), verified_at=_utcnow(),
                       reference_source="print(1)")
    db.session.add(existing)
    db.session.commit()

    folder = _folder(tmp_path, {"01-reading.md": READING,
                                "04-code.md": REUSES})
    result = _run(cli, folder, "--publish")
    assert result.exit_code == 0, result.output
    assert "publish" in result.output

    track = db.session.execute(
        db.select(Track).filter_by(slug="import-test-course")).scalar_one()
    unit = db.session.execute(
        db.select(Unit).filter_by(track_id=track.id,
                                  slug="import-test-unit")).scalar_one()
    lesson = db.session.execute(
        db.select(Lesson).filter_by(slug="code-reuses")).scalar_one()
    assert (track.status, unit.status, lesson.status) == (
        PUBLISHED, PUBLISHED, PUBLISHED)
    assert lesson.published_at is not None
    assert lesson.problem_id == existing.id


BARE = """\
title: Bare problem lesson
slug: code-bare
kind: code
position: 5
track: import-test-course
unit: import-test-unit
problem: import-test-bare

A lesson whose problem has no reference yet.
"""


def test_an_unverified_problem_keeps_its_lesson_in_review(ctx, cli, tmp_path):
    """No judge needed: a problem with no reference solution cannot verify."""
    from server.models import DRAFT, Lesson, Problem, db

    db.session.add(Problem(slug="import-test-bare", title="No reference",
                           statement_md="Print 1.", status=DRAFT))
    db.session.commit()

    folder = _folder(tmp_path, {"05-code.md": BARE})
    result = _run(cli, folder, "--publish")
    assert result.exit_code != 0
    assert "stopped" in result.output
    assert "not published" in result.output

    lesson = db.session.execute(
        db.select(Lesson).filter_by(slug="code-bare")).scalar_one()
    assert lesson.status == DRAFT


def test_import_problem_actually_runs(ctx, cli, tmp_path):
    from server.models import Problem, db

    folder = tmp_path / "sum-two"
    (folder / "samples").mkdir(parents=True)
    (folder / "meta.json").write_text(json.dumps({
        "slug": "import-test-folder-problem", "title": "From a folder",
        "difficulty": "easy"}), encoding="utf-8")
    (folder / "statement.md").write_text("Print a + b.", encoding="utf-8")
    (folder / "solution.py").write_text("print(sum(map(int, input().split())))",
                                        encoding="utf-8")
    (folder / "samples" / "01.in").write_text("2 3\n", encoding="utf-8")
    (folder / "samples" / "01.out").write_text("5\n", encoding="utf-8")

    result = cli.invoke(args=("import-problem", str(folder)))
    assert result.exit_code == 0, result.output
    assert "created import-test-folder-problem" in result.output

    problem = db.session.execute(
        db.select(Problem).filter_by(slug="import-test-folder-problem")
    ).scalar_one()
    assert problem.statement_md == "Print a + b."
    assert len(problem.tests) == 1 and problem.tests[0].is_sample


CODE_WITH_EDITORIAL = CODE + """
```editorial
Read both numbers, add them, print the sum.
```
"""


def test_an_editorial_block_lands_and_is_never_wiped(ctx, cli, tmp_path):
    """A file that says nothing about the editorial leaves it alone.

    The admin problem form is where an editor writes an editorial, and the
    column is not the importer's to clear: a re-import that changes one other
    field must not take it away.
    """
    from server.models import Problem, db

    folder = _folder(tmp_path, {"03-code.md": CODE_WITH_EDITORIAL})
    assert _run(cli, folder).exit_code == 0

    problem = db.session.execute(
        db.select(Problem).filter_by(slug="import-test-sum")).scalar_one()
    assert problem.editorial_md == "Read both numbers, add them, print the sum."

    # The editor rewrites it in the form and publishes it.
    problem.editorial_md = "Written in the admin form."
    problem.editorial_published = True
    db.session.commit()

    # One other field of the problem changes, and the file has no editorial.
    (folder / "03-code.md").write_text(
        textwrap.dedent(CODE).replace("Print `a + b`.", "Print `a + b` and a newline."),
        encoding="utf-8")
    result = _run(cli, folder)
    assert result.exit_code == 0, result.output
    assert "1 updated" in result.output

    db.session.expire_all()
    problem = db.session.execute(
        db.select(Problem).filter_by(slug="import-test-sum")).scalar_one()
    assert problem.statement_md == "Print `a + b` and a newline."
    assert problem.editorial_md == "Written in the admin form."
    assert problem.editorial_published is True


def test_a_reimport_of_a_published_problem_says_it_is_live(ctx, cli, tmp_path):
    """A published problem's tests change, and the row says so out loud."""
    from server.models import PUBLISHED, Problem, _utcnow, db

    folder = _folder(tmp_path, {"03-code.md": CODE})
    assert _run(cli, folder).exit_code == 0

    problem = db.session.execute(
        db.select(Problem).filter_by(slug="import-test-sum")).scalar_one()
    problem.status = PUBLISHED
    problem.published_at = _utcnow()
    problem.verified_at = _utcnow()
    db.session.commit()

    (folder / "03-code.md").write_text(
        textwrap.dedent(CODE).replace("-4 10", "-5 10"), encoding="utf-8")
    result = _run(cli, folder)
    assert result.exit_code == 0, result.output
    assert "live - this goes out as soon as it is saved" in result.output
    assert "tests" in result.output
    assert "verdict is cleared" in result.output

    db.session.expire_all()
    problem = db.session.execute(
        db.select(Problem).filter_by(slug="import-test-sum")).scalar_one()
    assert problem.status == PUBLISHED
    assert problem.verified_at is None
    assert [test.stdin for test in problem.tests] == ["2 3\n", "-5 10\n"]


BAD_PROBLEM = """\
title: Points at nothing
slug: code-typo
kind: code
position: 9
track: import-typo-course
unit: import-typo-unit
problem: no-such-problem

A lesson whose problem slug is a typo.
"""


def test_a_bad_problem_slug_stops_before_anything_is_written(ctx, cli, tmp_path):
    """The typo is caught with every file parsed and nothing committed."""
    from server.models import Lesson, Track, db

    folder = _folder(tmp_path, {"01-reading.md": READING.replace(
        "import-test-course", "import-typo-course").replace(
        "import-test-unit", "import-typo-unit").replace(
        "slug: first-reading", "slug: typo-first-reading"),
        "02-code.md": BAD_PROBLEM})
    before = _counts()
    result = _run(cli, folder)
    assert result.exit_code != 0
    assert "no-such-problem" in result.output
    assert "02-code.md" in result.output

    # Nothing landed: not the course, not the lesson in front of the typo.
    assert _counts() == before
    assert db.session.execute(
        db.select(db.func.count()).select_from(Track)
        .where(Track.slug == "import-typo-course")).scalar() == 0
    assert db.session.execute(
        db.select(db.func.count()).select_from(Lesson)
        .where(Lesson.slug == "typo-first-reading")).scalar() == 0


def test_a_quiz_only_edit_counts_as_an_update(ctx, cli, tmp_path):
    """Rewriting the questions is a change, even though no field moved."""
    folder = _folder(tmp_path, {"02-quiz.md": QUIZ})
    assert _run(cli, folder).exit_code == 0

    (folder / "02-quiz.md").write_text(
        textwrap.dedent(QUIZ).replace("- search", "- peek"), encoding="utf-8")
    result = _run(cli, folder)
    assert result.exit_code == 0, result.output
    assert "0 created, 1 updated" in result.output


def test_import_problem_keeps_an_editorial_the_folder_does_not_carry(
        ctx, cli, tmp_path):
    """The other door into apply_problem obeys the same rule."""
    from server.models import Problem, db

    folder = tmp_path / "keep-editorial"
    (folder / "samples").mkdir(parents=True)
    (folder / "meta.json").write_text(json.dumps({
        "slug": "import-test-keep-editorial", "title": "Keeps its editorial",
        "difficulty": "easy"}), encoding="utf-8")
    (folder / "statement.md").write_text("Print a + b.", encoding="utf-8")
    (folder / "solution.py").write_text("print(sum(map(int, input().split())))",
                                        encoding="utf-8")
    (folder / "samples" / "01.in").write_text("2 3\n", encoding="utf-8")
    (folder / "samples" / "01.out").write_text("5\n", encoding="utf-8")
    assert cli.invoke(args=("import-problem", str(folder))).exit_code == 0

    problem = db.session.execute(
        db.select(Problem).filter_by(slug="import-test-keep-editorial")
    ).scalar_one()
    problem.editorial_md = "Written in the admin form."
    db.session.commit()

    (folder / "statement.md").write_text("Print a + b, one line.",
                                         encoding="utf-8")
    result = cli.invoke(args=("import-problem", str(folder), "--replace"))
    assert result.exit_code == 0, result.output

    db.session.expire_all()
    problem = db.session.execute(
        db.select(Problem).filter_by(slug="import-test-keep-editorial")
    ).scalar_one()
    assert problem.statement_md == "Print a + b, one line."
    assert problem.editorial_md == "Written in the admin form."
