# Session Notes: Angular — Session 2

**Date**: 2026-09-28

---

## 1. Concepts Reviewed

- **`SimpleChanges` keying for object `@Input`s** — the `changes` object is keyed by `@Input()` property name, not by nested path; a single object input yields one key whose `.currentValue` you destructure, not one key per nested field.
  - *Example*: `@Input() todo: {id, text, done}` → `changes['todo'].currentValue.id`, **not** `changes['todo.id']`.
- **`@ViewChild` decorator** — must be prefixed with `@` like any other decorator; omitting it silently fails to wire up the property (no compile error, just a broken reference).
- **Binding types in one component** — interpolation, property binding, event binding, and two-way binding can all coexist cleanly in a single small component.
  - *Example*: `{{text}}` (interpolation), `[class.done]="done"` (property), `(click)="handleClick()"` (event), `[(ngModel)]="text"` (two-way).
- **Template-binding consistency** — mutating one field (`todo.done`) while the template reads a different field (`done`) leaves the UI stale even though data technically changed; the bound expression and the mutated field must be the same reference.
- **Standalone `imports` scope does not cascade** — a standalone component's `imports` array only makes directives/modules available to *that component's own template*, not to descendant components' templates. Each component must import what it itself uses.
  - *Example*: `TodoItemComponent` uses `[(ngModel)]` → `FormsModule` belongs in `TodoItemComponent`'s `imports`, not in the parent `TodoListComponent`'s, even though `TodoListComponent` renders `<app-todo-item>`.
- **`NgModule` → standalone conversion mechanics** — `bootstrapApplication(AppComponent, { providers: [...] })` replaces `platformBrowserDynamic().bootstrapModule(AppModule)`; each component gets `standalone: true` plus its own `imports` array; module-level `providers` move to the `bootstrapApplication` call (or `providedIn: 'root'` on the service itself).

---

## 2. Warm-Up: Questions & Answers

- **Q**: In an Angular component class, why does `console.log(counter)` fail inside `ngOnInit()` while `console.log(this.counter)` works?
  **A**: All properties belong to the class instance, so they must be accessed via `this`. *(nailed cold, no hint — confirms Session 1's flagged item is resolved)*
- **Q**: In `ngOnChanges(changes: SimpleChanges)`, what does `changes['startValue']` give you, and how do you get the new value out?
  **A**: A `SimpleChange` object reference; the new value is read via `.currentValue`. *(nailed cold, no hint — confirms Session 1's flagged item is resolved)*

---

## 3. Practical Exercise

- **Prompt**: Build `TodoItemComponent` exercising all four binding types (interpolation, property, event, two-way) and at least four lifecycle hooks (`ngOnChanges`, `ngOnInit`, `ngAfterViewInit`, `ngOnDestroy`), including a `@ViewChild` reference and a dummy subscription cleanup.
- **Approach / Solution**: Declared `@Input() todo`, `@Output() toggled`, local `id`/`text`/`done` fields synced from `todo` in `ngOnChanges`/`ngOnInit`, a `@ViewChild('myElement')` native element ref logged in `ngAfterViewInit`, and subscription cleanup in `ngOnDestroy`. First draft had 3 bugs, each self-fixed in one guided pass: missing `@` on `@ViewChild`; wrong `SimpleChanges` key (`changes['todo.id']` instead of `changes['todo'].currentValue.id`); and `handleClick()` mutating `todo.done` while the template read a separate local `done` field (stale UI). Final version toggles the local `done` field directly and emits it via `@Output()`.
- **Second exercise — `NgModule` → standalone conversion**: converted a 3-component `AppModule` (`declarations`/`imports: [BrowserModule, FormsModule]`/`providers: [TodoService]`/`bootstrap`) to standalone: `main.ts` uses `bootstrapApplication(AppComponent, { providers: [TodoService] })`; each component declares `standalone: true` and its own `imports`. Initially misplaced `FormsModule` on `TodoListComponent` instead of `TodoItemComponent` (the one that actually uses `ngModel`); self-corrected fully unprompted once asked whether standalone `imports` cascade to child templates.
- **Complexity**: n/a (UI wiring/structure exercise, not algorithmic).

---

## Flagged for Recheck

- None open from this session — both Session 1 flagged items (`this.` binding, `SimpleChange.currentValue`) confirmed resolved cold. Light cold check on standalone `imports`-scope reasoning suggested in a later week (see [progress.md](../../../study-plans/angular/progress.md)).
