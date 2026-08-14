# Progress Log: System Design

---

## Session Log

### [2026-08-13] Session 1
**Duration**: ~30 min
**Covered**:
- Warm-up diagnostic: horizontal vs. vertical scaling (with trade-offs), CAP theorem (C/A/P definitions + why partition tolerance forces a C-vs-A choice) — both answered strong (3/3) on first try
- Capacity estimation drill: storage sizing for a photo-sharing app (10M DAU × 2 photos/day × 2MB), extended to a 5-year total, introduced **replication factor** (raw vs. provisioned storage, e.g. 73 PB raw → ~219 PB at 3x replication)
- Caching fundamentals: why a caching layer helps even with durable storage (latency, reduced origin load), and how CDNs specialize this for static content at geographically distributed edge locations

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Photo-app storage capacity estimate (single scenario) | Med | ✅ | Got the core multiplication and unit conversion (MB→GB→TB) unaided; needed a prompt to extend to a 5-year total and didn't know about replication factor until introduced |

**Self-rating** (1–5): 5<br>
**Key takeaway**: CAP theorem trade-offs, the math for back-of-envelope resource estimation, and the big latency/cost win from caching.<br>
**To revisit**: Replication factor / durability overhead was a genuine gap ("I don't know") before being introduced — worth a quick recall check next session. Week 1 still has unfinished tasks: load balancing basics, CDN basics in more depth, consistency models (strong/eventual) beyond the CAP framing, and 4 more capacity-estimation drills (only 1 of 5 done).

### [2026-08-13] Session 2
**Duration**: ~25 min
**Covered**:
- Warm-up recall: replication factor (strong — correctly explained distributed copies for fault tolerance) and caching vs. CDN distinction (good, but initially conflated CDN with caching in general — reinforced that CDN's defining trait is *geographic* edge distribution close to users, not just "fast access")
- Load balancing: what problem it solves, strategies (round-robin, least connections), health checks for fault tolerance, and Layer 4 vs. Layer 7 balancing
- Capacity estimation drill #2: QPS estimation for the photo app's read path (10M DAU × 20 reads/day → 200M req/day → ÷86,400s → ~2,315 avg QPS), plus the **peak factor** concept (2–3x average) for sizing real infrastructure

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Photo-app read QPS estimate | Med | ⚠️ | Correctly derived total daily requests, but on the first pass multiplied by seconds-in-a-day instead of dividing (rate vs. total direction confusion); self-corrected after a guiding question and landed on the right answer (~2,315 QPS) |

**Self-rating** (1–5): 5<br>
**Key takeaway**: Load balancer strategies (round-robin, least connections), L4 vs. L7 balancing, and applying a peak factor (avg × 2–3x) when sizing infrastructure from average-load estimates.<br>
**To revisit**: Rate-vs-total direction when converting units in estimation math (divide to go from total→rate, multiply to go the other way) — worth a quick recall check next session since it tripped them up once already. CDN-vs-generic-cache distinction also worth re-confirming. Week 1 still open: consistency models (strong/eventual) beyond the CAP framing, and 3 more capacity-estimation drills (2 of 5 done).

### [2026-08-13] Session 3
**Duration**: ~25 min
**Covered**:
- Warm-up recall: rate-vs-total unit conversion direction (strong — correctly divided for total→rate, multiplied for rate→total, no repeat of the Session 2 error) and CDN-vs-generic-cache distinction (strong — led with the geographic/edge-vs-origin distinction unprompted)
- Consistency models: strong vs. eventual consistency, real-world examples on both ends (decoupled async notification via message broker; classic like-count-vs-bank-balance framing), and the trade-off eventual consistency buys (latency, throughput, availability under partition) at the cost of a bounded staleness window
- Capacity estimation drill #3: upload bandwidth for the photo app (10M DAU × 10% uploading × 2MB → 2M MB/day → ÷86,400s → ~23.15 MB/s), then converted to the industry-conventional unit of Mbps (×8 → ~185 Mbps)

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Photo-app upload bandwidth estimate (MB/s → Mbps) | Med | ✅ | Correct on first pass end-to-end, including the bytes→bits conversion — no hints needed |

**Self-rating** (1–5): 5
**Key takeaway**: Strong vs. eventual consistency and when each is appropriate; bandwidth estimates are conventionally expressed in bits (Mbps), not bytes (MB/s).
**To revisit**: None flagged — both Session 2 gaps (unit-conversion direction, CDN distinction) resolved cleanly this session. Week 1 still open: 2 more capacity-estimation drills (3 of 5 done) before Week 1 is fully complete.

### [2026-08-13] Session 4
**Duration**: ~25 min
**Covered**:
- Warm-up recall (applied, not rote): strong vs. eventual consistency applied to a new scenario (live poll tally vs. official match result) — strong, correctly assigned both with trade-off reasoning; bandwidth estimation applied to a new scenario (video-conferencing concurrent upload → Gbps) — strong, applied the bytes→bits conversion unprompted
- Capacity estimation drill #4: server count from peak QPS (5,000–7,000 ÷ 500 req/s/server → 10–14 servers), plus **redundancy buffering** (N+1/N+2 on top of autoscaling, since autoscaling has spin-up delay and doesn't cover instantaneous failure)
- Capacity estimation drill #5: cache sizing for hot-set metadata (10% of 10M DAU × 5KB/user → 5 GB), contrasted against the 40 TB/day full-media storage number from Session 1 to reinforce *why* systems cache lightweight metadata/thumbnails rather than full media

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Server count from peak QPS + redundancy buffer | Med | ✅ | Correct division, plus unprompted reasoning that autoscaling alone isn't sufficient (spin-up delay) and a static buffer is still needed |
| Cache sizing for hot metadata set | Med | ✅ | Correct on first pass, no hints needed |

**Self-rating** (1–5): 5
**Key takeaway**: Server sizing needs a redundancy buffer on top of autoscaling (spin-up delay isn't instant), and caches should generally hold lightweight metadata/thumbnails rather than full media.
**To revisit**: None flagged — all warm-up items landed strong on first pass. Week 1 is now fully complete (all 5 capacity-estimation drills done, plus scaling, CAP, caching/CDN, load balancing, and consistency models). Next session should move into Week 2: SQL vs. NoSQL, sharding, replication, and cache strategies (cache-aside/write-through/write-back).

### [2026-08-14] Session 5
**Duration**: ~40 min
**Covered**:
- Warm-up recall: server sizing from peak QPS + redundancy buffer (strong — correct 20-server base division from 9,000÷450, plus the +1/+2 buffer with correct spin-up-delay reasoning) and cache-vs-blob-storage split for a product catalog (strong — metadata/thumbnails cached, full images left in blob storage)
- SQL vs. NoSQL: applied the trade-off table to two contrasting scenarios — bank transfers (SQL, ACID atomicity for transfers) and IoT sensor ingestion (NoSQL, flexible schema + eventual consistency acceptable) — both correct with solid reasoning
- Sharding: range-based hot-shard problem (sequential IDs concentrating new writes/traffic on one shard — correctly identified unprompted after a nudge), hash-based sharding's range-query trade-off, and why naively changing the modulus (N→N+1) remaps nearly all keys — introduced **consistent hashing** as the fix (only ~1/N of keys move) and directory-based sharding as the alternative
- Replication: leader-follower replication lag and the precise term **read-after-write (read-your-own-writes) consistency** violation (initially named it generically as "eventual consistency," refined to the specific term), plus the standard mitigation (route reads-after-write to the leader/a caught-up replica); multi-leader **write-write conflicts** (initially described as a race/ordering issue, refined to the real problem — no natural cross-node "first" — and the standard resolution strategies: LWW, version vectors/CRDTs, app-level merge) and correctly reasoned when multi-leader is worth the complexity (low-latency multi-region writes)
- Cache strategies drill (3 scenarios): write-heavy GPS pings → NoSQL + **write-behind** (correct, with correct risk framing — unflushed data lost on crash); read-heavy news homepage → SQL + cache-aside/long TTL, refined the DB justification from "rigid schema" to **read replicas** for horizontal read scaling; strong-consistency seat booking → surfaced and corrected a genuine misconception (see below)
- Indexing trade-offs: B-tree index write cost, refined from "a full copy of the row" to the more precise model (separate structure holding indexed column + row pointer, maintained on every write)

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| SQL vs. NoSQL choice: bank transfers vs. IoT sensors | Med | ✅ | Both scenarios correct with correct reasoning, no hints needed |
| Sharding: hot-shard problem + rebalancing cost | Med | ⚠️ | Needed a nudge to move from "balancing" to the specific hot-shard mechanism; rebalancing-cost answer was correct unaided |
| Cache-strategy drill (write-heavy / read-heavy / strong-consistency scenarios) | Med | ⚠️ | Write-heavy scenario correct after a nudge (write-behind vs. write-through); read-heavy DB justification needed redirecting from ACID to read replicas; strong-consistency scenario surfaced a genuine conceptual gap (see below) — required direct correction, not just a nudge |

**Self-rating** (1–5): 4<br>
**Key takeaway**: Consistent hashing solves the rebalancing-cost problem of naive modulus sharding; replication lag causes concrete, nameable anomalies (read-after-write violations, write-write conflicts) with standard mitigations; and — the most important one — **caching strategy and concurrency control are orthogonal concerns**. No cache strategy (cache-aside, write-through, or otherwise) prevents a race between two concurrent writes to the same record; that requires database-level mechanisms (transactions with row-level locking, e.g. `SELECT ... FOR UPDATE`, or a unique constraint).<br>
**To revisit**: **Caching ≠ concurrency control** — this took two attempts to correct (first suggested write-through, then cache-aside, before landing on the actual mechanism of DB-level locking/transactions) and is a common, costly interview mistake; worth a cold recall check next session. Minor/lighter gaps: **leaderless replication** (Dynamo-style, quorum reads/writes) was only mentioned in passing, not drilled — worth a dedicated pass if time allows. Week 2 is otherwise functionally complete (SQL vs. NoSQL, sharding, replication, cache strategies, indexing, 3-scenario drill all covered).

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | 2026-08-13 | [x] |
| Week 2 complete | 2026-08-14 | [x] |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| | | |
