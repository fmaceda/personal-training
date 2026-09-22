# Memory Base — Index

This is the master index of all shared concepts and patterns in the knowledge base.
When starting a new study plan, check here first before writing new notes.

---

## Concepts (`memory/concepts/`)

| File | Description | Used By |
|---|---|---|
| [complexity-analysis.md](concepts/complexity-analysis.md) | Big-O, Big-Theta, Big-Omega; time and space analysis rules | algorithms, data-structures, all coding topics |
| [recursion-fundamentals.md](concepts/recursion-fundamentals.md) | Recursion mechanics, base cases, call stack mental model | algorithms, trees, graphs, DP |
| [problem-solving-framework.md](concepts/problem-solving-framework.md) | UMPIRE / structured approach for coding problems | all coding topics |
| [oop-principles.md](concepts/oop-principles.md) | SOLID, encapsulation, inheritance, polymorphism, composition | system-design, OOP languages |
| [garbage-collection-reachability.md](concepts/garbage-collection-reachability.md) | GC reachability model for memory leaks; common sources (unbounded listeners, closures, unbounded caches) | Node.js, system-design, any GC'd-language interview question |
| [event-loop-ordering.md](concepts/event-loop-ordering.md) | Event loop phases, `nextTick`/Promise microtask drain-to-exhaustion semantics, `setTimeout` vs. `setImmediate` ordering | Node.js, any async-ordering interview question |

## Patterns (`memory/patterns/`)

| File | Description | Used By |
|---|---|---|
| [two-pointers.md](patterns/two-pointers.md) | Two-pointer technique: when to use, template, variations | arrays, strings, linked-lists |
| [sliding-window.md](patterns/sliding-window.md) | Fixed and variable sliding window patterns | arrays, strings |
| [bfs-dfs-template.md](patterns/bfs-dfs-template.md) | BFS/DFS code templates and when to prefer each | graphs, trees |
| [dp-patterns.md](patterns/dp-patterns.md) | DP problem identification, top-down vs bottom-up, common sub-patterns | dynamic-programming |
| [system-design-checklist.md](patterns/system-design-checklist.md) | Step-by-step system design interview checklist | system-design |
| [star-storytelling.md](patterns/star-storytelling.md) | STAR method for behavioral questions + story bank template | behavioral |
| [sql-window-functions.md](patterns/sql-window-functions.md) | Window function syntax, ranking, LAG/LEAD, running totals, frame clauses | SQL |
| [sql-joins-pitfalls.md](patterns/sql-joins-pitfalls.md) | Join type reference, fan-out/duplicate-row traps, NULL behavior, EXISTS vs IN | SQL |
| [sql-aggregation-pitfalls.md](patterns/sql-aggregation-pitfalls.md) | WHERE vs HAVING, the "HAVING needs SELECT" misconception, double-aggregating a pre-aggregated column, COUNT(*) vs COUNT(column) | SQL |
| [stream-backpressure.md](patterns/stream-backpressure.md) | `highWaterMark`, `write()`'s boolean return, `'drain'` event, why `pipeline()` beats manual `.pipe()` chaining | Node.js, system-design (large-payload handling) |
| [http-app-testability-pattern.md](patterns/http-app-testability-pattern.md) | Splitting app construction (`app.js`) from server startup (`server.js`) so integration tests can hold a bare app without binding a real port; Supertest's ephemeral-port mechanism; mocking a dependency to force an otherwise-unreachable error path; the `.env.test`-missing gotcha with fail-fast config validation | Express, Node.js, any HTTP-framework testing |
| [server-derived-authorization.md](patterns/server-derived-authorization.md) | Never trust a client-supplied field (e.g. `createdBy`, `role`) for an authorization/ownership decision — always derive it from the verified/authenticated identity server-side; a type mismatch can expose the bug, but fixing the type alone doesn't fix the underlying trust-boundary violation | Express, MongoDB, MEAN-stack integration, any auth/ownership/RBAC design |
| [mongodb-embed-vs-reference.md](patterns/mongodb-embed-vs-reference.md) | Decision checklist for embed vs. bucket vs. plain reference vs. junction collection in a document-store schema, in priority order, with a YAGNI default toward the simplest pattern | MongoDB, any document-store schema design |
| [mongodb-shard-key-selection.md](patterns/mongodb-shard-key-selection.md) | Shard-key selection heuristics — cardinality/distribution/monotonicity criteria, the "hot tenant" per-value-skew nuance, the leading-prefix targeting rule, and the single-hashed-field constraint | MongoDB, any horizontally-partitioned data store |

---

## How to Use This Index

1. **Before studying a new topic**: Search this index for prerequisite concepts
2. **During a session**: If you use a concept from memory, note it in your session log
3. **After a session**: If you encountered something new and reusable, add it here
4. **Cross-references**: Each memory file lists which study plans reference it

## Adding New Entries
- Concepts: foundational knowledge (what something IS)
- Patterns: reusable techniques (how to DO something repeatedly)
- Keep each file focused — one concept or pattern per file
- Update this index when adding a new file
