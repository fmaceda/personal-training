# Progress Dashboard

**Last updated**: 2026-08-21

---

## Active Study Plans

| Topic | Started | Target | % Complete | Last Session | Status |
|---|---|---|---|---|---|
| SQL | 2026-08-07 | 2026-09-04 | ~40% (Week 1: 7/8-10 Easy problems done) | 2026-08-21 | In Progress |
| System Design | 2026-08-12 | 2026-09-16 | ~40% (Week 2/5 complete) | 2026-08-14 | In Progress |
| React | 2026-08-13 | 2026-09-10 | 0% | — | Not started |
| Node.js | 2026-08-13 | 2026-09-10 | 0% | — | Not started |
| databases | 2026-08-13 | 2026-09-10 | 0% | — | Not started |
| Cloud Computing | 2026-08-20 | 2026-09-24* | 0% | — | Not started |
| AWS | 2026-08-20 | 2026-09-24* | 0% | — | Not started |
| Azure | 2026-08-20 | 2026-09-24* | 0% | — | Not started |
| MEAN Stack | 2026-08-21 | 2026-09-04** | 0% | — | Not started |
| Angular | 2026-08-21 | 2026-10-02 | 0% | — | Not started |
| MongoDB | 2026-08-21 | 2026-09-18 | 0% | — | Not started |
| Express | 2026-08-21 | 2026-09-11 | 0% | — | Not started |

---

## Problems Solved

| Difficulty | Count | This Week |
|---|---|---|
| Easy | 5 | 4 |
| Medium | 1 | 0 |
| Hard | 0 | 0 |
| **Total** | **6** | **4** |

---

## Overall Readiness by Topic

| Topic | Readiness (1–5) | Notes |
|---|---|---|
| Algorithms & DS | — | Not started |
| System Design | 3 | Week 2 complete (SQL vs. NoSQL, sharding, replication, cache strategies, indexing) — next up: Week 3, classic designs (URL shortener, rate limiter, web crawler) |
| Behavioral | — | Not started |

---

## Active Weak Areas
*(Flagged across multiple sessions — these need spaced repetition)*

| Concept | First flagged | Times flagged | Memory file |
|---|---|---|---|
| Caching strategy vs. concurrency control conflation (no cache strategy prevents write-write races; needs DB-level locking/transactions) | 2026-08-14 | 1 | — |
| `LEFT JOIN` fan-out — conflates "unmatched row" with "overcounting" (real fan-out risk is non-unique matches, not missing ones) | 2026-08-21 | 1 | [sql-aggregation-pitfalls.md](../memory/patterns/sql-aggregation-pitfalls.md) |

---

## Completed Plans
*(Moved here when a study plan is finished)*

| Topic | Completed | Final readiness |
|---|---|---|
| | | |

---

## Notes
- \* Cloud Computing, AWS, and Azure all literally show the same placeholder window (2026-08-20 → 2026-09-24) for template consistency — hours/week and target role are still TBD for all three, and these dates are NOT meant to be read as concurrent. All three plans recommend sequencing: Cloud Computing (weeks 1-5) → AWS (weeks 1-5) → Azure (weeks 1-5). At a rough ~8-10 hrs/week pace that's ~15 weeks end-to-end (finishing roughly early December 2026), not 5. Rewrite these three rows with real sequential dates once actual hours/week and priority (e.g., "I only need AWS for an upcoming interview") are known.
- \*\* MEAN Stack's 2026-09-04 target covers only its own 2 remaining integration-specific weeks (auth/CORS wiring; testing, deployment & mock build) — see [study-plans/mean-stack/plan.md](../study-plans/mean-stack/plan.md). It has been decomposed into four prerequisite plans (Node.js, Express, MongoDB, Angular, each with its own row/target above) that should be done or well underway first; treat 2026-09-04 as "2 weeks after those are ready," not as a standalone date from today.
