# Session Notes: system-design — Session 4

**Date**: 2026-08-13

---

## Topics Reviewed

- **Strong vs. eventual consistency — applied to a new scenario**: correctly assigned strong to an official match result and eventual to a live poll tally, with trade-off reasoning.
  - *(see Session 3 notes for the core distinction)*
- **Bandwidth estimation — applied to a new scenario** (video-conferencing concurrent uploads), correctly applying the bytes→bits (×8) conversion unprompted.
  - *(see Session 3 notes)*
- **Server count from peak QPS + redundancy buffer** — divide peak QPS by per-server capacity for a base server count, then add a static redundancy buffer (N+1/N+2) on top of autoscaling, since autoscaling has spin-up delay and doesn't cover instantaneous failure.
  - *Example*: peak 5,000–7,000 QPS ÷ 500 req/s/server ≈ 10–14 servers; add N+2 so a sudden failure doesn't cause an immediate capacity gap while autoscaling spins up.
- **Cache sizing for a hot metadata set** — cache lightweight metadata/thumbnails for the frequently-accessed subset of users, not full media (which stays in cheaper blob/object storage).
  - *Example*: 10% of 10M DAU × 5KB/user ≈ 5 GB of cacheable hot metadata, vs. ~40 TB/day of full-media storage from the Session 1 estimate — a 3-order-of-magnitude difference in what actually needs to sit in a fast cache tier.

---

## Flagged for Recheck
[progress.md](../../../study-plans/system-design/progress.md)

- None flagged — all warm-up items landed strong on first pass.
- **Week 1 complete.** Next: Week 2 — SQL vs. NoSQL, sharding, replication, cache strategies.
