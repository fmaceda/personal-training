# JavaScript

## What is JavaScript?
JavaScript is the dynamically-typed, prototype-based scripting language of the web, standardized as ECMAScript. It runs in browsers (V8, SpiderMonkey, JavaScriptCore) and server-side runtimes (Node.js, Deno, Bun). Language-level fundamentals here are distinct from — but underpin — the runtime-specific content already covered in the Node.js and React plans.

## What interviews test
JavaScript interview questions generally fall into a few buckets:

- **Core language mechanics**: `var`/`let`/`const` and scoping, hoisting, the temporal dead zone, closures, `this` binding rules (implicit/explicit/`new`/arrow-function lexical `this`), prototypal inheritance vs. classical `class` syntax.
- **Types & coercion**: primitive vs. reference types, `==` vs. `===`, type coercion rules, `typeof`/`instanceof`, `NaN`/`null`/`undefined` edge cases.
- **Asynchronous JavaScript**: the event loop (call stack, task queue, microtask queue), callbacks → Promises → `async`/`await`, `Promise.all`/`allSettled`/`race`/`any`, common pitfalls (unhandled rejections, sequential-vs-parallel awaits).
- **Functions & functional patterns**: higher-order functions, currying, composition, `bind`/`call`/`apply`, immediately-invoked function expressions, memoization, debounce/throttle.
- **Objects & data structures**: object/array manipulation, destructuring, spread/rest, `Map`/`Set`/`WeakMap`/`WeakRef`, shallow vs. deep copy/equality, JSON serialization edge cases.
- **ES6+ features**: template literals, generators/iterators, symbols, optional chaining/nullish coalescing, modules (ESM) vs. CommonJS interop.
- **Browser-specific runtime**: the DOM event loop vs. Node's `libuv` loop, `setTimeout`/`requestAnimationFrame` timing, event delegation/bubbling/capturing.
- **Practical coding**: implement common utilities live (deep clone, debounce/throttle, a `Promise.all` polyfill, an event emitter, curry/compose), with follow-up questions on edge cases.
- **Memory & performance**: closures holding unintended references, garbage collection reachability, avoiding memory leaks in listeners/timers.

## Relation to other topics
- Shares fundamentals with [Node.js](../Node.js/) (event loop, closures, `this`) and [React](../React/) (closures in hooks, `this` in class components) — this plan should cover the language-level mechanics once, so those plans can reference back here instead of re-deriving them.
- [[event-loop-ordering]] and [[garbage-collection-reachability]] in `memory/concepts/` already capture the Node.js-flavored versions of two topics this plan will revisit from a browser/language-spec angle.
- Complexity analysis still applies to algorithmic coding exercises implemented in JavaScript.
