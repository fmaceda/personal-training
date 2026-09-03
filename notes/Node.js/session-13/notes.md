# Session Notes: Node.js — Session 13

**Date**: 2026-09-03

---

## Topics Reviewed

- **Partial-failure handling for concurrent async calls isn't one blanket rule** — the choice between `Promise.all`/`allSettled` *and* the response status code both depend on classifying each dependency as optional/degradable vs. required.
  - *Example*: 3 concurrent API calls, one fails. If it's supplementary data → `200` with that field `null`ed out. If it's a required gate (e.g. payment verification) → `500`, don't pretend the response is valid.
- **JWT immediate revocation — two different problems, two different fixes**:
  - **A specific compromised token** → maintain a blacklist (shared store like Redis, not process-local — a horizontally-scaled instance wouldn't see another instance's local cache), TTL'd to the token's own remaining validity so it self-cleans.
  - **All of a user's tokens at once** → store a `token_version` on the user's DB record, embed it in the JWT payload at issuance, compare on every request; mismatch = reject, and bump the DB version to invalidate everything issued before now.
  - **The signing secret itself leaks** → neither of the above works — an attacker can forge a validly-signed token for *any* user, with no specific token to blacklist. Fix: rotate the signing secret itself, which invalidates every currently-issued token in one move.
- **"It's a private repo" doesn't limit past exposure** — repo access control only stops *future* access; it can't undo a `git clone` someone (or something — CI logs, a fork, a bot) already ran before access was revoked.
  - *Example*: committing `.env` with DB creds/JWT secret/API key → rotate all three regardless of "private," and rewrite git history (`git filter-repo`/BFG + force-push) since deleting the file in a new commit leaves it recoverable from history.
- **NoSQL operator injection** — `express.json()` parses the body into real JS values, so a query field expected to be a string can instead be sent as an object containing a MongoDB operator.
  - *Example*: `User.findOne({ username, password: req.body.password })` with `password` sent as `{"$ne": null}` becomes "match any non-null password" — bypasses auth with no real credentials. Fix: validate both `username`/`password` are strings before querying (plus `express-mongo-sanitize` as defense-in-depth, and ideally never compare passwords at the DB-query level at all — `findOne({ username })` + `bcrypt.compare()` in app code instead).
- **Event-loop-blocking diagnosis pipeline** (confirmed retained from Week 4's own material) — `perf_hooks.monitorEventLoopDelay()` to detect/confirm lag, `--inspect` + Chrome DevTools CPU profiler to pinpoint the exact blocking function, `worker_threads` to offload it once found. *(procedural — no code example needed)*
- **A final end-state check can't distinguish two implementations that end up in the same state by different paths** — only an intermediate checkpoint, taken while their timelines still diverge, catches the difference.
  - *Example*: a debounce bug that never resets its timer still fires exactly once by the end (same as correct code) — just early, with stale arguments from the first call. A check only at the end sees "1 call" either way; a checkpoint partway through catches the early, stale-argument fire.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section — link back with [progress.md](../../../study-plans/Node.js/progress.md))*

- **JWT signing-secret rotation vs. token blacklist** — newly corrected this session (initially conflated the two). Worth a fresh, differently-worded scenario next time to confirm it generalizes rather than being tied to this specific `.env`-leak framing.
- Node.js plan is now complete apart from the self-paced OWASP Node.js security cheat sheet reading.
