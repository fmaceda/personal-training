# Progress Log: Angular

---

## Session Log

### [2026-09-25] Session 1
**Duration**: ~45 min
**Covered**:
- Warm-up (prerequisite check, no prior Angular session to recall): call-site-determined `this` binding (needed one nudge — initially said "function scope" instead of call-site), and DI as inversion-of-control (needed one nudge — initially framed as parent/child rather than consumer-class vs. external injector). Both resolved same-exchange.
- Week 1 main work: all four binding types (interpolation, property, event, two-way) taught directly (new topic); `@Input`/`@Output` correctly reasoned (parent template + child declaration, `EventEmitter` up); content projection via `<ng-content>` correctly reasoned unprompted (arbitrary HTML vs. data-only); full lifecycle hook set taught, with `ngOnChanges` vs. `ngOnInit` distinction (fires-on-every-input-change-but-only-if-inputs-exist vs. fires-once-always) reasoned correctly unprompted, `ngOnDestroy`/subscription-leak consequence reasoned correctly unprompted and tied to [[garbage-collection-reachability]], and Content vs. View hook distinction (`ngAfterContentInit` vs. `ngAfterViewInit`) reasoned correctly unprompted on a `@ViewChild` canvas scenario.
- Standalone components vs. `NgModule`: taught directly (new topic) — `declarations`/`imports`/`providers`/`bootstrap` vs. a component's own `imports` array; correctly reasoned unprompted that standalone lets the router lazy-load a single component (`loadComponent`) without a wrapping `NgModule`.
- Practical exercise: built a `CounterComponent` (`@Input() startValue`, local `counter` state, `@Output() valueChanged`, `ngOnInit`/`ngOnChanges` logging) — see Practical Exercise notes below for the bug-fixing sequence.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| CounterComponent (Input/Output/lifecycle) | Easy | ✅ (after iteration) | See To revisit — several small syntax/design bugs found and self-fixed across ~6 rounds with guidance |

**Self-rating** (1–5): 4
**Key takeaway**: Conceptual grasp of bindings, `@Input`/`@Output`, content projection, lifecycle hooks, and standalone vs. `NgModule` was solid, mostly landing unprompted after the initial explanation. The practical exercise surfaced a cluster of small but real bugs (missing `this.` on instance property access, `OnChange`→`OnChanges`, `EventEmmiter`→`EventEmitter` typo, wrong parameter on the wrong method, emitting a raw `SimpleChanges` diff object instead of `.currentValue`, inconsistent `@Output` emission types) — each caught and fixed in one guided pass, none required a full direct explanation.
**To revisit**: Watch for recurrence of (1) omitting `this.` when accessing instance properties/methods inside a class method — ties back to this session's own warm-up on call-site `this` binding, worth a cold retest next session; (2) reading a `SimpleChange` object's `.currentValue` vs. treating it as the raw value.

---

### [2026-09-28] Session 2
**Duration**: ~40 min
**Covered**:
- Warm-up: retested both Session 1 flagged items cold — `this.` requirement for instance-property access inside a class method (correctly reasoned: all properties belong to the instance, accessed via `this`) and `SimpleChange.currentValue` vs. treating the raw value (correctly stated). Both resolved fully unprompted — genuine resolution, not just a same-session patch.
- Main work (Week 1 remaining tasks):
  1. **Binding-type + lifecycle practice**: built `TodoItemComponent` exercising all four binding types (interpolation, property binding via `[class.done]`, event binding on a toggle button, two-way binding via `[(ngModel)]`) plus four lifecycle hooks (`ngOnChanges`, `ngOnInit`, `ngAfterViewInit`, `ngOnDestroy`) with a `@ViewChild` and a dummy subscription cleanup. First draft had three real bugs, each caught via a guiding question and self-fixed in one pass (no full explanations needed): missing `@` on `@ViewChild` decorator; wrong `SimpleChanges` key (`changes['todo.id']` instead of `changes['todo'].currentValue.id` — since there's only one `@Input() todo` object, not three separate inputs); and a stale-binding bug where `handleClick()` mutated `this.todo.done` while the template was bound to a separate local `done` field, so the UI wouldn't reflect the toggle (fixed by mutating the local field consistently).
  2. **`NgModule` → standalone conversion**: given a legacy `AppModule` (declarations/imports/providers/bootstrap), correctly converted to `bootstrapApplication(AppComponent, { providers: [TodoService] })` in `main.ts` and per-component `standalone: true` + local `imports` arrays. Initially placed `FormsModule` in the wrong component (`TodoListComponent`, which doesn't use `ngModel` itself) rather than `TodoItemComponent` (which does) — self-corrected fully unprompted once asked whether a standalone component's `imports` array cascades to child components' templates (it doesn't — imports are per-template, not inherited).
- Wind-down: user summarized takeaways as `SimpleChanges` keying, standalone imports scope, and lifecycle hook ordering, reinforced through the two exercises.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| `TodoItemComponent` (all binding types + 4 lifecycle hooks) | Easy | ✅ (after 3 guided fixes) | See notes above — each bug fixed in a single guided pass |
| Legacy `NgModule` → standalone conversion (3 components + `main.ts`) | Easy | ✅ (after 1 guided fix) | `FormsModule` misplacement corrected once asked about import-cascade scope |

**Self-rating** (1–5): 5
**Key takeaway**: Both Session 1 flagged items (`this.` binding, `SimpleChange.currentValue`) are now confirmed resolved cold. New standalone-specific misconception surfaced and resolved same-exchange: a component's `imports` array only affects its own template, not descendant components' templates — each component must import what *it itself* uses. Week 1 goals are now fully met.
**To revisit**: No open items from this session — watch `imports`-array scope reasoning on a fresh scenario in a later week as a light cold check.

---

### [2026-09-29] Session 3
**Duration**: ~90 min (incl. scaffolding a scratch Angular CLI project at `sandbox/Angular/week-2/playground/`)
**Covered**:
- Warm-up (on Session 2): (1) standalone `imports` scope — answered cold and correctly; (2) `ngOnChanges`/`changes['todo'].currentValue` correct cold, but the `ngOnInit` snippet omitted `this.` on the input (a previously-resolved slip, fixed on one prompt), and the "stale copy if the parent later passes a different object" consequence was skipped until asked directly, then answered correctly.
- Week 2, DI (new topic, taught via guided prediction): `providedIn: 'root'` = one lazily-created instance per root injector, shared by all consumers (correct); sibling components sharing vs. a component-level `providers: [X]` giving one instance **per component instance** (correct); nearest-injector-wins resolution up the element tree, then environment injectors, then `NullInjectorError`; `InjectionToken` + `useValue`/`useClass`/`useFactory`/`useExisting`; multi-providers (`multi: true`). Misses: didn't know `InjectionToken` (guessed "use a class"); **conflated same-injector "last registration wins" with cross-injector "nearest wins"** on the APP_CONFIG override question (taught, then a fresh LOGGER scenario answered correctly); couldn't say whether a missing `multi: true` errors loudly or silently.
- Week 2, RxJS (new topic): Observable vs. Promise — **predicted the Promise executor as deferred; actually runs eagerly/synchronously at construction**, Observable body runs only on `subscribe` and once per subscriber (cold). Operators `map`/`filter`/`debounceTime`/`distinctUntilChanged` described roughly right, but `debounceTime` (silence then latest) and `distinctUntilChanged` (vs. previous *emitted* value) needed sharpening and the type/delete/retype trace was wrong (said 2 emissions, correct is 1).
- Subscription leaks: reasoned the reachability chain (source → subscriber → callback closes over component) correctly with guidance; fixes: `async` pipe, `takeUntilDestroyed`/`takeUntil`, manual `unsubscribe()`. `takeUntilDestroyed()` no-arg works only in an **injection context** (calls `inject(DestroyRef)`); **guessed the wrong cause** for the `ngOnInit` case ("ticker unavailable") — actually `NG0203`, fix with an explicit `DestroyRef`. Root-service `DestroyRef` fires on app destroy (correct).
- Practical exercises: (1) DI demo — root vs. component-level `CounterService`, ids logged; predicted 3 instances and linked shared widgets, confirmed live. (2) Leak drill — V1 leaky subscribe, V2 `async` pipe, V3 `takeUntilDestroyed`; confirmed V1 keeps logging after Hide and V3 stops. Hit a real gotcha: the scaffolded app is **zoneless** (no zone.js), so a plain field assigned in a `subscribe` callback didn't re-render — fixed V3 with a signal. Also a selector/`index.html` bootstrap mismatch (NG05104).
- Wind-down: user summarized DI practice, the leak drill, Observables vs. Promises, and root vs. component-level providers with use cases.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| DI demo (root vs. component-scoped `CounterService`) | Easy | ✅ (skeleton, all TODOs completed correctly) | Prediction of 3 instances / linked shared widgets matched live output |
| Leak drill (leaky / `async` pipe / `takeUntilDestroyed`) | Easy | ✅ V1 + V3 verified live; V2 implemented | Zoneless gotcha resolved with a signal |

**Self-rating** (1–5): 4 *(not given by user; logged as a placeholder, amend if wanted)*
**Key takeaway**: DI resolution (nearest injector wins, per-instance component providers) landed well; the misses were mostly mechanism-precision ones (eager Promise, `debounceTime`/`distinctUntilChanged` semantics, injection context, same- vs. cross-injector overwrite). Week 2 is roughly half done: DI and the leak drill are complete; the typeahead (`switchMap`) build and the operator/`catchError` reading are still open.
**To revisit**: (1) Same-injector overwrite vs. cross-injector nearest-wins for tokens — cold retest; (2) `takeUntilDestroyed` injection-context requirement / explicit `DestroyRef` — cold retest; (3) `debounceTime`/`distinctUntilChanged` semantics — will get exercised by the typeahead build; (4) zoneless vs. zone.js re-render behavior (ties into Week 4-5).

---

*(Copy the session block above for each new session)*

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | | [x] |
| Week 2 complete | | [ ] *(in progress: DI reading + practice done, Session 3; RxJS operators reading, typeahead build, and leak drill's second fix partly done)* |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| | | |
