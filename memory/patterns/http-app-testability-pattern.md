# HTTP App Testability Pattern

## The core idea
Separate **constructing** an app from **running** it. A test needs the constructed object (routes, middleware wired up); it must never trigger the side effect of binding a real network port.

## The split
- `app.js` — builds the framework app (Express, Fastify, Koa, etc.), registers all middleware/routes, and `export default app`. No `.listen()` call anywhere in this file.
- `server.js` — `import app from "./app.js"` and calls `app.listen(port, ...)`. This is the only file that ever actually starts a server.

Without this split, any test file that imports the app (to hand it to a request-testing library) also runs the `.listen()` call — binding a real port every time the test file loads, which breaks under parallel test files and leaves dangling servers.

## Why the test library doesn't need a real port anyway
Supertest (and similar libraries for other ecosystems) internally does `http.createServer(app)` and listens on an OS-assigned ephemeral port (`0`), tearing the server down after use. Tests never hardcode a port and never call `.listen()` themselves.

## Forcing otherwise-unreachable error paths
Some code paths (a generic/unexpected error hitting centralized error-handling middleware) are hard to trigger through normal inputs. Mock a dependency to throw instead:

```js
const spy = vi.spyOn(someService, "someMethod").mockImplementation(() => {
  throw new Error("Simulated unexpected failure");
});
// ...make the request, assert the fallback error shape...
spy.mockRestore();
```

This is the same underlying principle as the app/server split: isolate the thing you're testing from the side effect (or dependency) that would otherwise make the scenario hard to reach.

## Gotcha: environment-dependent config + test runner
If app config is loaded per-`NODE_ENV` (e.g., `.env.${NODE_ENV}` + fail-fast `zod` validation with `process.exit(1)` on failure), and the test runner sets `NODE_ENV=test` automatically (Vitest and Jest both do), a missing `.env.test` file means **every test run exits before any test executes**. Keep a dummy `.env.test` with valid-shaped values alongside `.env.development`.

## Used by
- Express (Week 3 testing — Supertest + Vitest)
