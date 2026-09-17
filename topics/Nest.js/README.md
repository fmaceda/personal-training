# Nest.js

## What is Nest.js?
Nest.js is an opinionated, TypeScript-first Node.js framework for building server-side applications, built on top of Express (or optionally Fastify) but adding an Angular-inspired architecture: modules, dependency injection (DI), decorators, and a layered structure (controllers, providers/services, guards, interceptors, pipes). It trades some of Express's minimalism for structure and testability out of the box.

## What interviews test
Nest.js interview questions generally fall into a few buckets:

- **Core architecture**: modules, controllers, providers/services, the DI container — how Nest resolves and injects dependencies, provider scopes (singleton/request/transient).
- **Decorators & metadata**: `@Module`, `@Controller`, `@Injectable`, `@Get`/`@Post`/etc., custom decorators, and how Nest uses reflection/metadata under the hood.
- **Request pipeline**: guards (auth/authorization), interceptors (cross-cutting concerns, response transformation), pipes (validation/transformation), exception filters — the order they run in and what each is for.
- **Validation & DTOs**: `class-validator`/`class-transformer`, DTO-based request validation vs. Express's manual approach.
- **Dependency injection in practice**: constructor injection, custom providers, circular dependency resolution, testing with mock providers.
- **Data layer integration**: TypeORM/Prisma/Mongoose integration patterns, repository pattern via DI.
- **Microservices & advanced features**: Nest's microservices module (transports like TCP/Redis/Kafka), WebSockets gateways, GraphQL support, task scheduling.
- **Testing**: Nest's testing utilities (`Test.createTestingModule`), unit-testing providers in isolation vs. e2e testing with Supertest.
- **Comparison questions**: Nest vs. Express vs. Fastify vs. Koa — when the added structure/DI is worth the overhead vs. when it's premature.

## Relation to other topics
- Builds directly on [Node.js](../Node.js/README.md) fundamentals (event loop, async patterns) and sits architecturally on top of [Express](../Express/README.md) — the Express plan's framework-comparison session already covers Nest's DI/decorator model at a first-exposure level.
- Shares dependency-injection/decorator concepts with [Angular](../Angular/README.md), which Nest's architecture is explicitly modeled on.
- Overlaps with [Prisma](../Prisma/README.md) and [MongoDB](../MongoDB/README.md) for the data-layer integration questions.
- Overlaps with [system-design](../system-design/) for questions about layered architecture, separation of concerns, and testability trade-offs.
