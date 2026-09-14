# Session Notes: system-design — Session 3

**Date**: 2026-08-13

---

## 1. Concepts Reviewed

- **Rate-vs-total unit-conversion direction — confirmed retained**: divide for total→rate, multiply for rate→total, no repeat of the Session 2 error.
  - *(see Session 2 notes)*
- **CDN vs. generic cache — confirmed retained**, led with the geographic/edge-vs-origin distinction unprompted.
  - *(see Session 1/2 notes)*
- **Strong vs. eventual consistency** — strong consistency guarantees every read sees the latest write; eventual consistency allows a bounded staleness window in exchange for better latency/throughput/availability under partition.
  - *Example*: a bank balance needs strong consistency (can't show a stale amount after a withdrawal); a decoupled async notification delivered via a message broker, or a social-media like count, is fine with eventual consistency.
- **Bandwidth estimation is conventionally expressed in bits (Mbps), not bytes (MB/s)** — convert with a ×8 factor.
  - *Example*: 10M DAU × 10% uploading × 2MB/day = 2M MB/day ÷ 86,400s ≈ 23.15 MB/s → ×8 ≈ 185 Mbps.

---

## 2. Warm-Up: Questions & Answers

- **Q**: When converting between a daily total and a per-second rate, which direction do you divide, and which do you multiply?
  **A**: Divide to go from total → rate; multiply to go from rate → total. *(answered cold — correctly applied both directions, no repeat of the Session 2 error)*
- **Q**: What distinguishes a CDN from a generic cache?
  **A**: The geographic/edge-vs-origin distribution of copies close to users. *(answered cold — led with this distinction unprompted)*

---

## 3. Practical Exercise

- **Prompt**: Estimate upload bandwidth for the photo app (10M DAU × 10% uploading × 2MB), expressed in the industry-conventional unit.
- **Approach / Solution**: Correct on first pass end-to-end — computed MB/s from the daily upload volume, then converted to Mbps via the bytes→bits (×8) factor — no hints needed.
- **Complexity**: 2M MB/day ÷ 86,400s ≈ 23.15 MB/s → ×8 ≈ 185 Mbps.

---

## Flagged for Recheck
[progress.md](../../../study-plans/system-design/progress.md)

- None flagged — both Session 2 gaps (unit-conversion direction, CDN distinction) resolved cleanly this session.
- Week 1 still open: 2 more capacity-estimation drills (3 of 5 done).
