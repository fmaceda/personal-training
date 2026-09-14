# Session Notes: Express — Session 2

**Date**: 2026-09-08

---

## 1. Concepts Reviewed

- **Resource nesting depth rule** — nest a path under a parent (`/users/:userId/tasks`) only when the child's identity or query is parent-scoped; stay flat (`/tasks/:taskId`) when the ID is already globally unique.
  - *Example*: `/tasks/:taskId` is fine for a globally-unique task ID; if task IDs were per-user integers instead, `/users/:userId/tasks/:taskId` would be required to disambiguate.
- **400 vs. 422** — 400 means the request couldn't even be parsed (malformed JSON, bad `Content-Type`); 422 means it parsed fine but fails validation (missing field, wrong type).
  - *Example*: broken JSON body → 400. Valid JSON but missing a required `title` field → 422.
- **Offset vs. cursor pagination** — offset (`?page=&limit=`) scans-and-discards on every request, slower and unstable under concurrent writes as depth grows; cursor (`?cursor=&limit=`) seeks via an index from a marker, flat performance at any depth, but no jump-to-arbitrary-page.
  - *Example*: infinite-scroll feed → cursor-based (only ever "load more," never "go to page 47").
- **API versioning trade-offs** — URL path (visible/discoverable, lets old and new versions run side-by-side so clients migrate on their own schedule) vs. header (clean URLs, but easy to forget and silently get a default) vs. query param (easy to add, but semantically mixed with filtering params).
  - *Example*: public third-party API → URL path (`/api/v1/...`), so `v1` and `v2` coexist indefinitely.
- **Validation middleware factory** — a function that takes a schema and returns Express middleware; uses `safeParse` (not `.parse()`) so a validation failure is a normal return value, not a thrown exception.
  - *Example*: `function validateBody(schema) { return (req, res, next) => { const r = schema.safeParse(req.body); if (!r.success) return next(new ValidationError(r.error.issues)); req.body = r.data; next(); }; }`
- **Centralized error handling with typed error classes** — custom `Error` subclasses (`ValidationError`, `NotFoundError`) carry a `statusCode`; middleware calls `next(err)` instead of formatting its own response, and one `errorHandler` normalizes all shapes.
  - *Example*: `if (err instanceof NotFoundError) return res.status(err.statusCode).json({ error: err.name, message: err.message });`
- **`instanceof` vs. `err.name` check** — `instanceof` verifies the actual prototype chain; a plain object could fake a matching `.name` string but would fail `instanceof`.
- **Session-based auth** — login creates a server-side session record (memory/Redis/DB) keyed by a random ID; the cookie is just an opaque pointer to it. Three key cookie flags: `httpOnly` (JS can't read it — XSS mitigation), `secure` (HTTPS only), `sameSite` (CSRF mitigation).
  - *Example*: `req.session.userId = user.id;` then later requests check `req.session.userId` — no data in the cookie itself.
- **Session revocation** — instant, because the server-side store is the source of truth; "log out everywhere" means deleting every session record tied to that user, not just one.
- **JWT-based auth** — stateless: `jwt.sign({ userId, role }, secret, { expiresIn })` on login, `jwt.verify(token, secret)` on each request via `Authorization: Bearer <token>` — no server-side lookup needed to trust the claims.
- **JWT revocation** — harder than sessions since nothing is stored server-side by default: a **blacklist/denylist** revokes one specific compromised token; a **`tokenVersion`** field on the user record (checked against the token's embedded version) mass-revokes all of a user's tokens at once (e.g., after a password reset).
- **Session vs. JWT trade-off table** — the CSRF/XSS split is the one to remember: a cookie is auto-attached by the browser to every request (CSRF-exposed, but XSS-safe if `httpOnly`), while a JWT sent via header must be manually attached by JS (CSRF-safe, but has to live somewhere JS-readable like `localStorage`, so XSS-exposed).
- **`requireAuth` vs. `requireRole(role)`** — `requireAuth` is a plain middleware (just checks `req.user` exists); `requireRole` must be a factory (takes `role`, returns middleware) since the required role differs per route. 403 (not 401) when authenticated but not permitted.
  - *Example*: `function requireRole(role) { return (req, res, next) => { if (req.user.role !== role) return res.status(403).json({error:'Forbidden'}); next(); }; }`
- **`requireAuth`'s real purpose** — looks redundant when it always follows a mandatory `verifyJWT`, but earns its place alongside an *optional*-auth variant of `verifyJWT` (attaches `req.user` if a token is present, doesn't fail if not) — decouples "how we identify a caller" from "does this route require identification."
- **`dotenv` mechanism** — merges `.env` key/value pairs into `process.env` at startup, without overwriting variables already set in the real environment.
- **Committed `.env` failure mode** — the secret is in git history permanently even after later deleting the file; the actual fix is rotating the leaked secret, not just removing it from the repo.
- **Hands-on config module (built, not just discussed)** — `NODE_ENV`-driven `.env.<env>` file selection, a `zod` schema validating/coercing every required var, `process.exit(1)` with a full missing-field breakdown on failure (not `throw` — this runs at startup, not inside a request).
  - *Example*: `const env = process.env.NODE_ENV || 'development'; dotenv.config({ path: path.resolve(__dirname, `./.env.${env}`) });` then `envSchema.safeParse(process.env)` before assembling the exported config.
- **Plain config object ≠ automatic type safety/crash prevention** — merely assembling `{ db: { host: process.env.DB_HOST } }` doesn't validate anything; a missing var is silently `undefined` until something fails later, far from the real cause. Real fail-fast validation (a required-fields check, or better, a `zod` schema) has to be added explicitly.
- **Missing repo-wide `.gitignore`** — this repo had none at all; added a scoped one (`.env`/`.env.*` ignored, `.env.example` excepted via `!`, `node_modules/`) inside the sandbox practice folder rather than at the repo root, a deliberate "this simulates a standalone project" scoping choice.
- **Week 2 checkpoint (built end-to-end, no hints)** — event-RSVP API with auth-gated create/RSVP and a creator-only ownership guard on update/delete; full route/status-code/validation/error-handling design correct on the first pass.
  - *Example*: `checkOwnership(store, name)` middleware — `if (item.createdBy !== req.user.email) return next(new ForbiddenError(...))` — layered as `authenticateToken → checkOwnership → validateBody → handler`.
- **The "`return new Error()` instead of `return next(new Error())`" bug** — a silent, *hang*-not-crash failure: nothing throws, nothing logs, the request just never gets a response. Found 3x in one file (login handler + 2 branches of the auth middleware) via live-request timeouts, not by reading the code.
  - *Example*: `if (!token) { return new AuthorizationError(...); }` — looks plausible, does nothing. Fix: `return next(new AuthorizationError(...));`
- **Centralized error handler must branch on every custom error type** — a `ForbiddenError` with no matching `instanceof` branch still gets the *right status code* (via `err.statusCode || 500`) but the *wrong body* (`"InternalError"` instead of the real name/message), and gets wrongly `console.error`'d as if it were an unexpected crash.
- **401 vs. 403 for a bad token** — a malformed/invalid JWT means the caller never authenticated at all, so it's `401` (`UnauthorizedError`), the same bucket as "missing token" and "expired token" — not `403` (`ForbiddenError`, which is for an authenticated caller who isn't permitted).
- **ESM resolution gotchas hit while getting the checkpoint to actually boot** — an extensionless `import { x } from "./config"` throws `ERR_UNSUPPORTED_DIR_IMPORT` under ESM (no automatic directory-index resolution like CommonJS's `require`); a file with no `export default` throws a load-time `SyntaxError` the moment something tries to default-import it.

---

## 2. Warm-Up: Questions & Answers

- **Q**: How does `Router()` mount-path stripping actually work when you mount with `app.use('/api/orders', router)` — is the mount path concatenated onto the router's paths, or something else?
  **A**: The matched mount path is stripped before the sub-router matches; the router only ever sees the remaining path, not the full original path. *(Answered fully correctly and unprompted this time — Session 1 had stated this backwards, as "concatenation.")*
- **Q**: What's the consequence of calling `next()` twice in the same middleware?
  **A**: Downstream handler(s) get re-invoked a second time; if a response was already sent, the second `res.send()`/`res.json()` throws `ERR_HTTP_HEADERS_SENT`. *(Answered fully correctly and unprompted.)*

---

## 3. Practical Exercise

- **Prompt**: Build the config/secrets task for real (not just discuss it) in `sandbox/Node.js/week-4/config-env/` — a `NODE_ENV`-driven config loader with fail-fast validation.
  **Approach / Solution**: Used `dotenv`'s `path` option to select `.env.<env>` per `NODE_ENV`, then a `zod` schema (self-derived by reusing the day's request-validation pattern) to validate/coerce every required var, calling `process.exit(1)` with a full breakdown of all missing fields on failure — reasoned that `process.exit` (not `throw`) is correct because this runs at startup, not inside a request. First draft over-claimed "type safety"/"crash prevention" from a plain config object before real validation was added. One self-introduced, self-fixed bug: dropped the `const env = ...` declaration when refactoring to the `zod` version, causing a would-be `ReferenceError` (first misdiagnosed as a path issue, then correctly identified). Also added a scoped `.gitignore` inside the sandbox folder, since none existed anywhere in the repo. Verified end-to-end by actually running the script in PowerShell: happy path loaded `.env.development` and coerced types correctly; the fail-fast path under `NODE_ENV=test` (no `.env.test` file) correctly reported all 5 missing required fields before exiting with code 1.
  **Complexity**: not explicitly analyzed this session.

- **Prompt**: Week 2 timed checkpoint — build an event-RSVP API end-to-end from a fresh verbal spec (create/RSVP for any authenticated user; update/delete restricted to the event's creator specifically; public unauthenticated browsing), with no hints given during the build.
  **Approach / Solution**: Built in `sandbox/Express.js/week-2/checkpoint/`. Correctly generalized the nesting rule (`/events/:id/rsvps`), all status codes (`200/201/204/401/403/404/422`), and the full validation + centralized-error-handling stack from earlier in the session. The checkpoint's actual novel test — a two-layer auth guard, `authenticateToken` (JWT verify) followed by a new, self-designed `checkOwnership` middleware comparing the resource's `createdBy` against `req.user` — was layered correctly (auth → ownership → validation). Verified live against a full request matrix (both test users' JWTs, every success/failure path), not just by reading the code. Found and self-fixed, across two review passes: 3 instances of `return new SomeError(...)` instead of `return next(new SomeError(...))` in `/login` and `createAuthMiddleware.js` (silently hung requests rather than responding); a missing `errorHandler.js` branch for `ForbiddenError`/`UnauthorizedError` (right status code via `err.statusCode || 500`, but wrong body and wrongly logged as a server error); and one precision correction (an invalid/malformed token had been mapped to 403 instead of 401), self-applied once the day's 401-vs-403 rule was pointed back to. Also surfaced and fixed, while getting the server to boot: an extensionless import failing under ESM (`ERR_UNSUPPORTED_DIR_IMPORT`) and a missing `export default` causing a load-time `SyntaxError`. Full final verification matrix (14 live requests spanning both test users) passed on every axis.
  **Complexity**: not explicitly analyzed this session.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section, if any — link back with [progress.md](../../../study-plans/Express/progress.md))*

- Directionally-correct-but-imprecise pattern continued this session: versioning "why URL path" reasoning, and the session/JWT CSRF-vs-XSS flip (got half — cookie XSS-safety — but missed the JWT CSRF-safety flip side until shown).
- New variant of the same pattern: a plausible-but-backwards answer on why `requireAuth` earns its place separately from `verifyJWT` — corrected directly rather than resolving via a nudge.
- Route-guard middleware (`requireRole` factory) needed a fully scaffolded walkthrough, unlike the other new-syntax topics this session (`zod`, sessions, JWT) which landed with lighter guidance — worth a lower-scaffolding retry in Week 3's practical checkpoint.
- See [progress.md](../../../study-plans/Express/progress.md) Session 2 for full detail.
