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

*(Copy the session block above for each new session)*

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | | [ ] |
| Week 2 complete | | [ ] |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| | | |
