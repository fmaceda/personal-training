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

*(Copy the session block above for each new session)*

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | | [x] |
| Week 2 complete | | [ ] |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| | | |
