# Session Notes: Express — Session 3

**Date**: 2026-09-08

---

## 1. Concepts Reviewed

- **Supertest's ephemeral-port mechanism** — wraps `app` with `http.createServer(app)` and listens on an OS-assigned port (`0`), tearing it down after; no `app.listen(3000)` needed in test code, no port conflicts across parallel test files.
- **App/server split for testability** — separate `app.js` (builds and exports the bare Express `app`, no side effects) from a thin `server.js` (imports `app`, calls `.listen()`). Without this, importing the app for a test would bind a real port every time.
  - *Example*: `server.js` becomes just `import app from "./app.js"; app.listen(config.port, ...);`
- **Vitest over Jest for an ESM project** — `"type": "module"` in `package.json` means Jest needs `--experimental-vm-modules` + extra config for ESM; Vitest supports it natively with zero config.
- **`.env.test` needed for a fail-fast config loader** — if `config/environment.js` loads `.env.${NODE_ENV}` and validates with `zod`, and the test runner sets `NODE_ENV=test`, a missing `.env.test` file means every test run would `process.exit(1)` before any test even runs.
- **Config-wiring bug: flat vs. nested config properties** — `config.jwtSecret` referenced a property that doesn't exist (`config` only has `config.auth.jwtSecret`); the bug was silently masked because `JWTUtils`'s constructor has a default parameter (`secret = process.env.JWT_SECRET`) that kicked in whenever `undefined` was passed.
  - *Example*: `new JWTUtils(config.jwtSecret, ...)` → `config.jwtSecret` is `undefined` → default param silently reads `process.env.JWT_SECRET` directly instead, bypassing the config module entirely.
- **Getting a valid token inside a test** — call `POST /login` via Supertest itself and reuse the returned token, rather than constructing one directly with `JWTUtils` — exercises the real login flow, not just an assumption about token internals.
  - *Example*: `beforeAll(async () => { const r = await request(app).post("/login").send({...}); token = r.body.token; });`
- **Weak vs. strong test assertions** — asserting the *absence* of an unrelated field (`not.toHaveProperty("token")`) passes even on an unrelated bug; assert the *actual* expected shape instead (`toHaveProperty("error", "UnauthorizedError")`), tied to what the real error-handler middleware sends.
- **401 vs. 403 for a bad/invalid token** — an invalid, malformed, or expired token means identity verification never succeeded at all → 401 (`UnauthorizedError`), same bucket as "no token." 403 (`ForbiddenError`) is reserved for a *successfully authenticated* identity that isn't permitted to do the specific thing (e.g., non-owner editing someone else's resource). The status name "Forbidden" is a red herring — 403 is about permission, not "badness" of the credential.
- **Forcing an unreachable error path via mocking** — `vi.spyOn(dependency, "method").mockImplementation(() => { throw ... })` forces a generic/unexpected error at test time without touching real app code; a plain sync Express handler (no `asyncHandler`) still reaches centralized error middleware because Express's router auto-catches a synchronous throw.
  - *Example*: `vi.spyOn(eventStore, "getAll").mockImplementation(() => { throw new Error("boom"); }); ... spy.mockRestore();`

---

## 2. Warm-Up: Questions & Answers

- **Q**: Why does URL-path versioning (vs. header or query-param) work well for a public API — what's the precise reasoning?
  **A**: Side-by-side version coexistence lets third-party clients migrate to a new version on their own timeline. *(Fully correct and precise, unprompted — Session 2 needed a nudge to get here; now confirmed resolved cold.)*
- **Q**: What's the CSRF/XSS trade-off flip between session cookies and JWTs?
  **A**: A session cookie is auto-attached by the browser to every request (CSRF-exposed) but XSS-safe if `httpOnly`; a JWT sent via header must be manually attached by JS (CSRF-safe) but has to live somewhere JS-readable like `localStorage` (XSS-exposed). *(Fully correct in both directions, unprompted — Session 2 only got the cookie/XSS half; now confirmed resolved cold.)*

---

## 3. Practical Exercise

- **Prompt**: Add automated tests for the Week 2 checkpoint app (`sandbox/Express.js/week-2/checkpoint/`), including diagnosing why the app's current structure would block testability.
- **Approach / Solution**: Diagnosed unprompted that the existing `server.js` (building `app` and calling `app.listen()` unconditionally in one file) would bind a real port the instant a test file imported it, and proposed the standard fix — split into `app.js` (bare exported app) and a thin `server.js` (`.listen()` only); performed the actual file split. Chose Vitest over Jest for native ESM support, installed `vitest` + `supertest`, added `.env.test`, wired `npm test`. Wrote and ran real Supertest integration tests: `POST /login` happy path; `POST /events` with no/garbage auth (both 401, assertions strengthened from a weak `not.toHaveProperty` check to the real error-handler shape once pointed out); `POST /events` with valid auth but a missing field (422); a self-driven `PUT /events/:id` 403 test using a second logged-in user to exercise `checkOwnership`, with a `beforeAll` fetching both users' real tokens via `/login`; and a mocked-dependency test (`vi.spyOn(eventStore, "getAll")` throwing) forcing the generic `errorHandler` fallback branch, correctly reasoning that Express's router auto-catches a synchronous throw even without `asyncHandler`. Along the way, found and self-fixed a real config-wiring bug in `app.js` (`config.jwtSecret`/`config.jwtExpiresIn` referencing flat properties that don't exist — they're nested under `config.auth.*` — masked by a same-named default parameter in `JWTUtils` silently falling back to `process.env.JWT_SECRET`). All 8 tests passing by the end, verified via actual `vitest run` output. Separately, the 401-vs-403 distinction for an invalid/malformed token was asked again as a recall check and did **not** resolve on a nudge this time — reasoned from the status code's name ("forbidden") rather than the authentication-state rule, and needed the full explanation given directly; logged as a genuine recurrence (see Flagged for Recheck).
- **Complexity**: not explicitly analyzed this session.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section, if any — link back with [progress.md](../../../study-plans/Express/progress.md))*

- **401-vs-403-for-a-bad-token is a genuine recurrence, not resolved** — self-corrected in Session 2 after one nudge, but today's cold retest failed a *second* nudge attempt too before landing on a full direct explanation. Needs real spaced repetition — re-test cold again in Session 4+, don't assume it's fixed just because it resolved same-exchange today.
- Minor: initial instinct on new auth-guard tests was to assert what a response *doesn't* have rather than what it *should* have — resolved same-exchange, worth a light watch only.
- See [progress.md](../../../study-plans/Express/progress.md) Session 3 for full detail.
