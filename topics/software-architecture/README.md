# Software Architecture

## What is this topic?
How the code and services of a system are structured, and why. It covers quality attributes, coupling and cohesion, architecture styles, service boundaries, and how decisions get recorded and defended. Styles are studied side by side, because the skill being built is choosing between them for a given scenario.

## What interviews test
- **Trade-off reasoning**: naming the quality attributes that matter for a scenario and what a choice gives up to serve them.
- **Styles inside one deployable**: layered, hexagonal, and clean architecture, and what the dependency rule actually forbids.
- **Splitting a system**: modular monolith vs. microservices, bounded contexts, data ownership per service, and migrating with a strangler fig.
- **Asynchronous styles**: event-driven architecture, CQRS, event sourcing, where serverless fits, and what each costs in consistency and debugging.
- **Decision communication**: defending a choice under pushback, stating what would change it, and writing it down as an architecture decision record (ADR).

## Relation to other topics
- [System Design](../../study-plans/system-design/plan.md) owns scaling, the data layer under load, sagas, the outbox pattern, circuit breakers, and observability. This topic links to that material instead of re-teaching it.
- [Cloud Computing](../../study-plans/cloud-computing/plan.md), [AWS](../../study-plans/AWS/plan.md), and [Azure](../../study-plans/Azure/plan.md) own provider services and Well-Architected reviews.
- Framework structure stays with its own plan, such as [Nest.js](../../study-plans/Nest.js/plan.md) and [Angular](../../study-plans/Angular/plan.md).
- Shared references: [`oop-principles`](../../memory/concepts/oop-principles.md) for SOLID, and [`system-design-checklist`](../../memory/patterns/system-design-checklist.md) for the design interview framework.

## Style reference pages
Each style gets one short page in this folder as it is studied: what it is, the mechanism that makes it work, what it costs, and when to choose it. Anything used across topics goes in `memory/patterns/` and is registered in `memory/index.md`.
