# Progress Log: Express

---

## Session Log

### [2026-09-06] Session 1
**Duration**: ~1 session (Week 1: Routing & the Middleware Chain)
**Covered**:
- Warm-up (Node.js prerequisite bridge): why an async route handler's rejection doesn't auto-reach Express 4 error middleware (needs explicit `try/catch` + `next(err)`); why `res` being a writable stream matters in practice (`.pipe()`/`.write()` large payloads without buffering the whole thing in memory, respecting backpressure)
- Route matching order: first-match-wins, static routes must be registered before `:param` routes or the param route silently swallows the static one
- `express.Router()` composition: mounting with `app.use('/prefix', router)` strips the matched prefix from the path before the sub-router matches the remainder (not "concatenation" — the router only ever sees the leftover path)
- Middleware signature model: what happens when `next()` is never called (request hangs, the middleware function itself completes fine — it's the *chain* that dead-ends) vs. called twice (downstream handlers re-invoked, second `res.send()` throws `ERR_HTTP_HEADERS_SENT`)
- Error-handling middleware mechanics: Express distinguishes it via `fn.length === 4` (the JS `Function.prototype.length` arity check, not param names/types) — why the unused `next` param must still be declared, and why omitting it silently misroutes `req`/`res`/`next` into the wrong positions
- Full middleware chain trace exercise (logger → body-parser → auth stub → route handler → error handler) — correct execution order and correct identification of what actually triggers a jump to error middleware (`next(err)`, whether from Express itself or explicit code)
- Async error forwarding: the `asyncHandler` wrapper pattern (`Promise.resolve(fn(req,res,next)).catch(next)`) and *why* it's reliable — an `async` function never throws synchronously to its caller; a `throw` anywhere inside one (before or after `await`) always becomes a rejected promise, which `.catch(next)` reliably intercepts
- Middleware-chain complexity: `router.stack` is a flat array checked top-to-bottom (no trie/tree lookup), so a request's match cost is O(position in stack); nested `Router()` instances mitigate this in practice by pruning an entire unrelated sub-router's stack in one mount-path check

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Route-order ambiguity (`/orders/:id` vs. `/orders/summary`) | Easy | ✅ | Correctly diagnosed the collision and the fix; needed one nudge to generalize the rule (static before dynamic) rather than just fixing the one instance |
| Router mount-path mechanics | Easy | ✅ | Initially described it backwards ("mount path concatenated onto router paths"); corrected to "prefix stripped, router sees the remainder" on one nudge |
| `next()` omitted / called twice | Easy | ✅ | Omitted case landed after one nudge (chain dead-ends vs. "runs forever"); doubled-call case was directionally right but over-elaborated with a speculative, incorrect claim about error middleware double-handling — simplified back to the clean mechanism |
| Error-middleware arity (`fn.length`) | Easy | ⚠️ | Correctly reasoned that unused params must still be declared, but didn't know the underlying mechanism (`fn.length`) unprompted — genuinely new syntax detail, not a misconception |
| Full chain trace + error-trigger explanation | Easy | ✅ | Fully correct and complete, unprompted |
| `asyncHandler` wrapper + why it's reliable | Easy | ✅ | Correct implementation from an IDE selection; needed one nudge to state the precise guarantee (async throw → always a rejected promise, never a sync throw) rather than a circular "promises have `.catch`" answer |

**Self-rating** (1–5): 4
**Key takeaway**: The middleware chain is really one mechanism viewed from a few angles — registration order determines both route matching *and* execution order *and* what "reaching" error middleware means; `fn.length` (arity) is the one purely mechanical rule holding the error-handling special case together, not anything semantic about the function.
**To revisit**: The "directionally correct, imprecise on first pass" pattern flagged across the Node.js plan continued here (4 instances this session — router mount mechanics, `res`-as-stream rationale, `next()`-doubled elaboration, `asyncHandler` reliability) — still resolving within one nudge each time, consistent with the established pattern, not new. See tracker's Active Weak Areas.

---

*(Copy the session block above for each new session)*

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | | [x] (2026-09-06 — checkpoint met: correctly predicted execution order and explained error-routing behavior across an unfamiliar multi-middleware chain) |
| Week 2 complete | | [ ] |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| 2026-09-06 | Warm-up 2/2 (one nudge each) + Week 1 walkthrough, mostly unprompted | Directionally-correct-but-imprecise first-pass pattern (see progress log); `fn.length` arity mechanism was new syntax, not a misconception |
