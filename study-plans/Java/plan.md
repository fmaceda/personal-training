# Study Plan: Java

**Created**: 2026-11-01  
**Target completion**: TBD (8 weeks from start)  
**Current level** (1–5): 1 (brand new to Java; experienced with TypeScript/JS, Node.js, Express, and MongoDB, with Angular, SQL, and System Design in progress)  
**Hours/week available**: 6–8  
**Target role/company**: Java backend (Spring); no specific company. `progress/job-market.md` has no postings logged yet, so scope follows [`topics/Java/README.md`](../../topics/Java/README.md). Reprioritize when postings arrive.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Trace core language behavior from memory: primitives vs. references, pass-by-value, `String` immutability and the string pool, autoboxing, `final`/`static`, and the `equals`/`hashCode` contract.
- [ ] Choose between interfaces, abstract classes, records, and sealed types, predict overload vs. override dispatch, and use pattern matching idiomatically.
- [ ] Explain generics precisely: invariance, wildcards (PECS), type erasure and what it makes impossible, and how erasure differs from TypeScript's type removal.
- [ ] Choose the right collection with correct complexity reasoning, and walk through `HashMap` step by step: hash spreading, bucket index, collisions, treeification, and resizing.
- [ ] Use lambdas, Streams, and `Optional` fluently, explain lazy evaluation, and handle exceptions idiomatically (checked vs. unchecked, `finally`, try-with-resources).
- [ ] Reason about concurrency through the Java Memory Model: name the happens-before edge that makes code correct, and use `synchronized`, `volatile`, `ExecutorService`, `CompletableFuture`, `ConcurrentHashMap`, and virtual threads appropriately.
- [ ] Explain JVM internals at interview depth (class loading, stack vs. heap, generational GC and collectors, JIT) and diagnose a leak from a heap dump.
- [ ] Build and test a Spring Boot REST API, and explain IoC/DI, bean scopes, auto-configuration, and the request path from memory.
- [ ] Explain and demonstrate Spring Data JPA's N+1 problem, lazy loading, `@Transactional` pitfalls, propagation and isolation, connection-pool exhaustion, and schema migrations, plus Spring Security basics.
- [ ] Implement data structures and algorithms idiomatically in Java, with correct complexity analysis.

**Definition of "ready"**: I can solve Medium-level problems on this topic within 20 minutes with clean code and correct complexity analysis. I can also answer the README's interview buckets cold, stating the exact mechanism rather than just the general shape, and I have passed a timed Java mock interview with no hints.

**What 8 weeks can honestly deliver**: roughly level 3 of 5, meaning solid on core Java and able to discuss Spring and build small services with it, without production Spring experience. The 20-minute Medium target is a stretch: the Algorithms & DS track has not started, and this plan's roughly 11 problems build Java fluency, not general algorithm speed. Expect to meet the target on patterns practiced here. Unfamiliar Mediums need the [Data Structures](../data-structures/plan.md) and [Algorithms](../algorithms/plan.md) plans.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting. Check a box only after explaining the concept cold, since earlier success often slips:
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — **possible gap**: the tracker lists Algorithms & DS as not started, and the only problems logged in `practice/problems/` are SQL. Self-check before Week 1; it is required for every problem from Week 1 onward and is central to Week 3.
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — **possible gap**, for the same reason. Use it on every problem in this plan.
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — the language-agnostic SOLID/OOP foundation that Week 2 applies in Java.
- [ ] [Garbage Collection & Reachability](../../memory/concepts/garbage-collection-reachability.md) — the reachability and leak model. Week 6 adds JVM generations, collectors, and tooling on top.
- [ ] [Event Loop Ordering](../../memory/concepts/event-loop-ordering.md) — contrast only. Java runs on real threads over a shared heap, so the single-threaded ordering rules do not transfer to Weeks 5 and 7.
- [ ] [Server-Derived Authorization](../../memory/patterns/server-derived-authorization.md) — applied directly in Week 8's Spring Security work.
- [ ] [HTTP App Testability Pattern](../../memory/patterns/http-app-testability-pattern.md) — useful comparison for Week 7's Spring test slices.
- [ ] [SQL Joins Pitfalls](../../memory/patterns/sql-joins-pitfalls.md) — Week 8's JPA work assumes comfort with joins and fan-out. The SQL plan is still in progress, so review this before Week 8.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [dev.java — Learn](https://dev.java/learn/) | Website (primary tutorial, Weeks 1–5) | High |
| *Effective Java*, 3rd ed. (Joshua Bloch) — read the items named in each week, not cover to cover | Book | High |
| *Java Concurrency in Practice* (Brian Goetz et al.) — only the chapters named in Week 5; predates virtual threads and `CompletableFuture` | Book | High |
| [Oracle Java SE documentation](https://docs.oracle.com/en/java/javase/) — API reference and the HotSpot GC Tuning Guide | Website | High |
| [Spring Boot reference documentation](https://docs.spring.io/spring-boot/) | Website | High |
| [Spring Framework reference documentation](https://docs.spring.io/spring-framework/reference/) — core container (IoC) and web sections | Website | High |
| [Spring Guides](https://spring.io/guides) and [Spring Initializr](https://start.spring.io/) | Website / Tool | High |
| [Spring Data JPA reference documentation](https://docs.spring.io/spring-data/jpa/reference/) | Website | High |
| [Spring Security reference documentation](https://docs.spring.io/spring-security/reference/) | Website | Medium |
| [Baeldung](https://www.baeldung.com/) — focused how-tos; check the Spring version, since older articles may use removed APIs such as `WebSecurityConfigurerAdapter` or `@MockBean` | Website | Medium |
| [Hibernate ORM documentation](https://hibernate.org/orm/documentation/) | Website | Medium |
| [Flyway documentation](https://documentation.red-gate.com/flyway) | Website | Medium |
| [HikariCP](https://github.com/brettwooldridge/HikariCP) — Spring Boot's default connection pool | Website | Medium |
| [JUnit](https://junit.org/) and [Mockito](https://site.mockito.org/) | Website | Medium |
| [Eclipse Temurin (Adoptium)](https://adoptium.net/) — JDK download; use a current LTS, JDK 21 or newer | Tool | Medium |
| [Apache Maven guides](https://maven.apache.org/guides/) | Website | Medium |
| [LeetCode](https://leetcode.com/) — problems named in the weekly tasks | Website | Medium |
| [Java Language Specification](https://docs.oracle.com/javase/specs/) — Chapter 17 (Threads and Locks) as the reference for the Memory Model; look things up here, don't read it through | Reference | Low |

---

## Week-by-Week Plan

**Pacing warning**: 6–8 h/week across this scope is tight for a new learner. The full plan is estimated at 60–69 hours, against 48–64 available. These estimates assume all the hours go to Java; if they are shared with Angular, SQL, or System Design, this schedule will not hold.

| Week | Estimate | Verdict |
|---|---|---|
| 1 | 7–8 h | Tight but achievable; prior experience helps, though the tooling is new |
| 2 | 7–8 h | Tight; generics and erasure are the hard part |
| 3 | 7 h | Achievable |
| 4 | 6–7 h | Achievable; TypeScript and RxJS experience helps |
| 5 | 10–12 h | **Too aggressive**: new mental model, more than a week's hours. Overflow goes into Week 6 |
| 6 | 5–6 h | Deliberately light, to absorb Week 5 overflow |
| 7 | 8–9 h | Tight; no slack at 6 h/week |
| 8 | 10–12 h | **Too aggressive**: JPA, data-layer operations, security, and the mock, even with security reduced to basics and JWT left as discussion only |

**What gets cut first, in order** (saves about 7–8 hours in total):
1. Week 6: JIT and class-loader depth become recognition level only; skip the ZGC log comparison.
2. Week 5: skip the deadlock lab; limit `CompletableFuture` to `thenApply`, `thenCompose`, `allOf`, and `exceptionally`.
3. Week 8: Spring Security becomes concept drills with no hands-on build.
4. Weeks 3–4: do one LeetCode problem per week instead of two or three, and skip the manual LRU implementation.
5. Weeks 7–8: Actuator and Flyway become reading only, with no hands-on build.

**Never cut**: weekly cold recall, the `equals`/`hashCode` contract, `HashMap` internals, happens-before, N+1 and `@Transactional`, and the final mock.

**At a steady 6 h/week, cuts alone do not close the gap.** With no job deadline, extend to 10 weeks by giving Weeks 5 and 8 two weeks each, rather than cutting further. At 8 h/week, Weeks 1–7 fit with the Week 5 spillover, but Week 8 needs a ninth week.

**Rules for every week**:
- **Cold recall**: each week opens with 15 minutes of closed-book recall, answered before looking anything up. Apply the tracker's "Active Weak Areas" rule: log a hint or miss there as a new or reset row.
- **Checkpoints**: run them cold, at least a day after the last study session, with no notes or IDE. Use `/quiz Java` so snippets are fresh, and predict before running. A correct result without the exact mechanism is not a pass; a failed checkpoint item goes into the tracker and the next week's recall.
- **Code and logs**: runnable code goes in `sandbox/Java/week-<N>/<exercise>/`, problems go in `practice/problems/` (use `/add-problem`), and each session gets a `progress.md` entry and session notes.
- **Shared memory**: once you can explain each one cold, add it to `memory/` and `memory/index.md`: `hash-table-internals` (Week 3), `java-memory-model-happens-before` and `threads-vs-event-loop` (Week 5), and `orm-n-plus-one` (Week 8). The C#, Python, Django, and Prisma plans can reuse them.

---

### Week 1: Java, the JDK & Core Language
**Goal**: Build, run, and test Java from the command line, and trace value, reference, and equality behavior from memory.  
**Tasks**:
- [ ] Cold recall: no Java material exists yet, so take the 3 oldest due rows from the tracker's "Active Weak Areas", then explain the prerequisite complexity concepts aloud.
- [ ] Set up: install a JDK and IntelliJ IDEA. Use `javac`, `java`, and `jshell`, then run `javap -c` on one class to see bytecode. Be able to explain JDK vs. JRE vs. JVM, compared to `tsc` plus Node.
- [ ] Implement: a Maven project with one JUnit test in `sandbox/Java/week-1/hello-maven/`. Map `pom.xml` onto `package.json`, and Maven phases onto npm scripts.
- [ ] Read: dev.java — language basics, classes and objects, numbers and strings. Skim syntax, and focus on what differs from TypeScript: primitives vs. `number`, integer division and overflow, nominal vs. structural typing, `==` vs. `===`, `final` vs. `const`, and `this` being optional in Java (with the shadowing trap when a parameter matches a field name).
- [ ] Trace: in `sandbox/Java/week-1/value-semantics/`, write down predictions for 6–8 snippets, then run them: parameter reassignment vs. mutation, `final` references to mutable objects, boxed `==` inside and outside the `Integer` cache, and literal, `new String`, runtime-concatenated, and `intern()`ed strings.
- [ ] Read: *Effective Java* Items 10–11 (`equals`, `hashCode`) and Item 61 (primitives vs. boxed).
- [ ] Implement: in `sandbox/Java/week-1/equals-hashcode/`, a `Money` class that overrides `equals` but not `hashCode`. Watch a `HashSet` misbehave, fix it, then replace it with a `record` and compare.
- [ ] Solve: Two Sum and Valid Anagram in Java, with complexity analysis.

**Checkpoint**: Given a fresh snippet mixing parameter reassignment, boxed comparison, and string identity, can I predict every output and say exactly why (which object, which cache, compile-time or runtime)? Can I name the exact `HashSet` step that fails when `hashCode` is missing, rather than just saying "it breaks the contract"?

---

### Week 2: OOP, Generics & Type Erasure
**Goal**: Predict dispatch behavior, model domains with modern Java types, and explain what erasure does at compile time and at runtime.  
**Tasks**:
- [ ] Cold recall (Week 1): state the `equals`/`hashCode` contract, explain Java's pass-by-value with a reference argument, and predict a boxed `==` at a value of your choice.
- [ ] Review: [OOP Principles](../../memory/concepts/oop-principles.md) as the foundation, then read dev.java on inheritance, interfaces, and generics.
- [ ] Read: *Effective Java* Items 18, 20 (composition, interfaces), then 26, 28, 31 (raw types, lists vs. arrays, bounded wildcards).
- [ ] Trace: in `sandbox/Java/week-2/dispatch-trace/`, predict then run overload vs. override selection, field hiding, static method hiding, and an overridable method called from a constructor.
- [ ] Implement: in `sandbox/Java/week-2/sealed-results/`, a `sealed` interface with `record` implementations and an exhaustive pattern-matching `switch`. Compare it with a TypeScript discriminated union and a `never` check.
- [ ] Implement: in `sandbox/Java/week-2/generics-lab/`, a generic class and a utility using `? extends` and `? super` (PECS). Show why `List<Dog>` is not a `List<Animal>`, and contrast it with covariant arrays and `ArrayStoreException`.
- [ ] Trace: in `sandbox/Java/week-2/erasure-lab/`, collect what erasure forbids (`new T[]`, `instanceof List<String>`, an overload clash), use `javap` to find a bridge method and a compiler-inserted cast, and trigger heap pollution with a raw type. Note where the `ClassCastException` surfaces.
- [ ] Solve: Min Stack in Java, with complexity analysis.

**Checkpoint**: Given a fresh class hierarchy, can I predict output and say for each call whether it was resolved at compile time or at runtime, and why? Can I explain what happens to a generic type after compilation, where the failing cast comes from under heap pollution, and exactly how this differs from TypeScript erasing its types?

---

### Week 3: Collections & HashMap Internals
**Goal**: Pick collections with correct complexity reasoning, and explain `HashMap` at source-code precision.  
**Tasks**:
- [ ] Cold recall (Weeks 1–2): overload vs. override resolution, what PECS means with an example, and which `equals`/`hashCode` mistakes break a `HashSet`.
- [ ] Review: [Complexity Analysis](../../memory/concepts/complexity-analysis.md), then read dev.java on the Collections Framework.
- [ ] Read: the implementation notes and the `hash`, `putVal`, and `resize` methods in the JDK's `HashMap.java` source (open it from the IDE).
- [ ] Implement: in `sandbox/Java/week-3/mini-hashmap/`, a simplified generic hash map with hash spreading, power-of-two bucket indexing, chaining, and resizing, plus JUnit tests. Treeification is explain-only.
- [ ] Trace: in `sandbox/Java/week-3/hashmap-trace/`, predict then run keys with a constant `hashCode`, a key mutated after insertion, and a `ConcurrentModificationException` from removing during iteration.
- [ ] Practice: from memory, write the complexity table for `ArrayList`, `LinkedList`, `ArrayDeque`, `HashMap`, `LinkedHashMap`, `TreeMap`, and `PriorityQueue`, including what each guarantees about ordering. Contrast with JS `Map`'s insertion order, and explain why `LinkedList` usually loses to `ArrayList` in practice.
- [ ] Solve: Group Anagrams, Top K Frequent Elements, and LRU Cache (with `LinkedHashMap`, then manually), with complexity analysis.

**Checkpoint**: Can I walk through `put` from `hashCode()` to the stored node, naming the spread, the index calculation, the collision path, the treeification conditions, and what triggers a resize and what happens to entries during it? Given a fresh snippet with a mutable key, can I predict the lookup result and name the exact step that misses?

---

### Week 4: Lambdas, Streams, Optional & Exceptions
**Goal**: Write idiomatic functional-style Java, explain lazy evaluation exactly, and trace exception control flow.  
**Tasks**:
- [ ] Cold recall (Weeks 1–3): `HashMap` `put` walkthrough, what erasure removes and what the compiler inserts, and when `TreeMap` beats `HashMap`.
- [ ] Read: dev.java on lambdas, the Stream API, and exceptions; *Effective Java* Items 42, 45, 46 (lambdas, streams), 55 (`Optional`), and 9, 69–71 (try-with-resources, exception use).
- [ ] Trace: in `sandbox/Java/week-4/stream-laziness/`, predict then run a pipeline with no terminal operation, per-element processing order using `peek`, short-circuiting with `findFirst`, and reusing a consumed stream. Contrast with eager JS array methods and cold RxJS Observables.
- [ ] Trace: capture rules for lambdas, including why a captured local must be effectively final, and how that differs from a JS closure capturing a binding.
- [ ] Implement: in `sandbox/Java/week-4/stream-refactors/`, rewrite 3–4 loops using `map`, `flatMap`, `groupingBy`, and `toMap` (including its duplicate-key failure). Keep a loop where it reads better, and say why.
- [ ] Implement: in the same folder, refactor null-returning code to `Optional`, showing `orElse` vs. `orElseGet` evaluation and where `Optional` should not be used.
- [ ] Trace: in `sandbox/Java/week-4/exception-trace/`, predict then run `return` in `try` and `finally`, try-with-resources close order, and suppressed exceptions. Compare checked exceptions with JS, where nothing forces handling.
- [ ] Solve: Merge Intervals and Kth Largest Element in an Array (using `PriorityQueue`), with complexity analysis. Use `Integer.compare` in comparators, and explain why subtraction is a bug.

**Checkpoint**: Given a fresh Stream pipeline with side effects, can I predict the exact print order, or that nothing prints, and explain why? Given a `try`/`finally`/try-with-resources snippet, can I state the returned value, the close order, and which exception propagates and which is suppressed?

---

### Week 5: Concurrency & the Java Memory Model
**Goal**: Replace the event-loop mental model with threads over shared memory, and justify correctness by naming a happens-before edge.  
**Pacing**: too aggressive for one week. Prioritize the race, visibility, and executor labs, and let the rest spill into Week 6.  
**Tasks**:
- [ ] Cold recall (Weeks 1–4): Stream laziness, try-with-resources order, and `HashMap` resizing. Then contrast: why is `count++` safe between `await`s in Node, and what do `worker_threads` share by default?
- [ ] Review: [Event Loop Ordering](../../memory/concepts/event-loop-ordering.md) as a contrast. Java threads share the heap by default, the reverse of `worker_threads`' message passing.
- [ ] Read: *Java Concurrency in Practice* Chapters 1–3 and 6, then Chapter 16 for the Memory Model; *Effective Java* Items 78, 80, 81; dev.java on concurrency.
- [ ] Implement: in `sandbox/Java/week-5/lost-update/`, reproduce lost updates on a shared `count++`. Fix it with `synchronized`, then `AtomicInteger`, then a `ReentrantLock`, and explain the read-modify-write steps.
- [ ] Implement: in `sandbox/Java/week-5/visibility/`, a stop-flag loop with and without `volatile`. It may not reproduce on your machine, and "not observed" is not "correct". State the happens-before rule for `volatile`, why it does not fix `count++`, and why double-checked locking needs it.
- [ ] Implement: in `sandbox/Java/week-5/executor-pipeline/`, an `ExecutorService` fan-out with proper shutdown, then the same with `CompletableFuture`. Map `thenApply` and `thenCompose` onto Promise chaining, and note which thread pool runs each stage. Predict when `supplyAsync` starts its work: it is submitted immediately, like a Promise executor and unlike a Stream or a cold Observable.
- [ ] Implement: in `sandbox/Java/week-5/concurrent-map/`, show a check-then-act race using `get` then `put` on `ConcurrentHashMap`, and fix it with `merge` or `compute`. Read how it locks on write and why it rejects nulls.
- [ ] Implement: in `sandbox/Java/week-5/virtual-threads/`, run the same blocking workload on a fixed platform pool and on virtual threads. Explain what happens when a virtual thread blocks, why they do not help CPU-bound work, and how pinning differs before and after JDK 24.
- [ ] Practice: in `sandbox/Java/week-5/deadlock/`, build a lock-ordering deadlock, capture it with `jcmd <pid> Thread.print`, and fix it (cut first if over time).
- [ ] Solve: Print in Order and Print FooBar Alternately, naming the happens-before edge each solution relies on.

**Checkpoint**: Given a fresh snippet with unsynchronized shared state, can I say which values are possible, including the surprising ones, and name the missing happens-before edge? Can I explain exactly why `volatile` is sufficient in one scenario and not in another, and choose between `synchronized`, atomics, and `ConcurrentHashMap` for a new case?

---

### Week 6: JVM Internals & Garbage Collection
**Goal**: Explain what the JVM does with running code and memory, and diagnose a real leak from tooling output. First finish any Week 5 overflow.  
**Tasks**:
- [ ] Cold recall (Weeks 1–5, heavy on Week 5): happens-before rules from memory, `volatile` vs. `synchronized`, and predicting a lost-update result. Concurrency is the material most likely to slip.
- [ ] Review: [Garbage Collection & Reachability](../../memory/concepts/garbage-collection-reachability.md), then read the Oracle HotSpot GC Tuning Guide's introductory chapters on generations and the available collectors, and *Effective Java* Item 7.
- [ ] Trace: in `sandbox/Java/week-6/memory-areas/`, say for each variable whether it lives on the stack or heap, then trigger a `StackOverflowError` and a heap `OutOfMemoryError`, and explain the difference. Include how a thread's stack relates to the shared heap.
- [ ] Implement: in `sandbox/Java/week-6/heap-leak/`, leak through a static collection, then run with `-Xmx64m -XX:+HeapDumpOnOutOfMemoryError`. Open the dump in Eclipse MAT or VisualVM, trace the path to the GC root, and fix it. Compare with heap snapshots in Node, and note that a Java lambda captures only what it uses.
- [ ] Practice: in the same project, read `-Xlog:gc` output under G1, then under ZGC (`-XX:+UseZGC`). Identify young collections, mixed collections, and pause times, and explain each collector's trade-off.
- [ ] Trace: in `sandbox/Java/week-6/class-init/`, predict the static initialization order across a hierarchy. Learn loading/linking/initialization, parent delegation, and `ClassNotFoundException` vs. `NoClassDefFoundError`.
- [ ] Read: JIT basics — interpreter, tiered C1/C2 compilation, warm-up, escape analysis — and compare with V8.
- [ ] Solve (timed, 25 min): Binary Tree Level Order Traversal using `ArrayDeque`, with [BFS/DFS Template](../../memory/patterns/bfs-dfs-template.md) reviewed afterward.

**Checkpoint**: Given a fresh leak description or heap-dump excerpt, can I name the root, the reference chain, and the fix? Can I walk an object from allocation in Eden through promotion, say what triggers each collection and what stops the application, and explain why a young collection is usually cheap?

---

### Week 7: Spring Boot Core, REST & Testing
**Goal**: Build and test a REST API, and explain what Spring is doing behind each annotation.  
**Tasks**:
- [ ] Cold recall (Weeks 1–6): GC root and leak walkthrough, happens-before, and `equals`/`hashCode`. Then: are Tomcat threads and a shared singleton a problem, and when?
- [ ] Read: Spring Framework reference (IoC container) and Spring Boot reference (auto-configuration, web); the Spring Guide "Building a RESTful Web Service".
- [ ] Implement: use Spring Initializr to create `sandbox/Java/week-7/task-api/`, reusing the task-tracker domain from the Express plan so effort goes to Spring rather than the domain. Add CRUD endpoints with `@RestController`, record DTOs, `@Valid`, and centralized errors through `@RestControllerAdvice`, comparing with `zod` and Express error middleware.
- [ ] Implement: constructor injection and one interface with two implementations, using `@Primary` and `@Qualifier`. Contrast Spring's application context with Angular's hierarchical injectors. Predict the failure for two beans of one type with no `@Primary` (`NoUniqueBeanDefinitionException`) and for two beans with one name (`BeanDefinitionOverrideException` at startup, since Boot disables overriding by default), and contrast both with Angular's last-registration-wins and nearest-injector rules.
- [ ] Trace: log instance identity to compare singleton, prototype, and request scopes. Predict what happens when a prototype bean is injected into a singleton, and when a singleton holds mutable state across request threads.
- [ ] Trace: run with `--debug` and read the conditions report. Define your own bean to make an auto-configuration back off, and be able to expand `@SpringBootApplication` into what it combines.
- [ ] Implement: a `OncePerRequestFilter` and a `HandlerInterceptor` that both log, then write out the request path through filters, `DispatcherServlet`, interceptors, and the controller. Map it onto Express middleware and contrast thread-per-request with the event loop. Decide where request logging, authentication, and body parsing belong in that order, and justify each placement before checking.
- [ ] Implement: `application.yml` with `dev` and `test` profiles, plus a validated `@ConfigurationProperties` class that stops startup on a missing value, compared with the Express plan's fail-fast config. Add Actuator, and predict which endpoints are exposed over HTTP by default before checking.
- [ ] Implement: `@WebMvcTest` with MockMvc plus `@MockitoBean`, and one `@SpringBootTest`. Compare with [HTTP App Testability Pattern](../../memory/patterns/http-app-testability-pattern.md). Assert the exact response shape, not the absence of a wrong value.

**Checkpoint**: Can I trace a request from socket to controller and back from memory, including which thread runs it and where a thrown exception is translated into a response? Given a fresh scenario with a prototype bean inside a singleton, or mutable singleton state, can I predict the behavior and explain why? Timed, 25 minutes: add a validated endpoint with a test, no hints.

---

### Week 8: Spring Data JPA, Security Basics & Mock Interview
**Goal**: Reproduce and fix JPA's classic failures, explain Spring Security's request flow, and test everything in a mock interview.  
**Pacing**: too aggressive. Order is JPA first, then transactions, pooling, and migrations. The mock is mandatory, and security takes what remains. A second mock is out of scope unless a ninth week is added.  
**Tasks**:
- [ ] Cold recall (Weeks 1–7): Spring request path, bean scopes, checked vs. unchecked exceptions, and `ConcurrentHashMap` check-then-act.
- [ ] Read: Spring Data JPA reference; Spring Guide "Accessing Data with JPA"; Hibernate docs on fetching. Review [SQL Joins Pitfalls](../../memory/patterns/sql-joins-pitfalls.md) for fan-out.
- [ ] Implement: copy the API to `sandbox/Java/week-8/task-api/` and add `Project` and `Task` entities with an in-memory database and SQL logging on. Reproduce N+1 and count the queries, then fix it with `JOIN FETCH` and `@EntityGraph`. Add `Pageable` to the list endpoint and account for the extra count query, then explain the problem with `JOIN FETCH` on a collection plus pagination.
- [ ] Trace: predict then run lazy loading outside a transaction (`LazyInitializationException`), with and without `spring.jpa.open-in-view`, and the default fetch types of `@ManyToOne` and `@OneToMany`.
- [ ] Trace: predict then run the `@Transactional` traps: self-invocation bypassing the proxy, a checked exception not rolling back, and dirty checking without calling `save`. Add `@Version`, and explain why optimistic locking addresses write-write races, unlike a cache, and why it does not catch write skew across different rows.
- [ ] Trace: predict then run `REQUIRED` vs. `REQUIRES_NEW`, including the `UnexpectedRollbackException` when an outer method catches an inner `REQUIRED` failure. Name the anomalies each isolation level prevents, and your database's default level.
- [ ] Trace: set HikariCP's `maximum-pool-size` to 2 with a short `connection-timeout`, hold connections in a slow `@Transactional` method, and predict what concurrent requests see. Explain why a remote call inside a transaction can exhaust the pool even with idle Tomcat threads, and why virtual threads do not fix it.
- [ ] Implement: replace generated schema with Flyway migrations and `ddl-auto=validate`, then add a second migration that adds a column. Explain why `ddl-auto=update` is unsafe in production, and what makes a migration safe during a rolling deploy.
- [ ] Implement: one `@DataJpaTest` that asserts the query count or fetched shape for the N+1 fix.
- [ ] Implement: a `SecurityFilterChain` with HTTP Basic, in-memory users, and role rules. Derive task ownership from the `Authentication`, per [Server-Derived Authorization](../../memory/patterns/server-derived-authorization.md), and test 401 vs. 403, naming the component that produces each. Predict access before and after adding rules: what is the default once Spring Security is on the classpath, and which `requestMatchers` rule applies when two match? JWT is discussion-only: be able to map it from the Express plan, including the different responses to a leaked signing secret and to one compromised token.
- [ ] Mock interview: `/mock Java`, Mixed format, 40 minutes, no hints, covering core Java or concurrency plus one coding problem. It saves to `practice/mock-interviews/`.
- [ ] Log: review the debrief and open tracker rows, and list what remains. Items first flagged in Weeks 7–8 cannot reach 2/2 before the plan ends because of the 7-day rule, so schedule them beyond it.

**Checkpoint**: Given a fresh entity model and service method, can I predict the SQL statement count, any `LazyInitializationException`, and whether the transaction rolls back, each with the exact mechanism (proxy, persistence context, rollback rule)? Can I say what a request experiences when the connection pool runs out, and why? Can I trace a request through the security filter chain to a 401 or 403? Final: the mock is passed with no hints, or its gaps are logged and scheduled.

---

## Add If Postings Ask
*(Found in the 2026-11-01 review. These are left out of the weekly plan and its estimates, which are already over the available hours.)*
- [ ] Reflection and custom annotations: how Spring reads them at runtime
- [ ] Enums, interface default methods, and `String` vs. `StringBuilder`
- [ ] Gradle, as an alternative to Maven
- [ ] Spring caching (`@Cacheable`) and AOP, including why self-invocation bypasses the proxy, as with `@Transactional`
- [ ] Testcontainers and Docker, for testing against a real database rather than an in-memory one

---

## Resources Used
*(Track what actually helped)*
