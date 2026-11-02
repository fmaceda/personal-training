# Study Plan: Angular

**Created**: 2026-08-21
**Target completion**: 2026-10-02
**Current level** (1–5): ?
**Hours/week available**: 8-12 (set 2026-08-21)
**Target role/company**: ?

This is the **canonical, deep-dive Angular plan** for this repo. The [MEAN Stack plan](../../study-plans/mean-stack/plan.md) points here for its Angular weeks rather than duplicating this material — this plan stands on its own from fundamentals through advanced topics.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Explain components, templates, data binding (`@Input`/`@Output`, interpolation, property/event/two-way binding), and every lifecycle hook (order, purpose, common misuse) clearly under interview pressure
- [ ] Explain `NgModule`-based architecture vs. standalone components — what problem standalone solves, how bootstrapping/imports differ, and when you'd still see `NgModule` in the wild (legacy codebases)
- [ ] Explain Angular's dependency injection system: providers (`providedIn: 'root'` vs. component-level), the injector hierarchy/resolution, singleton vs. component-scoped services, and multi-providers/injection tokens
- [ ] Use RxJS confidently: Observables vs. Promises, the common operator set (`map`, `filter`, `switchMap`, `mergeMap`, `concatMap`, `exhaustMap`, `combineLatest`, `debounceTime`, `distinctUntilChanged`, `catchError`), correct subscription management (`async` pipe, `takeUntil`/`takeUntilDestroyed`), and spot classic pitfalls (nested subscribes, memory leaks, wrong flattening operator)
- [ ] Build reactive forms with `FormGroup`/`FormControl`/`FormArray`, including custom synchronous and async validators, and explain reactive vs. template-driven forms trade-offs
- [ ] Implement routing correctly: route params/query params, guards (`CanActivate`/`CanDeactivate`/functional guards), resolvers, and lazy-loaded feature routes
- [ ] Explain change detection end to end: zone.js's role, default vs. `OnPush`, how `OnPush` interacts with immutability/Observables/signals, and debug a "component won't update" or "component updates too often" bug
- [ ] Explain signals and modern reactivity primitives (`signal`, `computed`, `effect`, `input()`/`output()`) and how they relate to (and can replace) zone-based change detection
- [ ] Apply performance techniques: `trackBy` in `*ngFor`/`@for`, pure pipes, lazy loading, bundle-size awareness (standalone + tree-shaking, deferrable views/`@defer`)
- [ ] Write meaningful component and service tests (Jasmine/Karma or Jest) including use of component test harnesses, and explain what to mock vs. what to test through
- [ ] Reason about architecture trade-offs: smart (container) vs. presentational (dumb) components, and state-management options from plain services with RxJS subjects up through NgRx or a signal-based store — and justify a choice for a given scenario
- [ ] Write custom attribute and structural directives and custom pipes, use `ng-template`/`ng-container`, build `HttpClient` interceptors, and explain `Subject` types and `shareReplay`
- [ ] Build a small, correct Angular feature live (e.g., a searchable/paginated list backed by a form and an HTTP call) within a reasonable time box, narrating component/data-flow decisions, with `OnPush` change detection and at least one test

**Definition of "ready"**: I can take a small Angular feature from a verbal spec through implementation (components, forms/routing as needed, correct RxJS/signal usage, `OnPush`) to at least one meaningful test, within ~30–40 minutes, explaining every design choice out loud without hints.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — components and services are classes; DI is inversion of control — understand this before DI week
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — useful for structuring the live-build portions (clarify requirements → plan component/data flow → implement → test edge cases)
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — still applies to algorithmic sub-problems embedded in component logic (filtering/searching large lists, debounce/throttle timing, `trackBy` cost)
- [ ] Solid JavaScript/TypeScript fundamentals (closures, `this`, async/event loop, generics, decorators) — see the [JavaScript](../JavaScript/plan.md) and [TypeScript](../TypeScript/plan.md) plans. If shaky, work through the relevant weeks alongside this plan.

**Gap note**: There is no Angular-specific or RxJS-specific entry in `memory/` yet. As reusable concepts surface during this plan (e.g., "RxJS flattening operator decision tree", "change-detection debugging checklist", "DI injector-hierarchy mental model"), add them to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md` so future plans can reference them instead of re-deriving them.

**Contrast point**: See [React plan](../../study-plans/React/plan.md) for a useful comparison — Angular is an opinionated, batteries-included framework (DI, RxJS, forms, routing, and a CLI all built in and conventionally used together), whereas React is a minimal rendering library where those same concerns are solved by separate, swappable libraries. Worth being able to articulate this trade-off explicitly in interviews.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [angular.dev](https://angular.dev/) — official docs ("Essentials" + "In-depth Guides") | Website | High |
| [angular.dev — Signals guide](https://angular.dev/guide/signals) | Website | High |
| [RxJS official docs](https://rxjs.dev/guide/overview) | Website | High |
| [Learn RxJS](https://www.learnrxjs.io/) — operator reference with examples | Website | High |
| Deborah Kurata — "Angular: Getting Started" / RxJS course (Pluralsight) or equivalent | Course | Medium |
| Angular University — Angular DI / RxJS / architecture articles | Website/Course | Medium |
| Netanel Basal — change detection & performance blog posts | Article | Medium |
| [Angular Testing Library docs](https://testing-library.com/docs/angular-testing-library/intro/) | Website | Medium |
| [Angular — Component test harnesses (CDK)](https://material.angular.io/cdk/test-harnesses/overview) | Website | Medium |
| [NgRx docs](https://ngrx.io/docs) | Website | Low/Medium (only if role uses NgRx) |
| [Angular — Signals-based state (`signalStore` / NgRx SignalStore)](https://ngrx.io/guide/signals) | Website | Low/Medium |
| GreatFrontEnd / Frontend Interview Handbook — Angular section (where available) | Problem set | Medium |
| Angular CLI-generated sample app (own scratch project) for hands-on practice | Practice project | High |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Components, Templates, Data Binding, Lifecycle & Standalone vs. NgModule
**Goal**: Rock-solid fundamentals — components, all binding types, every lifecycle hook, and a clear mental model of standalone components vs. `NgModule`.
**Tasks**:
- [x] Read: angular.dev "Essentials" — components, templates, `@Input`/`@Output`, interpolation vs. property/event/two-way binding *(covered via guided discussion, Session 1, 2026-09-25)*
- [x] Read: full lifecycle hook reference (`ngOnChanges` → `ngOnInit` → `ngDoCheck` → ... → `ngOnDestroy`) — order and purpose of each *(covered, Session 1, 2026-09-25)*
- [x] Read: standalone components guide; compare against a legacy `NgModule` example (declarations/imports/providers/bootstrap) *(covered, Session 1, 2026-09-25)*
- [x] Practice: build 2-3 small components exercising each binding type and at least four lifecycle hooks; log when each hook actually fires *(Session 1 built `CounterComponent` (property/event binding, `@Input`/`@Output`, `ngOnInit`/`ngOnChanges`); Session 2 built `TodoItemComponent` covering interpolation, property, event, and two-way binding plus `ngOnChanges`/`ngOnInit`/`ngAfterViewInit`/`ngOnDestroy`, 2026-09-28)*
- [x] Practice: convert an `NgModule`-based mini app to standalone components (or vice versa) to internalize the differences *(Session 2, 2026-09-28 — surfaced and self-corrected a standalone `imports`-array-doesn't-cascade-to-children misconception)*
- [x] Drill: teach-back — explain `@Input`/`@Output` and content projection (`ng-content`) without notes *(Session 1, 2026-09-25 — both reasoned through correctly with minimal nudging)*

**Checkpoint**: Can I explain every lifecycle hook's purpose and firing order, and describe standalone vs. `NgModule` trade-offs, without hints?

---

### Week 2: Dependency Injection & RxJS Fundamentals
**Goal**: Understand Angular's DI system deeply, and build working fluency with core RxJS operators and subscription hygiene.
**Tasks**:
- [x] Read: angular.dev DI guide — `providedIn: 'root'` vs. component/route-level providers, the injector hierarchy (module/element injectors), injection tokens, multi-providers *(covered via guided discussion, Session 3, 2026-09-29 — root vs. component-level and nearest-injector-wins resolution reasoned correctly; `InjectionToken` and multi-providers taught directly; same-injector overwrite vs. cross-injector nearest-wins flagged for cold retest)*
- [x] Practice: build a service with a component-scoped override, and demonstrate (with logging) that two sibling components get different instances while a `root`-provided service is shared *(Session 3 — `CounterService` demo in `sandbox/Angular/week-2/playground/src/app/di-demo/`; predicted 3 instances, confirmed live)*
- [ ] Read: Observables vs. Promises; RxJS core operators — `map`, `filter`, `tap`, `debounceTime`, `distinctUntilChanged`, `catchError` *(partial, Session 3: Observables vs. Promises covered — eager vs. lazy, cold execution per subscriber; `map`/`filter`/`debounceTime`/`distinctUntilChanged` covered conceptually. Still open: `tap`, `catchError`, and `debounceTime`/`distinctUntilChanged` precision)*
- [x] Read: subscription management — `async` pipe vs. manual `subscribe`, `takeUntil`/`takeUntilDestroyed`, why unmanaged subscriptions leak *(covered, Session 3 — reachability chain reasoned with guidance; `takeUntilDestroyed` injection-context requirement flagged for cold retest)*
- [ ] Practice: build a typeahead search component using `debounceTime`/`distinctUntilChanged`/`switchMap` against a mock HTTP service
- [x] Drill: deliberately write a memory-leaking subscription, then fix it two different ways (`async` pipe, `takeUntilDestroyed`) *(Session 3 — `sandbox/Angular/week-2/playground/src/app/leak-drill/`; leak confirmed live and `takeUntilDestroyed` fix confirmed live; `async` pipe fix implemented but not confirmed in a run. Also surfaced the zoneless-by-default re-render gotcha, fixed with a signal)*

**Checkpoint**: Can I explain the injector hierarchy and predict whether two components share a service instance, and build a debounced search feature with clean subscription handling, without hints?

---

### Week 3: RxJS Deep Dive & Reactive Forms
**Goal**: Master flattening operators and common RxJS pitfalls; build reactive forms with real-world validation.
**Tasks**:
- [ ] Read: flattening operators compared — `switchMap` vs. `mergeMap` vs. `concatMap` vs. `exhaustMap` — build a decision checklist for which to use when
- [ ] Read: `combineLatest`, `forkJoin`, `withLatestFrom` — combining multiple streams
- [ ] Read: `Subject`, `BehaviorSubject`, and `ReplaySubject`, hot vs. cold Observables, and `shareReplay`
- [ ] Practice: predict how many HTTP requests two subscribers trigger with and without `shareReplay`, run it, and explain what its `refCount` option changes
- [ ] Practice: rebuild the same "submit button" scenario four ways (once per flattening operator) and articulate the behavioral difference (e.g., double-submit handling)
- [ ] Read: reactive forms — `FormGroup`/`FormControl`/`FormArray`, built-in validators, custom validators, async validators (e.g., username-availability check)
- [ ] Practice: build a signup form with cross-field validation (password confirmation) and one async validator, with clear error-state UI
- [ ] Review: template-driven vs. reactive forms — when each is appropriate

**Checkpoint**: Given a scenario, can I pick the correct flattening operator and justify it, and build a reactive form with a custom + async validator without hints?

---

### Week 4: Routing & Change Detection
**Goal**: Implement full routing features and develop a debugging-grade understanding of change detection.
**Tasks**:
- [ ] Read: routing — route params/query params, child routes, functional guards (`CanActivate`, `CanDeactivate`), resolvers, lazy-loaded feature routes
- [ ] Practice: build a small multi-route app with a guarded route (auth check), a resolver (pre-fetch data), and one lazy-loaded feature
- [ ] Read: `HttpClient` and functional interceptors (`provideHttpClient(withInterceptors(...))`)
- [ ] Practice: add an auth-header interceptor and an error-handling interceptor, predicting their order on the request and on the response before running
- [ ] Read: change detection internals — zone.js patching, how Angular walks the component tree, default vs. `OnPush`
- [ ] Compare: Session 3's project ran zoneless by default. Confirm the default for your Angular version, and explain what schedules change detection with and without zone.js. The rest of this week's zone.js material still applies to existing zone-based apps
- [ ] Read: common `OnPush` bugs — mutating objects/arrays in place, not creating new references, missing markForCheck in edge cases
- [ ] Practice: take a default-strategy component tree, switch it to `OnPush`, deliberately break it (mutation bug), then fix it
- [ ] Drill: teach-back — narrate exactly what triggers change detection in a zone-based app (DOM events, XHR/fetch, timers, promises)

**Checkpoint**: Can I build guarded/resolved/lazy-loaded routes, and diagnose + fix an `OnPush` "won't update" bug within a few minutes, without hints?

---

### Week 5: Signals, Modern Reactivity & Performance
**Goal**: Understand signals as Angular's newer reactivity model and apply concrete performance techniques.
**Tasks**:
- [ ] Read: angular.dev signals guide — `signal`, `computed`, `effect`, `input()`/`output()`, how signals interact with (and reduce reliance on) zone.js
- [ ] Practice: rebuild one component from Week 2/3 (e.g., the typeahead search) using signals instead of/alongside RxJS; compare readability and change-detection behavior
- [ ] Read: zoneless change detection (experimental/stable status as of study date) — what it changes about the mental model
- [ ] Read: performance techniques — `trackBy` in `*ngFor` (and `track` in `@for`), pure vs. impure pipes, `@defer` deferrable views, route-level lazy loading, bundle-size levers (standalone + tree-shaking)
- [ ] Practice: take a large-list component without `trackBy`/`track`, profile the re-render cost, then fix it and re-profile
- [ ] Practice: build a custom attribute directive, a structural directive using `ng-template`, and a custom pure pipe. Explain what `ng-container` adds, and what makes a pipe impure
- [ ] Read (skim): server-side rendering and hydration: what runs where, and what a hydration mismatch is
- [ ] Drill: teach-back — explain when you'd reach for a signal vs. an Observable in a new feature

**Checkpoint**: Can I explain signals vs. RxJS trade-offs and demonstrate a measurable performance fix (trackBy/pure pipe/defer) with before/after reasoning, without hints?

---

### Week 6: Testing, Architecture, State Management & Mock Interview
**Goal**: Write meaningful tests, reason about architecture/state-management trade-offs, and prove end-to-end fluency under time pressure.
**Tasks**:
- [ ] Read: testing setup (Jasmine/Karma or Jest — note which your target environment uses), `TestBed`, shallow vs. deep component testing, component harnesses (Angular CDK)
- [ ] Practice: write component tests (including one using a harness) and a service test (with an HTTP client mock) for features built in Weeks 2-5
- [ ] Read: smart (container) vs. presentational (dumb) component pattern; apply it retroactively to one earlier component
- [ ] Read (skim): state-management spectrum — plain service + RxJS `BehaviorSubject`, signals-based store, NgRx (actions/reducers/effects/selectors) or NgRx SignalStore — build a decision checklist for which to reach for and when
- [ ] Mock interview / timed build (~30-40 min): build a searchable, paginated feature backed by a reactive form and an HTTP call, using signals or RxJS appropriately, `OnPush` change detection, and at least one test — narrate all decisions out loud
- [ ] Review: this plan's rows in the tracker's "Active Weak Areas"; revisit anything flagged more than once
- [ ] Add any recurring Angular/RxJS concepts or pitfalls surfaced this month to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md`

**Checkpoint**: Can I take the timed build all the way from requirements to implementation to test to an architecture/state-management follow-up discussion, within the time box, without hints?

---

## Resources Used
*(Track what actually helped)*
