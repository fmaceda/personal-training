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

**Self-rating** (1–5): 5
**Key takeaway**: CAP theorem trade-offs, the math for back-of-envelope resource estimation, and the big latency/cost win from caching.
**To revisit**: Replication factor / durability overhead was a genuine gap ("I don't know") before being introduced — worth a quick recall check next session. Week 1 still has unfinished tasks: load balancing basics, CDN basics in more depth, consistency models (strong/eventual) beyond the CAP framing, and 4 more capacity-estimation drills (only 1 of 5 done).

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
