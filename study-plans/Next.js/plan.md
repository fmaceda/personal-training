# Study Plan: Next.js

**Created**: 2026-09-17
**Target completion**: 2026-10-08
**Current level** (1–5): ?
**Hours/week available**: ?
**Target role/company**: ? (general SWE/frontend interviews with a Next.js/React component)

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Explain SSR vs. SSG vs. ISR vs. CSR clearly — what each is, the request/build-time mechanics behind it, and the trade-offs (freshness vs. performance vs. infra cost) — and justify a choice for a given page/scenario
- [ ] Navigate App Router file-system routing conventions (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`), nested layouts, route groups, and dynamic segments confidently
- [ ] Explain the React Server Components model precisely: what runs where, the `"use client"` boundary, why props crossing that boundary must be serializable, and when to fetch data in a Server Component vs. client-side
- [ ] Reason correctly about `fetch` caching semantics (`force-cache`/`no-store`/time-based revalidation), `revalidatePath`/`revalidateTag`, and use Server Actions for mutations with sensible pending/error/optimistic-UI handling
- [ ] Build API routes/route handlers and articulate when to use them vs. a separate backend service
- [ ] Implement authentication and server-side authorization in the App Router, and explain why a Server Action must check authorization itself
- [ ] Test a Next.js feature, and explain what unit tests and end-to-end tests can each cover here
- [ ] Apply core performance tools (`next/image`, `next/font`, dynamic imports/code-splitting, `Suspense`/streaming boundaries) and explain what each buys you
- [ ] Build a small multi-route feature live (e.g., a paginated/streamed list page, or a form wired to a Server Action) within a reasonable time box, then defend the rendering/caching choices under follow-up questions
- [ ] Speak credibly to deployment/ecosystem trade-offs: Vercel-specific features vs. self-hosting, middleware, environment/config handling

**Definition of "ready"**: I can take a small Next.js feature from a verbal spec through implementation (correct rendering strategy, data fetching/caching, and either a route handler or Server Action) within ~30 minutes, explain every rendering/caching decision I made, and answer follow-up questions on RSC boundaries and performance — all without hints.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] **React fluency is a hard prerequisite, not optional** — see [React study plan](../../study-plans/React/plan.md) and [React topic notes](../../topics/React/README.md). Specifically: components/props/state, hooks (`useState`, `useEffect`, `useContext`), reconciliation/re-render mental model, and composition patterns. Next.js's App Router and Server Components model assumes all of this is already solid; if the React plan isn't complete (or isn't at "ready" per its own definition), work through it first or in parallel rather than starting Next.js cold.
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — useful for structuring the live-coding portions (clarify requirements → decide rendering strategy → plan route/data-fetching shape → implement → verify edge cases)
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — less central here than in algorithmic topics, but still applies to any list-filtering/pagination logic embedded in a feature build
- [ ] Solid JavaScript async fundamentals (`async`/`await`, Promises) — see the [JavaScript plan](../JavaScript/plan.md); data fetching in Server Components and Server Actions leans on this directly
- [ ] [TypeScript plan](../TypeScript/plan.md) — this plan's examples are TypeScript; useful if types aren't comfortable yet

**Gap note**: There is no React-specific or Next.js-specific entry in `memory/` yet (same gap already flagged in the React plan). As reusable concepts surface here — e.g., "RSC serialization boundary," "fetch cache tag invalidation," "when a route needs a route handler vs. a Server Action" — add them to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md` so future plans (e.g., system-design questions on CDN/rendering placement) can reference them instead of re-deriving them.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [Next.js docs — App Router](https://nextjs.org/docs/app) (official, primary reference) | Website | High |
| [Next.js docs — Rendering fundamentals](https://nextjs.org/docs/app/building-your-application/rendering) (SSR/SSG/ISR/CSR, Server & Client Components) | Website | High |
| [Next.js docs — Routing fundamentals](https://nextjs.org/docs/app/building-your-application/routing) (file-system routing, layouts, route groups, dynamic segments) | Website | High |
| [Next.js docs — Data Fetching & Caching](https://nextjs.org/docs/app/building-your-application/data-fetching) | Website | High |
| [Next.js docs — Server Actions and Mutations](https://nextjs.org/docs/app/building-your-application/data-fetching/server-actions-and-mutations) | Website | High |
| [Next.js docs — Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers) | Website | Medium |
| [Next.js docs — Optimizing](https://nextjs.org/docs/app/building-your-application/optimizing) (`next/image`, `next/font`, lazy loading) | Website | Medium |
| [React docs — Server Components](https://react.dev/reference/rsc/server-components) | Website | High |
| [Next.js docs — Deploying](https://nextjs.org/docs/app/building-your-application/deploying) and [Middleware](https://nextjs.org/docs/app/building-your-application/routing/middleware) | Website | Medium |
| [Vercel — Next.js Learn course](https://nextjs.org/learn) (official interactive course) | Course | High |
| GreatFrontEnd / Frontend Interview Handbook — Next.js-adjacent system-design & rendering questions | Problem set | Medium |
| [React study plan](../../study-plans/React/plan.md) resource list (as needed for refreshers) | Cross-reference | Medium |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Rendering Strategies & App Router Fundamentals
**Goal**: Solid, articulate grasp of SSR/SSG/ISR/CSR trade-offs and comfortable navigation of App Router file-system conventions.
**Tasks**:
- [ ] Read: Next.js docs — Rendering fundamentals (SSR vs. SSG vs. ISR vs. CSR)
- [ ] Read: Next.js docs — Routing fundamentals (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, route groups, dynamic segments)
- [ ] Practice: scaffold a small multi-page app with a nested layout, a dynamic segment (e.g., `/posts/[slug]`), and a loading/error boundary pair
- [ ] Practice: take one page and implement it three ways (fully static/SSG, SSR on each request, ISR with a revalidate interval); articulate out loud when each is the right call
- [ ] Read: `generateStaticParams` for dynamic static pages, and `metadata`/`generateMetadata` for SEO. Add dynamic metadata to the `/posts/[slug]` page
- [ ] Drill: explain, without notes, what determines whether a page is statically generated vs. rendered per-request in the App Router

**Checkpoint**: Given a page description (e.g., "a product page updated a few times a day" vs. "a live dashboard"), can I pick the right rendering strategy and justify it in under a minute?

---

### Week 2: Server/Client Components, Data Fetching & Route Handlers
**Goal**: Precise mental model of the RSC boundary, correct `fetch` caching/revalidation reasoning, working Server Actions, and basic route handlers.
**Tasks**:
- [ ] Read: React docs — Server Components, and Next.js docs — Data Fetching & Caching
- [ ] Read: the separate cache layers (Request Memoization, Data Cache, Full Route Cache, Router Cache) and what invalidates each. Confirm the `fetch` default for your Next.js version, since it has changed between major versions
- [ ] Practice: trigger a hydration mismatch (e.g., rendering `Date.now()` during SSR), explain the error, and fix it
- [ ] Practice: build a Server Component that fetches data directly, then deliberately hit a serialization error by passing a non-serializable prop (e.g., a function) across a `"use client"` boundary — fix it and explain why it broke
- [ ] Read: Next.js docs — Server Actions and Mutations; Route Handlers
- [ ] Practice: build a small form using a Server Action (with pending/error state) and, separately, an equivalent route handler (`GET`/`POST`) for the same data — compare the two and articulate when you'd pick each
- [ ] Practice: use `revalidatePath`/`revalidateTag` after a mutation and verify stale data actually refreshes
- [ ] Read: authentication in the App Router: session cookies, what Middleware should and shouldn't check, and why each Server Action is effectively a public endpoint. Apply [Server-Derived Authorization](../../memory/patterns/server-derived-authorization.md) by adding an owner-only check inside a Server Action
- [ ] Drill: 5-10 rapid-fire "Server Component or Client Component?" scenario questions (e.g., "a component that uses `useState`," "a component that reads from a database," "a component with an `onClick` handler")

**Checkpoint**: Can I explain the `"use client"` boundary and serialization constraint clearly enough to debug a boundary violation from an error message alone, and correctly choose Server Action vs. route handler for a given mutation?

---

### Week 3: Performance, Practical Coding & Deployment/Ecosystem
**Goal**: Apply core performance primitives, build a small feature live under time pressure, and speak to deployment/ecosystem trade-offs.
**Tasks**:
- [ ] Read: Next.js docs — Optimizing (`next/image`, `next/font`, dynamic imports/code-splitting, `Suspense`/streaming)
- [ ] Practice: add a `Suspense` boundary with a streamed, slow data fetch on one route from Week 2; observe and explain the loading behavior
- [ ] Practice: test a Client Component with Vitest and React Testing Library, and test one Server Component or Server Action flow end to end with Playwright. Check the current docs on unit testing async Server Components
- [ ] Read (skim): Next.js docs — Deploying and Middleware; Vercel-specific features (edge functions, ISR on Vercel) vs. self-hosting considerations
- [ ] Practice (timed, ~25-30 min): build a paginated/streamed list page or a form-with-Server-Action feature from a verbal spec, narrating requirements → rendering choice → data-fetching/caching plan → implementation → edge cases (empty/loading/error states) out loud
- [ ] Mock interview: 1-2 full practical-coding + follow-up-questions sessions (self-run or with a partner), timed
- [ ] Review: this plan's rows in the tracker's "Active Weak Areas"; revisit anything flagged more than once
- [ ] Add any recurring Next.js concepts/pitfalls surfaced this plan to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md`

**Checkpoint**: Can I take a feature build through requirements → rendering/caching decisions → implementation → performance/deployment follow-up questions in one continuous session, within time, without hints?

---

## Resources Used
*(Track what actually helped)*
