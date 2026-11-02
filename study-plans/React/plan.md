# Study Plan: React

**Created**: 2026-08-13
**Target completion**: 2026-09-10
**Current level** (1–5): ?
**Hours/week available**: ?
**Target role/company**: ? (general SWE interviews with a frontend/React component)

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Explain core React concepts (JSX, components, props vs. state, controlled vs. uncontrolled inputs) clearly and correctly under interview pressure
- [ ] Use all common hooks (`useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`, `useContext`) correctly, explain what problem each solves, and spot/avoid common pitfalls (stale closures, missing/incorrect dependency arrays, missing effect cleanup)
- [ ] Handle data fetching correctly, including request races and error boundaries, and explain `useReducer`, Suspense, and concurrent features such as `useTransition`
- [ ] Explain reconciliation/diffing, why keys matter in lists, when re-renders happen, and how to avoid unnecessary renders (`React.memo`, `useMemo`, `useCallback`)
- [ ] Reason about state management trade-offs: local state vs. lifting state up vs. Context vs. external stores (Redux, Zustand), and justify a choice for a given scenario
- [ ] Design component architecture cleanly — composition vs. inheritance, container/presentational split, avoiding prop drilling, extracting custom hooks
- [ ] Build a small, correct component live (e.g., debounced search box, todo list, paginated/filterable table) within a reasonable time box, including sensible edge-case handling
- [ ] Write meaningful tests with React Testing Library that verify behavior, not implementation details
- [ ] Speak to ecosystem trade-offs (React Router, data fetching patterns, SSR/SSG basics via Next.js) at a level appropriate for the target role

**Definition of "ready"**: I can build a small interactive component from a verbal spec within ~25-30 minutes with clean, working code, explain my hook/state choices, correctly reason about re-renders, and write at least one meaningful RTL test for it — all without hints.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [ ] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — useful for structuring the live-coding portions (clarify requirements → plan component/state shape → implement → test edge cases)
- [ ] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — still applies to algorithmic sub-problems embedded in component logic (e.g., filtering/searching large lists, debounce/throttle timing)
- [ ] Solid JavaScript fundamentals (closures, `this`, async/event loop, array methods) — see the [JavaScript plan](../JavaScript/plan.md). If these feel shaky, do the relevant weeks before or alongside Week 1.

**Gap note**: There is no React-specific entry in `memory/` yet. As reusable concepts surface during this plan (e.g., "stale closure in `useEffect`", "reconciliation & keys", "controlled vs. uncontrolled components"), add them to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md` so future plans (e.g., system-design frontend-architecture questions) can reference them instead of re-deriving them.

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [react.dev](https://react.dev/learn) — official docs, "Learn React" + "Reference" sections | Website | High |
| [react.dev — Thinking in React](https://react.dev/learn/thinking-in-react) | Website | High |
| [Epic React (Kent C. Dodds)](https://www.epicreact.dev/) | Course | Medium |
| [React Testing Library docs](https://testing-library.com/docs/react-testing-library/intro/) | Website | High |
| [Testing Library — "Common mistakes"](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library) | Article | Medium |
| [Why React Re-Renders — Josh W. Comeau](https://www.joshwcomeau.com/react/why-react-re-renders/) or [A (Mostly) Complete Guide to React Rendering Behavior — Mark Erikson](https://blog.isquaredsoftware.com/2020/05/blogged-answers-a-mostly-complete-guide-to-react-rendering-behavior/) | Article | High |
| [Redux Toolkit docs](https://redux-toolkit.js.org/) | Website | Low/Medium (only if role uses Redux) |
| [Zustand docs](https://docs.pmnd.rs/zustand/getting-started/introduction) | Website | Low |
| [React Router docs](https://reactrouter.com/) | Website | Medium |
| [Next.js docs — Rendering fundamentals](https://nextjs.org/docs/app/building-your-application/rendering) | Website | Low/Medium (only if SSR/SSG relevant to role) |
| GreatFrontEnd / Frontend Interview Handbook — React section | Problem set | High |
| BigFrontEnd.dev — React practical coding questions | Problem set | Medium |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Core Concepts & Hooks
**Goal**: Solid, articulate grasp of components, JSX, props/state, and all common hooks — including their pitfalls.
**Tasks**:
- [ ] Read: react.dev "Describing the UI" and "Adding Interactivity" sections
- [ ] Read/Watch: hooks deep dive — `useState`, `useEffect` (incl. cleanup & dependency array), `useRef`, `useContext`
- [ ] Practice: rebuild a controlled form and an uncontrolled form from scratch; articulate the difference out loud
- [ ] Practice: write 3-4 small components that deliberately trigger and then fix a stale closure bug and a missing-cleanup bug
- [ ] Practice: refactor a component with several related `useState` calls to `useReducer`, and say when each one fits better
- [ ] Drill: explain function vs. class components and the mental model shift hooks introduced (teach-back to yourself or a rubber duck)

**Checkpoint**: Can I explain, without notes, what problem each of `useState`/`useEffect`/`useRef`/`useContext` solves, and demonstrate a stale-closure bug and its fix live?

---

### Week 2: Rendering, Performance & Component Design
**Goal**: Understand reconciliation/re-render mechanics and memoization, and design component architecture that avoids common anti-patterns.
**Tasks**:
- [ ] Read: reconciliation/diffing article (keys, why array index as key is risky)
- [ ] Read: `React.memo`, `useMemo`, `useCallback` — when they help vs. when they're premature optimization
- [ ] Practice: take a component that re-renders unnecessarily and fix it, explaining the "why" at each step
- [ ] Practice: refactor a prop-drilling example into Context (and note when Context is *not* the right tool)
- [ ] Practice: extract a custom hook from duplicated logic across two components
- [ ] Practice: add an error boundary around a failing component, and state which errors it doesn't catch (event handlers, async code)
- [ ] Read: Suspense, automatic batching, `useTransition`, and `useDeferredValue`. Keep a slow filter responsive with one of them, and explain which update is treated as interruptible
- [ ] Read (skim): the React Compiler: what it automates, and how that changes the advice on manual memoization
- [ ] Review: container/presentational split — apply it to one of the components built this week

**Checkpoint**: Given a re-render bug, can I diagnose the cause and pick the right fix (memoization, lifting state down, key strategy, etc.) within a few minutes?

---

### Week 3: State Management & Practical Coding
**Goal**: Make and defend state-management trade-offs; build small interactive components live, under time pressure.
**Tasks**:
- [ ] Read: local state vs. lifting state up vs. Context vs. external store — comparison notes with a decision checklist
- [ ] Read (skim): Redux Toolkit and/or Zustand basics — enough to discuss trade-offs, not necessarily fluency
- [ ] Practice: fetch search results in `useEffect`, delay an earlier response so it arrives last, and observe the stale result. Fix it with effect cleanup and `AbortController`, then rebuild it with TanStack Query, and say what that library takes over
- [ ] Practice (timed, ~25-30 min each): build a debounced search box, a todo list with filters, and a paginated/sortable table
- [ ] For each timed build: narrate requirements clarification → component/state shape plan → implementation → edge cases (empty state, loading, error) out loud
- [ ] Drill: 5-10 rapid-fire "what would you use for state here?" scenario questions

**Checkpoint**: Can I complete at least one timed build within the time box with clean code, and clearly justify my state-management choice afterward?

---

### Week 4: Testing, Ecosystem & Mock Interviews
**Goal**: Write behavior-focused RTL tests, speak credibly to ecosystem trade-offs, and simulate full interview conditions.
**Tasks**:
- [ ] Read: React Testing Library intro + "Common mistakes" article (testing implementation details vs. behavior)
- [ ] Practice: write RTL tests for two components built in Week 3 (interaction + async/loading state)
- [ ] Read (skim): React Router basics (nested routes, loaders/actions if relevant) and SSR/SSG basics (Next.js) if relevant to target role
- [ ] Mock interview: 1-2 full practical-coding + follow-up-questions sessions (self-run or with a partner), timed
- [ ] Review: this plan's rows in the tracker's "Active Weak Areas"; revisit anything flagged more than once
- [ ] Add any recurring React concepts/pitfalls surfaced this month to `memory/concepts/` or `memory/patterns/` and register them in `memory/index.md`

**Checkpoint**: Can I take a component build through requirements → implementation → tests → performance/architecture follow-up questions in one continuous session, within time, without hints?

---

## Resources Used
*(Track what actually helped)*
