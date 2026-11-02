# Study Plan: C#

**Created**: 2026-09-28  
**Target completion**: TBD  
**Current level** (1–5): ?  
**Hours/week available**: ?  
**Target role/company**: ?

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Explain value vs. reference type semantics (`struct` vs. `class`), boxing/unboxing costs, nullable reference types, `readonly`/`const`, pattern matching, and records — with correct code-trace examples.
- [ ] Apply OOP/SOLID principles idiomatically in C# — interfaces vs. abstract classes, `sealed`, extension methods, generics and constraints — grounding each in the shared OOP foundation.
- [ ] Choose the right collection (`List`/`Dictionary`/`HashSet`/etc.) with correct complexity reasoning, and use LINQ fluently, explaining deferred execution and `IEnumerable` vs. `IQueryable`.
- [ ] Reason about the CLR memory model — stack vs. heap, generational GC, `IDisposable`/`using`/`try-finally`, `struct` copy semantics — and identify common memory pitfalls.
- [ ] Write correct `async`/`await` code using `Task`/`Task<T>`, explain `ConfigureAwait`, common deadlock pitfalls, and cancellation tokens.
- [ ] Handle exceptions idiomatically (`try`/`catch`/`finally`, custom exceptions, exception filters) and know when *not* to catch.
- [ ] Describe the .NET ecosystem basics needed for backend interviews: built-in DI container, ASP.NET Core middleware pipeline, and EF Core fundamentals.
- [ ] Implement common algorithms/data structures idiomatically in C#, choosing LINQ vs. manual loops deliberately, with correct complexity analysis.

**Definition of "ready"**: Given a fresh snippet, I can predict its behavior and explain the mechanism (copy vs. reference, deferred execution, or deadlock). I can also explain the ASP.NET Core pipeline and DI lifetimes cold, build a small tested endpoint, and solve a timed coding problem with correct complexity, without hints.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [x] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — already solid from prior plans; still applies to algorithmic exercises implemented in C#
- [x] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — already solid from prior plans
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — language-agnostic SOLID/OOP foundation this plan applies concretely via C# interfaces, abstract classes, and generics
- [ ] [Garbage Collection & Reachability](../../memory/concepts/garbage-collection-reachability.md) — revisit here for CLR-specific generational GC mechanics (Gen 0/1/2, LOH), not just the reachability model
- [ ] [Event Loop Ordering](../../memory/concepts/event-loop-ordering.md) — useful contrast only: C#'s `async`/`await` is thread-pool-based (`Task`), not a single-threaded event loop like Node's; review to sharpen the distinction, not because the mechanics transfer directly

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [Microsoft Learn — C# Guide](https://learn.microsoft.com/en-us/dotnet/csharp/) | Website | High |
| [Microsoft Learn — .NET API Browser](https://learn.microsoft.com/en-us/dotnet/api/) | Website | High |
| *C# in Depth* (Jon Skeet) | Book | High |
| [Microsoft Learn — Async programming with async/await](https://learn.microsoft.com/en-us/dotnet/csharp/asynchronous-programming/) | Website | High |
| [Microsoft Learn — Fundamentals of garbage collection](https://learn.microsoft.com/en-us/dotnet/standard/garbage-collection/fundamentals) | Website | Medium |
| [Microsoft Learn — LINQ overview](https://learn.microsoft.com/en-us/dotnet/csharp/linq/) | Website | Medium |
| *Pro ASP.NET Core* or [Microsoft Learn — ASP.NET Core fundamentals](https://learn.microsoft.com/en-us/aspnet/core/fundamentals/) | Book / Website | Medium |
| [Microsoft Learn — EF Core documentation](https://learn.microsoft.com/en-us/ef/core/) | Website | Medium |
| *CLR via C#* (Jeffrey Richter) | Book | Low |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Core Language Mechanics
**Goal**: Be able to trace, from memory, value vs. reference type behavior, boxing costs, and correctly reason about nullability and pattern matching.  
**Tasks**:
- [ ] Read: Microsoft Learn — Value types, reference types, `struct` vs. `class`
- [ ] Read: Microsoft Learn — Nullable reference types, records, pattern matching
- [ ] Trace: 5–6 snippets covering boxing/unboxing, `struct` copy semantics, and `readonly`/`const` differences
- [ ] Implement: a small `record` type with value equality, then compare to an equivalent `class` with manual `Equals`/`GetHashCode`
- [ ] Practice: pattern matching (`switch` expressions, property patterns, `is` patterns) on a few small examples
- [ ] Trace: properties vs. fields: auto-properties, `init`, encapsulation, and why changing a public field to a property breaks binary compatibility

**Checkpoint**: Given an unfamiliar snippet mixing `struct`/`class` assignment and boxing, can I predict whether a copy or reference is passed, and why?

---

### Week 2: OOP & Design in C#
**Goal**: Apply SOLID principles idiomatically using C#-specific constructs (interfaces, abstract classes, generics, extension methods).  
**Tasks**:
- [ ] Review: [OOP Principles](../../memory/concepts/oop-principles.md) as the language-agnostic foundation
- [ ] Read: Microsoft Learn — Interfaces, abstract and sealed classes, generics and constraints
- [ ] Implement: refactor a small class hierarchy to use an interface instead of a base class where appropriate, and explain the tradeoff
- [ ] Implement: a generic method/class with type constraints (e.g., `where T : IComparable<T>`)
- [ ] Implement: 1–2 extension methods and discuss when they're appropriate vs. an instance method
- [ ] Implement: delegates, `Func`/`Action`, and lambdas, plus an `event`. Explain what a lambda captures, and what `event` prevents compared with a public delegate field
- [ ] Practice: identify SOLID violations in a small C# code sample and refactor

**Checkpoint**: Given a design prompt, can I choose interface vs. abstract class vs. generics correctly and justify it in SOLID terms?

---

### Week 3: Collections & LINQ
**Goal**: Choose the right collection with correct complexity reasoning, and use LINQ fluently while understanding deferred execution.  
**Tasks**:
- [ ] Review: [Complexity Analysis](../../memory/concepts/complexity-analysis.md) applied to `List`/`Dictionary`/`HashSet`/`Queue`/`Stack` operations
- [ ] Read: Microsoft Learn — LINQ overview, `IEnumerable` vs. `IQueryable`, deferred vs. immediate execution
- [ ] Trace: 3–4 examples showing when a LINQ query is (and isn't) actually executed (deferred execution pitfalls)
- [ ] Implement: rewrite 3–4 manual-loop algorithms using LINQ (`Select`/`Where`/`GroupBy`/`Aggregate`), then compare readability and complexity
- [ ] Practice: a couple of small algorithm/data-structure problems idiomatically in C#, choosing LINQ vs. manual loops deliberately

**Checkpoint**: Can I explain why a LINQ query re-executes on each enumeration, and pick the right collection type under time pressure?

---

### Week 4: Memory, the CLR & Garbage Collection
**Goal**: Reason confidently about stack vs. heap allocation, generational GC, and proper resource cleanup.  
**Tasks**:
- [ ] Review: [Garbage Collection & Reachability](../../memory/concepts/garbage-collection-reachability.md), then read Microsoft Learn — Fundamentals of garbage collection (generations, LOH)
- [ ] Read: Microsoft Learn — `IDisposable` pattern, `using` statements/declarations, `try`/`finally`
- [ ] Implement: a class that wraps an unmanaged/disposable resource correctly (`IDisposable` + finalizer pattern)
- [ ] Trace: 3–4 examples distinguishing stack vs. heap allocation for locals, `struct` fields, and captured closures
- [ ] Practice: identify a memory-leak-prone pattern (e.g., unsubscribed event handlers) and fix it

**Checkpoint**: Can I explain generational GC and correctly implement `IDisposable` without prompts?

---

### Week 5: Asynchronous Programming & Exception Handling
**Goal**: Write correct, deadlock-free `async`/`await` code and handle exceptions idiomatically.  
**Tasks**:
- [ ] Read: Microsoft Learn — Async programming with async/await, `Task` vs. `Task<T>`, `ConfigureAwait`
- [ ] Trace: 4–5 ordering/deadlock puzzles (e.g., blocking on `.Result`/`.Wait()` in a sync context vs. `await`)
- [ ] Implement: a method using `CancellationToken` correctly, and one using `Task.WhenAll` for parallel awaits
- [ ] Implement: reproduce a lost update on a shared counter across threads, then fix it with `lock` and `Interlocked`. Use `ConcurrentDictionary` for a check-then-act case, and explain why `GetOrAdd`'s factory can run more than once and why `await` is not allowed inside `lock`
- [ ] Read: Microsoft Learn — exception handling, exception filters, custom exceptions
- [ ] Practice: refactor a snippet with over-broad `catch` blocks into properly scoped, specific exception handling
- [ ] Compare (informally): C#'s thread-pool-based `async`/`await` vs. [Event Loop Ordering](../../memory/concepts/event-loop-ordering.md)'s single-threaded model — where the mental models diverge

**Checkpoint**: Given an async code sample, can I identify a deadlock risk or a sequential-vs-parallel `await` mistake on sight?

---

### Week 6: .NET Ecosystem & Practical Coding
**Goal**: Speak confidently about DI, ASP.NET Core middleware, and EF Core basics, and perform under interview coding conditions.  
**Tasks**:
- [ ] Read: Microsoft Learn — Dependency injection in .NET, ASP.NET Core middleware pipeline, EF Core getting started
- [ ] Implement: a minimal ASP.NET Core endpoint with constructor-injected services and one custom middleware
- [ ] Trace: transient, scoped, and singleton lifetimes by logging instance identity. Predict what happens when a singleton depends on a scoped service (a captive dependency), and how validation catches it
- [ ] Implement: JWT bearer authentication and `[Authorize]` with a policy on the endpoint, deriving ownership from the authenticated user per [Server-Derived Authorization](../../memory/patterns/server-derived-authorization.md)
- [ ] Implement: a simple EF Core model with a query showing lazy vs. eager loading tradeoffs, then reproduce an N+1 query with SQL logging on and fix it with `Include`
- [ ] Implement: an EF Core migration that adds a column, and explain change tracking and `AsNoTracking`
- [ ] Implement: an xUnit unit test and a `WebApplicationFactory` integration test for the endpoint, compared with [HTTP App Testability Pattern](../../memory/patterns/http-app-testability-pattern.md)
- [ ] Implement (timed, 15–20 min each): 2–3 algorithm/data-structure problems idiomatically in C#, with correct complexity analysis
- [ ] Log: any weak areas surfaced this week in the tracker's "Active Weak Areas"
- [ ] Mock interview: run a C#-focused mock session (see `practice/mock-interviews/`) covering language/OOP questions plus one live-coding exercise
- [ ] Log a session entry in `progress.md` and session notes under `notes/C-Sharp/session-<N>/notes.md`

**Checkpoint**: Can I explain the ASP.NET Core request pipeline and DI lifetimes (transient/scoped/singleton) from memory, and complete a timed coding exercise cleanly?

---

## Resources Used
*(Track what actually helped)*
