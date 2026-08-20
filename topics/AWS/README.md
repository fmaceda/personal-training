# AWS

Notes and resources for AWS-specific interview preparation (service depth, hands-on specifics, and provider-specific trade-offs beyond generic cloud concepts).

> **Note**: This topic assumes familiarity with generic cloud concepts covered in [Cloud Computing](../cloud-computing/README.md) (IaaS/PaaS/SaaS, elasticity, storage/compute categories, IAM fundamentals). This topic goes deeper on AWS's specific services, APIs, limits, and idioms rather than re-teaching those fundamentals.

## Subtopics
- Compute (EC2 instance types/pricing, Lambda, ECS/EKS/Fargate, Auto Scaling Groups)
- Storage (S3 storage classes & lifecycle policies, EBS volume types, EFS)
- Networking (VPC design, Route 53, ELB/ALB/NLB, CloudFront, Direct Connect/VPN)
- Databases (RDS, DynamoDB, Aurora, ElastiCache, Redshift — when to pick each)
- IAM & security (policies, roles, STS, KMS, Secrets Manager, Security Groups vs. NACLs)
- Messaging & integration (SQS, SNS, EventBridge, Step Functions)
- Observability (CloudWatch, X-Ray, CloudTrail)
- Infrastructure as Code & deployment (CloudFormation, CDK, CodePipeline/CodeDeploy)
- Well-Architected Framework pillars (operational excellence, security, reliability, performance efficiency, cost optimization, sustainability)
- Cost management (Cost Explorer, Savings Plans/Reserved Instances, spot instances)

## Related Memory Files
- [System Design Checklist](../../memory/patterns/system-design-checklist.md)

## Related Study Plans
- [Cloud Computing](../../study-plans/cloud-computing/plan.md) — generic cloud concepts and provider-agnostic system design; start there first if cloud fundamentals aren't solid yet

## Classic Designs to Know (AWS-specific)
| System | Key AWS services | Key challenge |
|---|---|---|
| Serverless REST API | API Gateway, Lambda, DynamoDB | Cold starts, IAM execution roles, throttling |
| Static site + global delivery | S3, CloudFront, Route 53 | Cache invalidation, origin access control |
| Event-driven data pipeline | Kinesis/SQS, Lambda, S3, Redshift | Ordering, backpressure, replay/DLQ handling |
| Multi-AZ web application | ALB, ASG, RDS Multi-AZ | Failover behavior, health checks, session handling |
| CI/CD pipeline | CodePipeline, CodeBuild, CodeDeploy | Environment promotion, rollback strategy |

## Notes
*(Add topic notes here or create subtopic files)*
