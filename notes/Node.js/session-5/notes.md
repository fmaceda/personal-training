# Session Notes: Node.js — Session 5

**Date**: 2026-08-29

---

## Topics Reviewed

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

## Flagged for Recheck
[progress.md](../../../study-plans/Node.js/progress.md)

- Nothing flagged for dedicated recheck — both corrections this session (routing-class choice, 204-body mechanism) resolved within the same exchange.
