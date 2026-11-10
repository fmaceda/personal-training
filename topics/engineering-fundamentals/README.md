# Engineering Fundamentals

## What is this topic?
The working knowledge expected of a software engineer regardless of language or framework: Git and the Linux command line, Docker and CI/CD, testing as a skill of its own, operating system and networking basics, and application security. Other plans touch these in passing. This topic is where they are learned on purpose.

## What interviews test
- **Git and Linux**: how commits, branches, and merges work; rebase vs. merge; recovering from mistakes; navigating processes, permissions, and logs from the shell.
- **Docker and CI/CD**: images vs. containers, layers and caching, what a pipeline should run and in what order, safe rollout and rollback.
- **Testing**: unit vs. integration vs. end-to-end trade-offs, what to mock and what not to, flaky tests, writing assertions that prove the behavior.
- **OS basics**: processes vs. threads, memory, scheduling, race conditions and deadlocks.
- **Networking basics**: what happens when a URL is requested, DNS, TCP vs. UDP, TLS, HTTP versions.
- **Application security**: injection, XSS, CSRF, broken access control, secrets handling, and the OWASP Top 10 as a checklist.

## Relation to other topics
- Framework-specific testing, deployment, and security stay with their own plans, such as [Node.js](../../study-plans/Node.js/plan.md), [Express](../../study-plans/Express/plan.md), and [MEAN Stack](../../study-plans/mean-stack/plan.md). This topic owns the concepts underneath them.
- Cloud networking and deployment strategies at the provider level belong to [Cloud Computing](../../study-plans/cloud-computing/plan.md). Designing for failure belongs to [System Design](../../study-plans/system-design/plan.md).
- Shared patterns: [`server-derived-authorization`](../../memory/patterns/server-derived-authorization.md) for access control, and [`http-app-testability-pattern`](../../memory/patterns/http-app-testability-pattern.md) for integration testing.
