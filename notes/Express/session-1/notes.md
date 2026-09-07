# Session Notes: Express — Session 1

**Date**: 2026-09-06

---

## Topics Reviewed

- **Async rejection ≠ auto-caught by Express 4** — an unhandled rejection/throw inside an `async` route handler does not reach the error middleware on its own; needs explicit forwarding.
  - *Example*: `try { await db.findOrder(id) } catch (err) { next(err); }` — the `next(err)` is the required piece, not just the `try/catch`.
- **`res` as a writable stream** — lets you `.pipe()`/`.write()` chunked output instead of buffering a full payload in memory, and respects backpressure.
  - *Example*: `dbCursor.pipe(res)` or `fs.createReadStream(file).pipe(res)` for a large export, instead of building the whole response in memory first.
- **Route matching order** — Express matches routes top-to-bottom, first match wins; a `:param` route registered before a static route will silently swallow requests meant for the static one.
  - *Example*: `/orders/:id` before `/orders/summary` means `GET /orders/summary` hits `:id` with `req.params.id === "summary"`. Fix: register static routes before dynamic ones.
- **`Router()` mount-path stripping** — `app.use('/api/orders', router)` strips the matched `/api/orders` prefix before the sub-router matches; the router only ever sees the remainder, not the full path.
  - *Example*: request `/api/orders/123` → router sees `/123` → matches `router.get('/:id', ...)`.
- **`next()` never called** — the middleware function itself finishes executing fine; it's the *request* that hangs (chain dead-ends, client waits/times out) — not an infinite loop.
- **`next()` called twice** — re-invokes downstream handler(s) again; if a response was already sent, the second `res.send()`/`res.json()` throws `ERR_HTTP_HEADERS_SENT` ("Cannot set headers after they are sent to the client").
- **Error-middleware identification: `fn.length` arity check** — Express checks `Function.prototype.length` (declared param count); `fn.length === 4` → treated as error middleware. This is why the unused `next` param must still be declared even though it's not called.
  - *Example*: `function errorHandler(err, req, res, next) {...}` (arity 4, correct) vs. accidentally dropping `next` → arity 3 → registered as *regular* middleware, and `err` silently receives the real `req` object instead.
- **Full middleware chain trace** — execution order follows registration order (logger → body-parser → auth stub → route handler); error middleware only runs when something calls `next(err)` — either Express itself (e.g. malformed JSON in `express.json()`) or explicit code.
- **`asyncHandler` wrapper pattern** — `const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);` avoids repeating try/catch in every async route handler.
  - *Example*: `app.get('/orders/:id', asyncHandler(async (req, res) => { ... }));`
- **Why `asyncHandler` reliably catches errors** — an `async` function never throws synchronously to its caller; any `throw` inside one (before or after an `await`) always becomes a rejected promise instead, which `.catch(next)` reliably intercepts.
- **Middleware-chain complexity** — `router.stack` is a flat array checked top-to-bottom (no trie/tree lookup); a request's match cost is O(position in stack). Nested `Router()` instances prune an entire unrelated sub-router's stack in one mount-path check, giving a practical (not asymptotic) performance win as an app scales to many routes.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section)*

- Directionally-correct-but-imprecise first-pass answers (router mount-path mechanics, `res`-as-stream rationale, `next()`-doubled elaboration, `asyncHandler` reliability) — cross-session recurring pattern, still resolving within one nudge each time. See [progress.md](../../../study-plans/Express/progress.md).
- `fn.length` arity mechanism for error middleware — new syntax detail, landed cleanly once taught; watch for retention in the Week 3 practical checkpoint.
