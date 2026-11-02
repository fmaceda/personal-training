# Study Plan: Azure

**Created**: 2026-08-20<br>
**Target completion**: 2026-09-24 *(placeholder — kept as a literal 5-week-from-today window for template consistency; see the sequencing note directly below — this plan should NOT actually be studied starting 2026-08-20)*<br>
**Current level** (1–5): ? *(assumption — not yet assessed; treat Week 1 checkpoint as the real baseline)*<br>
**Hours/week available**: TBD *(assumption — plug in a real number; week scope below assumes ~8–10 hrs/week)*<br>
**Target role/company**: TBD *(assumption — no target specified yet; adjust depth per week if the target is, e.g., an Azure Solutions Architect interview vs. a generalist backend role that happens to run on Azure)*

> **Timeline collision — read before scheduling this plan**: `progress/tracker.md` already flags that [Cloud Computing](../cloud-computing/plan.md) and [AWS](../AWS/plan.md) both currently claim the same placeholder 5-week window (2026-08-20 → 2026-09-24), run independently, and that studying both at once is effectively a double course load. This Azure plan is a **third** simultaneous 5-week plan over that same window, which compounds the problem into a triple load if run in parallel with the other two.
>
> **Recommendation: sequence, don't parallelize.** Run these back to back:
> 1. Cloud Computing — weeks 1–5 (fundamentals; prerequisite for both provider-specific plans)
> 2. AWS — weeks 1–5
> 3. **This Azure plan — weeks 1–5** (start only once 1 and 2 are done, or at minimum once Cloud Computing is solid and AWS is well underway — the two providers are useful to learn back-to-back for the service-equivalence drills below)
>
> **Discrepancy to note explicitly**: the header above still literally says "Created 2026-08-20 / Target 2026-09-24," matching the other two plans' placeholder format. That date is *not* a realistic start date for this plan — it is a template placeholder only. Once Cloud Computing and AWS are actually sequenced, update this header to reflect this plan's real start date (conceptually, Cloud Computing weeks 1–5 + AWS weeks 1–5 ≈ 10 weeks of study before this plan begins, at the same ~8–10 hrs/week pace, so set real dates when it's scheduled). Update `progress/tracker.md` accordingly once a real schedule is set.

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Pick the right Azure compute option (VM/VM Scale Set, Azure Functions, Container Apps, AKS) for a workload and justify it using real mechanics — Functions hosting plan differences (Consumption/Premium/Dedicated) and cold-start behavior per plan, VM Scale Set autoscale rules, AKS vs. Container Apps control-plane and scaling trade-offs — not just the generic "VM vs. container vs. serverless" framing
- [ ] Choose App Service where a managed web host fits, use API Management and Private Endpoints correctly, and describe Data Lake Storage where a pipeline needs it
- [ ] Design a Blob Storage strategy including exact access-tier mechanics (Hot/Cool/Cold/Archive), lifecycle management policy rules (days-since-modification thresholds, rehydration priority/latency out of Archive), and choose Managed Disk types (Standard HDD/SSD, Premium SSD, Ultra Disk) and Azure Files tiers by IOPS/throughput/latency needs
- [ ] Sketch a VNet (subnets, NSGs, UDRs, VNet peering vs. hub-spoke) and pick the right load-balancing layer (Load Balancer L4 vs. Application Gateway L7 vs. Front Door global) and ExpressRoute vs. VPN Gateway for a given requirement
- [ ] Design a Cosmos DB container (partition key selection to avoid hot partitions, consistency level trade-offs across all 5 levels, RU/s provisioning — manual vs. autoscale) for a stated access pattern, and know when to reach for Azure SQL DB/PostgreSQL-MySQL/Redis Cache/Synapse instead
- [ ] Correctly scope an RBAC role assignment (management group → subscription → resource group → resource, with inheritance) versus writing an Azure Policy, use Managed Identities (system-assigned vs. user-assigned) to eliminate stored credentials, and use Key Vault (access policies vs. RBAC model, soft-delete/purge protection) correctly
- [ ] Choose between Service Bus/Event Grid/Event Hubs/Logic Apps for a given integration problem and explain queues vs. topics/subscriptions, push (event-driven) vs. pull (stream) delivery, and dead-lettering
- [ ] Instrument a system with Azure Monitor (metrics/alerts/Log Analytics KQL queries) and Application Insights (distributed tracing, availability tests), and provision it via ARM templates or Bicep with a real CI/CD deployment strategy in Azure DevOps Pipelines or GitHub Actions (deployment slots, blue/green)
- [ ] Apply all 5 Well-Architected Framework pillars (reliability, security, cost optimization, operational excellence, performance efficiency) to a design and name concrete cost levers (Reserved Instances vs. Savings Plans vs. Spot VMs, Blob tiering, egress/bandwidth costs)
- [ ] Run the [system-design checklist](../../memory/patterns/system-design-checklist.md) end-to-end, at Azure-service depth, on the 5 classic Azure designs in `topics/Azure/README.md` (serverless REST API, static site + global delivery, event-driven data pipeline, multi-region web application, CI/CD pipeline)
- [ ] Map Azure services to their AWS equivalents fluently in both directions (VM ↔ EC2, Blob Storage ↔ S3, Entra ID/RBAC ↔ IAM, Cosmos DB ↔ DynamoDB, Service Bus ↔ SQS/SNS, etc.) for rapid-fire service-equivalence questions

**Definition of "ready"**: Given a new, unseen Azure architecture prompt, I can name the exact services and their configuration knobs (not just categories), correctly scope an RBAC assignment or Key Vault access model for it, state real numeric limits/pricing trade-offs where relevant, and defend the design end-to-end within ~30–35 minutes without being led.

---

## Prerequisite Concepts

Check `memory/index.md` first — most of the generic scaffolding for this plan already exists there or in the Cloud Computing / AWS plans, so no new memory entries are needed to start:
- [ ] [System Design Checklist](../../memory/patterns/system-design-checklist.md) — the 6-step framework (clarify requirements → capacity estimation → high-level design → data model/API design → deep dive → bottlenecks/trade-offs) this plan reuses for the Week 5 classic Azure designs
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — light dependency; useful if resource/API modeling comes up (e.g., structuring Bicep modules)

**Gap check**: If the generic version of any of the following is still shaky — IaaS/PaaS/SaaS, elasticity vs. scalability, storage categories (object/block/file), VPC/network basics, IAM fundamentals (roles vs. policies, least privilege), DR strategy types (pilot light, warm standby, etc.) — stop and do the relevant week of [Cloud Computing](../cloud-computing/plan.md) first. See its [Week 1](../cloud-computing/plan.md#week-1-core-concepts--compute) through [Week 4](../cloud-computing/plan.md#week-4-scalability-resilience--provider-mapping) as needed. This plan assumes that layer is already solid and will move fast past it.

**Note on overlap — read this before starting**: this is the **third** cloud-adjacent plan in this repo, and it sits at a specific point relative to the other two:

- [`study-plans/cloud-computing/plan.md`](../cloud-computing/plan.md) covers *generic, provider-agnostic* cloud fundamentals — IaaS/PaaS/SaaS, elasticity vs. scalability, storage/compute *categories*, VPC/IAM basics, DR strategy *types* — plus a Week 4 exercise mapping AWS/Azure/GCP services against each other at a high level. **This Azure plan does not re-teach any of that.**
- [`study-plans/AWS/plan.md`](../AWS/plan.md) is the *AWS-specific* deep dive at the same depth level this plan targets for Azure — exact service mechanics, IAM policy JSON, DynamoDB partition-key design, Lambda cold-start mechanics, S3 lifecycle timing, etc. **This Azure plan does not duplicate that content service-for-service.** Where the two plans cover a conceptually equivalent service, this plan focuses on what's *different* about Azure's version rather than re-deriving the same mental model from scratch:
  - Where AWS asks "write the IAM policy JSON and understand explicit-deny-wins evaluation," this plan asks "at which scope (management group/subscription/resource group/resource) is this RBAC role assigned, does it inherit downward, and would Azure Policy be a better fit than a role assignment here?"
  - Where AWS asks "which S3 storage class, and after how many days can a lifecycle rule transition into it," this plan asks "which Blob access tier, what are the exact lifecycle management policy rule conditions (days since modification/last access), and what's the rehydration priority/latency getting an object back out of Archive?"
  - Where AWS asks "design a DynamoDB partition key + GSI to avoid a hot partition," this plan asks "design a Cosmos DB partition key for the same access pattern, and *also* pick a consistency level (Strong/Bounded Staleness/Session/Consistent Prefix/Eventual) — a trade-off axis Cosmos DB has that DynamoDB's simpler eventual/strong toggle doesn't."
  - Where AWS asks "Lambda cold starts, provisioned concurrency, 15-minute max execution," this plan asks "Azure Functions Consumption vs. Premium vs. Dedicated (App Service) plan — which ones even *have* cold starts, and what does Premium's pre-warmed instances buy you?"
- This plan is explicitly **useful for direct AWS↔Azure service-equivalence drills** (see the last goal above and the Week 3 drill) precisely because it mirrors the AWS plan's structure and depth — but it owns *Azure-specific depth only*. If a question is really about generic cloud trade-offs (e.g., "why use a CDN at all"), that's Cloud Computing's job, not this plan's.

**Sequencing dependency (see timeline note above)**: this plan assumes Cloud Computing and AWS are already done or well underway — not just as a scheduling courtesy, but because several Week 3 drills here explicitly reuse AWS service names for comparison.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| Microsoft Learn — Azure Fundamentals (AZ-900) path | Course | Medium *(skip if Cloud Computing prerequisite is solid; skim for Azure-specific terminology only)* |
| Microsoft Learn — Azure Solutions Architect Expert (AZ-305) learning path | Course | High |
| Azure Architecture Center (docs) — Well-Architected Framework + reference architectures | Docs | High |
| Azure service "Limits and quotas" docs (per-service, e.g. Functions, Cosmos DB, Storage) | Docs | High |
| Cosmos DB "Partitioning and horizontal scaling" + "Consistency levels" (Microsoft Learn docs) | Docs | High |
| Azure RBAC documentation — "Understand scope," "Role assignments," "Built-in vs. custom roles" | Docs | High |
| Blob Storage lifecycle management policy docs (rule conditions, actions, rehydration priority) | Docs | High |
| John Savill's Technical Training (YouTube) — Azure deep-dive videos | Video/Course | Medium |
| *Exam Ref AZ-305: Designing Microsoft Azure Infrastructure Solutions* (Microsoft Press) | Book | Medium |
| Azure service-mapping cheat sheets ("AWS vs Azure vs GCP services") | Reference | Medium |
| `topics/Azure/README.md` — classic designs table in this repo | Internal notes | High |
| [System Design Checklist](../../memory/patterns/system-design-checklist.md) | Internal notes | High |
| [Cloud Computing plan](../cloud-computing/plan.md) | Internal notes (prerequisite) | High |
| [AWS plan](../AWS/plan.md) | Internal notes (equivalence drills) | High |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Compute & Storage
**Goal**: Move past "VMs/Functions/containers exist" into exact Azure mechanics, hosting-plan differences, and lifecycle rules.
**Tasks**:
- [ ] Read: VM sizing families (B/D/E/F/N — burstable vs. general purpose vs. memory-optimized vs. compute-optimized vs. GPU) and pricing models (Pay-as-you-go, Reserved Instances — 1yr/3yr, Savings Plans for compute, Spot VMs with eviction policies)
- [ ] Read: Virtual Machine Scale Sets — autoscale rules (metric-based, schedule-based), scale-in policies, upgrade policies (manual/automatic/rolling), Flexible vs. Uniform orchestration modes
- [ ] Read: App Service: plans, scale-out, and deployment slots, and when it beats Functions, Container Apps, or a VM
- [ ] Read: Azure Functions hosting plans in detail — Consumption (per-execution billing, cold starts, 5-min default/10-min max timeout), Premium (pre-warmed instances, VNet integration, no cold starts for warmed instances), Dedicated/App Service Plan (always-on, no cold starts, billed by plan not execution); triggers/bindings model
- [ ] Check: the current Functions hosting options, including Flex Consumption, and how they change the cold-start and VNet answers above
- [ ] Read: Container Apps vs. AKS — Container Apps' managed KEDA-based scaling and simpler operational model vs. AKS's full Kubernetes control plane, node pools, and when AKS's added complexity is actually justified (e.g., need for custom CRDs, service mesh, multi-tenant isolation)
- [ ] Read: Blob Storage access tiers (Hot, Cool, Cold, Archive) — per-tier storage cost vs. access cost trade-off, minimum storage duration per tier (Cool 30 days, Cold 90 days, Archive 180 days — early deletion fees apply below these), and rehydration from Archive (Standard priority ~within 15 hrs, High priority <1 hr) with the cost implications of each
- [ ] Read: Data Lake Storage Gen2: what the hierarchical namespace adds to Blob Storage, and why analytics workloads use it
- [ ] Read: Lifecycle management policy rules — condition types (`daysAfterModificationGreaterThan`, `daysAfterLastAccessTimeGreaterThan` requires last-access tracking enabled), actions (tierToCool, tierToArchive, delete), and rule evaluation (runs once daily, not real-time)
- [ ] Read: Managed Disks — Standard HDD/SSD vs. Premium SSD vs. Premium SSD v2 vs. Ultra Disk, IOPS/throughput independent provisioning (v2/Ultra) vs. size-tied (Standard/Premium), disk snapshots (incremental) and disk bursting
- [ ] Read: Azure Files — performance tiers (Standard/Premium), protocols (SMB vs. NFS), and when Azure Files beats a Managed Disk (shared POSIX/SMB access across multiple VMs or Container Apps)
- [ ] Drill: for 3 workloads (spiky public API, ML training batch job, shared file access across a VM Scale Set), pick the exact Functions hosting plan or VM SKU + storage tier/disk type and justify with real limits, not just categories
- [ ] Drill: compare this week's Functions/Container Apps/AKS mechanics against AWS's Lambda/ECS-Fargate/EKS equivalents (see [AWS plan Week 1](../AWS/plan.md#week-1-compute--storage)) — note the real differences (e.g., which platform's serverless tier truly has zero cold starts under a paid plan)

**Checkpoint**: Given a workload, can I name the exact Azure Functions hosting plan (and whether it has cold starts), VM Scale Set autoscale trigger, or Container Apps/AKS choice — and the exact Blob tier + lifecycle rule condition — without falling back to generic "compute/storage" language?

---

### Week 2: Networking & Databases
**Goal**: Be able to draw an Azure-specific VNet and pick the right managed database with real partitioning/consistency reasoning.
**Tasks**:
- [ ] Read: VNet design — address space/subnet planning, Network Security Groups (NSGs — stateful, rule priority evaluation order, default rules), User Defined Routes (UDRs), VNet peering (non-transitive) vs. hub-spoke topology (why peering alone doesn't scale to many spokes)
- [ ] Read: Private Endpoints vs. service endpoints: what each changes about the network path and DNS, compared with AWS gateway and interface endpoints
- [ ] Read: Azure DNS — public vs. private DNS zones, alias records, and how Traffic Manager (DNS-based, priority/weighted/performance/geographic routing methods) differs from Front Door (application-layer, anycast)
- [ ] Read: Load Balancer (L4, regional or global tier, backend pools, health probes) vs. Application Gateway (L7, path-based routing, WAF integration, autoscaling) vs. Front Door (global L7, anycast entry, CDN + WAF + routing) — when each is the right (or only) choice, and how they can be layered together
- [ ] Read: ExpressRoute (private, dedicated circuit, SLA-backed bandwidth, peering types — Private/Microsoft) vs. Site-to-Site VPN Gateway (over public internet, IPsec, lower cost) — latency/bandwidth/cost trade-offs and when a business needs ExpressRoute over VPN
- [ ] Read: Azure SQL Database (DTU vs. vCore purchasing models, Hyperscale tier, active geo-replication, auto-failover groups) vs. Cosmos DB (partition key design to avoid hot partitions, the 5 consistency levels — Strong/Bounded Staleness/Session/Consistent Prefix/Eventual — and their latency/availability/RU-cost trade-offs, RU/s provisioning modes) vs. Azure Database for PostgreSQL/MySQL (Flexible Server, zone-redundant HA) vs. Azure Cache for Redis (tiers — Basic/Standard/Premium/Enterprise, clustering, persistence) vs. Synapse Analytics (dedicated SQL pools, distribution types similar to Redshift's KEY/ALL/EVEN)
- [ ] Drill: design a Cosmos DB container (partition key + consistency level) for a stated access pattern (e.g., "get all orders for a customer, sorted by date, with low read latency tolerable for slightly stale data") and explain why the partition key avoids a hot partition and why the chosen consistency level fits
- [ ] Drill: sketch a hub-spoke VNet with an Application Gateway, private subnets, and a geo-replicated Azure SQL DB for a 3-tier app — call out which NSG rules gate each subnet
- [ ] Drill: map this week's database choices against AWS's RDS/Aurora/DynamoDB/ElastiCache/Redshift (see [AWS plan Week 2](../AWS/plan.md#week-2-networking--databases)) — the direct equivalence drill this plan is meant to support

**Checkpoint**: Can I design a Cosmos DB partition key + consistency level unprompted for a new access pattern, and justify a database choice (Azure SQL DB/Cosmos DB/PostgreSQL-MySQL/Redis/Synapse) using real mechanics (replication type, consistency model, partitioning) rather than just "SQL vs. NoSQL"?

---

### Week 3: Identity & Security, Messaging & Integration
**Goal**: Correctly scope an RBAC role assignment and pick the right Azure integration service for a given async/event pattern.
**Tasks**:
- [ ] Read: Entra ID (Azure AD) fundamentals — tenants, app registrations vs. enterprise applications, service principals, conditional access basics
- [ ] Read: Entra External ID for customer sign-in, compared with AWS Cognito
- [ ] Read: Defender for Cloud and Azure WAF: what each protects, and what each does not do
- [ ] Read: Azure RBAC scope hierarchy in detail — **management group → subscription → resource group → resource**, role assignment inheritance flows *downward* only (a role assigned at subscription scope applies to every resource group and resource beneath it, not the reverse), built-in roles (Owner/Contributor/Reader/User Access Administrator) vs. custom role definitions, and RBAC (control-plane, "what actions can you perform") vs. Azure Policy (governance/compliance, "what configurations are allowed") — when to reach for a role assignment vs. a policy assignment for the same-sounding requirement
- [ ] Read: Managed Identities — system-assigned (lifecycle tied to the resource) vs. user-assigned (independent lifecycle, shareable across resources) — and how they eliminate stored credentials for resource-to-resource auth (e.g., a Function pulling secrets from Key Vault with zero connection-string credentials)
- [ ] Read: Key Vault — access policies (legacy, per-vault) vs. Azure RBAC model for Key Vault (unified with the rest of RBAC, recommended going forward), soft-delete (mandatory, retention period) and purge protection, secrets vs. keys vs. certificates
- [ ] Read: NSGs (stateful, L3/L4, subnet/NIC-level, rule priority evaluation, 5-tuple matching) vs. Azure Firewall (stateful, centralized, FQDN filtering, threat intelligence, hub-spoke central egress point) — why both can coexist in a hub-spoke design (NSGs for micro-segmentation, Firewall for centralized egress/inspection)
- [ ] Read: Service Bus — queues (point-to-point) vs. topics/subscriptions (pub/sub with filters), sessions (ordered/grouped processing), dead-lettering, at-least-once delivery with duplicate detection
- [ ] Read: Event Grid — push-based, event-driven pub/sub for discrete events (resource state changes), event schemas (Event Grid schema vs. CloudEvents), retry policy + dead-lettering
- [ ] Read: Event Hubs — high-throughput event *streaming* (not discrete events), partitioning model, consumer groups, checkpointing via a storage-backed checkpoint store — and how this differs from both Service Bus (messaging) and Event Grid (eventing)
- [ ] Read: Logic Apps — low-code workflow orchestration, connectors, when a Logic App is the right integration glue vs. writing custom Function code
- [ ] Read: API Management: policies, throttling, subscriptions, and authentication, and how it compares with AWS API Gateway
- [ ] Drill: for 3 integration scenarios (order-processing pipeline needing strict per-customer ordering, broadcast notification to email+SMS+queue, high-throughput telemetry ingestion from thousands of devices), pick Service Bus/Event Grid/Event Hubs/Logic Apps and justify
- [ ] Drill: write out the exact RBAC scope you'd assign for a real scenario (e.g., "a CI/CD service principal needs to deploy to exactly one resource group, nothing else in the subscription") and explain why assigning at subscription scope would violate least privilege
- [ ] Drill: map this week's RBAC scoping + Service Bus/Event Grid/Event Hubs against AWS's IAM policy model + SQS/SNS/EventBridge (see [AWS plan Week 3](../AWS/plan.md#week-3-iam--security-messaging--integration)) — note the structural difference (Azure's scope-hierarchy-plus-role model vs. AWS's policy-JSON-plus-explicit-deny model)

**Checkpoint**: Can I correctly state which RBAC scope a role should be assigned at for a least-privilege requirement, explain when Azure Policy is the better tool instead of a role assignment, and pick the right messaging/integration service (with the specific feature that makes it the right choice) for an unseen scenario?

---

### Week 4: Observability, IaC & Deployment, Well-Architected, Cost
**Goal**: Instrument, provision, and cost-optimize an Azure system at the same depth as the design work in Weeks 1–3.
**Tasks**:
- [ ] Read: Azure Monitor — metrics (platform vs. custom), alert rules (metric alerts, log alerts, activity log alerts), action groups; Log Analytics workspaces and basic KQL query syntax (`where`, `summarize`, `join`)
- [ ] Read: Application Insights — distributed tracing (operation IDs correlating requests across services), availability tests, Live Metrics, and how it layers on top of a Log Analytics workspace
- [ ] Read: Activity Log (control-plane/management operations, analogous to CloudTrail's management events) vs. resource-level diagnostic logs (data-plane operations) — which is on by default and which requires explicit diagnostic settings configuration
- [ ] Read: ARM templates — JSON structure (parameters/variables/resources/outputs), nested/linked templates, what-if deployment (preview before apply)
- [ ] Read: Bicep — how it transpiles to ARM JSON, modules (Bicep's equivalent of linked templates but with cleaner syntax), `az deployment ... what-if` workflow; why most new Azure IaC work defaults to Bicep over raw ARM JSON today
- [ ] Read: Azure DevOps Pipelines vs. GitHub Actions for Azure deployment — deployment slots (staging → production swap for App Service/Functions, near-zero-downtime), approval gates/environments, rollback via slot swap-back
- [ ] Read: Well-Architected Framework — all 5 pillars (reliability, security, cost optimization, operational excellence, performance efficiency) and the kind of question each pillar's review asks (note: Azure's WAF has 5 pillars, not AWS's 6 — Azure folds sustainability considerations into other pillars rather than treating it as a standalone pillar; confirm current Microsoft guidance if this changes)
- [ ] Read: Cost Management + Billing (cost analysis, budgets, alerts), Reserved Instances (1yr/3yr, VM/DB-specific) vs. Savings Plans for compute (flexible across VM families/regions, discount depth vs. RI), Spot VMs (eviction policy — deallocate vs. delete, max price vs. "pay current price")
- [ ] Drill: run a Well-Architected-style review (all 5 pillars, one question each) against the Cosmos DB + VNet design from Week 2
- [ ] Drill: compare deployment-slot swap (Azure) against blue/green and canary via CodeDeploy (AWS, [Week 4](../AWS/plan.md#week-4-observability-iac--deployment-well-architected-cost)) — same goal (near-zero-downtime release), different mechanism
- [ ] Note any recurring gap (e.g., confusing Activity Log with diagnostic logs, or ARM vs. Bicep deployment modes) as a weak area

**Checkpoint**: Can I explain, unprompted, the difference between an ARM what-if and a Bicep deployment, describe a deployment-slot swap for zero-downtime release, and run a full 5-pillar Well-Architected pass on a design in under 5 minutes?

---

### Week 5: Classic Azure Designs & Mock Practice
**Goal**: Run the full system-design checklist end-to-end on the 5 classic Azure designs from `topics/Azure/README.md`, naming exact services and configuration details, under time pressure.
**Tasks**:
- [ ] Design (full [checklist](../../memory/patterns/system-design-checklist.md), ~25–30 min each): **Serverless REST API** (API Management, Azure Functions, Cosmos DB) — focus on cold starts (per hosting plan), Managed Identity for Function-to-Cosmos-DB auth, API Management throttling policies
- [ ] Design: **Static site + global delivery** (Blob Storage static website, Front Door/CDN, Azure DNS) — focus on cache invalidation, custom domain + TLS certificate binding
- [ ] Design: **Event-driven data pipeline** (Event Hubs, Azure Functions, Data Lake Storage, Synapse) — focus on partition/ordering guarantees, checkpointing, replay/dead-lettering
- [ ] Design: **Multi-region web application** (Front Door or Traffic Manager, a regional Application Gateway in each region, VM Scale Sets, Azure SQL failover groups). Application Gateway is regional, so say what routes traffic between regions — focus on failover behavior/timing, health probe tuning, session state externalization (e.g., to Redis Cache)
- [ ] Design: **CI/CD pipeline** (Azure DevOps Pipelines / GitHub Actions, ARM/Bicep) — focus on environment promotion (dev → staging → prod), approval gates, rollback strategy (slot swap-back or redeploy)
- [ ] For each: name the exact services and at least one real limit/config knob (not generic terms), and state one cost trade-off explicitly (e.g., Premium Functions plan cost vs. Consumption plan cold-start risk)
- [ ] Run 1–2 timed (30–35 min) mock interviews narrating a design out loud (log in `practice/mock-interviews/`), mixing one design above with one unseen Azure-flavored prompt
- [ ] Run 1 additional timed drill purely on **AWS↔Azure service equivalence** — rapid-fire naming the Azure equivalent for a list of AWS services (and vice versa) pulled from both plans' Goals sections, under 60 seconds per pair
- [ ] Revisit this plan's rows in the tracker's "Active Weak Areas" and re-drill until resolved

**Checkpoint**: Given a completely unseen Azure architecture prompt, can I run the full framework end-to-end in ~30–35 minutes, naming exact Azure services, real limits/config knobs, and RBAC/cost considerations, with no more than one clarifying nudge? Can I also name the AWS equivalent for any Azure service I use, on the spot?

---

## Resources Used
*(Track what actually helped)*
