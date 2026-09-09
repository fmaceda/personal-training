# Session Notes: Express — Session 5

**Date**: 2026-09-09

---

## Topics Reviewed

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

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section)*

- Request-side/response-side conflation on middleware ordering (treating `express.json()` and `compression` as if they act on the same data) — watch for recurrence with a *different* middleware pair in a future session.
- Weak-assertion-precision pattern (asserting absence/negation instead of the precise positive/absent shape) — resolving in one prompt each time across Sessions 3–5, still worth a quick check next time it comes up.

See [progress.md](../../../study-plans/express/progress.md) for full session detail.
