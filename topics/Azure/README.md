# Azure

Notes and resources for Azure-specific interview preparation (service depth, hands-on specifics, and provider-specific trade-offs beyond generic cloud concepts).

> **Note**: This topic assumes familiarity with generic cloud concepts covered in [Cloud Computing](../cloud-computing/README.md) (IaaS/PaaS/SaaS, elasticity, storage/compute categories, IAM fundamentals). It also parallels [AWS](../AWS/README.md) as a provider-specific deep dive — same depth level, different provider. This topic goes deeper on Azure's specific services, APIs, limits, and idioms rather than re-teaching cloud fundamentals or duplicating the AWS-specific plan service-for-service.

## Subtopics
- Compute (Virtual Machines & scale sets, Azure Functions, Azure Container Apps/AKS)
- Storage (Blob storage tiers & lifecycle management, Managed Disks, Azure Files)
- Networking (Virtual Network design, Azure DNS, Load Balancer/Application Gateway/Front Door, ExpressRoute/VPN Gateway)
- Databases (Azure SQL Database, Cosmos DB, Azure Database for PostgreSQL/MySQL, Azure Cache for Redis, Synapse Analytics)
- Identity & security (Entra ID (Azure AD), RBAC role assignments, Managed Identities, Key Vault, NSGs vs. Azure Firewall)
- Messaging & integration (Service Bus, Event Grid, Event Hubs, Logic Apps)
- Observability (Azure Monitor, Application Insights, Log Analytics)
- Infrastructure as Code & deployment (ARM templates, Bicep, Azure DevOps Pipelines/GitHub Actions)
- Well-Architected Framework pillars (reliability, security, cost optimization, operational excellence, performance efficiency)
- Cost management (Cost Management + Billing, Reserved Instances/Savings Plans, Spot VMs)

## Related Memory Files
- [System Design Checklist](../../memory/patterns/system-design-checklist.md)

## Related Study Plans
- [Cloud Computing](../../study-plans/cloud-computing/plan.md) — generic cloud concepts and provider-agnostic system design; start there first if cloud fundamentals aren't solid yet
- [AWS](../../study-plans/AWS/plan.md) — parallel provider-specific deep dive; useful for direct service-mapping comparisons (e.g., EC2 ↔ VMs, S3 ↔ Blob Storage, IAM ↔ Entra ID/RBAC)

## Classic Designs to Know (Azure-specific)
| System | Key Azure services | Key challenge |
|---|---|---|
| Serverless REST API | API Management, Azure Functions, Cosmos DB | Cold starts, managed identity for function-to-resource auth, throttling |
| Static site + global delivery | Blob Storage (static website), Front Door/CDN, Azure DNS | Cache invalidation, custom domain + TLS |
| Event-driven data pipeline | Event Hubs, Azure Functions, Data Lake Storage, Synapse | Partitioning/ordering, checkpointing, replay/dead-lettering |
| Multi-region web application | Front Door or Traffic Manager, regional Application Gateways, VM Scale Sets, Azure SQL (failover groups) | Failover behavior, health probes, session state externalization |
| CI/CD pipeline | Azure DevOps Pipelines / GitHub Actions, ARM/Bicep | Environment promotion, approval gates, rollback strategy |

## Notes
*(Add topic notes here or create subtopic files)*
