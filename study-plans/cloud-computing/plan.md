# Study Plan: Cloud Computing

**Created**: 2026-08-20<br>
**Target completion**: 2026-09-24 *(assumption — 5 weeks out; adjust once timeline is known)*<br>
**Current level** (1–5): ? *(assumption — not yet assessed; treat Week 1 checkpoint as the real baseline)*<br>
**Hours/week available**: TBD *(assumption — plug in a real number; week scope below assumes ~8–10 hrs/week)*<br>
**Target role/company**: TBD *(assumption — no target specified yet; adjust depth/emphasis once known, e.g. more AWS-specific drilling for an AWS shop)*<br>

> Note: several fields above are placeholders because no timeline, availability, or target role was provided yet. Update them as soon as they're known — they drive how aggressive Weeks 3–5 should be.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Clearly explain core cloud concepts (IaaS/PaaS/SaaS, regions vs. availability zones, elasticity vs. scalability) and use the right term precisely under questioning
- [ ] Compare compute options (VMs, containers, serverless/FaaS) and justify which fits a given workload (cost, cold starts, statefulness, ops burden)
- [ ] Compare storage types (object, block, file) and reason about durability vs. availability vs. latency trade-offs for each
- [ ] Design cloud networking for a system: VPC segmentation, load balancer placement (L4 vs L7), DNS routing/failover, and CDN usage
- [ ] Select and justify a managed database choice under given constraints (consistency needs, scale, access patterns)
- [ ] Apply IAM correctly: roles vs. policies, least privilege, resource-based vs. identity-based policies, and common IAM pitfalls
- [ ] Design for scalability & resilience: auto-scaling policies, multi-AZ/multi-region architectures, and disaster recovery (RTO/RPO trade-offs)
- [ ] Explain infrastructure as code, deployment strategies (rolling, blue/green, canary), observability (metrics, logs, traces, SLOs), and when to use queues, pub/sub, or event streams
- [ ] Discuss cost trade-offs explicitly (reserved vs. on-demand vs. spot, storage tiering, data-transfer costs) as part of any design decision
- [ ] Map equivalent services across AWS/Azure/GCP for compute, storage, networking, and databases without hesitation
- [ ] Run the [system-design checklist](../../memory/patterns/system-design-checklist.md) end-to-end on the 4 classic cloud designs in `topics/cloud-computing/README.md` (serverless API backend, multi-region failover architecture, auto-scaling web tier, cloud-native CI/CD pipeline)

**Definition of "ready"**: Given a new, unseen cloud-architecture prompt, I can clarify requirements, propose a concrete service-level design (naming real AWS/Azure/GCP services or their generic equivalents), and defend every major trade-off (cost vs. resilience, consistency vs. availability, managed vs. self-hosted) within ~30–35 minutes without being led.

---

## Prerequisite Concepts
Check `memory/index.md` first — most of the scaffolding for this plan already exists there, so no new memory entries are needed to start:
- [ ] [System Design Checklist](../../memory/patterns/system-design-checklist.md) — the 6-step framework (clarify requirements → capacity estimation → high-level design → data model/API design → deep dive → bottlenecks/trade-offs) this plan reuses for the Week 4–5 classic designs; also has the SQL-vs-NoSQL and cache-strategy trade-off tables referenced in Week 3
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — useful mainly as a refresher if API/resource modeling questions come up (e.g., designing IAM policy structures or service interfaces); lighter dependency than for the System Design plan

**Gap check**: If capacity estimation ("back-of-envelope" math) feels shaky, that's a System Design prerequisite, not a Cloud Computing one — see [system-design plan Week 1](../system-design/plan.md#week-1-fundamentals--scalability-cap-and-the-framework) before Week 4 of this plan, since the classic-design checkpoints assume that skill is already in place.

**Note on overlap**: This plan and the [System Design plan](../system-design/plan.md) share the same checklist and several classic-design patterns (multi-region, auto-scaling, caching). This plan treats those at the *cloud provider/service* level (which managed service, which region config, which IAM boundary); it does not re-teach the generic system-design framework itself.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| AWS Well-Architected Framework (docs) | Docs | High |
| [AWS Skill Builder](https://skillbuilder.aws/) — Cloud Practitioner / Solutions Architect learning paths | Course | High |
| *Cloud Computing Concepts* / AWS Certified Solutions Architect study guide (Sybex) | Book | High |
| Azure Architecture Center (docs) | Docs | Medium |
| Google Cloud Architecture Framework (docs) | Docs | Medium |
| [ByteByteGo](https://bytebytego.com/) — cloud & system-design content overlap | Website/Course | Medium |
| Provider service-mapping cheat sheets (e.g. "AWS vs Azure vs GCP services") | Reference | Medium |
| `topics/cloud-computing/README.md` — classic designs table in this repo | Internal notes | High |
| [System Design Checklist](../../memory/patterns/system-design-checklist.md) | Internal notes | High |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Core Concepts & Compute
**Goal**: Nail the vocabulary and mental model for "what is cloud computing" and compare compute options fluently.
**Tasks**:
- [ ] Read: IaaS vs. PaaS vs. SaaS — definitions, examples, and where the operational responsibility line sits in each
- [ ] Read: regions vs. availability zones vs. edge locations; why multi-AZ ≠ multi-region
- [ ] Read: elasticity vs. scalability (they're often conflated — write a one-paragraph distinction in your own words)
- [ ] Read/compare: VMs vs. containers vs. serverless/FaaS — startup time, cost model, statefulness, ops burden, scaling unit
- [ ] Read: container orchestration concepts: why it exists, what Kubernetes' control plane and pods do, and when a managed container service is enough
- [ ] Drill: for 4 sample workloads (batch job, spiky public API, long-running stateful service, steady-state internal tool), pick a compute option and justify it
- [ ] Note any recurring confusion (e.g., "serverless is always cheaper") as a candidate weak area

**Checkpoint**: Given a one-line workload description, can I pick VM vs. container vs. serverless and justify it in under 3 minutes without notes?

---

### Week 2: Storage & Networking
**Goal**: Be fluent in choosing a storage type and sketching the networking layer for a cloud architecture.
**Tasks**:
- [ ] Read: object storage vs. block storage vs. file storage — access patterns, durability/availability trade-offs, typical use cases (e.g., object for static assets/backups, block for databases, file for shared POSIX access)
- [ ] Read: storage tiering (hot/cool/cold/archive) and how it feeds into cost trade-offs (preview of Week 3)
- [ ] Read: VPC fundamentals — subnets (public/private), routing tables, NAT gateways, security groups vs. network ACLs
- [ ] Read: load balancers (L4 vs. L7), health checks, and how they interact with auto-scaling
- [ ] Read: DNS routing basics (latency-based, geo, weighted, failover routing) and CDN fundamentals (cache behaviors, origin vs. edge, invalidation)
- [ ] Drill: sketch a VPC layout (public/private subnets, LB placement, NAT) for a simple 3-tier web app

**Checkpoint**: Can I explain, unprompted, why a database sits in a private subnet, how a request routes from DNS → CDN → load balancer → app tier, and which storage type fits a given data shape?

---

### Week 3: Managed Databases, IAM & Cost Trade-offs
**Goal**: Be able to select a managed database, reason about IAM correctly, and factor cost into every decision.
**Tasks**:
- [ ] Review: SQL vs. NoSQL trade-off table in the [system-design checklist](../../memory/patterns/system-design-checklist.md), applied specifically to managed offerings (e.g., relational managed service vs. managed key-value/document store vs. managed wide-column store)
- [ ] Read: managed database trade-offs — read replicas, multi-AZ failover, backups/point-in-time recovery, and when a managed cache sits in front
- [ ] Read: IAM fundamentals — identity-based vs. resource-based policies, roles vs. users vs. service accounts, least privilege, common misconfigurations (overly broad wildcard policies, long-lived credentials)
- [ ] Read: messaging categories: queues vs. pub/sub vs. event streams, with delivery guarantees, dead-letter queues, and event triggers for serverless
- [ ] Read: cost trade-offs — on-demand vs. reserved/committed-use vs. spot/preemptible instances, storage tiering costs, data-transfer/egress costs
- [ ] Drill: for 3 scenarios (read-heavy public app, write-heavy internal analytics pipeline, strict-compliance workload), pick a database + an IAM boundary + a cost posture and justify all three together
- [ ] Note any IAM or cost misconception surfaced during drills as a weak area

**Checkpoint**: Can I justify a database choice, describe the least-privilege IAM boundary around it, and name at least one cost lever for the scenario — all in one pass, unprompted?

---

### Week 4: Scalability, Resilience & Provider Mapping
**Goal**: Design for failure and scale, and stop hesitating on AWS/Azure/GCP service names.
**Tasks**:
- [ ] Read: auto-scaling policies (target tracking, step scaling, scheduled scaling) and how health checks feed into them
- [ ] Read: multi-AZ vs. multi-region architectures — what each protects against, and the added complexity (data replication, consistency, cost) of going multi-region
- [ ] Read: disaster recovery strategies (backup/restore, pilot light, warm standby, multi-site active/active) and RTO/RPO trade-offs for each
- [ ] Read: infrastructure as code (declarative vs. imperative, state, drift), and deployment strategies (rolling, blue/green, canary) and how each rolls back
- [ ] Read: observability: metrics, logs, and traces, plus SLIs, SLOs, and alerting on symptoms
- [ ] Build: a provider service-mapping table (compute, storage, networking, database, IAM) across AWS/Azure/GCP — commit it to `topics/cloud-computing/README.md` or a subtopic note
- [ ] Drill: given a DR requirement (e.g., "RTO < 1 hour, RPO < 5 minutes"), pick an appropriate DR strategy and justify the cost/complexity trade-off
- [ ] Note any provider-mapping gaps (services you keep blanking on) as a weak area

**Checkpoint**: Can I name the AWS/Azure/GCP equivalent for any core service on the spot, and pick a DR strategy that matches a given RTO/RPO target with the trade-offs stated explicitly?

---

### Week 5: Classic Cloud System Designs & Mock Practice
**Goal**: Run the full system-design checklist end-to-end on the 4 classic cloud designs from `topics/cloud-computing/README.md`, at the service level, under time pressure.
**Tasks**:
- [ ] Design (full [checklist](../../memory/patterns/system-design-checklist.md), ~30 min each): Serverless API backend — focus on cold starts, statelessness, event triggers
- [ ] Design: Multi-region failover architecture — focus on data replication strategy, RTO/RPO, DNS failover
- [ ] Design: Auto-scaling web tier — focus on scaling policies, load balancer config, session handling (sticky sessions vs. externalized session store)
- [ ] Design: Cloud-native CI/CD pipeline — focus on build/deploy automation and environment promotion
- [ ] For each: name concrete services (real provider names, not just generic terms) and state at least one cost trade-off explicitly
- [ ] Run 1–2 timed (30–35 min) mock interviews narrating a design out loud (see `practice/mock-interviews/`), mixing a design above with one unseen prompt
- [ ] Revisit this plan's rows in the tracker's "Active Weak Areas" and re-drill until resolved

**Checkpoint**: Given a completely unseen cloud-architecture prompt, can I run the full framework end-to-end in ~30–35 minutes, naming concrete services and cost trade-offs, with no more than one clarifying nudge?

---

## Resources Used
*(Track what actually helped)*
