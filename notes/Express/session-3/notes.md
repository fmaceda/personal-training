# Session Notes: Express — Session 3

**Date**: 2026-09-08

---

## Topics Reviewed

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

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section, if any — link back with [progress.md](../../../study-plans/Express/progress.md))*

- **401-vs-403-for-a-bad-token is a genuine recurrence, not resolved** — self-corrected in Session 2 after one nudge, but today's cold retest failed a *second* nudge attempt too before landing on a full direct explanation. Needs real spaced repetition — re-test cold again in Session 4+, don't assume it's fixed just because it resolved same-exchange today.
- Minor: initial instinct on new auth-guard tests was to assert what a response *doesn't* have rather than what it *should* have — resolved same-exchange, worth a light watch only.
- See [progress.md](../../../study-plans/Express/progress.md) Session 3 for full detail.
