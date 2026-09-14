# Session Notes: Express — Session 7

**Date**: 2026-09-10

---

## 1. Concepts Reviewed

- **Fastify: schema-compiled validation + serialization** — request/response schemas are declared in the route config itself and compiled once at startup (via `ajv` for validation, `fast-json-stringify` for the response), not applied as a bolted-on middleware like `zod` in Express
  - *Example*:
    ```js
    fastify.post('/events', {
      schema: {
        body: { type: 'object', required: ['title'], properties: { title: { type: 'string' } } },
        response: { 201: { type: 'object', properties: { id: { type: 'string' } } } }
      }
    }, async (request, reply) => { /* ... */ });
    ```

- **Koa: the "onion model" (`async (ctx, next) => { ...; await next(); ...; }`)** — code before `await next()` runs on the way *down* through the middleware stack to the route handler; code after it runs on the way *back up*, in reverse registration order — and both sides can still mutate the response, because nothing is actually sent to the client until the whole stack finishes unwinding
  - *Example*:
    ```js
    app.use(async (ctx, next) => {
      const start = Date.now();
      await next();                            // down, then back up here
      ctx.set('X-Response-Time', `${Date.now() - start}ms`); // response not sent yet
    });
    ```
  - Also gives `try { await next() } catch (err) { ... }` — catching a downstream throw directly, which Express's plain-callback `next()` can't do (Express needs a separate 4-arg error-handling middleware for this)

- **NestJS: Angular-style architecture on top of Express/Fastify** — decorators (`@Controller`, `@Injectable`, `@Module`), a DI container, enforced structure; trades Express's total freedom for team-wide consistency at enterprise scale *(no example — architectural/procedural concept)*

- **Framework choice for a startup MVP** — Express wins specifically because request/response shapes are still changing early on, so Fastify's upfront schema commitment is friction rather than a benefit, and Koa's onion-model power solves problems an MVP doesn't have yet; Express's ecosystem maturity (existing answers/middleware for almost anything) also matters disproportionately when shipping fast *(no example — reasoning/trade-off concept)*

- **Router-level middleware for "auth on every route but one"** — mounting `authenticateToken` via `router.use(...)` on a dedicated `express.Router()` applies it to every route on that router in one line, instead of repeating it per-route
  - *Example*:
    ```js
    const tasksRouter = express.Router();
    tasksRouter.use(authenticateToken); // every /tasks/* route requires auth
    app.use("/tasks", tasksRouter);      // /login stays outside this router, unauthenticated
    ```

- **Never trust a client-supplied field for an authorization decision** — an "owner"/"creator" field must always be derived from the authenticated identity (`req.user.email`) server-side, never taken from the request body — even if the types matched, a client-supplied owner field lets any authenticated user impersonate ownership of a resource
  - *Example*: `const createdBy = req.user.email;` (server-derived) instead of `const { createdBy } = req.body;` (client-supplied and spoofable)

- **A design bug can surface identically to an implementation bug — only live testing tells them apart** — this session's `createdBy`-as-number field was specified during design narration, not introduced while coding, but it only became visible as a failing test (`PUT` by the real owner returning 403 instead of 200) *(no example — process/methodology concept)*

---

## 2. Warm-Up: Questions & Answers

- **Q**: Does Node's `cluster` module scale an app *vertically*, or is that the wrong framing?
  **A**: Wrong framing — clustering leverages all the CPU cores already on the machine to execute tasks concurrently; it doesn't make a single node "bigger." *(Answered cleanly and unprompted, with no vertical-scaling language recurring — Session 6's nudged item is now genuinely resolved cold.)*
- **Q**: Should `cluster.schedulingPolicy = SCHED_RR` be set unconditionally, or only gated to Windows?
  **A**: Unconditionally — it's unnecessary to gate it, since setting `schedulingPolicy` explicitly has no cost at all (Linux already defaults to `SCHED_RR`), and it fixes the Windows default. *(Answered fully correctly and precisely, unprompted — Session 6's nudged item is now genuinely resolved cold.)*

---

## 3. Practical Exercise

- **Prompt**: Timed practical checkpoint — build a task-tracker API (full CRUD, creator-only update/delete, no public access at all) from design through implementation, in `sandbox/Express.js/week-3/checkpoint/`, scaffolded from Week 2's reusable infra (`errorHandler`, `validateBody`, `createAuthMiddleware`, `checkOwnership`, `JWTUtils`, `userStore`, the `server.js` cluster wrapper — all reused unmodified).
- **Approach / Solution**: Design was narrated cold, with no hints — all 5 routes with correct status codes (`200/201/204/401/403/404/422`, including the not-strictly-required `GET /tasks/:id`); `taskSchema` field constraints (title required/max 50, description optional/max 500, status enum defaulting to `todo`); correct middleware-chain ordering, including router-level `authenticateToken` applied to every `/tasks` route except `/login`, and `checkOwnership` placed before `validateBody` on `PUT` specifically because ownership must be confirmed before validating the new data; reused Week 2's 4 error classes unchanged. A real design-phase bug surfaced: the design specified `createdBy` as a required *number* in `taskSchema`, inconsistent with the app's actual email-based identity model. Built literally as specified, then live-verified via the Supertest suite (8 tests): 7 passed, 1 failed — `PUT` as the actual creator returned 403 instead of 200. Self-diagnosed the direct cause cold, first try, from the failing test output alone: `checkOwnership` compares `createdBy` to `req.user.email` (a string), but `taskSchema` required `createdBy` as a number. A deeper issue was then self-diagnosed after one guiding question ("what could a malicious client do with this, even if the types matched") — that `createdBy` was being taken from client-supplied body as ground truth for resource ownership at all, a trust-boundary violation letting any authenticated user impersonate/claim ownership. Self-applied the fix matching Week 2's `eventStore` precedent: removed `createdBy` from `taskSchema` entirely and derived it from `req.user.email` server-side in both `POST` and `PUT` handlers. Updated the test suite's request bodies to match (stopped sending `createdBy` from the client) and reran — all 8 tests passing after the fix, verified via real `vitest run` output both before and after.
  Separately, a Socratic framework-comparison discussion (Fastify/Koa/NestJS vs. Express, plus a 2-minute startup-MVP teach-back) preceded the checkpoint — this was conceptual/Q&A, not a hands-on build, and is captured under Concepts Reviewed above rather than here.
- **Complexity**: not explicitly analyzed this session.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section)*

- Koa's onion-model mechanism (`await next()` running code both before and after downstream completes) needed the heaviest guidance of any new topic this session — worth a cold, unhinted re-check in a future mock interview. See [progress.md](../../../study-plans/express/progress.md).
- The "never trust client input for an authorization decision" principle (this session's real finding) is flagged as a strong candidate for `memory/patterns/` — general security-adjacent design principle, not Express-specific, reusable for MongoDB/MEAN-integration auth work later.
