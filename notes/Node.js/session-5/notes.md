# Session Notes: Node.js — Session 5

**Date**: 2026-08-29

---

## 1. Concepts Reviewed

- **`.pipe()`'s hidden responsibilities** — beyond convenience, it watches `res.write()`'s boolean return value for backpressure (same mechanism as a manual `SlowWritable` demo) and handles stream cleanup/error propagation; `stream.pipeline()` is the fully-correct upgrade for multi-stream error/destroy propagation.
  - *(no example — mechanism recap, see Session 3/4 notes for the backpressure demo)*
- **URL routing without a framework — wrong tools ruled out** — `req.path` doesn't exist on `IncomingMessage` (only `req.url`, the raw string including the query string); `path.parse()` is a filesystem-path parser, not a URL parser (mishandles anything with a literal dot, e.g. `/todos/3.5`, and doesn't strip query strings).
  - *Example*: `new URL(req.url, 'http://localhost').pathname` correctly returns `/todos/3.5` for a request to `/todos/3.5?x=1`, while `path.parse('/todos/3.5').name` incorrectly returns `'3'`.
- **Body-to-JSON accumulation** — collect the request body from the `req` Readable stream via `'data'`/`'end'` events, then `JSON.parse` once fully received; always add an `'error'` handler.
  - *Example*: `let body = ''; req.on('data', c => body += c); req.on('end', () => { const data = JSON.parse(body); }); req.on('error', err => ...);`
- **HTTP spec forbids a body on `204`/`304`/`1xx` responses** — Node's `http` module internally special-cases those status codes (a "no body allowed" flag on `OutgoingMessage`) and silently discards anything passed to `.end(chunk)`.
  - *Example*: `res.writeHead(204); res.end(JSON.stringify({ok:true}));` — the JSON body is silently dropped; `curl -i` shows no `Content-Length` and an empty body.
- **Building a minimal REST API over raw `http`** — routing via `req.method` + path-segment splitting, `Number.isNaN` for numeric ID validation, explicit 404 fallback for unmatched routes, and `try`/`catch` around `JSON.parse` for malformed bodies.
  - *(no example — see `sandbox/Node.js/week-3/server.js`)*

---

## 2. Warm-Up: Questions & Answers

- **Q**: Does `__dirname`'s absolute-path guarantee change depending on where the process was launched from?
  **A**: No — it's always absolute and fixed to the file's location regardless of launch directory. *(nailed cold, no hints, with an unprompted mention that invocation location doesn't matter)*
- **Q**: What does manually doing `req.on('data', chunk => res.write(chunk))` fail to handle that `.pipe()` handles automatically?
  **A**: Backpressure and stream cleanup/error propagation; refined further — `.pipe()` watches `res.write()`'s boolean return value (same mechanism as the `SlowWritable` demo), and `stream.pipeline()` is the correct upgrade for two-way error/destroy propagation across multiple streams. *(nailed cold, no hints, then refined with additional precision)*

---

## 3. Practical Exercise

- **Prompt**: Build a minimal REST API using only the raw `http` module — `GET /todos`, `GET /todos/:id`, `POST /todos`, `DELETE /todos/:id` — in `sandbox/Node.js/week-3/server.js`.
- **Approach / Solution**: During planning, initially proposed `req.path` (doesn't exist on `IncomingMessage`) and `path.parse()` (wrong tool — mishandles a literal dot, doesn't strip query strings) for route/param extraction; corrected via guided questions to the `URL` class. Built the API independently with a solid first-pass structure (routing via method + path-segment splitting, `Number.isNaN` id validation, 404-on-not-found, `try`/`catch` JSON-parse error handling) — chose manual `req.url.split("?")` splitting over the `URL` class discussed in planning, a valid simpler alternative for this scope (no query-param usage needed). Live-tested against spec and found 4 issues, 3 self-fixed instantly: `POST /todos` returned `200` instead of spec's `201`; the catch-all fallback for unmatched routes/methods returned `200`+"Hello World" instead of a real `404`; dead code (unused `queryParams`, missing `req.on('error', ...)`) cleaned up/added. The fourth needed one explanation: `DELETE`'s `204` response silently dropped its JSON body — root-caused to Node's `http` module internally special-casing `204`/`304`/`1xx` as bodyless per HTTP spec (RFC 9110), discarding whatever `.end(chunk)` is given. All 4 fixes re-verified live via `curl`.
- **Complexity**: not explicitly analyzed this session.

---

## Flagged for Recheck
[progress.md](../../../study-plans/Node.js/progress.md)

- Nothing flagged for dedicated recheck — both corrections this session (routing-class choice, 204-body mechanism) resolved within the same exchange.
