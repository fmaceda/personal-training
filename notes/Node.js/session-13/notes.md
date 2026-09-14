# Session Notes: Node.js — Session 13

**Date**: 2026-09-03

---

## 1. Concepts Reviewed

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

## 2. Warm-Up: Questions & Answers

- **Q**: Recall — why specifically does the intermediate checkpoint (not just the final check) catch the burst-timing bug from Session 12's debounce test suite?
  **A**: A final-state check alone can't distinguish a buggy vs. correct implementation when both end up having fired exactly once — only the intermediate checkpoint catches the buggy version firing early with stale (first call's) arguments. *(needed a guided walkthrough to pinpoint the precise "why" — first answer named "timer was cleared" without explaining why the intermediate check specifically catches it)*
- **Q**: Recall — why does `readFile.mockRejectedValue({ code: "ENOENT" })` work even though it's a plain object, not a real `Error`?
  **A**: Because the code only ever checks `err.code`, never `instanceof Error`. *(nailed cold, no hints)*

---

## 3. Practical Exercise

- **Prompt**: 6-question timed mock interview, interviewer-style (question → answer → live follow-up pressure): partial-failure handling across concurrent external API calls; JWT immediate-revocation (storage/perf, then bulk invalidation); committing `.env` to a "private" repo; NoSQL injection via MongoDB query-level password comparison; event-loop-blocking diagnosis on a live process.
- **Approach / Solution**:
  - Q1 (partial failure): proposed `Promise.allSettled`; pressed on the actual HTTP response shape when one call rejects, self-corrected immediately from one blanket rule to classifying each dependency as optional/degradable (`200`, field nulled) vs. required (`500`, don't return a fake-valid response).
  - Q2 (JWT): proposed a token blacklist for a specific compromised token (refined to a shared store like Redis, not process-local, for horizontal scaling) and a `token_version` field on the user's DB record for bulk invalidation — both landed correctly.
  - Q3 (`.env` leak, pressure-tested from a different angle): surfaced a genuine gap — initially conflated a leaked signing secret with Q2's blacklist pattern, corrected directly to rotating the signing secret itself, which invalidates every issued token at once. Also sharpened via guided questions to the general principle that access control only limits future access (not a `git clone` that already happened), and named per-secret remediation (rotate creds/keys, rewrite git history).
  - Q4 (NoSQL injection): sharpened via one guided nudge to the precise mechanism (`express.json()` parses `password: {"$ne": null}` into a real query operator, matching any non-null password); correctly proposed the fix (validate `password` is a string before querying) unprompted.
  - Q5 (event-loop-blocking diagnosis pipeline): `monitorEventLoopDelay()` to detect → `--inspect` + Chrome DevTools to pinpoint → `worker_threads` to fix — answered fully cold, confirming Session 10's material retained interview-ready.
- **Complexity**: not applicable.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section — link back with [progress.md](../../../study-plans/Node.js/progress.md))*

- **JWT signing-secret rotation vs. token blacklist** — newly corrected this session (initially conflated the two). Worth a fresh, differently-worded scenario next time to confirm it generalizes rather than being tied to this specific `.env`-leak framing.
- Node.js plan is now complete apart from the self-paced OWASP Node.js security cheat sheet reading.
