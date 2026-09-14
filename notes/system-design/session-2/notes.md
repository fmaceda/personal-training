# Session Notes: system-design — Session 2

**Date**: 2026-08-13

---

## 1. Concepts Reviewed

- **Replication factor — confirmed retained**: distributed copies of data kept for fault tolerance.
  - *(see Session 1 notes)*
- **CDN's defining trait is geographic edge distribution, not just "fast access"** — a plain cache can be fast too; a CDN specifically places copies close to users across many regions.
  - *(see Session 1 CDN example)*
- **Load balancing strategies** — round-robin (cycle through servers) and least-connections (route to the server with the fewest active connections); health checks remove unhealthy servers from rotation for fault tolerance.
  - *Example*: a health check that fails 3 times in a row pulls a server out of the pool until it passes again.
- **Layer 4 vs. Layer 7 load balancing** — L4 balances on transport-level info (IP/port, no content inspection); L7 balances on application-level info (HTTP headers, URL path), enabling content-based routing.
  - *Example*: an L7 balancer can route `/api/*` to one service and `/static/*` to another; an L4 balancer only sees TCP connections, not paths.
- **QPS estimation + peak factor** — convert a daily total to an average rate by dividing by seconds-in-a-day, then multiply by a peak factor (2–3x average) to size for real traffic spikes, not just the average.
  - *Example*: 10M DAU × 20 reads/day = 200M req/day ÷ 86,400s ≈ 2,315 avg QPS; at a 2.5x peak factor, provision for ~5,790 QPS.

---

## 2. Warm-Up: Questions & Answers

- **Q**: What is a replication factor, and what does it protect against?
  **A**: The number of distributed copies kept of the same data, for fault tolerance. *(answered cold — correctly explained)*
- **Q**: What distinguishes a CDN from caching in general?
  **A**: A CDN's defining trait is geographic edge distribution — placing copies close to users across many regions — not just fast access in general. *(needed a hint — initially conflated CDN with caching in general before this distinction was reinforced)*

---

## 3. Practical Exercise

- **Prompt**: Estimate QPS for the photo app's read path (10M DAU × 20 reads/day).
- **Approach / Solution**: Correctly derived total daily requests (200M req/day), but on the first pass multiplied by seconds-in-a-day instead of dividing (rate vs. total direction confusion); self-corrected after a guiding question and landed on the right answer. This session also introduced the peak factor (avg × 2–3x) for sizing real infrastructure from the average.
- **Complexity**: 200M req/day ÷ 86,400s ≈ 2,315 avg QPS; at a 2.5x peak factor, ~5,790 QPS provisioned.

---

## Flagged for Recheck
[progress.md](../../../study-plans/system-design/progress.md)

- Rate-vs-total direction when converting units (divide to go total→rate, multiply rate→total) — tripped up once this session (multiplied instead of divided), worth a quick recall check.
- CDN-vs-generic-cache distinction also worth re-confirming.
- Week 1 still open: consistency models beyond CAP, 3 more capacity-estimation drills.
