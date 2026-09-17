# Django

## What is Django?
Django is a batteries-included Python web framework following an MVT (Model-View-Template) pattern — a variant of MVC. It ships with an ORM, an admin interface, authentication, forms, and a migration system out of the box, in contrast to the more minimal/unopinionated Node.js frameworks (Express) already covered in this repo. This is the first Python-ecosystem topic in this repo — it does not build on the Node.js/MEAN-stack plans the way Prisma/Next.js/Nest.js do, though many concepts (ORM trade-offs, auth, REST design) transfer directly.

## What interviews test
Django interview questions generally fall into a few buckets:

- **Core architecture**: MVT pattern, project vs. app structure, `settings.py`, URL routing/`urls.py`, the request/response cycle and middleware chain.
- **Models & ORM**: model fields, relationships (`ForeignKey`/`ManyToManyField`/`OneToOneField`), QuerySets (lazy evaluation), `select_related`/`prefetch_related` and N+1 query pitfalls, migrations (`makemigrations`/`migrate`).
- **Views & templates**: function-based views (FBVs) vs. class-based views (CBVs), generic CBVs, the template language and context.
- **Forms & validation**: `Form`/`ModelForm`, validation flow, CSRF protection.
- **Authentication & authorization**: built-in auth system, permissions/groups, custom user models, sessions vs. token-based auth (relevant when paired with Django REST Framework).
- **Django REST Framework (DRF)**: serializers, viewsets/routers, permission classes — building APIs on top of Django, often the actual interview focus for backend roles.
- **Admin & tooling**: the built-in admin interface, management commands, signals (and their overuse pitfalls).
- **Performance & scaling**: query optimization (`select_related`/`prefetch_related`, indexing), caching framework, async views (Django's ASGI support).
- **Testing**: `TestCase`/`Client`, fixtures, testing views/models/DRF endpoints.
- **Practical coding**: build or extend a small app (models + views/API endpoints + tests) live, often with follow-up questions about query efficiency and API design.

## Relation to other topics
- Parallels [Express](../Express/README.md)/[Nest.js](../Nest.js/README.md) as "the backend framework layer," but on Python rather than Node.js — useful for comparison questions ("Django vs. Express," "DRF vs. a hand-rolled REST API").
- Shares ORM/query-design concerns with [databases](../databases/README.md), [SQL](../SQL/README.md) (`sql-joins-pitfalls`, `sql-aggregation-pitfalls` transfer directly to Django's ORM-generated queries), and [Prisma](../Prisma/README.md) (both are ORMs facing the same N+1/eager-loading trade-offs).
- Shares REST API design and auth/authorization concerns with [system-design](../system-design/README.md) and the `server-derived-authorization` pattern in `memory/`.
- No Python-fundamentals topic exists yet in this repo (see `topics/language-specific/`) — if Python syntax/idioms feel shaky, treat that as a prerequisite gap to fill in alongside or before this plan.
