# Importing lessons from a folder

One `.md` file is one lesson. Point the importer at the folder and it creates
the course, the unit and the lesson, in that order:

```bash
flask --app app import-lessons path/to/folder --dry-run   # the plan, nothing written
flask --app app import-lessons path/to/folder             # save as drafts
flask --app app import-lessons path/to/folder --publish   # and take them live
```

`--author aryan@piko.im` makes the new rows belong to that author. Without it
they belong to nobody, which is fine for content nobody has to edit in the form.

Like `import-problem`, this writes to the database, so the guard wants
`PIKO_ENV=development` (or `PIKO_ALLOW_PROD=1`) before it will run.

Three rules hold for the whole thing:

- **A slug is the identity.** Run the same folder twice and the second run
  changes nothing; it never creates a second copy of a row it already finds.
- **A re-import never changes a row's status.** Editing a published lesson
  leaves it published, so a typo fix goes live on save. The dry run says so
  when that is about to happen - and so does the real run, on the row itself.
  The same goes for a published problem: if its tests or reference change, the
  row says it is live and that the judge's old verdict is cleared.
- **Always dry-run first.** It prints the same plan the real run prints, and
  writes nothing at all.

## The header

The file starts with `key: value` lines, either bare (ended by a blank line) or
wrapped in `---` lines. Then a blank line, then the lesson's markdown.

| Field | Rule that matters |
|---|---|
| `title` | Required. The lesson's title as a reader sees it. |
| `slug` | Required. Lowercase letters, digits, hyphens. It is the identity: rename it and you get a second lesson. |
| `kind` | Required. `reading`, `quiz` or `code`. It decides what else the file has to contain. |
| `track` | Required. The course's slug. Created if it does not exist. |
| `unit` | Required. The unit's slug inside that course. Created if it does not exist. |
| `position` | Optional. Order inside the unit. Leave it out and the file order decides. |
| `xp` | Optional. Leave it out and the XP rule table decides, which is what you usually want. |
| `track_title` | Optional. Only used when the course is being created, or when you mean to rename it. |
| `track_position` | Optional. Order of the course in the catalogue. |
| `unit_title` | Optional. Same deal as `track_title`. |
| `unit_level` | Optional. `beginner`, `intermediate` or `advanced`. |
| `unit_topic` | Optional. The topic tag that pairs with a learner's interest. |
| `unit_position` | Optional. Order of the unit inside the course. |
| `problem` | Code lessons only. The problem's slug, when the problem already exists. |

## The three kinds

**`reading`** needs a body, and that is all. Headings, bold, italic, inline
code, fenced code, flat lists, tables and quotes render; links and images do
not exist in the renderer, so a link is just text.

**`quiz`** needs a body plus at least one `quiz` block. Each question starts
with `?`, each answer with `+` (correct) or `-` (wrong), and `!` adds the
explanation a reader sees after answering. Exactly one `+` per question.

    ```quiz
    ? You push 1, then 2, then 3. What does the first pop return?
    + 3
    - 1
    - 2
    ! The last item pushed is the first one popped.
    ```

**`code`** needs a problem. Either name an existing one with `problem: <slug>`
in the header, or define one in the file with a `problem` block: `slug`,
`title`, `difficulty`, `topic`, `time_limit_sec`, `memory_mb`, `xp`, plus a
`statement` block, a `solution` block (the language goes after the word), at
least one `test sample`, and as many `test hidden` and `hint` blocks as you
like. A test block splits its input from its output on a `--- expected` line.
If the problem already exists by slug it is reused and updated, never
duplicated.

An `editorial` block is optional: the write-up a reader sees after solving.
Leave it out and the editorial already on the problem - the one an editor
wrote in the admin form - is left exactly as it is, because a re-import only
writes the fields the file actually carries. A file that names an existing
problem with `problem: <slug>` and nothing else can still carry an `editorial`
block to set just that.

    ```problem
    slug: sum-two-numbers
    title: Sum two numbers
    difficulty: easy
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

    ```editorial
    Read the line, add the two numbers, print the sum.
    ```

## What the blocks do to the body

`quiz`, `problem`, `statement`, `solution`, `test`, `hint` and `editorial`
are the importer's own fences: they are lifted out, and what is left is the
lesson body. Any other fence - ` ```python `, ` ```bash ` - stays in the body
and renders as a code block.

## Publishing

`--publish` does not set a status column. It walks the same road the forms
walk: the course is sent for review and published, then the unit, then the
problem, then the lesson, with the same blockers the forms enforce. A problem
publishes only after the judge has run its reference against its tests, so a
code lesson whose problem cannot be verified stays in review and the run says
which one and why.

## Examples

`examples/` holds one complete file per kind. They import into an
`example-course` course with an `example-unit` unit and an
`example-sum-two-numbers` problem, so you can run them against a scratch
database without touching real content:

```bash
flask --app app import-lessons server/learning/lesson-files/examples --dry-run
```
