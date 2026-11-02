# Java

## What is Java?
Java is a statically-typed, object-oriented language that compiles to bytecode and runs on the Java Virtual Machine (JVM). It is a mainstay of enterprise backend development, most often through Spring Boot, and is also used in data infrastructure and Android.

## What interviews test
Java interview questions generally fall into a few buckets:

- **Core language mechanics**: primitives vs. references, pass-by-value semantics, `String` immutability and the string pool, autoboxing, `equals`/`hashCode` contract, `final`/`static`, records, sealed types, pattern matching.
- **OOP & design**: interfaces vs. abstract classes, inheritance/polymorphism, generics and type erasure, wildcards — see [[oop-principles]] for the shared SOLID/OOP foundation.
- **Collections & Streams**: `ArrayList`/`LinkedList`, `HashMap` internals (hashing, buckets, treeification, resizing), `TreeMap`, `PriorityQueue`, their complexity; lambdas, the Streams API, lazy evaluation, `Optional`.
- **Exceptions**: checked vs. unchecked, `try`/`catch`/`finally`, try-with-resources.
- **Concurrency**: threads, `synchronized`, `volatile`, the Java Memory Model and happens-before, `ExecutorService`, `CompletableFuture`, `ConcurrentHashMap`, virtual threads.
- **JVM internals**: class loading, stack vs. heap, generational GC and collectors, JIT, leak diagnosis — builds on [[garbage-collection-reachability]] with JVM-specific mechanics.
- **Spring Boot backend**: IoC/DI, bean scopes, auto-configuration, REST controllers, validation, profiles and configuration, Spring Data JPA/Hibernate (N+1, transactions, propagation and isolation, lazy loading), connection pooling, schema migrations, Spring Security basics, testing.
- **Practical coding**: implement algorithms and data structures idiomatically in Java, with correct complexity analysis.

## Relation to other topics
- [oop-principles.md](../../memory/concepts/oop-principles.md) covers the language-agnostic OOP/SOLID foundation this plan applies concretely.
- [garbage-collection-reachability.md](../../memory/concepts/garbage-collection-reachability.md) covers the reachability model; JVM collectors and generations are added here.
- Java's thread-based concurrency contrasts with [Node.js](../Node.js/)'s single-threaded event loop ([event-loop-ordering.md](../../memory/concepts/event-loop-ordering.md)).
- Spring's request handling and DI parallel [Express](../Express/) middleware and [Angular](../Angular/) DI, and its security topics apply [server-derived-authorization.md](../../memory/patterns/server-derived-authorization.md).
- [complexity-analysis.md](../../memory/concepts/complexity-analysis.md) applies to every algorithmic exercise written in Java.
