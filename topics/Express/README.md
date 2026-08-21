# Express

Notes and resources for Express interview preparation — the canonical Express plan for this repo. This is the deep-dive, framework-specific treatment; the [MEAN Stack plan](../../study-plans/mean-stack/plan.md) points here for its Express week rather than duplicating this material. Node.js runtime fundamentals (event loop, async patterns, streams, module system) live in the [Node.js plan](../../study-plans/Node.js/plan.md) — this plan assumes that ground and focuses on what Express adds on top of it.

## Subtopics
- Routing: route params, route-level vs. app-level routers, route matching order
- Middleware: the middleware chain execution model, `next()`, error-handling middleware signature, built-in vs. third-party vs. custom middleware
- REST API design conventions: resource naming, HTTP verbs/status codes, pagination, versioning
- Request validation (e.g. `zod`/`joi`) and centralized error handling
- Authentication/authorization patterns in Express (session-based, JWT, middleware-based route guards)
- Configuration & environment management (env vars, config per environment)
- Testing Express apps (Jest/Mocha + Supertest)
- Performance & production concerns (compression, security headers/`helmet`, rate limiting, clustering with Node's cluster module)
- Express vs. alternative frameworks (Fastify, Koa, NestJS) at a level appropriate for interview discussion

## Related Memory Files
- [Complexity Analysis](../../memory/concepts/complexity-analysis.md)
- [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md)
- *(add Express-specific concepts/patterns to `memory/` as they're identified — e.g., middleware-ordering mental model, REST status-code decision checklist)*

## Related Study Plans
- [Express plan](../../study-plans/Express/plan.md) — the active, canonical plan for this topic
- [Node.js](../../study-plans/Node.js/plan.md) — runtime fundamentals this plan builds on rather than re-teaching
- [MongoDB](../../study-plans/MongoDB/plan.md) — commonly paired backend data layer
- [MEAN Stack](../../study-plans/mean-stack/plan.md) — its Express week points to this plan instead of duplicating content

## Notes
*(Add topic notes here or create subtopic files)*
