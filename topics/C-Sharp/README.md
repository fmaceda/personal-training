# C#

## What is C#?
C# is Microsoft's statically-typed, object-oriented (with functional features) language running on .NET (formerly .NET Framework/Core, now unified as .NET 5+). It's the primary language for ASP.NET Core web APIs, enterprise backend systems, and Windows/desktop applications.

## What interviews test
C# interview questions generally fall into a few buckets:

- **Core language mechanics**: value vs. reference types (`struct` vs. `class`), boxing/unboxing, `nullable` reference types, properties vs. fields, `readonly`/`const`, pattern matching, records.
- **OOP & design**: interfaces vs. abstract classes, inheritance/polymorphism, `sealed`, extension methods, generics and constraints — see [[oop-principles]] for the shared SOLID/OOP foundation.
- **Collections & LINQ**: `List`/`Dictionary`/`HashSet` and their complexity, `IEnumerable` vs. `IQueryable`, deferred execution, common LINQ operators (`Select`/`Where`/`GroupBy`/`Aggregate`).
- **Memory & the CLR**: garbage collection generations, `IDisposable`/`using`/`try-finally`, stack vs. heap, `struct` copy semantics — relates to [[garbage-collection-reachability]] but with CLR-specific generational GC mechanics.
- **Asynchronous programming**: `async`/`await`, `Task` vs. `Task<T>`, `ConfigureAwait`, deadlock pitfalls, cancellation tokens — parallels [[event-loop-ordering]] conceptually but with a thread-pool-based model instead of a single-threaded event loop.
- **Exception handling**: `try`/`catch`/`finally`, custom exceptions, exception filters, when (not) to catch.
- **.NET ecosystem**: dependency injection (built-in DI container), ASP.NET Core middleware pipeline, Entity Framework Core basics.
- **Practical coding**: implement algorithms/data structures idiomatically in C#, with attention to LINQ vs. manual loops and complexity analysis.

## Relation to other topics
- [oop-principles.md](../../memory/concepts/oop-principles.md) in `memory/concepts/` covers the language-agnostic OOP/SOLID foundation this plan will apply concretely.
- Async/await model contrasts usefully with [Node.js](../Node.js/)'s single-threaded event loop — both hide callback complexity but via different underlying mechanisms (thread pool vs. event loop).
- Complexity analysis ([complexity-analysis.md](../../memory/concepts/complexity-analysis.md)) still applies to algorithmic exercises implemented in C#.
