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

**Self-rating** (1–5): 5
**Key takeaway**: Load balancer strategies (round-robin, least connections), L4 vs. L7 balancing, and applying a peak factor (avg × 2–3x) when sizing infrastructure from average-load estimates.
**To revisit**: Rate-vs-total direction when converting units in estimation math (divide to go from total→rate, multiply to go the other way) — worth a quick recall check next session since it tripped them up once already. CDN-vs-generic-cache distinction also worth re-confirming. Week 1 still open: consistency models (strong/eventual) beyond the CAP framing, and 3 more capacity-estimation drills (2 of 5 done).

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | | [ ] |
| Week 2 complete | | [ ] |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| | | |
