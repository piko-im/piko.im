import os
import sys
from pathlib import Path

# Focus mode parks most of the app for learners. The suite tests the app's
# real surface, so it runs with the gate off; tests/server/test_focus_mode.py
# turns it back on to test the gate itself.
os.environ.setdefault("FOCUS_MODE", "off")

ROOT = Path(__file__).resolve().parents[1]

for path in (ROOT, ROOT / "cli"):
    if str(path) not in sys.path:
        sys.path.insert(0, str(path))
