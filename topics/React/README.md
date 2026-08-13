# React

## What is React?
React is a JavaScript library for building user interfaces out of composable, reusable **components**. It uses a declarative model — you describe *what* the UI should look like for a given state, and React handles updating the actual DOM to match (via the virtual DOM / reconciliation).

## What interviews test
React interview questions generally fall into a few buckets:

- **Core concepts**: components (function vs. class), JSX, props vs. state, the component lifecycle, controlled vs. uncontrolled inputs.
- **Hooks**: `useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`, `useContext`, custom hooks — what problem each solves, common pitfalls (stale closures, dependency arrays, effect cleanup).
- **Rendering & performance**: reconciliation/diffing, keys in lists, when re-renders happen, memoization (`React.memo`, `useMemo`, `useCallback`), avoiding unnecessary renders.
- **State management**: local state vs. lifting state up vs. context vs. external stores (Redux, Zustand, etc.) — when to reach for each.
- **Component design / architecture**: composition vs. inheritance, container/presentational split, prop drilling and how to avoid it, custom hook extraction.
- **Practical coding**: build a small component (e.g., a debounced search box, a todo list, a paginated table) live, often with follow-up questions about edge cases and performance.
- **Testing**: React Testing Library basics — testing behavior, not implementation details.
- **Ecosystem/ecosystem trade-offs**: routing (React Router), data fetching patterns, SSR/SSG basics (Next.js) if relevant to the role.

## Relation to other topics
- Builds on general [JavaScript/language-specific](../language-specific/) fundamentals (closures, `this`, async/event loop).
- Overlaps with [system-design](../system-design/) for frontend-architecture-style questions (state management at scale, component boundaries).
- Complexity analysis still applies to algorithmic sub-problems embedded in component logic (e.g., list rendering, search/filter performance).
