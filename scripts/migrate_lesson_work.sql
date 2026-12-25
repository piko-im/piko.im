-- The reader's working state for a lesson: the code they have in the editor.
--
-- Completion is not here. It stays in lesson_progress (one row per finished
-- lesson) and the reader's position stays in enrollments.current_lesson_id, so
-- nothing that already reads those tables changes meaning.
--
-- A new table rather than new columns: the app's init_db calls create_all on
-- every boot, which creates missing tables and never alters existing ones, so
-- this table arrives with the code that uses it. New columns on lesson_progress
-- would not, and the code would 500 until someone remembered to run SQL.

CREATE TABLE IF NOT EXISTS lesson_work (
    id         SERIAL PRIMARY KEY,
    user_id    INTEGER NOT NULL REFERENCES users(id)   ON DELETE CASCADE,
    lesson_id  INTEGER NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
    code       TEXT NOT NULL DEFAULT '',
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_lesson_work UNIQUE (user_id, lesson_id)
);

CREATE INDEX IF NOT EXISTS ix_lesson_work_user_id
    ON lesson_work (user_id);
