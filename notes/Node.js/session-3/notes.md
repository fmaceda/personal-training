# Session Notes: Node.js — Session 3

**Date**: 2026-08-28

---

## 1. Concepts Reviewed

- **CommonJS `require` vs. ES Modules `import`** — `require` is synchronous and can be called conditionally/dynamically; static `import` is hoisted and must be top-level (dynamic `import()` is ESM's conditional-loading equivalent).
  - *Example*: `if (cond) { const lib = require('lib'); }` works in CJS; the ESM equivalent is `if (cond) { const lib = await import('lib'); }`.
- **CJS→ESM interop is a *syntactic* scan, not runtime inspection** — Node's `cjs-module-lexer` statically scans source text for recognizable export patterns; it doesn't execute the module to see what it produces.
  - *Example*: `module.exports = computeExports()` (computed) breaks named imports (falls back to default-only); `exports.foo = 1; if (cond) exports.bar = 2;` (textually-matchable, even inside a conditional) is picked up fine.
- **`package.json` `exports` field is a strict allowlist** — `"."` matches only the exact bare specifier; every subpath needs its own explicit entry or wildcard, or Node throws `ERR_PACKAGE_PATH_NOT_EXPORTED` even for files that exist on disk.
  - *Example*: `"exports": { ".": "./index.js" }` does **not** cover `require('my-lib/utils')` — needs `"./utils": "./utils.js"` or `"./utils/*": "./utils/*.js"`.
- **Semver ranges** — `^2.3.1` allows up to (not including) the next major (`2.3.5`, `2.4.0`, not `3.0.0`); `~2.3.1` allows only patch bumps within `2.3.x`.
  - *(no example needed beyond the ranges above)*
- **`fs` sync vs. async — the two legitimate uses of sync** — pre-listen startup/config-loading code, and one-off CLI/build scripts with no concurrent event-loop work to protect (not "never," which was the initial over-generalization).
  - *Example*: `const config = fs.readFileSync('./config.json');` before `app.listen()` is fine; the same call inside a request handler would block every concurrent request.
- **`Buffer`** — fixed-length raw binary data (subclass of `Uint8Array`, no character encoding), distinct from a JS array's dynamic/boxed overhead and a string's UTF-16 text semantics.
  - *Example*: `Buffer.from('hi')` → `<Buffer 68 69>`, a fixed 2-byte binary sequence, not a resizable array or a UTF-16 string.
- **`EventEmitter` / `MaxListenersExceededWarning`** — a heuristic default-10 warning, not a functional limit; usually flags listeners accumulating because `.on()` is called repeatedly in a loop without a matching removal.
  - *Example*: calling `emitter.on('data', handler)` inside a `for` loop of 20 iterations registers 20 listeners for one logical subscription — the real fix is moving `.on()` outside the loop.
- **`Duplex` vs. `Transform` streams** — `Duplex` has independent read/write channels; `Transform` is coupled — its readable output is derived from its writable input.
  - *Example*: a TCP socket is `Duplex` (reading and writing are unrelated); a gzip compressor is `Transform` (output bytes are computed from input bytes).
- **Backpressure mechanics** — `highWaterMark` sets the buffer threshold; `.write()` returns `false` when the internal buffer is full; a `'drain'` event fires once it's safe to write again; `pipeline()` beats manual `.pipe()` chaining for error propagation/cleanup across multiple streams.
  - *Example*: `if (!writable.write(chunk)) { readable.pause(); writable.once('drain', () => readable.resume()); }` is what `.pipe()` does for you automatically.
- **Custom `Transform` stream with cross-chunk buffering** — a chunk boundary can split a logical record (e.g. a line); must buffer a leftover fragment and only push complete records, guarding against an empty split (`lines.length > 0`) so it doesn't push spurious blank output.
  - *Example*: stress-testing a line-numbering `Transform` with `highWaterMark: 3` (forcing splits mid-line) surfaced a bug that a normal-sized file never would have.

---

## 2. Warm-Up: Questions & Answers

- **Q**: (Fresh scenario, same shape as last session's nextTick/microtask-drain rule) — what's the correct output order?
  **A**: Landed on the correct order after reverting briefly to the pre-correction "nextTick has priority over any pending microtask" framing; corrected via guided re-trace to the right answer (`A, D, C, B`). *(needed one guided re-trace)*
- **Q**: Does moving the `setImmediate`/`setTimeout` scheduling from inside an I/O callback to the top level of the script change whether the ordering is deterministic?
  **A**: Yes — deterministic only when scheduled inside an I/O (poll-phase) callback (poll → check → close → back to timers); at the top level it's a genuine timing race. *(nailed cold, no hints)*

---

## 3. Practical Exercise

- **Prompt**: Two Week 2 builds. (1) `EventsHandler` pub/sub wrapper around `EventEmitter`, then deliberately introduce and fix a listener leak. (2) A stream-based file processor — a custom `Transform` (`LineNumberer`) that prefixes each line with a line number, buffering a leftover fragment across chunks.
- **Approach / Solution**:
  - EventEmitter build: first draft had two bugs (`this.events` initialized as `{}` but `.push()`'d onto it; calling `.emit()` directly on the wrapper instead of `.publishMessage()`) — caught by running the code. Once fixed, deliberately nested `subscribeToEvent` inside the same loop as `publishMessage`; correctly predicted and explained 210 output lines (triangular-number listener accumulation, 1+2+...+20) instead of 20, reproduced the real `MaxListenersExceededWarning` at the 11th listener, then fixed it by separating "subscribe once" from "publish per iteration." Verified: exactly 20 output lines, no warning.
  - Stream processor: first version passed a normal read but failed under deliberate stress-testing (forced `highWaterMark: 8`, then `3`, guaranteeing lines split across chunks) — surfaced a real bug where `_transform` unconditionally appended `"\n"` and pushed even when a chunk had no complete line, injecting spurious blank lines. Root-caused after two guided questions (first answer said "one incomplete record," corrected to "zero elements in `lines`"), fixed with a `lines.length > 0` guard, verified clean with 3-byte chunks (4 lines in, 4 lines out, no blank lines). Also built a live backpressure demo (`SlowWritable`, artificial 50ms delay) to watch `.write()` return `false` and `'drain'` fire in real output.
- **Complexity**: not explicitly analyzed this session.

---

## Flagged for Recheck
[progress.md](../../../study-plans/Node.js/progress.md)

- "Permissive-interpretation" pattern on CJS/ESM interop and `exports` semantics — Node's actual design is deliberately restrictive/allowlist-based; worth a fresh scenario next time to see if it's a general pattern.
- Nothing carried over from the nextTick warm-up miss — one guided re-trace resolved it.
