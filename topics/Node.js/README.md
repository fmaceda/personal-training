# Node.js

## What is Node.js?
Node.js is a JavaScript runtime built on Chrome's V8 engine that runs JavaScript outside the browser. It's single-threaded with a non-blocking, event-driven I/O model (the **event loop**), which lets it handle many concurrent connections efficiently without spawning a thread per request.

## What interviews test
Node.js interview questions generally fall into a few buckets:

- **Runtime fundamentals**: the event loop (phases: timers, pending callbacks, poll, check, close), call stack, `libuv`, blocking vs. non-blocking I/O, microtasks vs. macrotasks (`process.nextTick` vs. Promises vs. `setImmediate`/`setTimeout`).
- **Asynchronous patterns**: callbacks → Promises → `async`/`await`, common pitfalls (callback hell, unhandled rejections, error-first callback convention), concurrency control (`Promise.all`/`allSettled`/`race`, limiting parallelism).
- **Modules & packaging**: CommonJS vs. ES Modules, `require` vs. `import` semantics, `package.json` fields, npm/yarn/pnpm basics, semantic versioning.
- **Core APIs**: `fs`, `path`, `http`/`https`, `streams` (readable/writable/duplex/transform, backpressure), `buffer`, `events` (EventEmitter), `child_process`/`worker_threads` for CPU-bound work.
- **Building servers/APIs**: raw `http` vs. frameworks (Express/Fastify/NestJS), middleware patterns, REST API design, error handling middleware, request validation.
- **Performance & scaling**: avoiding blocking the event loop (CPU-heavy work, large sync loops), clustering/`worker_threads`, memory leaks (unbounded listeners, closures holding references), profiling basics.
- **Practical coding**: implement a small server or utility live (e.g., a rate limiter, a debounced file watcher, a simple pub/sub with `EventEmitter`, a stream-based file processor), with follow-up questions on edge cases and failure modes.
- **Testing & tooling**: unit/integration testing (Jest/Vitest/Mocha), mocking timers/I/O, debugging (`--inspect`, `node --trace-warnings`).
- **Security basics**: input validation, avoiding `eval`/unsafe deserialization, dependency vulnerabilities, environment variable handling for secrets.

## Relation to other topics
- Shares JS-language fundamentals with [React](../React/) (closures, `this`, async/event loop) — the event loop mental model is the same underlying concept, applied server-side instead of in the browser.
- Overlaps with [system-design](../system-design/) for backend-architecture questions (API design, scaling, queues, caching).
- Complexity analysis still applies to algorithmic sub-problems (e.g., stream processing, rate-limiting algorithms).
