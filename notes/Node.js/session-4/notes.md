# Session Notes: Node.js — Session 4

**Date**: 2026-08-28

---

## 1. Concepts Reviewed

- **`__dirname` vs. `process.cwd()`** — `__dirname` is an *absolute* path fixed to the file's location (CommonJS-only; ESM needs `import.meta.url` + `fileURLToPath`); `process.cwd()` is the launching directory and can change via `process.chdir()`.
  - *Example*: `fs.readFile('./config.json')` resolves against `process.cwd()` (wherever the process was launched from), not the script's location — `path.join(__dirname, 'config.json')` is the portable fix.
- **`path.join` vs. `path.resolve`** — both normalize `.`/`..` segments; `join` just glues and normalizes without forcing an absolute result, while `resolve` processes right-to-left and always returns an absolute path (prepending `process.cwd()` if nothing else is absolute).
  - *Example*: `path.join('foo', 'bar/../baz')` → `foo/baz`; `path.resolve('foo', 'bar/../baz')` → `/current/working/dir/foo/baz`.
- **`path.extname` / `path.parse`** — `extname` returns only from the *last* dot to the end (doesn't understand compound extensions like `.tar.gz` — only ever returns `.gz`).
  - *Example*: `path.extname('archive.tar.gz')` → `'.gz'`, not `'.tar.gz'`.
- **Raw `http` vs. framework abstractions** — raw `http` leaves routing, body parsing, middleware chaining, and error-handling middleware fully manual; frameworks like Express/Fastify add those plus static files, cookies/sessions, and content negotiation.
  - *(no example — comparative/conceptual)*
- **`req`/`res` as stream types** — `req` (`http.IncomingMessage`) is Readable (you read incoming data from it); `res` (`http.ServerResponse`) is Writable (you write the response to it).
  - *Example*: `req.on('data', chunk => ...)` reads; `res.write(chunk)` / `res.end()` writes.
- **Streaming a large file response (`pipe` vs. buffering)** — `fs.createReadStream(path).pipe(res)` avoids loading the whole file into memory and automatically handles backpressure, unlike `fs.readFile()` + `res.end(buffer)`; the rate-mismatch problem it solves applies even to a *single* slow client, not just concurrent load.
  - *Example*: `fs.createReadStream('bigfile.mp4').pipe(res);` vs. `fs.readFile('bigfile.mp4', (err, buf) => res.end(buf));` — the second loads the entire file into memory before sending anything.

---

## 2. Warm-Up: Questions & Answers

- **Q**: New scenario — a nested subpath not covered by a parent `exports` entry. Is it accessible via `require`/`import`?
  **A**: No — Node's `exports` field is a strict allowlist; correctly named the fix (an explicit entry or a wildcard pattern). *(nailed cold, no hints — confirms Session 3's "permissive-interpretation" slip is resolved, not just recalled for the one prior example)*
- **Q**: General takeaway — where should `.on()` live relative to a loop that calls `.emit()`?
  **A**: Move `.on()` outside the loop so it only runs once. *(nailed cold, no hints)*

---

## 3. Practical Exercise

This session was primarily conceptual/Socratic review and small live-verified predictions, not a distinct hands-on build. The closest thing to a coding exercise was predicting `path.join`/`path.resolve` output for given inputs and verifying against a live `node` run:

- **Prompt**: Predict the output of `path.resolve('foo', 'bar/../baz')` and `path.join('foo', 'bar/../baz')`.
- **Approach / Solution**: First pass correctly predicted `resolve`'s right-to-left/absolute-path behavior conceptually, but used the wrong `cwd` base and left the `../` unresolved; also assumed `join` was pure string concatenation (missed that it normalizes `.`/`..` segments). Second attempt after a guided nudge: `resolve` fully correct (`/home/fmaceda/project/foo/baz`); `join` reasoning correct (`bar/../baz` → `baz`) but added a spurious leading `./` not present in Node's actual output — verified live (`foo\baz` on this Windows shell, i.e. `foo/baz` POSIX-equivalent, no `./` prefix).
- **Complexity**: not applicable.

---

## Flagged for Recheck
[progress.md](../../../study-plans/Node.js/progress.md)

- Nothing new flagged — the `__dirname`/`path.join` slips each resolved within the same exchange (1 guided nudge), not full-explanation-required gaps. Week 2 fully closed out.
