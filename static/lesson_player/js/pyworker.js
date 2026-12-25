// Python runs here, off the main thread, so a long loop never freezes the page.
// Pyodide is loaded from jsDelivr; the version is pinned in one place.

const PYODIDE_VERSION = '0.27.7';
const CDN = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

const RUNNER = `
import builtins, contextlib, io, json, sys, traceback

def _fallen_normalize(text):
    lines = [line.rstrip() for line in str(text).replace("\\r\\n", "\\n").split("\\n")]
    while lines and lines[-1] == "":
        lines.pop()
    return "\\n".join(lines)

def _fallen_traceback():
    kept = []
    for line in traceback.format_exc().splitlines():
        if '"<exec>"' in line or "'<exec>'" in line:
            continue
        kept.append(line)
    return "\\n".join(kept).strip()

def _fallen_check(check, ns, stdout, index):
    kind = check.get("kind")
    name = check.get("name") or ("Check " + str(index + 1))

    if kind == "python":
        buffer = io.StringIO()
        try:
            with contextlib.redirect_stdout(buffer):
                exec(compile(check.get("code", ""), "<check>", "exec"), ns)
            return {"name": name, "pass": True, "message": "", "output": buffer.getvalue()}
        except AssertionError as error:
            message = str(error).strip() or "assertion failed"
            return {"name": name, "pass": False, "message": message, "output": buffer.getvalue()}
        except BaseException:
            return {"name": name, "pass": False, "message": _fallen_traceback(), "output": buffer.getvalue()}

    if kind == "output_contains":
        expected = str(check.get("value", ""))
        ok = expected in stdout
        message = "" if ok else ("output never printed: " + expected)
        return {"name": name, "pass": ok, "message": message, "output": ""}

    if kind == "output_equals":
        expected = str(check.get("value", ""))
        ok = _fallen_normalize(stdout) == _fallen_normalize(expected)
        message = ""
        if not ok:
            message = "expected:\\n" + _fallen_normalize(expected) + "\\ngot:\\n" + _fallen_normalize(stdout)
        return {"name": name, "pass": ok, "message": message, "output": ""}

    return {"name": name, "pass": False, "message": "unknown check kind: " + str(kind), "output": ""}

def _fallen_run(payload_json):
    payload = json.loads(payload_json)
    code = payload.get("code", "")
    stdin_lines = payload.get("stdin") or []
    checks = payload.get("checks") or []
    mode = payload.get("mode", "run")

    ns = {"__name__": "__main__", "__builtins__": builtins}
    cursor = {"i": 0}

    def _input(prompt=""):
        if prompt:
            sys.stdout.write(str(prompt))
        if cursor["i"] >= len(stdin_lines):
            raise EOFError("This lesson has no more typed input. Add the lines it needs to the lesson's stdin field.")
        value = stdin_lines[cursor["i"]]
        cursor["i"] += 1
        return value

    ns["input"] = _input

    buffer = io.StringIO()
    error = None
    try:
        with contextlib.redirect_stdout(buffer):
            exec(compile(code, "<your code>", "exec"), ns)
    except SystemExit:
        pass
    except BaseException:
        error = _fallen_traceback()

    stdout = buffer.getvalue()
    results = []
    if mode == "submit":
        for index, check in enumerate(checks):
            results.append(_fallen_check(check, ns, stdout, index))

    return json.dumps({"stdout": stdout, "error": error, "checks": results})
`;

let pyodide = null;

const post = (message) => self.postMessage(message);

self.onmessage = async (event) => {
  const message = event.data || {};
  if (message.type === 'boot') {
    await boot();
    return;
  }
  if (message.type === 'exec') {
    execute(message);
  }
};

async function boot() {
  try {
    importScripts(CDN + 'pyodide.js');
    pyodide = await loadPyodide({ indexURL: CDN });
    pyodide.runPython(RUNNER);
    post({ type: 'ready', version: PYODIDE_VERSION });
  } catch (error) {
    post({
      type: 'fatal',
      message: 'Could not start Python: ' + (error && error.message ? error.message : String(error)),
    });
  }
}

function execute({ id, code, stdin, checks, mode }) {
  if (!pyodide) {
    post({ type: 'result', id, stdout: '', error: 'Python is not loaded yet.', checks: [] });
    return;
  }
  try {
    pyodide.globals.set(
      '_fallen_payload',
      JSON.stringify({ code, stdin: stdin || [], checks: checks || [], mode: mode || 'run' })
    );
    const raw = pyodide.runPython('_fallen_run(_fallen_payload)');
    const parsed = JSON.parse(raw);
    post({
      type: 'result',
      id,
      stdout: parsed.stdout || '',
      error: parsed.error || null,
      checks: parsed.checks || [],
    });
  } catch (error) {
    post({
      type: 'result',
      id,
      stdout: '',
      error: error && error.message ? error.message : String(error),
      checks: [],
    });
  }
}
