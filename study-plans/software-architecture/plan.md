# Study Plan: Software Architecture

**Created**: 2026-11-10  
**Target completion**: TBD (no deadline)  
**Current level** (1–5): 1  
**Hours/week available**: 3–5  
**Target role/company**: None yet; priorities come from `progress/job-market.md`

---

## Scope note
This plan owns how the code and services of a system are structured and how that choice is defended, as scoped in [`topics/software-architecture/README.md`](../../topics/software-architecture/README.md). Styles are studied side by side, because the skill being built is choosing between them for a given scenario. Where another plan already covers something, this plan links to it instead of re-teaching it. Express appears below only as a convenient vehicle for the labs.

| Area | This plan owns | Owned elsewhere |
|---|---|---|
| Quality attributes and decisions | Naming and ranking the attributes a scenario needs, coupling and cohesion, ADRs | Clarifying non-functional requirements in a design interview: [System Design Checklist](../../memory/patterns/system-design-checklist.md) Step 1. Well-Architected reviews: [Cloud Computing](../cloud-computing/plan.md), [AWS](../AWS/plan.md) Week 4, [Azure](../Azure/plan.md) Week 4 |
| OOP and SOLID | Applying dependency inversion at an architecture boundary | Definitions of SOLID and composition: [OOP Principles](../../memory/concepts/oop-principles.md) |
| Inside one deployable | Layered, hexagonal, and clean architecture; exactly what the dependency rule forbids | Framework structure: [Nest.js](../Nest.js/plan.md) Week 1, [Angular](../Angular/plan.md) Week 6, [React](../React/plan.md) Week 2. Routers and middleware: [Express](../Express/plan.md) Week 1 |
| Splitting a system | Modular monolith vs. microservices, bounded contexts, data ownership, strangler fig migration | Scaling, sharding, replication, the data layer under load: [System Design](../system-design/plan.md) Weeks 1–2. Sagas, two-phase commit, outbox, circuit breakers, observability: [System Design Week 4](../system-design/plan.md#week-4-classic-designs--harder-pass--api-design--messaging). Nest microservice transports: [Nest.js](../Nest.js/plan.md) Week 4 |
| Asynchronous styles | Event-driven architecture, CQRS, and event sourcing as styles: mechanism, cost, when to choose | Brokers, delivery guarantees, idempotency keys, retries: [System Design Week 4](../system-design/plan.md#week-4-classic-designs--harder-pass--api-design--messaging). Messaging services: [Cloud Computing](../cloud-computing/plan.md) Week 3, [AWS](../AWS/plan.md) Week 3, [Azure](../Azure/plan.md) Week 3 |
| Serverless | Where it fits as a style, and what it changes about a design | VM vs. container vs. serverless: [Cloud Computing](../cloud-computing/plan.md) Week 1. Lambda and Functions mechanics: [AWS](../AWS/plan.md) Week 1, [Azure](../Azure/plan.md) Week 1. Serverless API designs: Week 5 of each of those plans |

**Priorities**: [`progress/job-market.md`](../../progress/job-market.md) has no postings yet, so the depth given to each style is a best guess until `/add-offer` provides demand. Domain-driven design appears here only as bounded contexts in Week 3. Split it into its own plan only if postings call for it.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] **Quality attributes**: for a scenario, name the 2–3 attributes that matter, state each as something measurable, rank them, and say what the choice gives up.
- [ ] **Coupling and cohesion**: point at specific code, name the kind of coupling present, and predict what a given change will touch before making it.
- [ ] **ADRs**: write a decision in context / decision / consequences form, and supersede it rather than edit it when the decision changes.
- [ ] **Inside one deployable**: build layered and hexagonal versions of the same app, state how clean architecture relates to them, and classify any given import or call as allowed or forbidden by the dependency rule, separating source-code direction from runtime direction.
- [ ] **Splitting a system**: draw bounded contexts for a new domain, assign each piece of data one owner, compare a modular monolith and microservices on named costs, and lay out a strangler fig migration step by step.
- [ ] **Failure after a split**: state exactly which guarantee a single database transaction gave, what state a crash leaves behind once it is gone, and which System Design pattern addresses it.
- [ ] **Asynchronous styles (working depth)**: state the mechanism and main cost of event-driven architecture, CQRS, and event sourcing, tell them apart on a fresh flow, and say where serverless does and does not fit.
- [ ] **Deciding**: given a fresh scenario, pick a style, defend it under pushback, and name the specific change that would reverse the decision.

**Definition of "ready"**: Given a fresh scenario, cold and with no hints, I can name the quality attributes that matter, choose a style, state the exact mechanism and the costs, and state what would change the decision, in about 15 minutes per scenario. I have also passed the Week 5 cold mock. A directionally right answer without the mechanism does not count.

**What 5 weeks can honestly deliver**: roughly level 2.5 to 3 of 5, meaning credible interview trade-off reasoning backed by having felt each cost on one small app, not experience running these architectures in production. Weeks 1–3 can reach solid depth. The Week 4 styles reach working depth only: mechanism, main cost, and when to choose, with production concerns known by name. Starting from level 1, this is a full schedule for 5 weeks, so see the pacing table before committing.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — especially Dependency Inversion and Single Responsibility, which Weeks 1–2 apply at the architecture level. If you cannot state dependency inversion cold, review it before Week 2.
- [ ] [System Design Checklist](../../memory/patterns/system-design-checklist.md) — Step 1's non-functional requirements feed the quality attribute work in Week 1. Step 6's trade-off framing returns in Week 5.
- [ ] Working Express and Supertest skills, from the completed [Express](../Express/plan.md) plan — used only to build the lab app. The [HTTP App Testability Pattern](../../memory/patterns/http-app-testability-pattern.md) is reused in Week 1.
- [ ] Node.js 22.13 or later, for the built-in [`node:sqlite`](https://nodejs.org/api/sqlite.html) module the labs use. Check this before Week 1. Node may print an experimental warning, which is harmless here.

**Gap flagged: System Design is at Week 2/5.** Weeks 3–4 touch sagas, the outbox pattern, delivery guarantees, and idempotency, all of which live in its unfinished [Week 4](../system-design/plan.md#week-4-classic-designs--harder-pass--api-design--messaging). Those weeks therefore start with a short bridge task that reads only the named items at recognition level. A bridge does not complete those System Design tasks, so leave them unticked there. If System Design Week 4 is finished first, skip the bridges.

**Gap flagged: `memory/` has nothing yet on architecture.** Seed these later, once each can be explained cold, and register them in `memory/index.md`. Only topics other plans would reuse are candidates:
- `memory/patterns/architecture-decision-record.md` (System Design, Behavioral, Cloud Computing)
- `memory/patterns/dependency-rule.md` (Nest.js, Angular, Java, C#)
- `memory/patterns/service-data-ownership.md` (System Design, Databases, Nest.js)
- `memory/patterns/strangler-fig-migration.md` (System Design, Behavioral)
- `memory/concepts/coupling-and-cohesion.md` (OOP languages, System Design)

---

## Resources
Chapters are named by title because numbers shift between editions.

| Resource | Type | Priority |
|---|---|---|
| *Fundamentals of Software Architecture* — Mark Richards and Neal Ford; prefer the second edition, which adds a modular monolith chapter | Book | High |
| *Building Microservices* (2nd ed.) — Sam Newman | Book | High |
| "Hexagonal Architecture" (ports and adapters) — Alistair Cockburn | Article | High |
| [The Clean Architecture](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html) — Robert C. Martin | Article | High |
| [Documenting Architecture Decisions](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions) — Michael Nygard | Article | High |
| [Strangler Fig Application](https://martinfowler.com/bliki/StranglerFigApplication.html) and [Bounded Context](https://martinfowler.com/bliki/BoundedContext.html) — Martin Fowler | Articles | High |
| [What do you mean by "Event-Driven"?](https://martinfowler.com/articles/201701-event-driven.html), [CQRS](https://martinfowler.com/bliki/CQRS.html), and [Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html) — Martin Fowler | Articles | High |
| [Serverless Architectures](https://martinfowler.com/articles/serverless.html) — Mike Roberts | Article | High |
| [Microservices](https://martinfowler.com/articles/microservices.html) (James Lewis and Martin Fowler) and [Monolith First](https://martinfowler.com/bliki/MonolithFirst.html) (Martin Fowler) | Articles | Medium |
| *Monolith to Microservices* — Sam Newman | Book | Medium |
| [Database per Service](https://microservices.io/patterns/data/database-per-service.html) — Chris Richardson | Website | Medium |
| [ADR GitHub organization](https://adr.github.io/) — templates and tooling | Website | Medium |
| *Designing Data-Intensive Applications* — Martin Kleppmann; the stream processing material on event logs. Already a [System Design](../system-design/plan.md) resource | Book | Medium |
| *Clean Architecture* — Robert C. Martin; the book behind the article | Book | Low |
| *Software Architecture: The Hard Parts* — Ford, Richards, Sadalage, and Dehghani; for depth on splitting data after this plan | Book | Low |
| *Domain-Driven Design* — Eric Evans; only if postings call for a dedicated DDD plan | Book | Low |
| *Enterprise Integration Patterns* — Gregor Hohpe and Bobby Woolf; only if postings ask for messaging depth | Book | Low |

---

## Week-by-Week Plan

**Pacing**: this plan sits in Backlog and is meant to run beside a main plan. Every week has a core of about 3 hours, including reading, cold recall, and the checkpoint, plus optional tasks marked "cut first". Core alone is 14 h 55 min in total, and everything is 17 h 10 min. The estimates assume a first-time reader, and they are tight in places.

| Week | Everything | After cuts | Verdict |
|---|---|---|---|
| 1 | 3 h 15 | 3 h 00 | Achievable |
| 2 | 3 h 25 | 3 h 00 | **Tight at 3 h**: two refactors of the same app |
| 3 | 3 h 35 | 3 h 00 | **Tight at 3 h**: the split is the hardest lab |
| 4 | 3 h 40 | 3 h 00 | **Tight at 3 h**: four styles, working depth only |
| 5 | 3 h 15 | 2 h 55 | Achievable; the mock needs its own day |

At 4–5 h/week, do everything and use the slack for overruns. At 3 h/week, use the core only. If the core still overruns, stop at the time box and cut breadth from the list below rather than adding hours. If only never-cut items remain and the week is still over, spread that week across two. With no deadline, extending is better than rushing.

**What gets cut first, in order**: the Week 1 connascence task, the Week 4 event-driven chapter, the Week 3 data-splitting reading, the Week 5 third drill, the Week 3 strangler facade code, the Week 4 CQRS code, and the Week 2 second adapter.

**Never cut**: cold recall, the hexagonal refactor and its dependency test, the extract-and-crash lab, one ADR per week, cold checkpoints, and the final mock.

**Hands-on thread**: one small Express app in one domain, a shop's order API, refactored through the styles so the cost of each one is felt.

| Week | App state | Cost to notice |
|---|---|---|
| 1 | Tangled: everything in the route handlers | What one change touches |
| 2 | Layered, then hexagonal | Indirection paid for testability and replaceable I/O |
| 3 | Modular monolith, then inventory extracted as a service | The lost transaction, and new failure modes |
| 4 | Event-driven notification | Loss of the direct call: timing, lost events, duplicates |
| 5 | No new code | Compare the recorded costs and choose |

The app has `POST /orders`, `GET /orders/:id`, and `GET /products/:id/stock`, backed by SQLite, with a fake notifier. Placing an order checks stock, reduces it, and writes the order in one transaction. Keep the app this small. Do not add auth, validation libraries, or new features, because the Express plan already covered them and they use up time without teaching architecture.

**Rules for every week**:
- **Cold recall every week**: open each week with 10 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".
- **Checkpoints**: run them cold, at least a day after that week's last study session, with no notes, using `/quiz software-architecture` so scenarios are fresh. Use a different domain from the shop app, and do not reuse a scenario from this plan or from a lab. The exact mechanism is required: a right answer with the wrong or a vague cause fails, and needing a nudge counts as a hint. "It decouples things", "it scales better", and "it depends on the requirements" are never a pass by themselves. Log failed items in the tracker and carry them into the next week's recall.
- **Teach-back in every checkpoint**: explain the week's central mechanism aloud for 3–5 minutes as if to a junior developer, while the tutor asks "exactly how?" at each step. Same-session success does not count, so never do the teach-back on the day of the lab.
- **Check for recency bias**: before naming a style in any drill, first state why the simplest option that could work is not enough. Previous sessions show a habit of reaching for whichever design was exercised most recently, and this plan teaches a new style every week.
- **Lab fixtures**: have the session tutor generate the tangled starting app and any failure injection, with problems undisclosed. Predict before running anything.
- **The test suite is the contract**: Week 1's black-box tests must keep passing through every refactor, except where a week says what changes. Start each lab from a copy of the previous lab's end state, so the folders can be compared.
- **Where labs live**: code goes in `sandbox/software-architecture/week-<N>/<exercise>/`, and ADRs in `sandbox/software-architecture/week-<N>/adr/`, numbered continuously across weeks.
- **ADRs carry the costs**: each ADR's Consequences section records file count, lines of code, how many files one request passes through, test suite run time, and any new failure mode. Week 5 compares these numbers, so measure them rather than estimating.
- **Style pages**: one page per style at `topics/software-architecture/<style>.md`, with four sections: what it is, the mechanism, the costs, when to choose it. Write each one closed-book first, then correct it against the source and mark what you got wrong. Keep each to one screen.
- **Logs**: each session gets a `progress.md` entry and session notes. These labs are not algorithm problems, so they stay in `sandbox/` rather than `practice/problems/`.

---

### Week 1: Foundations — Quality Attributes, Coupling and Cohesion, ADRs
**Goal**: Describe what a system must be good at in measurable terms, see coupling in real code, and record a decision so it can be challenged later.  
**Tasks**:
- [ ] Baseline (10 min): there are no earlier weeks yet, so write down from memory what a quality attribute is, what coupling and cohesion are, and what "architecture" means as distinct from "design". Keep the answers to compare at the checkpoint.
- [ ] Read (45 min): *Fundamentals of Software Architecture*, "Modularity" (cohesion and coupling sections) and "Architecture Characteristics Defined"; Nygard's ADR post.
- [ ] Review (5 min): Dependency Inversion and Single Responsibility in [OOP Principles](../../memory/concepts/oop-principles.md), and Step 1 of the [System Design Checklist](../../memory/patterns/system-design-checklist.md).
- [ ] Lab (35 min), `week-1/tangled-app/`: have the tutor generate the shop API with all logic inside the route handlers, split into `app.js` and `server.js` following the [HTTP App Testability Pattern](../../memory/patterns/http-app-testability-pattern.md). Write 5 black-box Supertest tests with exact assertions: a successful order, insufficient stock with stock left unchanged, an unknown product, reading an order back, and a failing notifier.
- [ ] Lab (25 min), `week-1/change-cost/`: for three change requests (replace the notifier, add a per-customer order limit, move stock to another store), predict the exact lines each one touches and name the coupling responsible. Make one of the changes and compare with the prediction.
- [ ] Drill (20 min): for 3 fresh one-paragraph scenarios from the tutor, name the 2–3 quality attributes that matter, write each as a measurable statement, rank them, and say what the top choice costs another attribute.
- [ ] ADR (15 min), `week-1/adr/0001-*.md`: in Nygard's form, record which quality attributes drive this app's restructuring and why. Include the cost measurements for the tangled version.
- [ ] Extra (15 min, cut first): read the connascence section of "Modularity", then name 3 instances of it in the tangled app.

**Checkpoint** (25 min): Given a fresh code snippet, can I name the specific kind of coupling, point to the lines that create it, and predict what a stated change would touch? Given a fresh scenario, can I produce measurable quality attributes and say what the top one costs? "It should be scalable and maintainable" is not a pass. Can I say what makes an ADR different from documentation, and what happens to it when the decision changes? Teach-back: why high cohesion and low coupling reduce the cost of a change. Compare with the Week 1 baseline.

---

### Week 2: Inside One Deployable — Layered, Hexagonal, Clean
**Goal**: Structure one deployable in more than one way, and state exactly what the dependency rule forbids.  
**Tasks**:
- [ ] Cold recall (10 min, Week 1): a measurable form of a named quality attribute, the coupling you predicted in the tangled app, and the sections of an ADR.
- [ ] Read (35 min): *Fundamentals of Software Architecture*, "Layered Architecture Style"; Cockburn's hexagonal architecture article; Martin's "The Clean Architecture". Review [OOP Principles](../../memory/concepts/oop-principles.md) on Dependency Inversion. It does not say which side owns the abstraction, so work that out from the reading.
- [ ] Lab (20 min), `week-2/layered/`: refactor to routes, services, and repositories, with the Week 1 tests still passing. The Express checkpoints already look close to this, so keep it short. Draw an arrow for every import between layers, and predict what replacing SQLite would touch.
- [ ] Lab (50 min), `week-2/hexagonal/`: move the order rules into a core with no knowledge of Express or SQLite. Define driven ports for order storage, stock, and notification, keep HTTP as a driving adapter, and wire everything in one composition root. JavaScript has no interface keyword, so write each port's contract down. Add a test that fails if any core file imports `express`, `node:sqlite`, or anything under the adapters folder, and break the rule once to see it fail.
- [ ] Drill (10 min): for 6 generated snippets, mark each import or call as allowed or forbidden by the dependency rule. Justify each one by source-code direction and by runtime direction separately.
- [ ] Style pages (25 min): `layered.md`, `hexagonal.md`, and `clean.md`. In `clean.md`, state what it adds to hexagonal and what is the same.
- [ ] ADR (10 min), `week-2/adr/0002-*.md`: record the move to hexagonal, with measured costs against Week 1. Say what you paid and what you received.
- [ ] Lab (25 min, cut first), `week-2/second-adapter/`: add an in-memory adapter for each driven port, and one shared contract test that runs against both adapters. Compare the suite's run time, and find one behavior the in-memory adapter gets wrong.

**Checkpoint** (20 min): Given a fresh dependency diagram or set of imports, can I mark every violation of the dependency rule and name the fix? Can I state exactly what the rule forbids, and why a use case can still cause a database write at runtime without breaking it? Can I name one scenario where plain layered is the better choice, and what hexagonal would cost there? "The domain shouldn't know about the database" is not a pass without the import direction and who owns the port. Teach-back: trace one request through the hexagonal app, naming each boundary it crosses.

---

### Week 3: Splitting a System — Modular Monolith, Microservices, Data Ownership
**Goal**: Find boundaries in a domain, and feel exactly what is lost when one process and one database become two.  
**Depends on**: [System Design Week 4](../system-design/plan.md#week-4-classic-designs--harder-pass--api-design--messaging) for sagas and the outbox pattern, through the bridge below.  
**Tasks**:
- [ ] Cold recall (10 min, Weeks 1–2): what the dependency rule forbids, the difference between a driving and a driven adapter, and the top quality attribute from your ADR.
- [ ] Bridge (10 min): the System Design Week 4 item on two-phase commit, sagas, and the outbox, using the two-phase commit and saga sections of *Building Microservices*, "Workflow". Be able to name the failure each one addresses. Their mechanics stay with System Design.
- [ ] Read (30 min): Fowler's Bounded Context and Strangler Fig Application; *Building Microservices*, the modular monolith section of "What Are Microservices?" and the coupling discussion in "How to Model Microservices".
- [ ] Lab (35 min), `week-3/modular-monolith/`: first find the shop's bounded contexts and write down one term that means something different in each. Then split into `ordering` and `inventory` modules that use only each other's public interface and never read each other's tables. Extend the Week 2 test to enforce this. Placing an order spans both modules, so decide how the transaction crosses the boundary and record what that leaks.
- [ ] Lab (40 min), `week-3/extract-inventory/`: move `inventory` to its own Express service with its own SQLite file, called over HTTP. Have the test setup start it on an ephemeral port. Predict, then inject, a crash in ordering after inventory confirms the reservation but before the order row is written, and count the stock and the orders. Then repeat with inventory's response lost to a timeout. Do not fix either: name the System Design pattern that would, and stop.
- [ ] Style pages (20 min): `modular-monolith.md` and `microservices.md`. The microservices page includes data ownership and a paper strangler fig sequence for moving `inventory`, with where the routing switch sits and what happens to data while both versions run.
- [ ] ADR (10 min), `week-3/adr/0003-*.md`: choose modular monolith or services for this shop at its likely size, superseding the earlier ADR where it applies, with measured costs and the failures you produced.
- [ ] Lab (20 min, cut first), `week-3/strangler-facade/`: put a small routing facade in front of the app and move `GET /products/:id/stock` to the new service with no client change. Add a way to route back.
- [ ] Read (15 min, cut first): *Building Microservices*, the sections of "Splitting the Monolith" on decomposing data, or Richardson's Database per Service.

**Checkpoint** (25 min): Given a fresh domain, can I draw the bounded contexts, name one owner for each piece of data, and say exactly how another context gets that data and how stale it may be? Given a fresh multi-step operation split across two services, can I list every state a crash can leave behind, step by step, and name what the single transaction used to guarantee? Can I give a fresh migration's strangler sequence? Can I name the specific conditions under which microservices beat a modular monolith, and what they cost? "Microservices scale independently" is not a pass. Teach-back: why two services sharing a database are still coupled, and through what.

---

### Week 4: Asynchronous Styles — Event-Driven, CQRS, Event Sourcing, Serverless
**Goal**: State what each asynchronous style does and costs, and tell them apart on a fresh flow.  
**Depth**: **working depth only**. At level 1 with one week for four styles, expect to know the mechanism, the main cost, and when to choose or avoid each one, having built only a toy version of the first. Snapshots, event schema evolution, projection rebuilds at scale, and broker operations are known by name only. Do not expect to defend a production event-sourced design after this week. Add a follow-up plan if postings call for it.  
**Depends on**: [System Design Week 4](../system-design/plan.md#week-4-classic-designs--harder-pass--api-design--messaging) for delivery guarantees and idempotency, through the bridge below. Provider services stay with the plans in the Scope note.  
**Tasks**:
- [ ] Cold recall (10 min, Weeks 1–3): the two failure states from the extraction lab, what a bounded context is, and the strangler sequence.
- [ ] Bridge (10 min): the System Design Week 4 items on at-least-once delivery and idempotency keys, at recognition level.
- [ ] Read (35 min): Fowler's "What do you mean by Event-Driven?" and CQRS; the opening sections of Event Sourcing; skim Roberts's Serverless Architectures, its opening definition plus benefits and drawbacks.
- [ ] Lab (40 min), `week-4/event-notification/`: replace the direct notifier call with an `OrderPlaced` event through a small in-process bus on `EventEmitter`. Predict then verify: whether the HTTP response waits for the listener, what a throwing listener does to the request, and what a rejecting async listener does to the process. Then defer the handoff, crash the process before delivery, and see what is lost. Deliver one event twice and make the consumer idempotent by event ID. State what this bus cannot do that a broker can, and which System Design pattern addresses the lost event.
- [ ] Trace (15 min), `week-4/trace/`, on paper: fold a given list of order events into current state, then say what a replay would re-trigger if a handler sends email. Then draw a timeline of a write and an immediate read against a lagging CQRS read model, marking who sees what and when.
- [ ] Map (5 min): for each part of the shop app, say whether it would suit a function-as-a-service deployment and which specific property decides it. Compute comparisons belong to [Cloud Computing](../cloud-computing/plan.md) Week 1.
- [ ] Style pages (30 min): `event-driven.md`, `cqrs.md`, `event-sourcing.md`, and `serverless.md`, at working depth. `event-sourcing.md` must state where the source of truth is, and `cqrs.md` must state whether CQRS needs event sourcing.
- [ ] ADR (10 min), `week-4/adr/0004-*.md`: record the event-driven notification with measured costs, and include what debugging the failed event was like.
- [ ] Read (15 min, cut first): *Fundamentals of Software Architecture*, "Event-Driven Architecture Style", broker vs. mediator topology.
- [ ] Lab (25 min, cut first), `week-4/cqrs-read-model/`: feed an order summary table from the events, serve `GET /orders/summary` from it, and write a test that shows the staleness window.

**Checkpoint** (25 min): Given a fresh flow, can I say whether it is event notification, event-carried state transfer, or event sourcing, and where the source of truth sits in each? Given a fresh CQRS design, can I name the staleness window, who experiences it, and what the client must do about it? Given a fresh event-sourced entity, can I say what is stored, how current state is derived, and one cost a plain table does not have? Can I name one workload that suits serverless and one that does not, by a specific property? Can I say exactly why a given event handler failure did or did not affect the original request? A correct answer on that last question also counts as a fresh scenario for the tracker's async-error-crash row. Teach-back: CQRS and event sourcing are separate decisions, and why.

---

### Week 5: Decision Practice — Choose, Defend, Change Your Mind
**Goal**: Pick a style for a scenario you have not seen, defend it with mechanisms, and state what would reverse it, ending in a cold mock.  
**Tasks**:
- [ ] Cold recall (10 min, Weeks 1–4): what the dependency rule forbids, the crash states after the split, and CQRS vs. event sourcing.
- [ ] Read (15 min): *Fundamentals of Software Architecture*, "Choosing the Appropriate Architecture Style".
- [ ] Compare (20 min), `topics/software-architecture/style-comparison.md`: from memory, rate every style studied against the quality attributes from Week 1, then correct the table against your pages and the book. Mark every rating you cannot justify by a mechanism.
- [ ] Cost ledger (10 min), `week-5/cost-ledger/`: collect the measurements from ADRs 0001–0004 into one table, and say which version you would actually ship for this shop and why.
- [ ] Decision drills (40 min, 2 × 20), `week-5/decision-drills/`: on fresh scenarios from the tutor, in different domains, name the attributes, choose a style, state the mechanism and costs, and name what would change the decision, as a short ADR. Then the tutor changes one constraint and you say whether the decision survives. At least one scenario must be one where the simplest style is correct, undisclosed in advance.
- [ ] Teach-back (15 min): pick the two styles you rated least confidently, and explain each aloud while the tutor asks "exactly how?" and "what breaks?".
- [ ] Mock (40 min, plus 15 for the debrief): `/mock software-architecture`, System Design format, no hints, on a separate day from the drills and at least 7 days after the Week 4 checkpoint. Use a fresh scenario judged against the Definition of "ready", with a mid-interview constraint change. `/mock` normally asks for complexity, so have it ask for mechanism and costs instead.
- [ ] Close out (10 min): update the tracker rows tested, list what remains, and note which of the flagged `memory/` gaps can now be seeded.
- [ ] Drill (20 min, cut first): a third decision drill, in the style you have avoided choosing so far.

**Checkpoint** (the mock): Did I name measurable attributes, choose a style, state the exact mechanism and costs, and name what would change the decision, all with no hints? Did the choice follow from the scenario, rather than from what I studied most recently? A directionally right answer without the mechanism fails. Passing an item here gives its tracker row a second cold pass, provided an earlier pass happened and the 7-day gap holds. Items first flagged in Week 5 cannot reach 2/2 before the plan ends, so schedule them beyond it. Any failed area goes to the tracker, and that area's week is repeated in a shortened form. Because a concept explained in one session often slips later, repeat one fresh scenario cold about 2 weeks after the mock.

---

## Resources Used
*(Track what actually helped)*
