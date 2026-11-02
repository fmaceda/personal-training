# Study Plan: System Design

**Created**: 2026-08-12<br>
**Target completion**: 2026-09-16<br>
**Current level** (1–5): 1<br>
**Hours/week available**: 10<br>
**Target role/company**: Full Stack Engineer<br>

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Run the full [system-design interview framework](../../memory/patterns/system-design-checklist.md) unprompted — clarify requirements, estimate capacity, sketch a high-level design, define the data model/API, deep-dive on 1–2 components, and discuss bottlenecks/trade-offs
- [ ] Explain and apply core scalability concepts (horizontal vs vertical scaling, caching layers, CDNs) and distributed-systems fundamentals (CAP theorem, consistency models, availability trade-offs) fluently
- [ ] Reason about the data layer under load: SQL vs NoSQL selection, sharding, replication, indexing, and caching strategies (cache-aside, write-through, write-back)
- [ ] Design at least 5–6 classic systems end-to-end from memory (URL shortener, rate limiter, web crawler, Twitter-style feed, notification system, distributed cache, chat system) with reasonable capacity estimates and named trade-offs
- [ ] Compare API design approaches (REST/GraphQL/gRPC) and know when message queues/async processing fit into a design
- [ ] Design for failure: idempotency, retries with backoff and jitter, timeouts, circuit breakers, sagas vs. two-phase commit, the outbox pattern, and observability (metrics, logs, traces, SLOs)
- [ ] Narrate a full design out loud within a 45-minute mock-interview format, defending decisions when pushed on trade-offs

**Definition of "ready"**: Given a new, unseen system-design prompt, I can drive the full checklist end-to-end in ~35–40 minutes, produce a coherent high-level diagram (verbally or sketched), and justify every major trade-off (consistency vs availability, SQL vs NoSQL, cache strategy, etc.) without being led.

---

## Prerequisite Concepts
Check `memory/index.md` — these are already tagged `Used By: system-design`, so no new memory entries are needed to start:
- [ ] [System Design Checklist](../../memory/patterns/system-design-checklist.md) — the 6-step framework (clarify requirements → capacity estimation → high-level design → data model/API design → deep dive → bottlenecks/trade-offs) this entire plan is built around, plus SQL-vs-NoSQL / cache-strategy / push-vs-pull trade-off tables and latency numbers to memorize
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — SOLID and OOP fundamentals; useful for API/object modeling deep-dives and for object-oriented design questions that sometimes accompany system-design rounds

**Note on overlap**: The SQL-vs-NoSQL trade-off content in the checklist above overlaps with the active [SQL study plan](../SQL/plan.md). This plan treats that comparison at a system-design level (when to shard/replicate, CAP implications); it does not re-teach SQL query mechanics — see the SQL plan for that.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| *Designing Data-Intensive Applications* — Martin Kleppmann | Book | High |
| *System Design Interview – An Insider's Guide* (Vol. 1 & 2) — Alex Xu | Book | High |
| [ByteByteGo](https://bytebytego.com/) (newsletter + course + YouTube) | Website/Course | High |
| [High Scalability blog](http://highscalability.com/) — real-world architecture case studies | Website | Medium |
| [Grokking the System Design Interview](https://www.designgurus.io/course/grokking-the-system-design-interview) | Course | Medium |
| AWS/GCP architecture reference docs (load balancing, caching, message queues) | Docs | Medium |
| [Awesome System Design Resources (GitHub)](https://github.com/ashishps1/awesome-system-design-resources) | Curated list | Low |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Fundamentals — Scalability, CAP, and the Framework
**Goal**: Internalize the core vocabulary and the interview framework itself before touching any specific system.
**Tasks**:
- [ ] Read/Review: [System Design Checklist](../../memory/patterns/system-design-checklist.md) end-to-end; memorize the 6 steps and the latency numbers table
- [ ] Read: horizontal vs vertical scaling, load balancing basics, caching fundamentals, CDN basics (Kleppmann ch. 1 or ByteByteGo equivalent)
- [ ] Read: L4 vs. L7 load balancing, load-balancing algorithms, and how an API gateway differs from a load balancer
- [ ] Read: CAP theorem, consistency models (strong/eventual), availability trade-offs
- [ ] Drill: capacity estimation ("back-of-envelope" math) — practice 5 estimation prompts (e.g., "estimate storage for X users posting Y photos/day") until mental math is fast
- [ ] Note any recurring confusion (e.g., CAP vs PACELC) as a candidate weak area

**Checkpoint**: Given a one-line prompt ("design a pastebin"), can I clarify requirements and produce a capacity estimate in under 10 minutes without notes?

---

### Week 2: The Data Layer — SQL vs NoSQL, Sharding, Replication, Caching
**Goal**: Be fluent in choosing and defending a data-layer strategy under given constraints.
**Tasks**:
- [x] Review: SQL vs NoSQL trade-off table in the [checklist](../../memory/patterns/system-design-checklist.md) (cross-link to [SQL plan](../SQL/plan.md) for query-level mechanics if rusty)
- [x] Read: sharding strategies (range, hash, directory-based) and their failure modes (hot shards, rebalancing)
- [x] Read: replication (leader-follower, multi-leader, leaderless), replication lag, and consistency implications — leaderless only briefly noted, not drilled; light gap
- [x] Read: indexing at scale, and cache strategies (cache-aside, write-through, write-back, eviction policies) from the checklist's cache table
- [x] Drill: for 3 different scenarios (write-heavy, read-heavy, strong-consistency-required), pick and justify a database + caching strategy

**Checkpoint**: Can I explain, unprompted, when I'd shard vs replicate vs cache, and what breaks in each approach under high load? — Mostly yes; one corrected misconception: caching strategy alone does not solve concurrency-control problems (see Session 5 weak area).

---

### Week 3: Classic Designs — First Pass (Simpler Systems)
**Goal**: Run the full checklist end-to-end on simpler, well-bounded systems until the framework becomes automatic.
**Tasks**:
- [ ] Design (full framework, ~30–40 min each): URL Shortener, Rate Limiter, Web Crawler
- [ ] For each: clarify requirements → capacity estimate → high-level design → data model/API → 1 deep-dive → bottlenecks/trade-offs
- [ ] Rate Limiter specifically: compare token bucket vs sliding window vs fixed window and distributed-counter considerations
- [ ] Web Crawler specifically: cover BFS traversal, politeness/rate-limiting per domain, and dedup strategy
- [ ] Write a short design summary (bullet points) for each system into `topics/system-design/README.md` or a subtopic note

**Checkpoint**: Can I whiteboard (verbally or sketched) all 3 designs from a cold prompt within 35 minutes each, hitting every checklist step?

---

### Week 4: Classic Designs — Harder Pass + API Design + Messaging
**Goal**: Handle higher-complexity, fan-out-heavy systems and layer in API design and async processing.
**Tasks**:
- [ ] Design (full framework): Twitter-style Feed (fan-out-on-write vs fan-out-on-read), Notification System (push vs pull, retries, delivery guarantees), Distributed Cache (consistent hashing, eviction, replication), Chat System (WebSockets vs. long polling vs. SSE, presence, message ordering, offline delivery)
- [ ] Read: REST vs GraphQL vs gRPC — trade-offs, when each fits a given system
- [ ] Read: message queues & async processing (at-least-once vs exactly-once, ordering, dead-letter queues, backpressure)
- [ ] Read: log-based brokers such as Kafka (partitions, consumer groups, offsets, retention) vs. traditional queues, and which ordering and replay guarantees each gives
- [ ] Read: reliability patterns: idempotency keys, retries with backoff and jitter, timeouts, and circuit breakers. Explain why retrying without idempotency can double-charge a payment
- [ ] Read: distributed transactions: two-phase commit vs. sagas, and the outbox pattern. Explain the failure each one addresses
- [ ] Read: observability: metrics, logs, and traces, plus SLIs, SLOs, and error budgets
- [ ] Read (recognition level): leader election and consensus (Raft): what problem they solve, and which systems rely on them
- [ ] Retrofit Week 3's simpler designs with an explicit API design pass (REST endpoints) and note where a queue would help
- [ ] Note any system where the deep-dive step felt shallow — flag as a weak area

**Checkpoint**: Can I design the Twitter feed and justify fan-out-on-write vs fan-out-on-read based on read/write ratio, and pick an appropriate API + messaging approach for it?

---

### Week 5: Mock Interviews & Weak-Area Review
**Goal**: Simulate real interview conditions and close remaining gaps.
**Tasks**:
- [ ] Run 2–3 timed (45 min) mock interviews narrating full designs out loud (see `practice/mock-interviews/`) — mix a system from Weeks 3–4 with one unseen prompt
- [ ] Design (full framework, as fresh practice): choose at least 2 of File Storage (Dropbox-style), Video Streaming, and Typeahead Search
- [ ] Revisit this plan's rows in the tracker's "Active Weak Areas" and re-drill until resolved
- [ ] Re-do capacity estimation drills cold to confirm speed hasn't degraded
- [ ] Update `topics/system-design/README.md` with any new notes or memory-file candidates surfaced this month

**Checkpoint**: Given a completely unseen prompt, can I run the full framework end-to-end in ~35–40 minutes with no more than one clarifying nudge?

---

## Resources Used
*(Track what actually helped)*
