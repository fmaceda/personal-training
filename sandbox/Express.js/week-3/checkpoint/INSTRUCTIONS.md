Main work: Timed Practical Checkpoint

This is the last item in Week 3, and it's the plan's actual checkpoint — a fresh verbal spec, built end-to-end, narrating decisions out loud, ~40–45 min, no hints during the build (same format as your Week 2 checkpoint, which you passed cleanly).

Here's the spec:

Build a small team task-tracker API. Any authenticated user can create a task and view all tasks. Only the task's creator can update or delete it. Tasks have a title, an optional description, a status (todo / in-progress / done), and belong to the user who created them. Unauthenticated users can't access anything — this one's fully private, no public browsing.

Scope for the build: routing/routers, the full middleware chain, validation, an auth guard + the creator-only ownership check (same shape as Week 2's checkOwnership), centralized error handling, helmet + rate limiting on a sensitive route, and 2–3 Supertest tests. Narrate your design decisions as you go — I won't give hints during the build itself, same as last time.

Where do you want to build it — new folder under sandbox/Express.js/week-3/checkpoint/? And are you starting fresh or scaffolding from the Week 2 checkpoint's structure?