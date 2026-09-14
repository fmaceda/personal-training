# Session Notes: Express — Session 5

**Date**: 2026-09-09

---

## 1. Concepts Reviewed

- **`compression` middleware — what it does** — gzips/brotli-compresses the response body before it goes over the wire; trades CPU time (compressing) for bandwidth (smaller payload).
  - *Example*: `app.use(compression())` — wraps `res.write`/`res.end` so anything a route later sends gets compressed on the way out.
- **When compression isn't worth it** — already-compressed formats (JPEG/PNG) gain little/nothing and waste CPU; very small responses cost more in overhead than they save.
  - *Example*: a `Content-Type: image/jpeg` response, or a 200-byte JSON reply — both fine to skip.
- **`compression`'s built-in defaults** — a `filter` option (skips certain content types) and a `threshold` option (default 1 KB) below which compression is skipped entirely.
- **Middleware placement rule for `compression`** — must be registered *before* any route handler, because it works by wrapping `res.write`/`res.end`; if a route handler already sent the response, downstream middleware (including `compression`) never runs at all (no `next()` call after a sent response).
  - *Example*: `app.use(helmet()); app.use(express.json()); app.use(compression()); /* ...routes... */` — order relative to `helmet`/`express.json()` doesn't matter, since neither of those touches the response body.
- **Common misconception to avoid** — `express.json()` parses the *request* body; `compression` acts on the *response* body. They don't interact, so "format before compressing" reasoning about `express.json()` ordering doesn't apply.
- **Verifying compression in a test** — send `Accept-Encoding: gzip` on the request, assert `Content-Encoding: gzip` comes back on the response.
  - *Example*: `request(app).get("/events").set("Accept-Encoding", "gzip")` → `expect(response.headers).toHaveProperty("content-encoding", "gzip")`.
- **Deterministic payload sizing for a threshold test** — rather than guessing an event count, mock the data source to return one object with a field padded to a known length.
  - *Example*: `vi.spyOn(eventStore, "getAll").mockImplementation(() => [{ ..., description: "a".repeat(2000) }])` guarantees >1KB by construction.
- **Test isolation via mocking a shared in-memory store** — mutating a real shared singleton (e.g., inserting 1000 events) in one test risks contaminating other tests in the same file; mocking the store method instead avoids touching shared state at all.
- **Precise negative assertions** — `not.toHaveProperty("content-encoding", "gzip")` also passes if the header exists with a *different* value, which isn't what's being proven; `not.toHaveProperty("content-encoding")` correctly asserts the header is absent entirely.

---

## 2. Warm-Up: Questions & Answers

- **Q**: Why must `helmet` run as the first middleware in the chain?
  **A**: So every response — including ones that error out early in the chain — still carries the security headers; this is defense-in-depth reasoning, not just convention. *(Answered correctly and precisely, unprompted.)*
- **Q**: Why does a synchronous `throw` inside a route handler reach error middleware without `asyncHandler`?
  **A**: Express's router auto-catches synchronous throws internally via a try/catch — a version-independent mechanism, separate from Express 5's newer promise-auto-forwarding behavior. *(Answered correctly and unprompted this time, cleanly separated from the Express-5-specific fact — no nudge needed, unlike Session 4.)*

---

## 3. Practical Exercise

- **Prompt**: Add `compression` middleware to the app.
- **Approach / Solution**: Worked through the CPU-vs-bandwidth trade-off and correctly identified unprompted that already-compressed formats aren't worth re-compressing; the `filter`/`threshold` (1 KB) defaults were given directly as new syntax. Reaching the correct placement took three real misconceptions in sequence, each needing a nudge or direct correction: (1) initially reasoned `compression` should go *after* `express.json()` "so the data is formatted before compressed," conflating request-body parsing with response compression; (2) then reasoned it should run "after we have a response ready," corrected via a concrete mechanics question about whether middleware registered after a response is already sent ever runs; (3) landed on the right placement (before route handlers) but justified it as "last middleware, because of CPU" — the real mechanism (compression wraps `res.write`/`res.end`, so it must run before anything calls them) was given directly. Installed and wired `compression()` correctly (after `helmet`/`express.json()`, before all routes) with no further guidance once the mechanism was explained. Proposed `Accept-Encoding`/`Content-Encoding: gzip` as the verification mechanism unprompted, and — generalizing Session 4's shared-store test-isolation lesson on its own — proposed mocking `eventStore.getAll` rather than padding the real shared store, landing on a single mocked event with an oversized field (`"a".repeat(2000)`) for deterministic >1KB sizing after one nudge. Wrote the compressed-response test correctly first pass; the below-threshold case and `spy.mockRestore()` cleanup were initially missing, both self-fixed immediately once flagged. The below-threshold assertion was initially `not.toHaveProperty("content-encoding", "gzip")` (which also passes if the header exists with a different value); corrected to `not.toHaveProperty("content-encoding")` immediately once asked for the more precise version. All 12 tests passing, verified via real `vitest run` output before and after each fix.
- **Complexity**: not explicitly analyzed this session.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section)*

- Request-side/response-side conflation on middleware ordering (treating `express.json()` and `compression` as if they act on the same data) — watch for recurrence with a *different* middleware pair in a future session.
- Weak-assertion-precision pattern (asserting absence/negation instead of the precise positive/absent shape) — resolving in one prompt each time across Sessions 3–5, still worth a quick check next time it comes up.

See [progress.md](../../../study-plans/express/progress.md) for full session detail.
