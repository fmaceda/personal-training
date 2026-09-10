# Server-Derived Authorization (Never Trust a Client-Supplied Owner Field)

## The principle
Any field used to make an **authorization** decision — "who owns this," "who created this," "what role does this request have" — must be derived from the **authenticated identity** on the server (e.g., a verified JWT payload, a server-side session record), never taken from the request body, query string, or any other client-supplied input.

This holds even when the field's *type* is otherwise valid and the value "looks right." The problem isn't malformed data — it's a **trust-boundary violation**: if the server accepts a client's claim about who owns a resource, any authenticated user can impersonate ownership of *any* resource simply by sending a different value.

## What this looks like in practice (Express example)
```js
// ❌ Wrong — trusts the client to say who owns this
app.post("/tasks", validateBody(taskSchema), (req, res) => {
  const { title, createdBy } = req.body; // attacker-controlled
  const task = taskStore.create({ title, createdBy });
  res.status(201).json(task);
});

// ✅ Right — ownership is derived from the verified token/session, never the body
app.post("/tasks", authenticateToken, validateBody(taskSchema), (req, res) => {
  const { title } = req.body;
  const createdBy = req.user.email; // set by authenticateToken from a verified JWT
  const task = taskStore.create({ title, createdBy });
  res.status(201).json(task);
});
```
A corollary: a field like this shouldn't even be part of the *validated request-body schema* — if it's not something the client should ever supply, it shouldn't be something the validator ever accepts. Removing it from the schema and deriving it server-side closes the hole at the source, rather than validating a value that should never have existed on the client side in the first place.

## Why type-checking alone doesn't catch this
A type/shape mismatch (e.g., expecting a string email but receiving a number) can make the bug *visible* — an ownership-comparison check (`item.createdBy !== req.user.email`) will simply fail for everyone, including the real owner, which shows up immediately in testing. But fixing only the type (making the client send the right type) does **not** fix the underlying vulnerability — the client can still send *any* validly-typed value and claim ownership of any resource. The real fix is always the same regardless of whether a type mismatch happens to expose it: stop trusting the client for this field at all.

## How to spot it while designing (not just while debugging)
Ask, for any field that will be used in an `if (resource.somefield !== req.user.something)`-style check: **"where does this value come from — the client, or something the server itself verified?"** If the answer is "the client," that's the smell, independent of whether the code has even been written yet.

## Where this came from
Surfaced in the [Express plan](../../study-plans/express/plan.md)'s Week 3 timed checkpoint (2026-09-10, Session 7) — a task-tracker API's `createdBy` field was specified as a client-supplied, required number in the validation schema, inconsistent with the app's actual identity model (email-string based). It was caught via a failing Supertest assertion (the real creator's own `PUT` request wrongly returned 403), diagnosed first at the type-mismatch level, then — after one guiding question — at this deeper trust-boundary level. The fix matched a precedent already set, without this principle being named explicitly, by the Week 2 checkpoint's `eventStore` (`createdBy: userEmail`, always taken from `req.user.email`, never from the request body).

## Where this generalizes
- Any ownership/role/permission check in **any** backend framework, not just Express (MongoDB-backed services, MEAN-stack integration work, etc.)
- The same principle applies to `role` fields for RBAC — a client should never be able to set their own `role` via a request body either
- Related but distinct from input *validation* (`zod`/`joi` schemas catch malformed data) — this is about *trust*, not shape: a perfectly well-typed value can still be an authorization bypass if it comes from the wrong side of the trust boundary
