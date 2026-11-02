# Study Plan: TypeScript

**Created**: 2026-11-01  
**Target completion**: TBD  
**Current level** (1–5): ?  
**Hours/week available**: ?  
**Target role/company**: None set. `progress/job-market.md` has no postings yet, so scope follows [`topics/TypeScript/README.md`](../../topics/TypeScript/README.md). Reprioritize when postings arrive.

**Start here**: this plan is in the backlog. When it starts, fill in `Hours/week available` and `Target completion`, and set `Current level` from Week 1's first checkpoint attempt.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Explain structural typing and type erasure, and predict which values and checks exist at runtime.
- [ ] Choose among `any`, `unknown`, and `never`, and between `interface` and `type`, with a reason for each.
- [ ] Narrow unions with type guards and discriminated unions, and enforce exhaustiveness with `never`.
- [ ] Write generic functions and classes with constraints, and predict what the compiler infers.
- [ ] Read and write `keyof`, indexed access, mapped, conditional, and template literal types, and implement common utility types from scratch.
- [ ] Name where TypeScript is deliberately unsound, and what `strict` changes.
- [ ] Configure `tsconfig`, explain module resolution and declaration files, and explain how decorators are used in Angular and Nest.js.
- [ ] Validate external data at runtime, and derive static types from the same schema.

**Definition of "ready"**: Given a fresh snippet, I can predict whether it compiles and what it does at runtime, and name the exact rule involved. I can type a fresh function or API in 20 minutes with no `any` or unneeded assertions, and I have passed a timed `/mock TypeScript` with no hints.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting. Check a box only after explaining the concept cold, since earlier success often slips:
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — for classes, interfaces, and how substitution relates to variance.
- [ ] JavaScript fundamentals — see the [JavaScript plan](../JavaScript/plan.md). TypeScript doesn't change runtime behavior, so gaps there carry over.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/) | Website | High |
| [TypeScript Playground](https://www.typescriptlang.org/play) — inspect inferred types and emitted JavaScript | Tool | High |
| *Effective TypeScript* (Dan Vanderkam) — read the items that match each week | Book | High |
| [type-challenges](https://github.com/type-challenges/type-challenges) — type-level practice, sorted by difficulty | Problem set | Medium |
| [TSConfig reference](https://www.typescriptlang.org/tsconfig/) | Reference | Medium |
| [zod docs](https://zod.dev/) | Website | Medium |

---

## Week-by-Week Plan

**Pacing**: hours per week are unknown, so this plan gives effort rather than a schedule. A "week" here is a unit of scope, not a calendar commitment.

| Week | Focus | Estimate | What drives it |
|---|---|---|---|
| 1 | Type System Model & Narrowing | 6–7 h | New mental model; compile-or-not traces |
| 2 | Generics & Type-Level Programming | 7–8 h | Utility types from scratch; the hardest material |
| 3 | Tooling, Boundaries & Mock | 6–7 h | Typed API client, `tsconfig` labs, and the mock |
| **Total** | | **19–22 h** | |

**What gets cut first, in order** (saves about 3 hours in total):
1. Week 2: skip template literal types and the Medium type-challenges.
2. Week 3: declaration files become reading only.
3. Week 3: decorators become reading only, unless Angular or Nest.js is active.

**Never cut**: weekly cold recall, type erasure, discriminated unions, generic constraints, runtime validation, and the mock.

**Rules for every week**:
- **Cold recall**: each week opens with 15 minutes of closed-book recall, answered before looking anything up. Apply the tracker's "Active Weak Areas" rule: log a hint or miss there as a new or reset row. A row resolves only after 2 cold passes on fresh scenarios, at least 7 days apart.
- **Predict first**: for every trace, write down whether it compiles and what it does at runtime before running it. These are separate questions, so answer both.
- **Checkpoints**: run them cold, at least a day after the last study session, with no notes or IDE. Use `/quiz TypeScript` so snippets are fresh. A correct result without the exact rule is not a pass; a failed checkpoint item goes into the tracker and the next week's recall.
- **Code and logs**: runnable code goes in `sandbox/TypeScript/week-<N>/<exercise>/`, with `strict: true`. Each session gets a `progress.md` entry and session notes.
- **Shared memory**: once you can explain it cold, suggest adding `type-erasure-and-runtime-boundaries` to `memory/` and `memory/index.md`, since it also applies to the Java and C# comparisons.

---

### Week 1: Type System Model & Narrowing
**Goal**: Separate what the compiler checks from what runs, and narrow unions using exact rules.  
**Tasks**:
- [ ] Cold recall: no plan material exists yet, so take the 3 oldest due rows from the tracker's "Active Weak Areas".
- [ ] Read: Handbook sections on everyday types, narrowing, and object types.
- [ ] Trace: in `sandbox/TypeScript/week-1/erasure-lab/`, predict then inspect the emitted JavaScript for interfaces, type annotations, `enum`, `as const`, and a class. Then try `instanceof` on an interface, and say which constructs leave something at runtime.
- [ ] Trace: in `sandbox/TypeScript/week-1/structural-lab/`, predict then compile: assigning an object with extra properties from a variable vs. from a literal, and two identically shaped classes. Explain excess property checks, and contrast with nominal typing in Java and C#.
- [ ] Trace: in `sandbox/TypeScript/week-1/any-unknown-never/`, predict then compile operations on `any`, `unknown`, and `never`. Say how far `any` spreads, and which of these is assignable to which.
- [ ] Practice: compare `interface` and `type`, including declaration merging, `extends` vs. intersections, and what only a `type` can express.
- [ ] Implement: a `Result` discriminated union with an exhaustive `switch` using a `never` check. Add a new variant and confirm the compile error. Then write a user-defined type guard, and show a wrong one that compiles and misleads the checker.
- [ ] Trace: `readonly`, `as const`, and `satisfies` vs. a type annotation, predicting the inferred type for each.

**Checkpoint**: Given a fresh snippet, can I say whether it compiles and what it prints, naming the exact rule for each? Why does narrowing fail after a callback or on a mutable property? What is the difference between `x as T` and `const x: T = ...`, and when can the first one hide a bug?

---

### Week 2: Generics & Type-Level Programming
**Goal**: Write generics that keep information rather than losing it, and read advanced types without guessing.  
**Tasks**:
- [ ] Cold recall (Week 1): what erasure removes, excess property checks, and exhaustive checking with `never`.
- [ ] Read: Handbook sections on generics, `keyof`, `typeof`, indexed access, conditional types, mapped types, and template literal types.
- [ ] Implement: in `sandbox/TypeScript/week-2/generics-lab/`, `getProp<T, K extends keyof T>` and a generic `groupBy`. Show what the return type loses without the second type parameter, and predict what the compiler infers at each call.
- [ ] Implement: in `sandbox/TypeScript/week-2/utility-types/`, your own `Partial`, `Readonly`, `Pick`, `Omit`, `Record`, `ReturnType`, `Awaited`, and `NonNullable`, with type-level tests using `@ts-expect-error`.
- [ ] Trace: distributive conditional types: predict `T extends string ? 1 : 2` on a union, then with `[T] extends [string]`, and explain the difference.
- [ ] Trace: in `sandbox/TypeScript/week-2/soundness-lab/`, predict then run: array covariance causing a runtime error with no compile error; method vs. function property parameters under `strictFunctionTypes`; and an index access under `noUncheckedIndexedAccess`.
- [ ] Practice: from [type-challenges](https://github.com/type-challenges/type-challenges), solve 4 Easy and 2 Medium challenges.

**Checkpoint**: Given a fresh generic function, can I predict the inferred type and say what a constraint adds? What does `infer` do, and where can it appear? Given a fresh mapped or conditional type, can I evaluate it by hand? Show one program that compiles and fails at runtime, and name the unsound rule involved.

---

### Week 3: Tooling, Boundaries & Mock
**Goal**: Configure a project with confidence, handle untrusted data at runtime, and test everything in a mock.  
**Tasks**:
- [ ] Cold recall (Weeks 1–2): your `Pick` and `ReturnType` from memory, distributive conditional types, and one unsound rule.
- [ ] Read: the TSConfig reference on `strict` and its sub-flags, `target`, `module`, and `moduleResolution`.
- [ ] Trace: in `sandbox/TypeScript/week-3/tsconfig-lab/`, turn on `strictNullChecks`, `noImplicitAny`, and `noUncheckedIndexedAccess` one at a time, predicting each new error. Then explain what `paths` does and doesn't do at runtime.
- [ ] Implement: in `sandbox/TypeScript/week-3/api-client/`, a typed `fetch` wrapper. First cast the response with `as`, and feed it a mismatched payload to show that the types lie. Then validate it with `zod`, derive the type with `z.infer`, and explain why this is the actual boundary. Tie it to [Server-Derived Authorization](../../memory/patterns/server-derived-authorization.md): a type doesn't make client input trustworthy.
- [ ] Practice: write a small `.d.ts` for an untyped module, then explain how declaration files and `@types` packages work.
- [ ] Read: decorators, legacy `experimentalDecorators` vs. the standard form, what `emitDecoratorMetadata` adds, and why this matters for Angular and Nest.js. Write a simple logging method decorator.
- [ ] Mock interview: `/mock TypeScript`, Mixed format, 40 minutes, no hints, covering compile-or-not traces plus typing a fresh API. It saves to `practice/mock-interviews/`.
- [ ] Log: review the debrief and open tracker rows, and list what remains. Items first flagged this week cannot reach 2/2 before the plan ends because of the 7-day rule, so schedule them beyond it.

**Checkpoint**: Given a fresh JSON API response, can I explain why a type assertion isn't validation, and build the validated version? What does `strict` turn on, and which flags aren't included? Timed, 20 minutes: type a fresh function or API with no `any`. Final: the mock is passed with no hints, or its gaps are logged and scheduled.

---

## Resources Used
*(Track what actually helped)*
