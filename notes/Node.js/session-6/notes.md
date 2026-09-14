# Session Notes: Node.js — Session 6

**Date**: 2026-08-29

---

## 1. Concepts Reviewed

- **Bodyless status codes, exact set** — `204`, `304`, and all `1xx` codes — a `301` is *not* one of them (one overshoot corrected this session).
  - *(see Session 5 notes for the mechanism)*
- **`app.use()` / `next()` mechanics** — `next()` advances the middleware chain; an omitted `next()` hangs the request forever with no timeout (same "nothing yields" shape as a busy-wait bug, one level up the stack); `next(err)` jumps straight to error-handling middleware, skipping all remaining regular middleware.
  - *Example*: `app.use((req, res, next) => { console.log('hit'); }); ` with no `next()` call — the request hangs indefinitely.
- **Error-handling middleware signature** — the 4-arg signature `(err, req, res, next)` is what tells Express to treat it as an error handler; reached via `next(err)` or a *synchronous* thrown error.
  - *Example*: `app.use((err, req, res, next) => { res.status(500).json({ error: err.message }); });`
- **Sync throw is auto-caught; async rejection is not (Express 4)** — Express 4 wraps the handler *call* in `try`/`catch`, which can't catch a promise rejection because calling an `async` function never throws synchronously by spec; an unguarded rejection becomes an unhandled rejection that **crashes the entire process** under Node's modern default (Express 5 auto-forwards rejected promises).
  - *Example*: `app.get('/x', async (req, res) => { throw new Error('boom'); });` in Express 4 crashes the whole server; the fix is `app.get('/x', async (req, res, next) => { try { throw new Error('boom'); } catch (e) { next(e); } });`
- **Middleware ordering determines what a request can even reach** — `express.json()`'s internal `next(err)` on a parse failure skips every remaining *regular* (3-arg) middleware registered after it, including logging and auth.
  - *Example*: registering `[express.json(), logging, auth]` means a malformed-JSON request never hits the logger or the auth check at all — it jumps straight to the error handler.
- **Correct order: logging → auth → `express.json()`** — cheap/rejecting checks go before expensive or risky processing; logging always runs (hooks `res.on('finish')`, costs nothing extra), auth is cheap and rejects before body-parsing risk.
  - *Example*: `app.use(loggingMiddleware); app.use(authMiddleware); app.use(express.json());`

---

## 2. Warm-Up: Questions & Answers

- **Q**: What is the exact set of status codes where Node's `http` module strips the response body?
  **A**: `204`, `304`, and all `1xx` codes. *(one overshoot: initially also named `301` as bodyless — corrected; the underlying mechanism, an RFC-mandated internal flag, was already correct)*
- **Q**: Why is `path.parse()` the wrong tool for extracting a route param from a URL like `/todos/3.5`?
  **A**: It's a filesystem-path parser, not a URL parser — it splits on the last dot as a file extension, mangling `/todos/3.5`. *(nailed cold, no hints)*

---

## 3. Practical Exercise

- **Prompt**: Rebuild the same raw-`http` `/todos` REST API in Express 4, with request-logging middleware, an auth-stub middleware, manual `POST` validation, and error-handling middleware; then deliberately demonstrate that an unguarded async error in a handler is not automatically caught.
- **Approach / Solution**: Rebuilt the 4 endpoints via `app.get/post/delete` + `:todoId` params (regex `/^\d+$/` id validation, an improvement over the raw-`http` build's `Number.isNaN` check), plus a request-logging middleware (`res.on('finish')`, timestamp/method/path/status/elapsed ms), an `X-Api-Key` auth stub (401 missing / 403 invalid), manual title validation on `POST`, and two chained error-handling middleware (JSON-parse-error → normalized 400, generic fallback → 500). Live-testing surfaced two real bugs, both traced to `express.json()`, logging, and auth being registered in that order: a malformed-JSON request never appeared in the access log (`express.json()`'s `next(err)` skips remaining regular middleware, including the logger); and a malformed-JSON POST with no API key still returned `400` instead of `401` for the same reason. The correct order (logging → auth → `express.json()`) was given directly as labeled OWASP-informed guidance (OWASP Logging Cheat Sheet, OWASP REST Security Cheat Sheet) since this was a design-reasoning gap rather than something self-derived; fixed by the user and re-verified live (malformed JSON + no key now correctly returns `401`, all three test requests appear in the log). Separately, converted a handler to `async` with an unguarded `throw` and live-tested it — the entire server process crashed (worse than the initially-assumed "it just hangs"), confirming Express 4's `try`/`catch`-around-the-call pattern structurally cannot catch a promise rejection. Added a dedicated regression-test route with `try`/`catch` + `next(err)`, re-verified: clean `500` response with the process staying alive afterward.
- **Complexity**: not applicable.

---

## Flagged for Recheck
[progress.md](../../../study-plans/Node.js/progress.md)

- The general middleware-ordering principle ("cheap/security checks before expensive or risky input processing") — needed direct explanation rather than self-derivation; worth a fresh scenario (e.g. where would rate-limiting or a request-size cap belong?).
- Crash-vs-hang distinction for unhandled async errors — confirmed solid, no dedicated recheck needed.
