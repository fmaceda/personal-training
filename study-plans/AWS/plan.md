# Study Plan: AWS

**Created**: 2026-08-20<br>
**Target completion**: 2026-09-24 *(assumption — 5 weeks out; adjust once a real deadline is known)*<br>
**Current level** (1–5): ? *(assumption — not yet assessed; treat Week 1 checkpoint as the real baseline)*<br>
**Hours/week available**: TBD *(assumption — plug in a real number; week scope below assumes ~8–10 hrs/week)*<br>
**Target role/company**: TBD *(assumption — no target specified yet; adjust depth per week if the target is, e.g., an AWS Solutions Architect interview vs. a generic backend role that happens to use AWS)*

> Note: several fields above are placeholders because no timeline, availability, or target role was provided yet. Update them as soon as they're known — they drive how deep Weeks 3–5 should go (e.g., a Solutions Architect–style interview warrants heavier IAM-policy-JSON and Well-Architected drilling than a generalist backend interview).

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Pick the right compute option (EC2 instance family, Lambda, ECS/EKS/Fargate) for a workload and justify it using real mechanics — Lambda cold-start behavior and concurrency limits, EC2 purchasing options, Fargate vs. EKS control-plane trade-offs — not just the generic "VM vs. container vs. serverless" framing
- [ ] Design an S3 storage strategy including exact storage-class transition rules (minimum days between classes, retrieval latency per Glacier tier) and choose EBS volume types (gp3/io2/st1/sc1) by IOPS/throughput needs
- [ ] Sketch a VPC (subnets, route tables, NAT, VPC endpoints, peering vs. Transit Gateway) and pick the right load balancer (ALB vs. NLB) and Route 53 routing policy for a given requirement
- [ ] Design a DynamoDB table (partition key, sort key, GSI/LSI, capacity mode) that avoids hot partitions for a stated access pattern, and know when to reach for RDS/Aurora/ElastiCache/Redshift instead
- [ ] Write a correct, least-privilege IAM policy in JSON (Version/Statement/Effect/Action/Resource/Condition), explain policy evaluation order (explicit deny > allow), and use STS AssumeRole, KMS envelope encryption, and Secrets Manager rotation correctly
- [ ] Choose between SQS/SNS/EventBridge/Step Functions for a given integration problem and explain DLQs, visibility timeouts, and fan-out patterns
- [ ] Choose among API Gateway, Kinesis, and Cognito where they fit, and protect a design with WAF, Shield, and GuardDuty
- [ ] Instrument a system with CloudWatch (metrics/alarms/Logs Insights), X-Ray tracing, and CloudTrail, and provision it via CloudFormation or CDK with a real deployment strategy (blue/green, canary) in CodeDeploy
- [ ] Apply all 6 Well-Architected Framework pillars to a design and name concrete cost levers (Savings Plans vs. Reserved Instances vs. Spot, S3 tiering, egress costs)
- [ ] Run the [system-design checklist](../../memory/patterns/system-design-checklist.md) end-to-end, at AWS-service depth, on the 5 classic AWS designs in `topics/AWS/README.md` (serverless REST API, static site + global delivery, event-driven data pipeline, multi-AZ web app, CI/CD pipeline)

**Definition of "ready"**: Given a new, unseen AWS architecture prompt, I can name the exact services and their configuration knobs (not just categories), write or sanity-check an IAM policy for it, state real numeric limits/pricing trade-offs where relevant, and defend the design end-to-end within ~30–35 minutes without being led.

---

## Prerequisite Concepts

Check `memory/index.md` first — most of the generic scaffolding for this plan already exists there or in the Cloud Computing plan, so no new memory entries are needed to start:
- [ ] [System Design Checklist](../../memory/patterns/system-design-checklist.md) — the 6-step framework (clarify requirements → capacity estimation → high-level design → data model/API design → deep dive → bottlenecks/trade-offs) this plan reuses for the Week 5 classic AWS designs
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — light dependency; useful if resource/API modeling comes up (e.g., structuring a CDK construct hierarchy)

**Note on overlap — read this before starting**: [`study-plans/cloud-computing/plan.md`](../cloud-computing/plan.md) already covers the *generic* cloud fundamentals this plan assumes as prerequisite/parallel knowledge: IaaS/PaaS/SaaS, elasticity vs. scalability, the storage/compute *categories* (object/block/file, VM/container/serverless), VPC basics (public/private subnets, NAT, security groups vs. NACLs at a conceptual level), IAM fundamentals (roles vs. policies, least privilege), and DR strategy *types* (pilot light, warm standby, etc.). That plan also has a Week 4 exercise mapping AWS/Azure/GCP services against each other.

**This AWS plan does not re-teach any of that.** It goes one level deeper, at the level of "how do you actually configure/operate this in AWS specifically":
- Where Cloud Computing asks "object vs. block vs. file storage," this plan asks "which S3 storage class, and after how many days does a lifecycle rule let you transition into it, and what's the retrieval latency out of Glacier Deep Archive?"
- Where Cloud Computing asks "roles vs. policies, least privilege," this plan asks "write the actual policy JSON, and explain what happens when an identity-based Allow and a resource-based policy disagree."
- Where Cloud Computing asks "serverless vs. container vs. VM," this plan asks "what's Lambda's max execution time, how does provisioned concurrency change cold-start behavior, and when does Fargate stop making sense vs. self-managed EKS nodes?"

**Gap check**: If the generic version of any concept above (IaaS/PaaS/SaaS, elasticity, VPC basics, IAM fundamentals, storage categories) is still shaky, stop and do the relevant week of [Cloud Computing](../cloud-computing/plan.md) first — this plan assumes that layer is already solid and will move fast past it.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| AWS Well-Architected Framework whitepapers (all 6 pillars) | Docs | High |
| [AWS Skill Builder](https://skillbuilder.aws/) — Solutions Architect Associate learning path | Course | High |
| AWS Service Developer Guides — EC2, Lambda, S3, DynamoDB, IAM (read the specific "limits"/"quotas" pages) | Docs | High |
| *AWS Certified Solutions Architect Study Guide* (Sybex) | Book | High |
| Adrian Cantrill's AWS SAA-C03 course | Course | Medium |
| Tutorials Dojo — AWS practice exams & cheat sheets | Website/Practice | Medium |
| DynamoDB "Best Practices for Designing and Using Partition Keys Effectively" (AWS docs) | Docs | High |
| IAM Policy Evaluation Logic (AWS docs — "Determining whether a request is allowed or denied") | Docs | High |
| `topics/AWS/README.md` — classic designs table in this repo | Internal notes | High |
| [System Design Checklist](../../memory/patterns/system-design-checklist.md) | Internal notes | High |
| [Cloud Computing plan](../cloud-computing/plan.md) | Internal notes (prerequisite) | High |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Compute & Storage
**Goal**: Move past "EC2/Lambda/containers exist" into exact mechanics, limits, and pricing knobs.
**Tasks**:
- [ ] Read: EC2 instance families (T/M/C/R/I/G — burstable vs. general vs. compute/memory/storage-optimized vs. GPU) and purchasing options (On-Demand, Reserved Instances — standard vs. convertible, Savings Plans — Compute vs. EC2 Instance, Spot with interruption handling)
- [ ] Read: Lambda mechanics — max execution time (15 min), memory/CPU coupling, package size limits (deployment package & layers), cold start causes, reserved vs. provisioned concurrency, and how VPC-attached Lambdas affect cold starts
- [ ] Read: ECS vs. EKS vs. Fargate — task definitions & launch types, EKS control plane responsibilities vs. managed node groups vs. Fargate profiles; when Fargate stops being cost-effective vs. self-managed nodes
- [ ] Read: Auto Scaling Groups — launch templates, target tracking vs. step vs. scheduled scaling policies, health check grace period, lifecycle hooks
- [ ] Read: S3 storage classes (Standard, Standard-IA, One Zone-IA, Intelligent-Tiering, Glacier Instant Retrieval, Glacier Flexible Retrieval, Glacier Deep Archive) — minimum storage duration per class, minimum days before a lifecycle rule can transition an object, and retrieval time per Glacier tier
- [ ] Read: EBS volume types (gp3 vs. gp2, io1/io2, st1, sc1) — provisioned IOPS/throughput independent of size (gp3), snapshot mechanics (incremental, first snapshot cost)
- [ ] Read: EFS performance modes (General Purpose vs. Max I/O) and throughput modes (Bursting vs. Provisioned vs. Elastic) — when EFS beats EBS (multi-AZ concurrent POSIX access)
- [ ] Drill: for 3 workloads (spiky public API, ML training batch job, shared file access across an ASG), pick exact instance/compute type + storage class/volume type and justify with real limits, not just categories

**Checkpoint**: Given a workload, can I name the exact EC2 instance family, Lambda concurrency setting, or ECS/Fargate launch type — and the exact S3 storage class + lifecycle transition timing — without falling back to generic "compute/storage" language?

---

### Week 2: Networking & Databases
**Goal**: Be able to draw an AWS-specific VPC and pick the right managed database with real schema-design reasoning.
**Tasks**:
- [ ] Read: VPC design — CIDR planning, public/private/isolated subnets, route tables, NAT Gateway vs. NAT instance, VPC peering vs. Transit Gateway (when peering doesn't scale), gateway vs. interface VPC endpoints (PrivateLink)
- [ ] Read: Route 53 routing policies — simple, weighted, latency-based, geolocation, failover, multivalue answer — and how health checks drive failover routing
- [ ] Read: ELB types — ALB (L7, path/host-based routing, target groups, listener rules) vs. NLB (L4, static IP, ultra-low latency/high throughput) vs. legacy CLB; when each is the right (or only) choice
- [ ] Read: CloudFront — origins (S3 vs. custom), cache behaviors, Origin Access Control (OAC, replacing OAI), invalidation costs/limits, signed URLs vs. signed cookies
- [ ] Read: API Gateway: REST vs. HTTP APIs, stages, authorizers, throttling, and usage plans
- [ ] Read: ACM certificates for CloudFront and ALB, including why CloudFront certificates must be in `us-east-1`
- [ ] Read: Direct Connect vs. Site-to-Site VPN — latency/bandwidth/cost trade-offs, when a business needs Direct Connect over VPN
- [ ] Read: RDS (Multi-AZ synchronous standby vs. read replicas — async, engine support) vs. Aurora (distributed storage architecture, Aurora Serverless v2 scaling) vs. DynamoDB (partition key design, GSI vs. LSI, on-demand vs. provisioned capacity, adaptive capacity/hot partition mitigation) vs. ElastiCache (Redis vs. Memcached — persistence, clustering, pub/sub) vs. Redshift (columnar storage, distribution styles — KEY/ALL/EVEN, sort keys)
- [ ] Read: RDS Proxy: what connection problem it solves, especially with Lambda
- [ ] Drill: design a DynamoDB table (partition key + sort key + at least one GSI) for a stated access pattern (e.g., "get all orders for a customer, sorted by date, and also look up orders by status") and explain why it avoids a hot partition
- [ ] Drill: sketch a VPC with public/private subnets, NAT, an ALB, and a private-subnet RDS Multi-AZ instance for a 3-tier app — call out which route table each subnet uses

**Checkpoint**: Can I design a DynamoDB schema unprompted for a new access pattern, and justify a database choice (RDS/Aurora/DynamoDB/ElastiCache/Redshift) using real mechanics (replication type, consistency model, partitioning) rather than just "SQL vs. NoSQL"?

---

### Week 3: IAM & Security, Messaging & Integration
**Goal**: Write real IAM policy JSON correctly and pick the right AWS integration service for a given async/event pattern.
**Tasks**:
- [ ] Read: IAM policy JSON structure — `Version`, `Statement`, `Effect`, `Action`, `Resource`, `Condition`; identity-based vs. resource-based policies; policy evaluation logic (explicit Deny always wins > explicit Allow > implicit Deny by default)
- [ ] Read: IAM roles & STS — trust policies, `AssumeRole`, temporary credentials, cross-account access patterns, instance profiles for EC2
- [ ] Read: AWS Organizations, SCPs, and permissions boundaries, and how they limit what an identity policy can grant. Add both to your policy evaluation walkthrough
- [ ] Read: Cognito user pools vs. identity pools: authentication vs. temporary AWS credentials
- [ ] Read: KMS — customer-managed keys (CMKs) vs. AWS-managed keys, envelope encryption (data key wrapped by KMS key), key policies vs. IAM policies interaction, grants
- [ ] Read: Secrets Manager vs. Systems Manager Parameter Store — automatic rotation, cost differences, when Parameter Store (free tier) is sufficient vs. when Secrets Manager's rotation Lambda is worth it
- [ ] Read: Security Groups (stateful, allow-only, evaluated as a union) vs. NACLs (stateless, allow + deny rules, evaluated in numbered order) — exact evaluation order and why both exist together
- [ ] Read: WAF, Shield, and GuardDuty: which layer each protects, and what each does not do
- [ ] Read: SQS — standard (at-least-once, best-effort ordering) vs. FIFO (exactly-once processing, message groups), visibility timeout mechanics, dead-letter queues (maxReceiveCount), long polling vs. short polling
- [ ] Read: Kinesis Data Streams vs. SQS: shards, ordering per partition key, retention and replay, and consumer scaling
- [ ] Read: SNS — fan-out pattern (SNS topic → multiple SQS queues), message filtering policies
- [ ] Read: EventBridge — event buses (default/custom/partner), rule pattern matching, schema registry, vs. SNS (routing complexity) vs. SQS (point-to-point)
- [ ] Read: Step Functions — Standard (exactly-once, long-running, full history) vs. Express (at-least-once, high-volume, short-duration) workflows; retry/catch error handling in ASL
- [ ] Drill: write the actual IAM policy JSON granting a Lambda execution role least-privilege access to read/write one S3 prefix and one DynamoDB table only — no wildcards
- [ ] Drill: for 3 integration scenarios (order-processing pipeline needing strict ordering, broadcast notification to email+SMS+queue, a multi-step approval workflow with retries), pick SQS/SNS/EventBridge/Step Functions and justify

**Checkpoint**: Can I write a syntactically correct, least-privilege IAM policy from scratch, explain the exact evaluation order when policies conflict, and pick the right messaging/integration service (with the specific feature that makes it the right choice) for an unseen scenario?

---

### Week 4: Observability, IaC & Deployment, Well-Architected, Cost
**Goal**: Instrument, provision, and cost-optimize an AWS system at the same depth as the design work in Weeks 1–3.
**Tasks**:
- [ ] Read: CloudWatch — metrics (standard vs. custom, embedded metric format), alarms (thresholds, composite alarms), Logs Insights query syntax, log retention settings
- [ ] Read: X-Ray — trace segments/subsegments, service maps, sampling rules (default 1 req/sec + 5% thereafter) and why that matters for cost/coverage trade-offs
- [ ] Read: CloudTrail — management events vs. data events (the latter cost extra and aren't on by default), log file integrity validation, multi-region trail setup
- [ ] Read: CloudFormation — stacks, nested stacks, change sets (preview before apply), drift detection, intrinsic functions (`Fn::Sub`, `Fn::GetAtt`)
- [ ] Read: CDK — construct levels (L1 CFN resources, L2 curated, L3 patterns), `cdk synth`/`cdk diff`/`cdk deploy` workflow, how CDK compiles down to CloudFormation
- [ ] Read: CodeBuild and `buildspec.yml`, then CodePipeline/CodeDeploy deployment strategies — in-place vs. blue/green, canary vs. linear traffic shifting, automatic rollback on CloudWatch alarm
- [ ] Read: Well-Architected Framework — all 6 pillars (operational excellence, security, reliability, performance efficiency, cost optimization, sustainability) and the kind of question each pillar's review asks
- [ ] Read: Cost Explorer, Savings Plans (Compute SP vs. EC2 Instance SP — flexibility vs. discount depth) vs. Reserved Instances (standard vs. convertible, all/partial/no upfront), Spot instance interruption notice (2-minute warning) and interruption handling strategies
- [ ] Drill: run a Well-Architected-style review (all 6 pillars, one question each) against the DynamoDB + VPC design from Week 2
- [ ] Note any recurring gap (e.g., confusing CloudTrail data events with management events, or Standard Sync vs. Express Step Functions) as a weak area

**Checkpoint**: Can I explain, unprompted, the difference between a CloudFormation change set and a CDK diff, name the specific CodeDeploy strategy for a zero-downtime requirement, and run a full 6-pillar Well-Architected pass on a design in under 5 minutes?

---

### Week 5: Classic AWS Designs & Mock Practice
**Goal**: Run the full system-design checklist end-to-end on the 5 classic AWS designs from `topics/AWS/README.md`, naming exact services and configuration details, under time pressure.
**Tasks**:
- [ ] Design (full [checklist](../../memory/patterns/system-design-checklist.md), ~25–30 min each): **Serverless REST API** (API Gateway, Lambda, DynamoDB) — focus on cold starts, IAM execution roles, API Gateway throttling/usage plans
- [ ] Design: **Static site + global delivery** (S3, CloudFront, Route 53) — focus on cache invalidation cost, Origin Access Control setup, custom domain + ACM cert
- [ ] Design: **Event-driven data pipeline** (Kinesis/SQS, Lambda, S3, Redshift) — focus on ordering guarantees, backpressure/batch size tuning, replay via DLQ or Kinesis retention
- [ ] Design: **Multi-AZ web application** (ALB, ASG, RDS Multi-AZ) — focus on failover behavior/timing, health check tuning, session handling (sticky sessions vs. externalized session store in ElastiCache)
- [ ] Design: **CI/CD pipeline** (CodePipeline, CodeBuild, CodeDeploy) — focus on environment promotion (dev → staging → prod), rollback strategy on failed health checks
- [ ] For each: name the exact services and at least one real limit/config knob (not generic terms), and state one cost trade-off explicitly (e.g., Kinesis shard cost vs. SQS simplicity)
- [ ] Run 1–2 timed (30–35 min) mock interviews narrating a design out loud (log in `practice/mock-interviews/`), mixing one design above with one unseen AWS-flavored prompt
- [ ] Revisit this plan's rows in the tracker's "Active Weak Areas" and re-drill until resolved

**Checkpoint**: Given a completely unseen AWS architecture prompt, can I run the full framework end-to-end in ~30–35 minutes, naming exact AWS services, real limits/config knobs, and IAM/cost considerations, with no more than one clarifying nudge?

---

## Resources Used
*(Track what actually helped)*
