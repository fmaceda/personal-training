# TypeScript

**Study plan**: [study-plans/TypeScript/plan.md](../../study-plans/TypeScript/plan.md)

## What is TypeScript?
TypeScript adds a static type system to JavaScript and compiles to plain JavaScript. Types are checked at compile time and removed from the output, so they don't exist at runtime. It's the usual language for Angular and Nest.js, and it's common with React, Next.js, Node.js, and Prisma.

## What interviews test
TypeScript interview questions generally fall into a few buckets:

- **Type system model**: structural typing, type erasure, `any` vs. `unknown` vs. `never`, `interface` vs. `type`.
- **Narrowing**: unions and intersections, type guards, discriminated unions, exhaustiveness checks.
- **Generics**: constraints, inference, and generic functions and classes.
- **Type-level programming**: `keyof`, indexed access, mapped and conditional types, `infer`, template literal types, utility types.
- **Soundness limits**: where the checker is deliberately unsound, including type assertions, array covariance, and method parameter bivariance.
- **Tooling**: `tsconfig` strictness flags, module resolution, declaration files, and decorators.
- **Runtime boundaries**: why external data needs validation, and how schema libraries such as `zod` connect runtime checks to static types.
- **Practical coding**: type an existing function or API, or fix a type error, often in a follow-up to a JavaScript question.

## Relation to other topics
- [JavaScript](../JavaScript/) covers the runtime behavior that TypeScript describes but doesn't change.
- [Angular](../Angular/), [Nest.js](../Nest.js/), [Next.js](../Next.js/), [Prisma](../Prisma/), and [Data Structures](../data-structures/) all use it.
- [Java](../Java/) and [C#](../C-Sharp/) make a useful contrast: nominal typing and runtime type information differ from TypeScript's structural, erased types.
- [server-derived-authorization.md](../../memory/patterns/server-derived-authorization.md) applies at runtime boundaries, since a type never proves that client input is trustworthy.
