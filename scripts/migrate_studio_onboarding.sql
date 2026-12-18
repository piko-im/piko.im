-- The plan onboarding (server/onboarding/studio.py).
--
-- No backfill on purpose: every account that exists when this runs has not
-- seen the flow, so it is shown to them once on their next sign-in and then
-- never again. To grandfather existing accounts instead, run:
--   UPDATE users SET studio_onboarded_at = now() WHERE studio_onboarded_at IS NULL;

ALTER TABLE users ADD COLUMN IF NOT EXISTS studio_onboarded_at timestamptz;
ALTER TABLE users ADD COLUMN IF NOT EXISTS studio_plan jsonb;
