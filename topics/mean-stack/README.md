# MEAN Stack

Notes and resources for MEAN stack (MongoDB, Express, Angular, Node.js) interview preparation.

## Subtopics
- **MongoDB**: document modeling, schema design trade-offs, indexing, aggregation pipeline, transactions — see the dedicated [MongoDB topic](../MongoDB/README.md)/[plan](../../study-plans/MongoDB/plan.md)
- **Express**: routing, middleware chain, error handling, REST API design — see the dedicated [Express topic](../Express/README.md)/[plan](../../study-plans/Express/plan.md)
- **Angular**: components, modules, services & DI, RxJS/observables, change detection, routing, forms — see the dedicated [Angular topic](../Angular/README.md)/[plan](../../study-plans/Angular/plan.md)
- **Node.js**: event loop, async patterns (callbacks/promises/async-await), streams, npm ecosystem
- Full-stack integration: connecting Angular front end to Express/Node API, auth flow (JWT/sessions), CORS
- Testing across the stack (unit + integration)
- Deployment considerations (env config, build pipeline)

## Related Memory Files
- [Complexity Analysis](../../memory/concepts/complexity-analysis.md)
- [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md)
- [OOP Principles](../../memory/concepts/oop-principles.md) — relevant to Angular (components/services as classes, DI as inversion of control)
- *(add MEAN-specific concepts/patterns to `memory/` as they're identified — see the plan's Week 5 tasks for candidates: embedding vs. referencing checklist, RxJS operator pitfalls, change-detection debugging, JWT vs. session trade-offs, CORS mental model)*

## Related Study Plans
- [MEAN Stack plan](../../study-plans/mean-stack/plan.md) — the active plan for this topic; now a thin **full-stack integration layer** only (auth flow, CORS, cross-stack testing, deployment) — Node.js, Express, MongoDB, and Angular depth all live in their own dedicated plans below
- [Node.js plan](../../study-plans/Node.js/plan.md) — runtime fundamentals (event loop, async, streams) the Express plan builds on
- [Express plan](../../study-plans/Express/plan.md) — canonical, deep-dive Express plan; the MEAN plan points here instead of duplicating Express content
- [MongoDB plan](../../study-plans/MongoDB/plan.md) — canonical, deep-dive MongoDB plan; the MEAN plan points here instead of duplicating MongoDB content
- [Angular plan](../../study-plans/Angular/plan.md) — canonical, deep-dive Angular plan; the MEAN plan points here instead of duplicating Angular content
- [React](../../study-plans/React/plan.md) *(useful contrast/comparison to Angular)*
- [databases](../../study-plans/databases/plan.md) *(general relational/distributed theory; the MongoDB plan applies these ideas to MongoDB specifically)*

## Notes

### Cross-plan session structure (set 2026-08-21)
Sessions across the four prerequisite plans + this integration plan are **project-driven**: all of it builds one shared app (the same "notes"/"tasks"-style CRUD example already referenced in the Express, MongoDB, and MEAN plans), at ~8-12 hrs/week. Log each session in the specific plan's own `progress.md` (per CLAUDE.md convention) — this table is just the cross-plan checkpoint tracker.

| Phase | Plan weeks covered | What gets built | Status |
|---|---|---|---|
| 1. Backend Foundations | [Node.js](../../study-plans/Node.js/plan.md) W1-4 | Runtime fundamentals → first crude server (W3's practical build) for the shared app | Not started |
| 2. Real API + Data Layer (interleaved with Phase 3's first half) | [Express](../../study-plans/Express/plan.md) W1-3, [MongoDB](../../study-plans/MongoDB/plan.md) W1-4 | Proper Express REST API (routing, validation, auth patterns, tests) wired to a real MongoDB schema for the app | Not started |
| 3. Frontend Track | [Angular](../../study-plans/Angular/plan.md) W1-6 | Angular UI for the app — W1-3 built against mocked data *while Phase 2 is still in progress*; W4-6 (routing, signals/performance, testing) done once Phase 2's real API exists, then rewired to call it | Not started |
| 4. Full-Stack Integration | [MEAN Stack](../../study-plans/mean-stack/plan.md) W1-2 | Auth (JWT/session) + CORS wiring, cross-stack tests, deployment, timed full-stack mock build | Not started |

Interleaving Phase 2 and the first half of Phase 3 doesn't shorten total study time (same total hours either way) — it just means a visible working app shows up in stages instead of only at the very end. Rough total: ~171 hrs of content across all 5 plans ÷ 8-12 hrs/week ≈ 17-18 weeks end to end.
