# Session Notes: Angular — Session 1

**Date**: 2026-09-25

---

## 1. Concepts Reviewed

- **Interpolation** — render a component property as text in the template, component → template
  - *Example*: `{{ name }}`
- **Property binding** — set a DOM/component property (not just text), component → template
  - *Example*: `[disabled]="isLoading"`
- **Event binding** — run a component method on a DOM/component event, template → component
  - *Example*: `(click)="handleClick($event)"`
- **Two-way binding** — sugar over property + event binding together
  - *Example*: `[(ngModel)]="name"` = `[ngModel]="name" (ngModelChange)="name = $event"`
- **`@Input()` / `@Output()`** — data flows down via property binding + `@Input`; events flow up via `EventEmitter` + `@Output`
  - *Example*: `@Output() deleted = new EventEmitter<string>(); this.deleted.emit(this.itemId);`
- **Content projection (`<ng-content>`)** — lets a parent inject arbitrary markup (not just data) into a child's template slot; supports multiple named slots via `select`
  - *Example*: `<ng-content select="[card-header]"></ng-content>`
- **Lifecycle hook order** — `ngOnChanges` → `ngOnInit` → `ngDoCheck` → `ngAfterContentInit` → `ngAfterContentChecked` → `ngAfterViewInit` → `ngAfterViewChecked` → ... → `ngOnDestroy`
- **`ngOnChanges` vs. `ngOnInit`** — `ngOnChanges` only fires if the component has `@Input`s, and re-fires on every input change; `ngOnInit` fires exactly once regardless of inputs
  - *Example*: input-less component never gets `ngOnChanges` called at all
- **`ngOnDestroy` and subscription leaks** — an unsubscribed observable/listener keeps the component instance reachable (see [[garbage-collection-reachability]]), causing memory leaks and potential updates to a destroyed view
  - *Example*: `ngOnDestroy() { this.sub.unsubscribe(); }` or use the `async` pipe / `takeUntilDestroyed()`
- **Content hooks vs. View hooks** — Content hooks (`ngAfterContentInit/Checked`) react to `<ng-content>`-projected content; View hooks (`ngAfterViewInit/Checked`) react to the component's own template (`@ViewChild`)
  - *Example*: reading a `<canvas>` declared in the component's own template requires `ngAfterViewInit`, not `ngAfterContentInit`
- **Standalone components vs. `NgModule`** — standalone components declare their own `imports` directly instead of being registered in an `@NgModule`'s `declarations`/`imports`
  - *Example*: `bootstrapApplication(AppComponent, { providers: [...] })` replaces `bootstrapModule(AppModule)`
- **Standalone lazy-loading** — the router can point directly at a single standalone component
  - *Example*: `{ path: 'users', loadComponent: () => import('./user-list.component').then(m => m.UserListComponent) }`
- **Call-site-determined `this`** *(prerequisite warm-up, JS fundamentals)* — `this` in a plain function is determined by how it's called, not where it's defined
  - *Example*: `const fn = obj.method; fn();` loses the `obj` binding that `obj.method();` has
- **Dependency injection as inversion of control** *(prerequisite warm-up, OOP)* — control over creating a dependency moves from the consuming class to an external injector/container
  - *Example*: `constructor(private paymentGateway: PaymentGateway) {}` vs. `this.paymentGateway = new StripeGateway()`

---

## 2. Warm-Up: Questions & Answers

- **Q**: When a class method is passed as a plain callback (not an arrow function), what determines what `this` refers to when it's later invoked?
  **A**: `this` is determined by the call-site (how the function is invoked), not where it's defined — a method called standalone loses its instance binding. *(needed one nudge — initial answer said "function scope" rather than call-site)*
- **Q**: In DI as "inversion of control," what's being inverted, and who ends up owning the responsibility of creating an object's dependencies?
  **A**: Control over creating a dependency shifts from the consuming class (which would otherwise `new` it up itself) to an external injector/framework, which constructs it and hands it to the class. *(needed one nudge — initial answer framed it as "parent/child" rather than consumer-class vs. external injector)*

---

## 3. Practical Exercise

- **Prompt**: Build a standalone `CounterComponent` with `@Input() startValue: number`, an `@Output() valueChanged` emitted whenever the count changes, and console logging in `ngOnInit`/`ngOnChanges` showing understanding of when each fires.
- **Approach / Solution**: Local `counter` property seeded from `startValue` in `ngOnInit`, incremented via a button's `(click)` handler and re-emitted through `valueChanged`; `ngOnChanges(changes: SimpleChanges)` resyncs `counter` from `changes['startValue'].currentValue` so later `@Input` updates aren't missed, and emits consistently as a `number` from both paths. Reached after iterating through several bugs: missing `this.` on instance property/method access, `OnChange` → `OnChanges`, `EventEmmiter` → `EventEmitter` typo, a `SimpleChanges` parameter misplaced on the click handler instead of `ngOnChanges`, and emitting the raw `SimpleChange` diff object instead of `.currentValue`.
- **Complexity**: not applicable (UI component, not an algorithmic exercise)

---

## Flagged for Recheck

- Omitting `this.` when accessing instance properties/methods inside a class method — see [progress.md](../../../study-plans/angular/progress.md)
- Reading a `SimpleChange` object's `.currentValue` vs. treating it as the raw value — see [progress.md](../../../study-plans/angular/progress.md)
