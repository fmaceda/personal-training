# Session Notes: system-design — Session 1

**Date**: 2026-08-13

---

## 1. Concepts Reviewed

- **Horizontal vs. vertical scaling** — vertical adds resources to one machine (simple, but hits a hard ceiling and has a single point of failure); horizontal adds more machines (more complex — needs load balancing, statelessness — but scales further and adds redundancy).
  - *(no example — definitional trade-off)*
- **CAP theorem** — under a network partition (P, which is unavoidable in a distributed system), you must choose between Consistency (every read sees the latest write) and Availability (every request gets a response).
  - *Example*: a payment system favors Consistency (reject a request rather than risk a stale balance); a social-media like-counter favors Availability (serve a slightly stale count rather than error out).
- **Capacity estimation with replication factor** — raw storage need vs. provisioned storage differ by the replication factor (copies kept for durability/fault tolerance).
  - *Example*: 10M DAU × 2 photos/day × 2MB × 365 days × 5 years ≈ 73 PB raw → at 3x replication, ~219 PB actually provisioned.
- **Caching layer value even with durable storage** — reduces latency and origin load by serving hot data from a faster tier.
  - *(no example — see CDN example below)*
- **CDN as specialized caching** — geographically distributed edge locations cache static content close to users, on top of the general latency/load benefits of caching.
  - *Example*: a video thumbnail cached at an edge PoP near the requester loads in single-digit ms instead of round-tripping to a single origin data center across the globe.

---

## 2. Warm-Up: Questions & Answers

*(No warm-up — first session in this plan.)*

---

## 3. Practical Exercise

- **Prompt**: Estimate storage capacity for a photo-sharing app with 10M DAU, 2 photos/day/user, 2MB/photo — extended to a 5-year total.
- **Approach / Solution**: Computed raw storage via multiplication and unit conversion (MB→GB→TB) unaided; needed a prompt to extend the single-day estimate out to a 5-year total; the replication-factor concept (raw vs. provisioned storage) was introduced only after this, as it wasn't known beforehand.
- **Complexity**: ~73 PB raw over 5 years → ~219 PB provisioned at 3x replication.

---

## Flagged for Recheck
[progress.md](../../../study-plans/system-design/progress.md)

- Replication factor / durability overhead was a genuine gap ("I don't know") before being introduced — worth a quick recall check next session.
- Week 1 still open: load balancing basics, CDN basics in more depth, consistency models beyond the CAP framing, 4 more capacity-estimation drills.
