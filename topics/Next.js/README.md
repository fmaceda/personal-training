# Next.js

## What is Next.js?
Next.js is a React framework that adds application-level structure on top of React: file-system-based routing, server-side rendering (SSR)/static site generation (SSG)/incremental static regeneration (ISR), API routes/route handlers, and built-in optimizations (image/font loading, code-splitting, caching). The App Router (React Server Components) is the current default model; the older Pages Router is still common in existing codebases and interview questions.

## What interviews test
Next.js interview questions generally fall into a few buckets:

- **Rendering strategies**: SSR vs. SSG vs. ISR vs. client-side rendering — what each is, when to choose it, and the trade-offs (freshness vs. performance vs. cost).
- **App Router fundamentals**: file-system routing conventions (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`), nested layouts, route groups, dynamic segments.
- **Server vs. Client Components**: the React Server Components model — what runs where, the `"use client"` boundary, data-fetching directly in Server Components vs. client-side fetching, serialization constraints across the boundary.
- **Data fetching & caching**: `fetch` caching semantics (`force-cache`/`no-store`/revalidation), `revalidatePath`/`revalidateTag`, Server Actions for mutations.
- **API routes / route handlers**: building backend endpoints inside a Next.js app, when to use them vs. a separate backend service.
- **Performance & optimization**: `next/image`, `next/font`, code-splitting/dynamic imports, streaming/`Suspense` boundaries.
- **Practical coding**: build a small multi-route app or feature live (e.g., a paginated/streamed list page, a form using a Server Action), often with follow-up questions about rendering choice and caching behavior.
- **Deployment/ecosystem**: Vercel-specific features vs. self-hosting, middleware, environment variables/config.

## Relation to other topics
- Builds directly on [React](../React/README.md) — hooks, component design, and rendering mental models are prerequisites, not re-taught here.
- Overlaps with [Express](../Express/) and [Node.js](../Node.js/) for API routes/route handlers and general server-side request handling.
- Overlaps with [system-design](../system-design/) for questions about caching strategy, SSR/CDN trade-offs, and where rendering happens in a broader architecture.
