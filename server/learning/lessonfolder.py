"""Import a folder of lesson files into tracks, units and lessons.

One ``.md`` file is one lesson: a header block of ``key: value`` lines, then
the lesson's markdown. The things that belong to a lesson but are not its
prose - quiz questions, and the problem behind a code lesson - ride in the
same file inside fenced blocks the importer lifts out before the body is
stored. The format is written down in README.md beside this module, with one
complete example file per kind.

Running the same folder twice changes nothing the second time: every row is
found by slug, and only fields that differ are written. Nothing here touches
``status`` on an existing row, so a re-import never takes live content down.
"""

import re
from pathlib import Path

import click

from ..importer import ImportError_, apply_problem
from ..models import (DRAFT, PUBLISHED, Lesson, LessonChoice, LessonQuestion,
                      Problem, Track, Unit, User, db)
from ..validators import SLUG_RE
from ..authors import publish as publishing
from ..authors.verify import run_reference

KINDS = ("reading", "quiz", "code")
LEVELS = ("beginner", "intermediate", "advanced")
DIFFICULTIES = ("easy", "medium", "hard")

HEADER_LINE = re.compile(r"^([a-z][a-z0-9_]*)\s*:\s*(.*)$")
FENCE = re.compile(r"^```(.*)$")
# A fence whose first word is one of these belongs to the importer, not to the
# lesson. Any other fence (```python, ```bash) is prose and stays in the body.
RESERVED = ("quiz", "problem", "statement", "solution", "test", "hint",
            "editorial")

MAX_PROMPT = 2000
MAX_CHOICE = 500


class Doc:
    """One lesson file, parsed. Nothing here has touched the database yet."""

    def __init__(self, path):
        self.path = path
        self.fields = {}
        self.body = ""
        self.questions = []
        self.problem = None          # data dict, same shape read_folder returns
        self.problem_slug = ""
        self.editorial = None        # the file's ```editorial block, if it has one

    @property
    def name(self):
        return self.path.name

    @property
    def slug(self):
        return self.fields["slug"]

    @property
    def kind(self):
        return self.fields["kind"]


def _header(text, name):
    """Split the file into header fields and the markdown body.

    Both shapes work: ``---`` fenced front matter, or a leading run of
    ``key: value`` lines ended by a blank line.
    """
    lines = text.replace("\r\n", "\n").split("\n")
    i = 0
    while i < len(lines) and not lines[i].strip():
        i += 1

    if i < len(lines) and lines[i].strip() == "---":
        end = i + 1
        while end < len(lines) and lines[end].strip() != "---":
            end += 1
        if end >= len(lines):
            raise ImportError_("%s: the --- header never closes" % name)
        head, rest = lines[i + 1:end], lines[end + 1:]
    else:
        end = i
        head = []
        while (end < len(lines) and lines[end].strip()
               and HEADER_LINE.match(lines[end])):
            head.append(lines[end])
            end += 1
        if not head:
            raise ImportError_("%s: no header - the file has to start with "
                               "title: ..." % name)
        rest = lines[end:]

    fields = {}
    for line in head:
        match = HEADER_LINE.match(line)
        if match is None:
            raise ImportError_("%s: %r is not a `key: value` line"
                               % (name, line.strip()))
        key, value = match.group(1), match.group(2).strip()
        if key in fields:
            raise ImportError_("%s: %s is set twice" % (name, key))
        fields[key] = value
    return fields, "\n".join(rest).strip("\n")


def _lift(body, name):
    """Pull the reserved fenced blocks out of the body.

    Returns (blocks, body) where each block is (info words, content).
    """
    lines = body.split("\n")
    kept, blocks = [], []
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        match = FENCE.match(line) if line.startswith("```") else None
        words = match.group(1).split() if match else []
        if not words or words[0] not in RESERVED:
            kept.append(lines[i])
            i += 1
            continue

        i += 1
        content = []
        while i < len(lines) and not lines[i].strip().startswith("```"):
            content.append(lines[i])
            i += 1
        if i >= len(lines):
            raise ImportError_("%s: the ```%s block never closes"
                               % (name, words[0]))
        i += 1
        blocks.append((words, "\n".join(content)))
    return blocks, "\n".join(kept).strip("\n")


def _parse_questions(blocks, name):
    out = []
    for words, content in blocks:
        if words[0] != "quiz":
            continue
        current = None
        for number, raw in enumerate(content.split("\n"), 1):
            line = raw.strip()
            if not line:
                continue
            mark, rest = line[0], line[1:].strip()
            where = "%s: quiz line %d" % (name, number)
            if mark == "?":
                current = {"prompt": rest[:MAX_PROMPT], "choices": [],
                           "explanation": ""}
                out.append(current)
            elif mark in "+-":
                if current is None:
                    raise ImportError_("%s: a choice before any ? question"
                                       % where)
                if not rest:
                    raise ImportError_("%s: the choice is empty" % where)
                current["choices"].append((rest[:MAX_CHOICE], mark == "+"))
            elif mark == "!":
                if current is None:
                    raise ImportError_("%s: an explanation before any question"
                                       % where)
                current["explanation"] = rest[:MAX_PROMPT]
            else:
                raise ImportError_("%s starts with %r - a quiz line starts "
                                   "with ?, +, - or !" % (where, mark))

    for number, question in enumerate(out, 1):
        if not question["prompt"]:
            raise ImportError_("%s: question %d has no prompt" % (name, number))
        if len(question["choices"]) < 2:
            raise ImportError_("%s: question %d needs at least two answers"
                               % (name, number))
        correct = sum(1 for _text, right in question["choices"] if right)
        if correct != 1:
            raise ImportError_("%s: question %d marks %d answers correct - "
                               "mark exactly one with +"
                               % (name, number, correct))
    return out


def _kv(content, name, what):
    fields = {}
    for line in content.split("\n"):
        if not line.strip() or line.strip().startswith("#"):
            continue
        match = HEADER_LINE.match(line)
        if match is None:
            raise ImportError_("%s: %r is not a `key: value` line in the %s "
                               "block" % (name, line.strip(), what))
        fields[match.group(1)] = match.group(2).strip()
    return fields


def _test(content, words, name):
    if len(words) < 2 or words[1] not in ("sample", "hidden"):
        raise ImportError_("%s: a test block says ```test sample or "
                           "```test hidden" % name)
    lines = content.split("\n")
    if "--- expected" not in [line.strip() for line in lines]:
        raise ImportError_("%s: a test block needs a `--- expected` line "
                           "between the input and the output" % name)
    cut = [line.strip() for line in lines].index("--- expected")
    stdin = "\n".join(lines[:cut]).strip("\n")
    expected = "\n".join(lines[cut + 1:]).strip("\n")
    return {"stdin": stdin + "\n" if stdin else "",
            "expected_stdout": expected + "\n" if expected else "",
            "is_sample": words[1] == "sample"}


def _parse_problem(blocks, fields, name, editorial=None):
    """The problem behind a code lesson, in the shape read_folder returns.

    ``editorial`` is the file's own editorial, or None when the file does not
    carry one. None is not the same as "": apply_problem leaves the column
    alone for None, so a re-import cannot wipe an editorial written in the
    admin form.
    """
    meta, statement, solution, tests, hints = {}, None, None, [], []
    for words, content in blocks:
        if words[0] == "problem":
            meta = _kv(content, name, "problem")
        elif words[0] == "statement":
            statement = content.strip("\n")
        elif words[0] == "solution":
            language = words[1] if len(words) > 1 else "python"
            solution = (content.rstrip("\n"), language)
        elif words[0] == "test":
            tests.append(_test(content, words, name))
        elif words[0] == "hint":
            hints.append(content.strip("\n"))

    slug = (meta.get("slug") or fields.get("problem") or "").strip().lower()
    if not slug:
        raise ImportError_("%s: the ```problem block needs a slug: line, or the "
                           "header needs problem: <slug>" % name)
    if fields.get("problem") and meta.get("slug") and \
            fields["problem"].strip().lower() != meta["slug"].strip().lower():
        raise ImportError_("%s: problem: %s in the header but slug: %s in the "
                           "block - they have to agree"
                           % (name, fields["problem"], meta["slug"]))
    if not SLUG_RE.match(slug):
        raise ImportError_("%s: %r is not a usable problem slug"
                           % (name, slug))
    if solution is None:
        raise ImportError_("%s: a problem needs a ```solution block - the "
                           "author's own solution is what gets verified" % name)
    if not tests:
        raise ImportError_("%s: a problem needs at least one ```test block"
                           % name)
    if not any(test["is_sample"] for test in tests):
        raise ImportError_("%s: at least one test has to be ```test sample - "
                           "people cannot solve what they cannot see an "
                           "example of" % name)

    difficulty = (meta.get("difficulty") or "easy").lower()
    if difficulty not in DIFFICULTIES:
        raise ImportError_("%s: difficulty must be one of %s"
                           % (name, ", ".join(DIFFICULTIES)))
    try:
        time_limit = float(meta.get("time_limit_sec") or 2.0)
        memory_mb = int(meta.get("memory_mb") or 256)
    except ValueError:
        raise ImportError_("%s: time_limit_sec and memory_mb have to be "
                           "numbers" % name)

    return {
        "slug": slug,
        "title": (meta.get("title") or fields["title"]).strip(),
        "statement_md": (statement if statement is not None
                         else fields.get("title", "")).strip(),
        "editorial_md": editorial,
        "difficulty": difficulty,
        "topic": (meta.get("topic") or "").strip() or None,
        "xp_override": int(meta["xp"]) if meta.get("xp") else None,
        "time_limit_sec": time_limit,
        "memory_mb": memory_mb,
        "reference_source": solution[0],
        "reference_language": solution[1],
        "hints": hints,
        "tests": tests,
    }


def _int(fields, key, name):
    raw = (fields.get(key) or "").strip()
    if not raw:
        return None
    try:
        return int(raw)
    except ValueError:
        raise ImportError_("%s: %s has to be a whole number, not %r"
                           % (name, key, raw))


def read_file(path):
    path = Path(path)
    doc = Doc(path)
    doc.fields, body = _header(path.read_text(encoding="utf-8"), path.name)
    blocks, doc.body = _lift(body, path.name)
    fields, name = doc.fields, path.name

    for key in ("title", "slug", "kind", "track", "unit"):
        if not (fields.get(key) or "").strip():
            raise ImportError_("%s: %s is missing from the header"
                               % (name, key))
    fields["slug"] = fields["slug"].strip().lower()
    if not SLUG_RE.match(fields["slug"]):
        raise ImportError_("%s: %r is not a usable slug (lowercase letters, "
                           "digits, hyphens)" % (name, fields["slug"]))
    if fields["kind"] not in KINDS:
        raise ImportError_("%s: kind has to be one of %s"
                           % (name, ", ".join(KINDS)))
    for key in ("track", "unit"):
        fields[key] = fields[key].strip().lower()
        if not SLUG_RE.match(fields[key]):
            raise ImportError_("%s: %s: %r is not a usable slug"
                               % (name, key, fields[key]))
    if fields.get("unit_level") and fields["unit_level"] not in LEVELS:
        raise ImportError_("%s: unit_level has to be one of %s"
                           % (name, ", ".join(LEVELS)))
    doc.fields["position"] = _int(fields, "position", name)
    doc.fields["xp"] = _int(fields, "xp", name)
    doc.fields["track_position"] = _int(fields, "track_position", name)
    doc.fields["unit_position"] = _int(fields, "unit_position", name)

    editorials = [content.strip("\n") for words, content in blocks
                  if words[0] == "editorial"]
    if len(editorials) > 1:
        raise ImportError_("%s: two ```editorial blocks - one is enough" % name)
    doc.editorial = editorials[0] if editorials else None
    if doc.editorial is not None and doc.kind != "code":
        raise ImportError_("%s: an ```editorial block only belongs in a lesson "
                           "with kind: code" % name)

    doc.questions = _parse_questions(blocks, name)
    if doc.kind == "quiz" and not doc.questions:
        raise ImportError_("%s: a quiz lesson needs a ```quiz block with at "
                           "least one question" % name)
    if doc.kind != "quiz" and doc.questions:
        raise ImportError_("%s: a ```quiz block only belongs in a lesson with "
                           "kind: quiz" % name)

    has_problem_block = any(words[0] in ("problem", "statement", "solution",
                                         "test", "hint")
                            for words, _content in blocks)
    if doc.kind == "code":
        if has_problem_block:
            doc.problem = _parse_problem(blocks, fields, name,
                                         editorial=doc.editorial)
            doc.problem_slug = doc.problem["slug"]
        elif fields.get("problem"):
            doc.problem_slug = fields["problem"].strip().lower()
        else:
            raise ImportError_("%s: a code lesson needs problem: <slug> in the "
                               "header, or a ```problem block that defines "
                               "one" % name)
    elif has_problem_block:
        raise ImportError_("%s: problem blocks only belong in a lesson with "
                           "kind: code" % name)
    if doc.kind != "code" and not doc.body.strip():
        raise ImportError_("%s: the body is empty - a reading or quiz lesson "
                           "needs its markdown" % name)
    return doc


# --------------------------------------------------------------------------- #
# writing
# --------------------------------------------------------------------------- #

def _plural(count, word):
    return "%d %s%s" % (count, word, "" if count == 1 else "s")


def _titleize(slug):
    return " ".join(word.capitalize()
                    for word in slug.replace("_", "-").split("-") if word)


def _one(model, **where):
    return db.session.execute(
        db.select(model).filter_by(**where)).scalar_one_or_none()


def _set(row, attr, value, changed, dry_run, label=None):
    """Write one field, and say so only when it really differs."""
    if getattr(row, attr) == value:
        return
    changed.append(label or attr)
    if not dry_run:
        setattr(row, attr, value)


class Report:
    """The plan and the outcome print the same way, so a dry run reads as one."""

    def __init__(self, dry_run):
        self.dry_run = dry_run
        self.lines = []
        self.planned = set()
        self.created = self.updated = self.unchanged = self.stopped = 0

    def is_new(self, entity, slug):
        return (entity, slug) in self.planned

    def mark_new(self, entity, slug):
        self.planned.add((entity, slug))

    def file(self, name):
        self.lines.append("")
        self.lines.append(name)

    def row(self, entity, slug, action, detail=""):
        if action == "create":
            self.created += 1
        elif action in ("update", "replace"):
            # A replace rewrites every question of a row that is already there,
            # so it is an update: a quiz-only edit is not "nothing changed".
            self.updated += 1
        elif action == "no change":
            self.unchanged += 1
        elif action == "stopped":
            self.stopped += 1
        # "already" is the same row named by a later file in this run
        self.lines.append("  %-8s %-34s %-10s %s"
                          % (entity, slug, action, detail))

    def text(self):
        return "\n".join(self.lines).strip("\n")


def _track(doc, author_id, dry_run, report):
    slug = doc.fields["track"]
    if dry_run and report.is_new("course", slug):
        report.row("course", slug, "already", "created earlier in this run")
        return None
    track = _one(Track, slug=slug)
    title = doc.fields.get("track_title") or _titleize(slug)
    position = doc.fields["track_position"] or 0

    if track is None:
        report.row("course", slug, "create", title)
        report.mark_new("course", slug)
        if dry_run:
            return None
        track = Track(slug=slug, title=title, position=position,
                      created_by_id=author_id, status=DRAFT)
        db.session.add(track)
        db.session.flush()
        return track

    changed = []
    if doc.fields.get("track_title"):
        _set(track, "title", title, changed, dry_run)
    if doc.fields["track_position"] is not None:
        _set(track, "position", position, changed, dry_run)
    report.row("course", slug, "update" if changed else "no change",
               ", ".join(changed))
    return track


def _unit(doc, track, author_id, dry_run, report):
    slug = doc.fields["unit"]
    if dry_run and report.is_new("unit", slug):
        report.row("unit", slug, "already", "created earlier in this run")
        return None
    if track is None:                       # dry run, course not created yet
        report.row("unit", slug, "create", doc.fields.get("unit_title") or "")
        report.mark_new("unit", slug)
        return None

    unit = _one(Unit, track_id=track.id, slug=slug)
    title = doc.fields.get("unit_title") or _titleize(slug)
    position = doc.fields["unit_position"] or 0
    level = doc.fields.get("unit_level") or "beginner"

    if unit is None:
        report.row("unit", slug, "create", title)
        report.mark_new("unit", slug)
        if dry_run:
            return None
        unit = Unit(track_id=track.id, slug=slug, title=title, position=position,
                    level=level, topic=(doc.fields.get("unit_topic") or None),
                    created_by_id=author_id, status=DRAFT)
        db.session.add(unit)
        db.session.flush()
        return unit

    changed = []
    if doc.fields.get("unit_title"):
        _set(unit, "title", title, changed, dry_run)
    if doc.fields.get("unit_level"):
        _set(unit, "level", level, changed, dry_run)
    if doc.fields.get("unit_topic"):
        _set(unit, "topic", doc.fields["unit_topic"], changed, dry_run)
    if doc.fields["unit_position"] is not None:
        _set(unit, "position", position, changed, dry_run)
    report.row("unit", slug, "update" if changed else "no change",
               ", ".join(changed))
    return unit


def _question_shape(rows):
    return [(row.prompt, row.explanation,
             [(choice.text, choice.is_correct) for choice in row.choices])
            for row in rows]


def _write_questions(doc, lesson, dry_run, report):
    incoming = [(q["prompt"], q["explanation"], q["choices"])
                for q in doc.questions]
    stored = _question_shape(
        db.session.execute(
            db.select(LessonQuestion)
            .where(LessonQuestion.lesson_id == lesson.id)
            .order_by(LessonQuestion.position, LessonQuestion.id)).scalars().all())

    if stored == incoming:
        report.row("quiz", _plural(len(incoming), "question"), "no change")
        return

    report.row("quiz", _plural(len(incoming), "question"),
               "replace" if stored else "create",
               "was %s" % _plural(len(stored), "question") if stored else "")
    if dry_run:
        return
    for row in db.session.execute(
            db.select(LessonQuestion)
            .where(LessonQuestion.lesson_id == lesson.id)).scalars().all():
        db.session.delete(row)
    db.session.flush()
    for position, question in enumerate(doc.questions):
        row = LessonQuestion(lesson_id=lesson.id, position=position,
                             prompt=question["prompt"],
                             explanation=question["explanation"])
        db.session.add(row)
        db.session.flush()
        for choice_position, (text, correct) in enumerate(question["choices"]):
            db.session.add(LessonChoice(question_id=row.id,
                                        position=choice_position, text=text,
                                        is_correct=correct))


def _problem_diff(problem, data):
    changed = []
    for field in ("title", "statement_md", "difficulty", "topic",
                  "xp_override", "time_limit_sec", "memory_mb",
                  "reference_source", "reference_language"):
        if getattr(problem, field) != data[field]:
            changed.append(field)
    # Only when the file carries an editorial: a file that says nothing about
    # it leaves whatever the admin form wrote alone, so it is not a difference.
    if data.get("editorial_md") is not None \
            and problem.editorial_md != data["editorial_md"]:
        changed.append("editorial_md")
    if ([(t.stdin, t.expected_stdout, t.is_sample) for t in problem.tests]
            != [(t["stdin"], t["expected_stdout"], t["is_sample"])
                for t in data["tests"]]):
        changed.append("tests")
    if [h.body_md for h in problem.hints] != data["hints"]:
        changed.append("hints")
    return changed


STALE = ("statement_md", "tests", "reference_source", "reference_language",
         "time_limit_sec", "memory_mb")
LIVE = " (live - this goes out as soon as it is saved)"


def _upsert_problem(doc, dry_run, report):
    slug = doc.problem_slug
    if dry_run and report.is_new("problem", slug):
        report.row("problem", slug, "already", "created earlier in this run")
        return None
    problem = _one(Problem, slug=slug)

    if doc.problem is None:
        if problem is None:
            raise ImportError_("%s: there is no problem %r yet - add a "
                               "```problem block to create it" % (doc.name, slug))
        if doc.editorial is None:
            report.row("problem", slug, "no change", "reused")
            return problem
        # The lesson only points at the problem, but it does carry an editorial
        # for it. Write that one field, and nothing else.
        changed = []
        if problem.editorial_md != doc.editorial:
            changed.append("editorial_md")
            if not dry_run:
                problem.editorial_md = doc.editorial
                db.session.commit()
        note = ", ".join(changed)
        if changed and problem.status == PUBLISHED:
            note += LIVE
        report.row("problem", slug, "update" if changed else "no change", note)
        return problem

    data = doc.problem
    if problem is None:
        report.row("problem", slug, "create",
                   "%s, %s, %s, %s"
                   % (data["difficulty"],
                      _plural(sum(1 for t in data["tests"] if t["is_sample"]),
                              "sample"),
                      _plural(sum(1 for t in data["tests"]
                                  if not t["is_sample"]), "hidden test"),
                      _plural(len(data["hints"]), "hint")))
        report.mark_new("problem", slug)
        if dry_run:
            return None
        problem, _created = apply_problem(data, publish=False, replace=True)
        return problem

    changed = _problem_diff(problem, data)
    stale = any(field in STALE for field in changed)
    note = ", ".join(changed)
    if changed and problem.status == PUBLISHED:
        note += LIVE
        if stale:
            note += (" - the judge's verdict is cleared: it has to run again "
                     "against these")
    report.row("problem", slug, "update" if changed else "no change", note)
    if changed and not dry_run:
        # Clearing the verdict rides in the same transaction as the rewrite of
        # the tests, so a crash cannot leave changed tests still marked verified.
        problem, _created = apply_problem(data, publish=False, replace=True,
                                          clear_verified=stale)
    return problem


def _lesson(doc, unit, problem, author_id, dry_run, report):
    slug = doc.slug
    if dry_run and report.is_new("lesson", slug):
        report.row("lesson", slug, "already", "created earlier in this run")
        return None
    if unit is None:                        # dry run, unit not created yet
        report.row("lesson", slug, "create", "%s, position %d"
                   % (doc.kind, doc.fields["position"]))
        return None

    lesson = _one(Lesson, unit_id=unit.id, slug=slug)
    problem_id = problem.id if problem is not None else None
    position = doc.fields["position"]

    if lesson is None:
        report.mark_new("lesson", slug)
        report.row("lesson", slug, "create", "%s, position %d%s"
                   % (doc.kind, position,
                      ", problem " + problem.slug if problem_id else ""))
        if dry_run:
            return None
        lesson = Lesson(unit_id=unit.id, slug=slug, title=doc.fields["title"],
                        kind=doc.kind, body_md=doc.body, position=position,
                        problem_id=problem_id, xp_override=doc.fields["xp"],
                        created_by_id=author_id, status=DRAFT)
        db.session.add(lesson)
        db.session.flush()
        if doc.kind == "quiz":
            _write_questions(doc, lesson, dry_run, report)
        return lesson

    changed = []
    _set(lesson, "title", doc.fields["title"], changed, dry_run)
    _set(lesson, "kind", doc.kind, changed, dry_run)
    _set(lesson, "body_md", doc.body, changed, dry_run)
    _set(lesson, "position", position, changed, dry_run)
    _set(lesson, "problem_id", problem_id, changed, dry_run)
    _set(lesson, "xp_override", doc.fields["xp"], changed, dry_run)
    note = ", ".join(changed)
    if changed and lesson.status == PUBLISHED:
        note += LIVE
    report.row("lesson", slug, "update" if changed else "no change", note)
    if doc.kind == "quiz":
        _write_questions(doc, lesson, dry_run, report)
    return lesson


# --------------------------------------------------------------------------- #
# publishing
# --------------------------------------------------------------------------- #

def _verify(problem, dry_run, report):
    """True when the problem is (or would be) verified."""
    if problem.verified_at is not None:
        return True
    if dry_run:
        report.row("problem", problem.slug, "verify",
                   "would run the reference against the tests")
        return True
    try:
        ok, message = run_reference(problem)
    except Exception as exc:                # no judge, no docker, no network
        ok, message = False, "the judge could not run: %s" % exc
    if not ok:
        message = ("%s (a problem only publishes after the judge has run its "
                   "reference)" % message)
    report.row("problem", problem.slug, "verify" if ok else "stopped", message)
    return ok


def _walk(label, kind, row, dry_run, report):
    if row is None:
        return
    if row.status == PUBLISHED:
        report.row(label, row.slug, "no change", "already published")
        return
    if dry_run:
        report.row(label, row.slug, "publish", "%s -> published" % row.status)
        return
    ok, message = publishing.submit(kind, row)
    if not ok:
        report.row(label, row.slug, "stopped", message)
        return
    ok, message = publishing.publish(kind, row, email=False)
    report.row(label, row.slug, "publish" if ok else "stopped", message)


# --------------------------------------------------------------------------- #
# the command
# --------------------------------------------------------------------------- #

def _files(root):
    return sorted(path for path in root.glob("*.md")
                  if not path.name.startswith("_")
                  and path.name.lower() != "readme.md")


def _problems_exist(docs):
    """Every problem a code lesson points at has to exist before the first write.

    Every file is already parsed at this point, so a typo in one problem line
    should stop the run here, naming the file that made it - not halfway
    through, after the files ahead of it have committed and the report of what
    landed is lost.
    """
    defined = {doc.problem_slug for doc in docs
               if doc.kind == "code" and doc.problem is not None}
    wanted = {doc.problem_slug for doc in docs
              if doc.kind == "code" and doc.problem is None} - defined
    if not wanted:
        return
    stored = set(db.session.execute(
        db.select(Problem.slug)
        .where(Problem.slug.in_(wanted))).scalars().all())
    for doc in docs:
        if (doc.kind == "code" and doc.problem is None
                and doc.problem_slug not in stored
                and doc.problem_slug not in defined):
            raise ImportError_("%s: there is no problem %r yet - add a "
                               "```problem block to create it"
                               % (doc.name, doc.problem_slug))


def import_folder(root, dry_run=False, publish=False, author=None):
    """Import every lesson file in ``root``. Returns a Report."""
    root = Path(root)
    if not root.is_dir():
        raise ImportError_("%s is not a folder" % root)

    files = _files(root)
    if not files:
        raise ImportError_("no .md lesson files in %s" % root)
    docs = [read_file(path) for path in files]

    seen = {}
    for doc in docs:
        key = (doc.fields["track"], doc.fields["unit"], doc.slug)
        if key in seen:
            raise ImportError_("%s and %s both call themselves %s in %s/%s"
                               % (seen[key].name, doc.name, doc.slug,
                                  key[0], key[1]))
        seen[key] = doc

    _problems_exist(docs)

    # A lesson with no position of its own follows the file order inside its
    # unit, so a folder of 01-, 02-, 03- files needs no position lines.
    groups = {}
    for doc in docs:
        groups.setdefault((doc.fields["track"], doc.fields["unit"]), []).append(doc)
    for group in groups.values():
        for index, doc in enumerate(group):
            if doc.fields["position"] is None:
                doc.fields["position"] = index

    author_row = None
    if author:
        author_row = _one(User, email=author.strip())
        if author_row is None:
            raise ImportError_("no user with the email %r" % author)

    report = Report(dry_run)
    done = set()
    for doc in docs:
        report.file(doc.name)
        track = _track(doc, author_row.id if author_row else None, dry_run, report)
        unit = _unit(doc, track, author_row.id if author_row else None,
                     dry_run, report)
        problem = _upsert_problem(doc, dry_run, report) if doc.kind == "code" else None
        lesson = _lesson(doc, unit, problem, author_row.id if author_row else None,
                         dry_run, report)
        if not dry_run:
            db.session.commit()

        if publish:
            for label, kind, row in (("course", "track", track),
                                     ("unit", "unit", unit),
                                     ("problem", "problem", problem),
                                     ("lesson", "lesson", lesson)):
                if row is None or (kind, row.id) in done:
                    continue
                done.add((kind, row.id))
                if kind == "problem" and not _verify(row, dry_run, report):
                    continue
                if (kind == "lesson" and row.kind == "code"
                        and row.problem is not None
                        and row.problem.status != PUBLISHED):
                    # A code lesson that opens a problem nobody can read is a
                    # dead end, whatever the status column says.
                    if dry_run:
                        report.row(label, row.slug, "publish",
                                   "only if problem %s verifies"
                                   % row.problem.slug)
                    else:
                        report.row(label, row.slug, "stopped",
                                   "its problem %s is not published"
                                   % row.problem.slug)
                    continue
                _walk(label, kind, row, dry_run, report)

    if dry_run:
        db.session.rollback()
    return report


def register_cli(app):
    @app.cli.command("import-lessons")
    @click.argument("folder", type=click.Path(exists=True))
    @click.option("--dry-run", is_flag=True,
                  help="print what would change, write nothing")
    @click.option("--publish", is_flag=True,
                  help="walk course, unit and lesson through review to live")
    @click.option("--author", default="",
                  help="email of the author new rows belong to")
    def _import_lessons(folder, dry_run, publish, author):
        """Import every lesson file in FOLDER (one .md file per lesson)."""
        try:
            report = import_folder(folder, dry_run=dry_run, publish=publish,
                                   author=author)
        except ImportError_ as exc:
            raise click.ClickException(str(exc))

        click.echo(report.text())
        click.echo("")
        click.echo("%d files: %d created, %d updated, %d unchanged%s%s"
                   % (len(_files(Path(folder))), report.created, report.updated,
                      report.unchanged,
                      ", %d stopped" % report.stopped if report.stopped else "",
                      " - dry run, nothing written" if dry_run else ""))
        if report.stopped:
            raise click.ClickException("some rows did not go live")
