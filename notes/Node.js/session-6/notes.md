# Session Notes: Node.js — Session 6

**Date**: 2026-08-29

---

## Topics Reviewed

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

## Flagged for Recheck
[progress.md](../../../study-plans/Node.js/progress.md)

- The general middleware-ordering principle ("cheap/security checks before expensive or risky input processing") — needed direct explanation rather than self-derivation; worth a fresh scenario (e.g. where would rate-limiting or a request-size cap belong?).
- Crash-vs-hang distinction for unhandled async errors — confirmed solid, no dedicated recheck needed.
