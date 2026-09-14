# Session Notes: Node.js — Session 7

**Date**: 2026-08-30

---

## 1. Concepts Reviewed

- **Middleware-ordering principle generalizes** — cheap/rejecting checks before expensive processing extends beyond auth/logging: a rate limiter and a request-body-size cap are both cheap, header-only checks and belong before `express.json()` too (OWASP API4:2023 groups rate-limiting/size-limits as resource-consumption controls, independent of identity).
  - *Example*: `app.use(logging); app.use(rateLimiter); app.use(bodySizeCap); app.use(auth); app.use(express.json());`
- **Rate-limiting algorithm survey** — sliding-window-log (precise, high memory/CPU cost), fixed-window counter, weighted sliding-window counter, and **token bucket** (bucket capacity = tunable burst allowance, lazy on-demand refill, no background timer).
  - *(no example — conceptual survey; see token-bucket implementation notes below)*
- **Token bucket design order matters** — must refill (based on elapsed time) *before* checking/consuming a token, and the refill amount must be capped at bucket capacity, not unbounded.
  - *Example*: `tokens = Math.min(capacity, tokens + elapsedSeconds * refillRate); if (tokens >= 1) { tokens--; allow(); } else { reject(); }`
- **Correctness over premature optimization: `O(1)` claim vs. actual lookup** — a per-client lookup via `Array.find()` is actually `O(N)`; switching to a keyed structure (`Map`) fixes both the complexity and a security issue below.
  - *Example*: `clients.find(c => c.id === clientId)` is `O(N)`; `clientsMap.get(clientId)` is `O(1)`.
- **Prototype-pollution risk from attacker-controlled object keys (CWE-1321)** — using a plain object keyed by an untrusted `clientId` risks `__proto__`-style pollution; a `Map` sidesteps this entirely.
  - *Example*: `clients[clientId] = data` is risky if `clientId` can be `"__proto__"`; `clientsMap.set(clientId, data)` is not.
- **Testing without relying on real wall-clock time** — mocking `Date.now()` (monkey-patch or dependency injection) is needed to actually exercise a time-based refill path; a tight-burst test alone never triggers it.
  - *Example*: `const realNow = Date.now; Date.now = () => fakeTime; /* ...test... */ Date.now = realNow;`
- **Timestamp-reset starvation bug** — resetting the refill timestamp to "now" on *every* call (including rejections) means a client retrying frequently never accumulates enough elapsed time to earn a token back; fix: only update the timestamp on the allow-branch.
  - *Example*: a client polling every 100ms with a 1-token/12s refill rate would never see `lastRefillTimestamp` advance far enough if it's reset on every rejected call too.
- **`Retry-After` formula (dimensional analysis)** — invert the rate (`1 / refillRate` = seconds-per-token), multiply by tokens needed, subtract time already elapsed since the anchor; don't mix a raw timestamp with a rate directly.
  - *Example*: `refillRate = 5/60` tokens/sec → seconds-per-token = `60/5 = 12`; `Retry-After = Math.ceil((1 - tokensAvailable) * 12 - elapsedSinceLastRefill)`.
- **Native ESM does no extension inference** — unlike `require`, a relative ESM import needs its explicit file extension.
  - *Example*: `import { isAllowed } from "./rate-limiter-middleware"` crashes with `ERR_MODULE_NOT_FOUND`; needs `"./rate-limiter-middleware.js"`.

---

## 2. Warm-Up: Questions & Answers

- **Q**: Fresh scenario — where would a rate limiter and a request-body-size cap belong relative to logging/auth/`express.json()`?
  **A**: Logging first (always runs), then the rate limiter and body-size cap (swapped ahead of auth per OWASP API4:2023, which groups rate-limiting/size-limits as resource-consumption controls independent of identity), then auth, then `express.json()`. *(nailed cold on the core principle, generalizing Session 6's rule to a new scenario; one ordering nuance refined via labeled OWASP guidance — confirms Session 6's flagged gap is resolved)*
- **Q**: Recall — what's the actual consequence of an unguarded async error in an Express 4 handler: does the request just hang, or something worse?
  **A**: The whole process crashes, not just a hang. *(nailed cold, no hints)*

---

## 3. Practical Exercise

- **Prompt**: Build a rate limiter, `isAllowed(clientId)`, for an API (interviewer-style spec; single-instance in-memory storage assumed acceptable). Full UMPIRE cycle.
- **Approach / Solution**: **Understand** — chose the "N requests per T-second window" model over a min-interval/cooldown model; scoped response shape (`429` + `Retry-After`) and per-route config as a future extension, not built. **Match** — chose token bucket for burst tolerance and lazy on-demand refill, after a genuine gap on the broader algorithm survey (fixed-window, weighted sliding-window, token bucket beyond sliding-window-log) was explained directly. **Plan** — two design bugs self-corrected via guided tracing before coding: refill must happen before consuming a token, and the refill amount must be capped at capacity. **Implement** — built `isAllowed(clientId)` in `sandbox/Node.js/week-3/rate-limiter/rate-limiter-middleware.js`; self-caught a `min`/`Math.min` typo by running the code. **Review** — found the `O(1)` design claim didn't match the actual `Array.find` lookup (`O(N)`); switched `CLIENTS` from an array to a `Map`, which also closed a prototype-pollution risk (CWE-1321/OWASP) from a plain object keyed by attacker-controlled `clientId`. Testing only a tight burst never exercised the refill path — mocking `Date.now()` surfaced a real starvation bug (resetting `lastRefillTimestamp` on every call, including rejections, meant a frequently-polling client never accumulated enough elapsed time), fixed by updating the timestamp only on the allow-branch. The `Retry-After` formula needed two corrections for unit/dimensional mismatches before landing on "invert the rate." Wired into Express as global middleware keyed on `req.ip`; a missing `.js` extension on a relative ESM import crashed the server (`ERR_MODULE_NOT_FOUND`), fixed immediately. **Evaluate**: end-to-end verified — 5×`200` then `429`+`Retry-After: 12`, matching the design (`REFILL_RATE = 5/60`).
- **Complexity**: client lookup improved from `O(N)` (`Array.find`) to `O(1)` (`Map`) during review; no other complexity figure stated for `isAllowed` overall.

---

## Flagged for Recheck
[progress.md](../../../study-plans/Node.js/progress.md)

- Dimensional analysis on derived formulas (rate ↔ time conversions) — needed direct explanation after two wrong attempts; worth a fresh scenario with a different rate-based calculation.
- Timestamp-reset starvation bug and fix are solid (self-diagnosed) — no recheck needed, but keep the "test the code path you didn't just burst-test" instinct in mind for the remaining builds.
- Algorithm survey gap (fixed-window, weighted sliding-window, token bucket) — now applied correctly once informed; low priority to re-drill.

Week 3 remaining: 2 of 3 timed builds (debounced file watcher, in-memory cache with eviction), System Design Checklist skim, rapid-fire drill.
