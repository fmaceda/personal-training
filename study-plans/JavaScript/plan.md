# Study Plan: JavaScript

**Created**: 2026-09-28  
**Target completion**: TBD  
**Current level** (1–5): ?  
**Hours/week available**: ?  
**Target role/company**: ?

---

## Goals & Success Criteria
By the end of this plan, I will be able to:
- [ ] Explain scoping, hoisting, the TDZ, closures, and all four `this`-binding rules (implicit/explicit/`new`/lexical) with correct code-trace examples.
- [ ] Explain prototypal inheritance and `class` syntax as sugar over it, including the prototype chain lookup and `Object.create`.
- [ ] Trace call stack / microtask / macrotask ordering for Promise chains and `async`/`await`, from the JS-language spec angle (not Node's `libuv`/`libuv`-specific phases, which stay owned by the Node.js plan).
- [ ] Implement common utilities from scratch — debounce/throttle, deep clone, a `Promise.all` polyfill, curry/compose, a simple event emitter — with correct edge-case handling.
- [ ] Identify closures/listeners/timers that cause memory leaks, reasoning from the GC reachability model, and explain type coercion/equality pitfalls (`==` vs `===`, `NaN`/`null`/`undefined`).
- [ ] Explain event bubbling, capturing, and delegation, and use them to handle events on dynamic content.

**Definition of "ready"**: Given a fresh snippet, I can predict the exact output and explain the mechanism (scope, `this`, coercion, or task ordering). I can also implement a common utility, such as debounce, deep clone, or a `Promise.all` polyfill, within 20 minutes with edge cases and correct complexity, without hints.

---

## Prerequisite Concepts
Check `memory/index.md` — these should be understood before starting:
- [x] [Complexity Analysis](../../memory/concepts/complexity-analysis.md) — already solid from prior plans
- [x] [Problem-Solving Framework](../../memory/concepts/problem-solving-framework.md) — already solid from prior plans
- [ ] [Garbage Collection & Reachability](../../memory/concepts/garbage-collection-reachability.md) — partially known from Node.js; revisit here for closures/listener leaks at the language level, not re-taught from scratch
- [ ] [Event Loop Ordering](../../memory/concepts/event-loop-ordering.md) — partially known from Node.js; revisit here for the browser/spec-level microtask-vs-macrotask model (`setTimeout` vs. `requestAnimationFrame`), leaving `libuv`/Node-phase specifics to the Node.js plan
- [ ] *(add others as relevant)*

---

## Resources
| Resource | Type | Priority |
|---|---|---|
| [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) | Website | High |
| [MDN JavaScript Reference](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference) | Website | High |
| *You Don't Know JS* (Kyle Simpson, book series) | Book | Medium |
| [javascript.info](https://javascript.info) | Website | Medium |

---

## Week-by-Week Plan

**Cold recall every week**: open each week with 15 minutes of closed-book recall on earlier weeks, answered before looking anything up. Log a hint or miss in the tracker's "Active Weak Areas".

### Week 1: Core Mechanics — Scoping, Hoisting, Closures, `this`, Prototypes
**Goal**: Be able to trace, from memory, how any variable is scoped/hoisted, why a closure retains a reference, and which `this`-binding rule applies to a given call site.  
**Tasks**:
- [ ] Read: MDN — Closures, `this`, Inheritance and the prototype chain
- [ ] Read: javascript.info — Variables, `var`/`let`/`const`, the temporal dead zone
- [ ] Trace: 5–6 "what does this log?" snippets covering hoisting + TDZ edge cases
- [ ] Trace: 5–6 `this`-binding snippets (implicit, explicit `call`/`apply`/`bind`, `new`, arrow-function lexical `this`)
- [ ] Trace: 5–6 coercion snippets covering `==` vs. `===`, `typeof null`, `instanceof` across prototypes, `NaN` (`Object.is` vs. `===`), and `null` vs. `undefined`, stating the conversion rule each one applies
- [ ] Implement: prototypal inheritance manually (`Object.create`), then rewrite with `class` and compare
- [ ] Review: [Garbage Collection & Reachability](../../memory/concepts/garbage-collection-reachability.md) as it applies to closures holding unintended references

**Checkpoint**: Given an unfamiliar snippet mixing `var`/`let`, closures in a loop, and mixed `this` contexts, can I predict the exact output and explain why?

---

### Week 2: Asynchronous JavaScript & the Event Loop (Language Spec Angle)
**Goal**: Correctly order call-stack/microtask/macrotask execution for Promise- and `async`/`await`-based code, at the ECMAScript/browser spec level — not Node's `libuv` phases (owned by the Node.js plan).  
**Tasks**:
- [ ] Revisit: [Event Loop Ordering](../../memory/concepts/event-loop-ordering.md), noting where the browser model (microtask queue, `requestAnimationFrame`, rendering steps) differs from what was already covered for Node
- [ ] Read: MDN — the event loop, microtasks, `async`/`await`
- [ ] Trace: 5+ ordering puzzles mixing `setTimeout`, `Promise.then`, and `async`/`await`
- [ ] Implement: `Promise.all`, `Promise.race`, `Promise.allSettled`, and `Promise.any` (including `AggregateError`) from scratch
- [ ] Practice: convert a callback-based utility → Promise-based → `async`/`await`, identifying sequential-vs-parallel `await` pitfalls
- [ ] Review: common pitfalls — unhandled rejections, awaiting inside loops sequentially instead of `Promise.all`
- [ ] Practice: in a browser, log capture and bubble phases on nested elements and predict the order, then implement event delegation on a list with dynamically added items. Explain `stopPropagation`, `preventDefault`, and `target` vs. `currentTarget`

**Checkpoint**: Can I correctly order the console output of a mixed `setTimeout`/microtask/`async` snippet on the first try, and explain *why* using the spec-level model (not Node internals)?

---

### Week 3: ES6+, Functional Patterns & Data Structures
**Goal**: Fluently use modern ES6+ syntax and functional patterns, and know when to reach for `Map`/`Set`/`WeakMap` over plain objects/arrays.  
**Tasks**:
- [ ] Read: MDN — destructuring, spread/rest, optional chaining/nullish coalescing, generators/iterators, symbols, ESM vs. CommonJS interop
- [ ] Implement: curry, compose, and a basic memoization wrapper
- [ ] Implement: debounce and throttle, with test cases for edge behavior (leading/trailing calls)
- [ ] Compare: `Map`/`Set`/`WeakMap`/`WeakRef` vs. plain objects/arrays — when reference semantics and GC matter (tie back to [Garbage Collection & Reachability](../../memory/concepts/garbage-collection-reachability.md))
- [ ] Practice: shallow vs. deep copy/equality, including JSON serialization edge cases (`undefined`, functions, circular refs)

**Checkpoint**: Given a live-coding prompt, can I implement curry/compose or debounce/throttle correctly in one pass, and justify a `Map` vs. object choice?

---

### Week 4: Practical Coding, Memory/Performance, and Mock Interview
**Goal**: Perform under interview conditions — implement common utilities live, reason about memory/performance, and communicate complexity clearly.  
**Tasks**:
- [ ] Implement (timed, 15–20 min each): deep clone, a simple event emitter, a `Promise.all` polyfill (recap), a basic pub/sub
- [ ] Review: memory leak scenarios — detached DOM nodes referenced by closures, uncleared `setInterval`/listeners — using the GC reachability model
- [ ] Log: any weak areas surfaced this week in the tracker's "Active Weak Areas"
- [ ] Mock interview: run a JS-focused mock session (see `practice/mock-interviews/`) covering a mix of trace questions + one live-coding utility
- [ ] Log a session entry in `progress.md` and session notes under `notes/JavaScript/session-<N>/notes.md`

**Checkpoint**: Can I complete two utility implementations within time limits with correct complexity analysis and no prompted hints?

---

## Resources Used
*(Track what actually helped)*
