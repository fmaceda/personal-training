# Study Plan: Django

**Created**: 2026-09-17  
**Target completion**: 2026-10-22  
**Current level** (1–5): ?  
**Hours/week available**: ?  
**Target role/company**: ?

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Explain Django's MVT architecture, project/app structure, `settings.py`, URL routing, and the middleware/request-response cycle without hesitation
- [ ] Design models and relationships confidently, reason about QuerySet laziness, spot and fix N+1 query problems with `select_related`/`prefetch_related`, and manage migrations safely
- [ ] Use `transaction.atomic`, `select_for_update`, and `on_commit` correctly, and add indexes based on real query plans
- [ ] Explain background jobs with Celery, deployment basics, and which common web attacks Django helps prevent
- [ ] Build views (FBV and CBV, including generic CBVs), templates, and forms with proper validation and CSRF handling
- [ ] Set up Django's auth system, including a custom user model, and reason clearly about session-based vs. token-based auth
- [ ] Build a small REST API with Django REST Framework: serializers, viewsets/routers, and permission classes
- [ ] Use the admin interface, write a management command, and explain signals (and when *not* to reach for them)
- [ ] Discuss performance/caching options and what Django's async view support does and doesn't buy you
- [ ] Write tests with `TestCase`/`Client` (and DRF's test tools) for models, views, and API endpoints
- [ ] Compare Django/DRF against Express/Nest.js in an interview setting ("why Django vs. a Node framework," "DRF vs. a hand-rolled REST API") with concrete trade-offs, not just vibes

**Definition of "ready"**: I can build a small Django+DRF feature (model + view/API endpoint + tests) live within a reasonable time box, explain the query cost of what I wrote, and justify each design choice (auth, permissions, serialization) out loud.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md)
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md)
- [ ] [OOP Principles](../../memory/concepts/oop-principles.md) — Django's class-based views, model classes, and DRF's serializer/viewset classes lean heavily on inheritance and composition
- [ ] [SQL Joins & Pitfalls](../../memory/patterns/sql-joins-pitfalls.md) — the ORM generates SQL and hits the same join/fan-out traps
- [ ] [SQL Aggregation Pitfalls](../../memory/patterns/sql-aggregation-pitfalls.md) — relevant once QuerySet `.annotate()`/`.aggregate()` come up
- [ ] [Server-Derived Authorization](../../memory/patterns/server-derived-authorization.md) — directly applicable to DRF permission classes and ownership checks (the same trust-boundary lesson learned in Express applies to `IsOwner`-style DRF permissions)

**Known gap — Python fundamentals**: the [Python plan](../Python/plan.md) covers this but has not started (everything studied so far — Node.js, Express, Nest.js, MongoDB, Angular, React, Next.js, Prisma — has been JS/TypeScript). If Python syntax and idioms (decorators, context managers, comprehensions, `*args`/`**kwargs`, class-based patterns like metaclasses/descriptors that Django leans on internally) feel shaky, treat that as a real prerequisite to shore up *before or alongside* Week 1 — don't assume Python fluency just because JS/TS is solid. Flag this explicitly in the first session's warm-up rather than discovering it mid-ORM-week.

**Framing note**: unlike Prisma/Next.js/Nest.js in this repo, Django is not an extension of the Node.js/Express track — it's Python's own batteries-included framework, with its own ORM, admin, auth, and forms built in. Treat it as a **parallel stack for comparison**, not something that builds on the Node.js plans. Where a genuine concept transfers (ORM N+1 pitfalls, REST API design, auth/authorization trust boundaries), it's called out explicitly above and in the weeks below — everything else should be learned on its own terms rather than forced into an Express/Nest.js mental model.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| Official Django Documentation & Tutorial ("Writing your first Django app") | Docs/Tutorial | High |
| Django REST Framework official documentation & tutorial | Docs/Tutorial | High |
| "Django for APIs" / "Django for Beginners" (William S. Vincent) | Book | Medium |
| Django's own testing docs (`django.test.TestCase`, `Client`) + DRF's `APITestCase` | Docs | Medium |
| Real Python — Django & DRF articles | Website | Medium |
| Django's official topic guides: querysets, migrations, class-based views, signals | Docs | High |
| Two Scoops of Django (best-practices reference, if available) | Book | Low |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Python check + MVT architecture, project structure, URL routing, middleware
**Goal**: Confirm Python fundamentals are solid enough to move fast, then get comfortable with how a Django project/app is organized and how a request flows through it.  
**Tasks**:
- [ ] Warm-up: self-assess Python fundamentals (decorators, comprehensions, `*args`/`**kwargs`, class basics) — if shaky, spend part of this week shoring that up before going deeper
- [ ] Read: Django tutorial parts 1–2 (project/app structure, `settings.py`)
- [ ] Read: MVT pattern and how it differs from classic MVC
- [ ] Read: URL routing (`urls.py`, path converters, `include()`)
- [ ] Read: middleware chain — order of execution, writing a simple custom middleware
- [ ] Review: [OOP Principles](../../memory/concepts/oop-principles.md) as a refresher before CBVs show up next week
- [ ] Build: scaffold a small Django project with 2+ apps to get the file layout muscle memory

**Checkpoint**: Can I explain the full request/response cycle (URL dispatch → middleware → view → template/response) and where in that chain I'd add a custom check (e.g., logging, auth gate)?

---

### Week 2: Models, ORM, QuerySets, migrations
**Goal**: Be able to design models and relationships, reason about query laziness/cost, and manage schema changes safely.  
**Tasks**:
- [ ] Read: model fields and relationship types (`ForeignKey`, `ManyToManyField`, `OneToOneField`) and `on_delete` behavior
- [ ] Read: QuerySet laziness — when a query actually hits the DB
- [ ] Read: `select_related` vs. `prefetch_related` and the N+1 query problem
- [ ] Read: `Meta.indexes` and `db_index`, `.only()`/`.defer()`, and `QuerySet.explain()`. Add an index to a slow query and compare the plans
- [ ] Read: `transaction.atomic`, `ATOMIC_REQUESTS`, `select_for_update`, and `transaction.on_commit`. Practice: fix a lost update on a stock counter, using `F()` expressions or a row lock
- [ ] Review: [SQL Joins & Pitfalls](../../memory/patterns/sql-joins-pitfalls.md) and [SQL Aggregation Pitfalls](../../memory/patterns/sql-aggregation-pitfalls.md) — map each concept to its ORM equivalent (`.select_related()` ~ JOIN, `.annotate()`/`.aggregate()` ~ GROUP BY pitfalls)
- [ ] Read: migrations (`makemigrations`/`migrate`), what happens on conflicting/irreversible migrations
- [ ] Build: a small schema (e.g., blog: authors, posts, tags — a many-to-many) and deliberately trigger, then fix, an N+1 query using Django's query logging or `django-debug-toolbar`

**Checkpoint**: Given a schema and a view that loops over related objects, can I spot the N+1 problem and fix it correctly on the first try?

---

### Week 3: Views, templates, forms/validation, auth & authorization
**Goal**: Build request-handling code end to end — views, templates, forms — and wire up authentication correctly, including a custom user model.  
**Tasks**:
- [ ] Read: function-based views vs. class-based views, generic CBVs (`ListView`, `DetailView`, `CreateView`, etc.)
- [ ] Read: templates and context, `Form`/`ModelForm`, validation flow, CSRF protection
- [ ] Read: how template auto-escaping limits XSS, how the ORM parameterizes queries, and when `raw()`, `extra()`, or `mark_safe` removes that protection
- [ ] Read: Django's built-in auth system — `User` model, `login`/`logout`, permissions and groups
- [ ] Read: custom user models (why you set this up *before* your first migration, not after) and session-based vs. token-based auth trade-offs
- [ ] Review: [Server-Derived Authorization](../../memory/patterns/server-derived-authorization.md) — apply the same "never trust a client-supplied ownership/role field" lesson to a Django view/form
- [ ] Build: a small CRUD feature (FBV or CBV, your choice) with a `ModelForm`, CSRF-protected submission, and an owner-only edit/delete restriction derived server-side from `request.user`, not from a submitted field

**Checkpoint**: Can I justify FBV vs. CBV for a given feature, and explain exactly how CSRF protection works in Django (not just "you add a token")?

---

### Week 4: Django REST Framework — serializers, viewsets, permissions
**Goal**: Build a REST API on top of Django — this is the most likely actual interview focus for a backend role.  
**Tasks**:
- [ ] Read: DRF serializers (`Serializer` vs. `ModelSerializer`), validation, nested serializers
- [ ] Read: viewsets and routers (`ModelViewSet`, `DefaultRouter`) vs. writing plain `APIView`s
- [ ] Read: permission classes (`IsAuthenticated`, `IsAdminUser`, custom permissions) and authentication classes (session, token, JWT)
- [ ] Review: [Server-Derived Authorization](../../memory/patterns/server-derived-authorization.md) again in the DRF context — write a custom `IsOwner` permission that derives ownership from `request.user`, not from request data
- [ ] Build: convert Week 3's CRUD feature into a DRF API (serializer + viewset + router + custom owner-only permission) with pagination and basic filtering
- [ ] Mini-comparison exercise: write down concrete trade-offs for "DRF vs. hand-rolled REST API" and "Django/DRF vs. Express/Nest.js" — for interview-style comparison questions

**Checkpoint**: Can I stand up a working, permission-protected REST endpoint with DRF from scratch within a reasonable time box, and explain each moving part (serializer, viewset, router, permission) without hand-waving?

---

### Week 5: Admin/signals/management commands, performance & caching, testing, practical mock build
**Goal**: Round out the toolbox with the pieces interviewers ask about less often but expect you to know, then prove everything together under a timed, practical build.  
**Tasks**:
- [ ] Read: the admin interface (registering models, customizing `ModelAdmin`), writing a custom management command, signals and their overuse pitfalls (when a signal is the wrong tool vs. an explicit method call)
- [ ] Read: caching framework basics (per-view cache, low-level cache API) and what Django's async views (ASGI) do and don't change about the sync-by-default request-handling model
- [ ] Read: background jobs with Celery: broker, worker, retries, and idempotent tasks. Explain why a task should be queued in `on_commit` rather than inside the transaction
- [ ] Read: deployment basics: WSGI vs. ASGI servers (Gunicorn, Uvicorn), settings per environment, `collectstatic`, and `manage.py check --deploy`
- [ ] Read: testing with `TestCase`/`Client` for models and views, fixtures vs. factories and when each gets in the way, and DRF's `APITestCase`/`APIClient` for API endpoints
- [ ] Build: a test suite covering the Week 4 API (model tests, permission tests — including a negative test that a non-owner is correctly rejected, echoing the [Server-Derived Authorization](../../memory/patterns/server-derived-authorization.md) lesson)
- [ ] Timed practical mock build: extend the running project with one new model + API endpoint + tests, live, within a time box — narrate query-efficiency and API-design decisions out loud as you go
- [ ] Wrap-up: revisit the Week 4 comparison notes (Django/DRF vs. Express/Nest.js) and refine them with anything learned since

**Checkpoint**: Can I take a small, previously-unseen feature request and implement model + endpoint + tests end to end, live, while correctly reasoning about query cost and permission design without prompting?

---

## Resources Used
*(Track what actually helped)*
