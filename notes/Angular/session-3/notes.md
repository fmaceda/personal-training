# Session Notes: Angular — Session 3

**Date**: 2026-09-29

---

## 1. Concepts Reviewed

- **Injector / token / provider** — an injector maps a **token** to a **provider** (a recipe); a class requests what it needs in its constructor and the injector supplies it (inversion of control).
  - *Example*: `constructor(private cart: CartService)` — you never write `new CartService()`.
- **`providedIn: 'root'`** — one instance per root injector, created **lazily on first injection**, shared by every consumer. Without any provider: `NullInjectorError: No provider for X`.
  - *Example*: two sibling components injecting `CartService` see the same `items`.
- **Component-level `providers: [X]`** — one instance **per component instance** (not per class); the component's subtree shares it.
  - *Example*: `<app-scoped-widget />` rendered twice → two separate `CounterService` instances; a sibling without `providers` still gets the root one.
- **Resolution order** — nearest injector wins: element injector tree (component → parents) → environment injectors (route-level, root) → `NullInjector`. Same-token registrations in *different* injectors coexist; only registering the same token again in the *same* injector overwrites.
  - *Example*: `LOGGER` = `ConsoleLogger` at root, `FileLogger` in `Dashboard`'s `providers` → Dashboard and its children get `FileLogger`; a sibling gets `ConsoleLogger`.
- **Singleton-by-accident risk** — adding a supposedly-shared service to a component's `providers` silently stops it being a singleton (e.g. inventory drifting out of sync); the reverse (root service used for per-widget state) leaks state between widgets.
- **`InjectionToken` + provider forms** — interfaces vanish at runtime, so non-class values use `new InjectionToken<T>('name')`; provider shapes: `useValue`, `useClass` (swap/mocking), `useFactory`, `useExisting`.
  - *Example*: `{ provide: APP_CONFIG, useValue: { apiUrl: '/api' } }`, consumed via `inject(APP_CONFIG)`.
- **Multi-providers** — `multi: true` collects contributions into an array instead of overwriting; forgetting it on all registrations silently keeps only the last one, mixing multi and non-multi in one injector throws.
  - *Example*: several features each providing `{ provide: VALIDATORS, useValue: v, multi: true }` → consumer injects `Validator[]`.
- **Observable vs. Promise** — Promise: eager (executor runs at construction), one value, not cancellable, result cached. Observable: lazy (runs on `subscribe`), 0..n values, cancellable, one execution per subscriber (cold).
  - *Example*: `new Promise(r => { log('body'); r(1) })` logs immediately; `new Observable(s => { log('body') })` logs nothing until `.subscribe()`; subscribing twice logs twice.
- **`debounceTime` / `distinctUntilChanged`** — `debounceTime(300)` waits for 300 ms of silence, then emits only the latest value (earlier ones dropped); `distinctUntilChanged()` drops a value equal to the previously *emitted* one.
  - *Example*: typing `ang` → `angu` → `ang` in one fast burst → `search('ang')` called **once**; with >300 ms pauses each time → `ang, angu, ang` (all three; not consecutive duplicates).
- **Subscription leak (reachability)** — a long-lived source (root service, `interval`) holds the subscriber; the callback closes over `this`, so the destroyed component can't be GC'd and keeps running (ties to [[garbage-collection-reachability]]). Applies to never-completing streams; a single `HttpClient` call completes itself.
- **Leak fixes** — `async` pipe (template subscribes/unsubscribes), `takeUntilDestroyed()` / `takeUntil(destroy$)`, or manual `unsubscribe()` in `ngOnDestroy`.
  - *Example*: `this.tick$.pipe(takeUntilDestroyed()).subscribe(...)` in the constructor.
- **Injection context** — `inject()` (and no-arg `takeUntilDestroyed()`, which calls `inject(DestroyRef)`) only works in constructors and field initializers; elsewhere (`ngOnInit`, handlers) it throws `NG0203`, so capture `DestroyRef` as a field and pass it explicitly. A root service's `DestroyRef` fires only on app destroy.
  - *Example*: `private destroyRef = inject(DestroyRef); ngOnInit() { s$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(...) }`
- **Zoneless change detection (first encounter)** — the scaffolded app has no zone.js, so assigning a plain field in a `subscribe` callback doesn't re-render; signals, template events, and the `async` pipe (which calls `markForCheck`) do. Deeper coverage is Week 4-5.
  - *Example*: `ticks = signal(0)` + `this.ticks.set(v)` + `{{ ticks() }}` re-renders; `this.ticks = v` doesn't.

---

## 2. Warm-Up: Questions & Answers

- **Q**: A standalone `ParentComponent` imports `ChildComponent` and `FormsModule`; `ChildComponent`'s template uses `[(ngModel)]`. Does it work?
  **A**: No — `imports` is per-template, so `FormsModule` belongs in `ChildComponent`'s own `imports`. *(nailed cold)*
- **Q**: With `@Input() todo`, which hook fires first when the parent passes a new object, how do you read the value, and why use `ngOnInit` for one-time setup?
  **A**: `ngOnChanges(changes)`; read `changes['todo'].currentValue`. `ngOnInit` runs once (after the first `ngOnChanges`), `ngOnChanges` on every input change, so copying the input in `ngOnInit` alone leaves the copy **stale** if the parent later passes a new object; assign in `ngOnChanges` (or read `this.todo` directly). *(needed hints: first snippet omitted `this.` — `this.currTodo = todo` should be `this.todo`; the stale-copy consequence had to be asked for directly)*

---

## 3. Practical Exercise

- **Prompt**: (1) DI demo — a root-provided `CounterService` (logging a unique instance id in its constructor), two components sharing the root instance, and a third with a component-level `providers` override rendered twice; predict the instance count and which counters are linked, then verify. (2) Leak drill — a deliberately leaky `subscribe` to a root-provided `interval` ticker, fixed two ways (`async` pipe, `takeUntilDestroyed`).
- **Approach / Solution**: (1) predicted 3 instances (1 root, created on first injection + 2 scoped) and linked shared widgets; confirmed live. (2) V1 subscribe with no cleanup kept logging after **Hide**; V2 exposes `tick$` and renders `{{ ticks$ | async }}` (needs `AsyncPipe` in the component's `imports`); V3 `pipe(takeUntilDestroyed())` in the constructor stops on destroy, and needed a signal (`ticks = signal(0)`) to re-render in the zoneless app. Also fixed the NG05104 bootstrap mismatch (bootstrapped component's selector must match `index.html`).
- **Complexity**: n/a (wiring/behavior exercise, not algorithmic).
- **Code**: `sandbox/Angular/week-2/playground/src/app/di-demo/` and `.../leak-drill/`.

---

## Flagged for Recheck

- Same-injector overwrite vs. cross-injector nearest-wins for token registrations.
- `takeUntilDestroyed` injection-context requirement / explicit `DestroyRef` (wrong cause guessed).
- `debounceTime` / `distinctUntilChanged` semantics (wrong emission count) — reinforced by the upcoming typeahead build.
- Promise eager execution (predicted deferred).
- See [progress.md](../../../study-plans/Angular/progress.md).
