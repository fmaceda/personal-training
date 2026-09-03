# Progress Log: Node.js

---

## Session Log

### [2026-08-24] Session 1
**Duration**: ~1.5–2 hours (dense session, first for this plan)

**Covered**:
- Readiness check (no prior session to recall from): microtask/macrotask ordering (`setTimeout` vs. `Promise.resolve().then`) and closures (independent lexical environments across separate calls to the same factory function) — both correct, no hints, strong baseline.
- Event loop phases teach-back: no prior familiarity with the phase model (timers/pending callbacks/poll/check/close) or `process.nextTick()` vs. Promise microtask queue distinction — full explanation given, then verified via a mixed `nextTick`/Promise/`setTimeout` snippet with nested `nextTick` scheduled inside a `.then()`. Traced the full output order correctly (`start → end → nextTick 1 → promise 1 → promise 2 → nextTick inside promise → timeout`) with correct reasoning about drain-after-every-callback semantics; one terminology slip (called the nested `nextTick` "a microtask" when it's a separate queue) corrected in place.
- Callback-hell → `async`/`await` refactor: given a callback-pyramid function (unchecked `err` in nested callbacks) and a broken Promise-chain version (missing `return`, no `.catch()`), correctly diagnosed the unchecked-`err` crash risk and the unhandled-rejection risk unprompted; needed two guided questions to isolate the *missing `return` on the outer function* bug (initially thought the issue was scoped to the inner `.then`, not the outer function returning `undefined` unconditionally). Wrote a clean `async`/`await` refactor fixing all three bugs (explicit `return`, defensive empty/null checks converted to thrown errors, no internal `try`/`catch` needed) and correctly explained automatic rejection propagation through an `async function`'s returned promise.
- Follow-up misconception (self-corrected via guided question): proposed wrapping a non-`await`ed `.then()` call in a synchronous `try`/`catch` to catch its rejection — corrected to `.then().catch()` after being asked to trace whether the `try` block is still "open" by the time the promise settles.
- `Promise.all` vs. `allSettled` vs. `race`: initially swapped the two — described `all` as unaffected by one failure (that's `allSettled`'s behavior) and `allSettled` as short-circuiting (that's `all`'s behavior). Directly corrected with the precise contrast (`all` = fail-fast/all-or-nothing, `allSettled` = always waits, per-item outcome objects); resolved cleanly on the very next recheck (dashboard-with-partial-failures scenario), no further hints. `race` was correct from the start, including a valid real-world use case (duplicate calls for the same data, take whichever resolves first).
- Concurrency-limiter build (`runWithLimit(tasks, limit)`): first attempt used a **batching** approach (chunk tasks into groups of `limit`, `allSettled` per group) — functionally reasonable but inefficient (a fast task in a batch doesn't free its slot for a new task until the whole batch finishes); recognized the timing gap once walked through a concrete example. Second attempt used a synchronous `while` loop polling a `running` counter — a genuine **busy-wait/deadlock bug**: the loop never yields, so the call stack is never empty, so the `.then()` callback that would decrement `running` never gets to run, hanging the process forever once `running` hits `limit`. This didn't resolve with guided questions alone; needed a full explanation of what `await` actually does (pauses and empties the stack frame vs. blocking) plus a concrete millisecond-by-millisecond trace of the correct worker-pool pattern (shared `nextIndex` cursor, `limit` persistent async workers each looping with an internal `await`) before it landed. Final teach-back (structural walkthrough, then the specific "is the JS thread blocked during `await`?" question) was correct and precise.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Event loop / `nextTick` vs. Promise microtask ordering (6-line mixed snippet) | Med | ✅ (1 terminology correction) | Correct final order and drain-after-every-callback reasoning; misnamed which queue the nested `nextTick` belongs to |
| Callback-hell + broken-Promise-chain bug diagnosis, refactored to `async`/`await` | Med | ✅ (after 2 guided questions on the missing outer `return`) | Clean final refactor; correctly explained automatic rejection propagation removes the need for internal `try`/`catch` |
| `Promise.all`/`allSettled`/`race` conceptual distinction | Easy/Med | ⚠️ (direct correction, then resolved) | `all`/`allSettled` behaviors initially swapped; corrected cleanly on first recheck with a new scenario |
| `runWithLimit(tasks, limit)` concurrency-limiter build | Hard | ⚠️ (required full explanation + concrete trace) | Batching attempt was inefficient but not wrong; polling-counter attempt was a genuine busy-wait/deadlock bug requiring direct correction, not just a nudge |

**Self-rating** (1–5): 5

**Key takeaway**: The event loop's "drain after every callback, not once per phase" model, and — the big one — `await` doesn't block, it *pauses and empties the stack frame*, which is precisely why a synchronous polling loop can never work as a substitute (nothing ever yields, so pending microtasks never get a turn to run). Also locked in: `Promise.all` is fail-fast/all-or-nothing while `allSettled` always waits and reports per-item outcomes; and `try`/`catch` only catches synchronous throws — a `.then()`-based call needs its own `.catch()`, not an enclosing `try`/`catch`.

**To revisit** (flag for **unprompted** recheck next session, not just "understood in the moment"):
- Mixing `try`/`catch` with a non-`await`ed `.then()` chain (resolved via one guided question this session — confirm it's retained cold).
- The busy-wait/deadlock concurrency bug and the worker-pool fix (this took a full explanation + trace, the most guided correction of the session — worth a fresh, different scenario next time to confirm real retention, not just recall of this specific trace).
- `Promise.all`/`allSettled` swap: resolved cleanly on first recheck — lower priority for a repeat check than the two above, but worth a quick unprompted confirmation if time allows.

Week 1 still has open tasks: read the official event-loop guide directly (session covered the model via explanation, not the source doc), and get more reps on tricky async-ordering snippet prediction (plan calls for 5–10; only 2 done in-session so far).

---

### [2026-08-24] Session 2
**Duration**: ~45 min (same-day continuation of Session 1)

**Covered**:
- Warm-up recheck (unprompted, fresh scenarios — not repeats of Session 1's exact examples) on both items flagged for retention-check:
  - `try`/`catch` around a non-awaited `.then()` chain: correctly identified the `catch` block can never fire (try/catch only guards sync execution) and gave the right fix (`.then().catch()` or `await` inside `try`/`catch`) — no hints needed.
  - Busy-wait/deadlock concurrency bug, new scenario (`while (active >= maxActive) {}` polling loop in a `forEach`-based queue): correctly explained the loop never yields, the call stack is never empty, so the `.then()` callback that decrements `active` never runs — genuine hang. Confirms real retention, not just recall of the prior session's specific trace.
- 4 escalating async-ordering snippet-prediction exercises (bringing Week 1's total to 6 of the plan's 5–10 target):
  1. Mixed `setTimeout`/`setImmediate`/`nextTick`/Promise at top level — fully correct on `nextTick` → Promise ordering; initially misstated the event-loop phase order (claimed check precedes timers — backwards) but, when asked to re-derive it, correctly identified the real reason `setImmediate` often prints before `setTimeout(fn,0)` at the top level: a timing race on whether the ~1ms clamp has elapsed by the time the loop re-reaches the timers phase, not phase order — and correctly explained why the same race doesn't exist when both are scheduled inside an I/O (poll-phase) callback.
  2. `async function` sync-prefix + nextTick + Promise: one slip — grouped `console.log('F')` with the "call stack" bucket ahead of `foo()`'s synchronous `console.log('B')`, i.e. missed that an async function body runs synchronously up to its first `await`. Self-corrected immediately and fully once asked to trace strict line-by-line sync order.
  3. Nested `nextTick`-inside-`.then()` with chained `.then()`s: this is where a real, if brief, misconception surfaced — **on my (Claude's) side**, not the learner's. I incorrectly told the learner Node checks the `nextTick` queue after *every individual* microtask; empirically verified against a live `node` run that this is wrong — Node drains the *entire* microtask queue to exhaustion (including newly-chained microtasks added mid-drain) before rechecking `nextTick`, only alternating at the boundary between full drains. The learner's original, unprompted answer (`1,9,7,4,8,6,5,2,3`) was correct all along; I introduced the error via a wrong stated rule and corrected it after empirical verification. Logged here so neither of us re-internalizes the wrong version.
  4. `nextTick`-inside-`nextTick` + Promise executor timing + `setTimeout` calling an `async function`: fully correct on first attempt, including correctly applying the *corrected* nextTick-queue-drains-fully-including-newly-added rule from snippet 3 (`nextTick 1` → `nextTick 2` both before `promise then`) — verified against a live `node` run, exact match.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Unprompted recheck: `try`/`catch` vs. non-awaited `.then()` (new scenario) | Easy/Med | ✅ no hints | Confirms retention from Session 1 |
| Unprompted recheck: busy-wait/deadlock concurrency bug (new scenario) | Hard | ✅ no hints | Confirms retention from Session 1 — the harder of the two flagged items, held up under a genuinely different scenario |
| 4 async-ordering snippet predictions (escalating difficulty) | Med → Hard | ✅ (2 minor self-corrected slips, 1 correction was on Claude's side) | See notes above per snippet |

**Self-rating** (1–5): 5

**Key takeaway**: The precise granularity of Node's tick/microtask interleaving — `process.nextTick()` gets priority only at the *boundary* between full microtask-queue drains, not preemptively between individual microtasks; a `nextTick` scheduled from inside a `.then()` callback has to wait for that entire in-progress microtask drain (including anything newly chained onto it) to finish first. Also reinforced: an `async function`'s body runs synchronously up to its first `await`, and `setImmediate` vs. `setTimeout(fn,0)` ordering at the top level of a script is a genuine timing race (non-deterministic), not a fixed phase-order fact — it's only deterministic when both are scheduled from inside an I/O (poll-phase) callback.

**To revisit**:
- Both Session 1 flagged items are now confirmed retained — no further scheduled recheck needed unless a future session surfaces a gap.
- Week 1's official event-loop guide reading is still outstanding (reading task, better done outside a chat session) — do before formally closing out Week 1.

---

### [2026-08-28] Session 3 — Week 1 closed out; Week 2 (Modules, Core APIs & Streams) underway
**Duration**: Long session — covered module semantics, `fs`/`Buffer`/`EventEmitter`, and streams/backpressure with two hands-on builds

**Covered**:
- **Week 1 closeout**: read the official event-loop guide directly; clarified that the "1. pending callbacks ... 6. timers" ordering in the docs is the *same cycle* as "timers first," just enumerated from a different starting point in a loop — no actual contradiction, adjacency is what matters. Also explained *why* `setImmediate` beats `setTimeout(fn,0)` inside an I/O callback specifically (poll → check → close → back to timers, no timing race) vs. the top-level case (genuine race). Week 1 marked complete.
- **Warm-up recheck** (fresh scenarios) on last session's corrected nextTick/microtask-drain rule and the I/O-cycle guarantee: nextTick snippet initially answered wrong (reverted to the pre-correction "nextTick has priority over any pending microtask" framing) — corrected via guided re-trace, landed on the right answer (`A, D, C, B`) with correct reasoning. I/O-cycle question (moving `setImmediate`/`setTimeout` to top level) answered correctly and precisely on first attempt.
- **CommonJS vs. ES Modules**: `require` (sync, dynamic/conditional) vs. static `import` (hoisted, top-level-only) — correct, plus learned dynamic `import()` as ESM's conditional-loading equivalent.
- **CJS→ESM interop — two inverted guesses, both corrected via live empirical `node` runs, not just explanation**:
  1. Guessed `module.exports = computeExports()` (computed) would allow named imports while `module.exports.foo = 1; if (cond) module.exports.bar = 2` (conditional property assignment) wouldn't. Actual behavior is the reverse — verified live: computed/opaque assignment breaks named imports (falls back to default-export-only), while textually-matchable property-assignment patterns (even inside conditionals) are picked up by Node's static `cjs-module-lexer` scan. Mechanism: it's a *syntactic* scan of source text, not a runtime value inspection.
  2. Guessed `exports: {"."​: ...}` would act as a wildcard covering all subpaths (e.g. `require('my-lib/package.json')`). Verified live: `"."` matches *only* the exact bare specifier; every subpath needs its own explicit entry (or an explicit wildcard pattern like `"./utils/*"`), or it throws `ERR_PACKAGE_PATH_NOT_EXPORTED` even for files that physically exist. Flagged the *general pattern* (assuming the permissive/inclusive interpretation of `exports` semantics, when Node's actual design is a deliberate, restrictive allowlist) as worth keeping in mind going forward, more than either specific fact.
- **`package.json` fields & semver**: correctly named `type`, `dependencies`/`devDependencies`, `scripts`; needed a nudge toward the `exports` field for subpath resolution (see above). Semver `^`/`~` ranges (`^2.3.1` allows `2.3.5`/`2.4.0` not `3.0.0`; `~2.3.1` allows only `2.3.x`) answered correctly and precisely on request.
- **`fs` sync vs. async**: initial answer over-generalized ("never a legitimate use case" for sync `fs`) — corrected via guided questions to the two real exceptions: pre-listen startup/config-loading code, and one-off CLI/build scripts with no concurrent event-loop work to protect.
- **`Buffer`**: initial description conflated "what Buffer is" with "how streams use buffers" (data-in-motion framing). Corrected to the core definition — fixed-length raw binary data (subclass of `Uint8Array`), no character encoding, vs. a JS array's dynamic/boxed-value overhead and a string's UTF-16 text semantics.
- **`EventEmitter` / `MaxListenersExceededWarning`**: genuine knowledge gap, explained directly (heuristic default-10 warning, not a functional limit; real bug it flags is listeners accumulating because `.on()` runs repeatedly in some code path without a matching removal).
- **Practical build 1 — EventEmitter pub/sub with deliberate leak-and-fix** (Week 2 task): built a small `EventsHandler` wrapper; first draft had two straightforward bugs (`this.events` initialized as `{}` but `.push()`'d, and calling `.emit()` directly on the wrapper instead of `.publishMessage()`) caught via running the code. Once fixed, deliberately nested `subscribeToEvent` inside the same loop as `publishMessage`, correctly predicted *and explained* why output came out as 210 lines instead of 20 (triangular-number listener accumulation, 1+2+...+20), reproduced the real `MaxListenersExceededWarning` (fired at the 11th listener, matching Node's default), then fixed it correctly by separating "subscribe once" from "publish per iteration." Verified: exactly 20 output lines, no warning.
- **Streams**: `Duplex` (independent read/write channels) vs. `Transform` (coupled — output derived from input) was a genuine gap, explained directly. Backpressure question answered with the right core instinct (writable-side resource exhaustion) but needed the precise mechanism filled in (`highWaterMark`, `.write()`'s boolean return, `'drain'` event, and why `pipeline()` > manual `.pipe()` chaining for error propagation/cleanup).
- **Practical build 2 — stream-based file processor** (Week 2 task): built a custom `Transform` (`LineNumberer`) prefixing each line with a line number, using `_leftover` buffering across chunks. First version passed on a normal read but **failed under deliberate stress-testing** (forced `highWaterMark: 8`, then `3`, to guarantee lines split across multiple chunks) — surfaced a real bug: `_transform` unconditionally appended `+ "\n"` and pushed even when a chunk contained no complete line (`lines` empty after `.pop()`), injecting spurious blank lines. Correctly root-caused after two guided questions (first answer said "one incomplete record," corrected to "zero elements in `lines`"), fixed with a `lines.length > 0` guard, and re-verified clean with 3-byte chunks — 4 lines in, 4 lines out, no blank lines.
- **Live backpressure demo**: built a `SlowWritable` (artificial 50ms per-write delay) with a small `highWaterMark` and watched `.write()` return `false` and `'drain'` fire in real output, not just in theory. Teach-back follow-up (would ignoring backpressure crash *this specific* 10KB demo) initially answered too generally ("total size vs. resources") — refined to the correct framing: it's not a fixed size-vs-resources comparison, it's whether a production/consumption rate mismatch is *sustained* over a large-or-unbounded stream (multi-GB file, live feed) rather than a small, bounded burst.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Warm-up recheck: nextTick/microtask drain granularity (new scenario) | Hard | ⚠️ (one guided re-trace needed) | Reverted briefly to the pre-correction framing, then corrected cleanly |
| Warm-up recheck: I/O-cycle setImmediate/setTimeout at top level | Med | ✅ no hints | |
| CJS→ESM named-export interop (computed vs. conditional-property patterns) | Hard | ⚠️ (guess inverted, corrected via 2 live `node` verifications) | General pattern flagged: assumes the permissive reading of `exports` semantics over the actual restrictive/allowlist design |
| `exports` field subpath/wildcard behavior (`"."` scope) | Med | ⚠️ (guess inverted, corrected via live verification) | Same general pattern as above |
| `fs` sync vs. async legitimate use cases | Easy/Med | ⚠️ (guided correction from absolute "never") | |
| `Buffer` core definition vs. its use in streaming | Med | ⚠️ (guided correction) | |
| `EventEmitter` pub/sub build + deliberate leak diagnosis + fix | Med/Hard | ✅ (2 minor bugs self-fixed via running code, then correctly diagnosed and fixed the deliberate leak) | Correct triangular-number reasoning (210 = 1+...+20) |
| Stream-based file processor (`Transform` + `_leftover` line buffering) | Hard | ✅ (real bug found via stress-testing, correctly root-caused after 1 guided nudge, fixed, verified) | Good instinct to push chunk size down as a stress test |
| Live backpressure demo + teach-back on when it actually matters | Med | ⚠️ (teach-back needed refinement) | Refined from "size vs. resources" to "sustained rate mismatch on large/unbounded streams" |

**Self-rating** (1–5): 5

**Key takeaway**: Two big ones today. First, Node's CJS/ESM interop and the `exports` field are both built on *static, syntactic analysis* rather than runtime behavior — and the recurring instinct to correct was reaching for the more permissive/inclusive interpretation when Node's actual design leans deliberately restrictive (explicit allowlists, pattern-matched source text, not "does this eventually produce the right value"). Second, stress-testing stream code with artificially tiny chunk sizes is a genuinely powerful technique — the line-numberer bug (spurious blank lines) would never have surfaced on a normal-sized test file, only once chunk boundaries were forced to fall in the middle of lines.

**To revisit**:
- The "permissive-interpretation" instinct on CJS/ESM interop and `exports` semantics — worth a fresh, different scenario next time to see if it's specific to those two facts or a more general pattern.
- Nothing carried over from the nextTick warm-up miss — one guided re-trace and it was solid again; not flagging for a dedicated recheck.

Week 2 still open: the `path` module (untouched today), and the Week 2 drill — teach-back on raw `http` vs. framework abstractions and where streams fit into the HTTP request/response cycle.

---

### [2026-08-28] Session 4 — Week 2 closed out (`path` module + http/streams drill)
**Duration**: ~30-40 min (same-day continuation of Session 3)

**Covered**:
- **Warm-up recheck** (fresh scenarios) on Session 3's two flagged items:
  - `exports` field allowlist behavior, new scenario (nested subpath not covered by a parent entry): correct and precise on first attempt, including the fix (explicit entry or wildcard pattern). Confirms the "permissive-interpretation" slip from Session 3 was resolved, not just recalled for that one example.
  - EventEmitter leak general takeaway (where `.on()` should live relative to a loop calling `.emit()`): correct, no hints — "move `.on()` outside the loop, ensure it only runs once."
- **`path` module** (previously untouched, carried over from Session 3):
  - `__dirname` misconception corrected: initially described as *relative* to the script; actual behavior is an *absolute* path fixed to the file's location (CommonJS-only; ESM needs `import.meta.url` + `fileURLToPath`). Distinguished from `process.cwd()` (the launching directory, can change via `process.chdir()`) — landed the practical implication (bare relative paths like `fs.readFile('./config.json')` resolve against cwd, not script location, so `path.join(__dirname, ...)` is the portable fix) without needing a recheck.
  - `path.join` vs `path.resolve`: two-step correction needed. First pass, correctly predicted `resolve`'s right-to-left/absolute-path behavior conceptually but used the wrong cwd base and left the `../` unresolved; also didn't realize `join` normalizes `.`/`..` segments (assumed pure string concatenation). Second attempt after a guided nudge: `resolve` fully correct (`/home/fmaceda/project/foo/baz`); `join` reasoning correct (`bar/../baz` → `baz`) but added a spurious leading `./` not present in Node's actual output — verified live (`foo\baz` on this Windows shell, i.e. `foo/baz` POSIX-equivalent, no `./` prefix).
  - `path.extname` and `path.parse`: genuine knowledge gap (no prior familiarity), explained directly and verified live. Immediate correct recall on the one-sentence rule for `extname` ("last dot to the end of the filename" — i.e., it doesn't understand compound extensions like `.tar.gz`, only ever returns `.gz`).
- **Week 2 drill — raw `http` vs. framework abstractions, streams in the request/response cycle**:
  - What raw `http` leaves manual (routing, body parsing, middleware chaining, error-handling middleware) vs. what Express/Fastify provide: correct core answer unprompted, filled in with more specifics (static files, cookies/sessions, content negotiation).
  - `req`/`res` as stream types: correctly identified `req` as Readable, `res` as Writable, with correct reasoning (reading incoming data vs. writing the response) — no hints. Named the underlying classes (`http.IncomingMessage`, `http.ServerResponse`) as a precision add-on.
  - Large-file-serving scenario (`fs.readFile` + `res.end(buffer)` vs. `fs.createReadStream().pipe(res)`): correctly identified the resource-usage risk and backpressure as the two benefits of piping, unprompted. Sharpened with one nuance not yet mentioned — the rate-mismatch problem exists even for a *single* slow client, not just under concurrency — and connected `.pipe()`'s automatic behavior explicitly back to the `write()`-return-value / `'drain'`-event mechanism from the Session 3 `SlowWritable` demo, rather than treating it as new magic.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Warm-up recheck: `exports` allowlist, new nested-subpath scenario | Med | ✅ no hints | Confirms Session 3's flagged permissive-interpretation slip is resolved |
| Warm-up recheck: EventEmitter `.on()`-in-loop general rule | Easy | ✅ no hints | |
| `__dirname` vs. `process.cwd()` | Easy/Med | ⚠️ (`__dirname` misconception corrected: absolute, not relative) | Landed the practical implication (portable paths via `path.join(__dirname, ...)`) without a recheck |
| `path.join` vs. `path.resolve` prediction exercise | Med | ⚠️ (2 attempts — wrong cwd base + unresolved `../` on `resolve`, missed `join`'s normalization on 1st try; 2nd try fully correct on `resolve`, minor spurious `./` on `join`) | Verified live against `node` |
| `path.extname` / `path.parse` | Easy | ✅ (explained directly — genuine gap, not a guess) | Correct one-sentence recall on the "last dot" rule immediately after |
| Raw `http` vs. framework abstractions teach-back | Med | ✅ no hints | Correct core list unprompted (routing, body parsing, middleware, error handling) |
| `req`/`res` as Readable/Writable streams | Med | ✅ no hints | |
| Large-file streaming + backpressure scenario (`readFile`+`end` vs. `createReadStream`+`pipe`) | Med/Hard | ✅ no hints, refined with added nuance | Correctly named both resource-usage and backpressure benefits unprompted; single-slow-client framing and `pipe()`'s internal mechanism added as depth, not correction |

**Self-rating** (1–5): 4

**Key takeaway**: `path.join`/`path.resolve` both normalize `.`/`..` segments — the real difference is `resolve` guarantees an absolute result (right-to-left, prepending `process.cwd()` if nothing else is absolute) while `join` just glues and normalizes without forcing absoluteness. Also solidified: `req`/`res` being Readable/Writable streams isn't trivia — it's *why* frameworks need body-parsing middleware at all, and `.pipe()`'s backpressure handling for a large file response is the exact same `write()`-return/`'drain'` mechanism from the manual `SlowWritable` demo, just automated — the rate-mismatch problem it solves applies even to a single slow client, not only concurrent load.

**To revisit**: Nothing new flagged for dedicated recheck — the `__dirname`/`join` slips resolved within the same exchange (1 guided nudge each), not full-explanation-required gaps. Week 2 is now fully closed out.

Week 3 (Building Servers/APIs & Practical Coding) starts next session: raw `http` REST API build, then the same API rebuilt in Express/Fastify with middleware, then timed builds (rate limiter, debounced file watcher, in-memory cache with eviction).

---

### [2026-08-29] Session 5 — Week 3 started: raw `http` REST API build
**Duration**: ~1 hour

**Covered**:
- **Warm-up recheck** (fresh scenarios) on Session 4's `path`/http content: `__dirname` absolute-path guarantee regardless of launch-directory (correct, no hints, unprompted mention that it doesn't matter where the process is invoked from) and the manual `on('data', chunk => res.write(chunk))` vs. `.pipe()` gap (correctly named both backpressure and stream-cleanup/error-propagation as the two things `.pipe()` handles — refined with the precise mechanism: `.pipe()` watches `res.write()`'s boolean return value, same as the `SlowWritable` demo, and the fully-correct upgrade beyond `.pipe()` is `stream.pipeline()` for two-way error/destroy propagation).
- **Planning phase (before writing code)**: routing approach (if/else on `req.method` + path segments) was reasonable, but initially proposed `req.path` (doesn't exist on `IncomingMessage` — only `req.url`, raw string incl. query string) and `path.parse()` for extracting a URL route param (a filesystem-path parser, wrong tool — doesn't strip query strings and mishandles anything with a dot, e.g. `/todos/3.5`). Corrected via guided questions (tracing `path.parse('/todos/3')` mentally, then the `/todos/3.5` edge case) to the `URL` class (`new URL(req.url, base)` → `.pathname`/`.searchParams`), landed with no further hints. Body-accumulation-to-JSON steps (`'data'`/`'end'`/`'error'` events on the `req` Readable stream) were a genuine knowledge gap — explained directly.
- **Build**: minimal REST API (`GET /todos`, `GET /todos/:id`, `POST /todos`, `DELETE /todos/:id`) built independently in `sandbox/Node.js/week-3/server.js` — solid structural design on the first pass (routing, `id` validation via `Number.isNaN`, 404-on-not-found, JSON-parse error handling via try/catch all present unprompted). Chose manual `req.url.split("?")` + segment-splitting over the `URL` class discussed in planning — a valid, simpler alternative for this scope (no actual query-param usage needed), not a bug.
- **Live-tested against spec** (same "run it and see" approach as Session 3's stream bugs) and surfaced 4 real issues, 3 self-fixed immediately once pointed out, 1 needed a guided question:
  1. `POST /todos` returned `200` instead of spec's `201` — straightforward oversight, fixed immediately.
  2. Catch-all fallback for unmatched routes/methods was leftover scaffolding (`200` + `"Hello World"`) instead of a real `404` default — meant both truly-unknown routes *and* a known route hit with the wrong method (e.g. `PUT /todos/1`) incorrectly returned `200`. Fixed immediately to a proper `404` fallback.
  3. Dead code: parsed `queryParams` never used by any of the 4 routes; `createHandler`'s body accumulation had no `req.on('error', ...)` handler despite discussing it in the day's warm-up. Both cleaned up/added immediately.
  4. **The interesting one**: `deleteHandler` called `res.writeHead(204, {...}); res.end(JSON.stringify({...}))` — live `curl -i` showed the body was silently absent (no `Content-Length`, nothing sent) despite the code passing one. Initial guess for *why* leaned on "res is a stream, so it should allow writing content" (true but not the actual mechanism) — corrected to the precise cause: HTTP spec (RFC 9110) forbids a body on `204`/`304`/`1xx` responses, and Node's `http` module specifically special-cases those status codes internally (an internal "no body allowed" flag on `OutgoingMessage`) so `.end(chunk)` silently discards whatever you pass it. Landed cleanly after one explanation; residual dead code (constructing a message that can never be sent) flagged and trimmed on the next pass.
- Verified all 4 fixes live via `curl` (status codes and empty-204-body all matched spec on re-test).

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Warm-up recheck: `__dirname` absolute-path guarantee | Easy | ✅ no hints | |
| Warm-up recheck: manual `on('data')`/`write()` vs. `.pipe()` gaps | Med | ✅ no hints, refined with precise mechanism + `pipeline()` upgrade | |
| Planning: URL routing without a framework (`req.url`, route-param extraction) | Med | ⚠️ (2 wrong guesses — `req.path`, `path.parse()` — corrected via guided questions to the `URL` class) | |
| Planning: body-to-JSON accumulation steps (`'data'`/`'end'`/`'error'`) | Easy/Med | Explained directly (genuine gap) | |
| Raw `http` REST API build (4 endpoints, routing + JSON parsing + validation) | Hard | ✅ (solid structural first pass; 4 spec-conformance issues found via live testing, 3 self-fixed instantly, 1 — the 204-body mechanism — needed one explanation) | Good instinct building and structuring the whole thing unprompted before any bugs surfaced |

**Self-rating** (1–5): 4

**Key takeaway**: Node's `http` module silently protects you from violating HTTP spec on bodyless status codes (`204`/`304`/`1xx`) by internally discarding any body passed to `.end()` on those responses — not a general "streams behave this way" rule, a status-code-specific special case in `OutgoingMessage`. Also reinforced from planning: `path.parse()` is a filesystem-path tool (splits on OS separators/extensions) and is the wrong instrument for URL routing — `URL`/`.pathname` is the one built for that, and matters especially once IDs or route segments could contain a literal `.`.

**To revisit**: Nothing flagged for a dedicated recheck — both corrections (routing-class choice, 204-body mechanism) resolved within the same exchange, one explanation/guided question each.

Week 3 next: rebuild the same API in Express or Fastify with middleware (logging, auth stub, error-handling middleware) and request validation, then the three timed builds (rate limiter, debounced file watcher, in-memory cache with eviction).

---

### [2026-08-29] Session 6 — Week 3 continued: raw `http` API rebuilt in Express 4 with middleware
**Duration**: ~1 hour

**Covered**:
- **Warm-up recheck** (2/2, no hints): the `204`/`304`/`1xx`-bodyless-status mechanism (one overshoot — guessed `301` as a third bodyless code; corrected, real set is `204`/`304`/all `1xx`), and the `path.parse()`-is-wrong-tool-for-URL-routing reasoning (`/todos/3.5` mangled by extension-splitting) — both landed cleanly, confirming Session 5 retention.
- **Express vs. Fastify decision + Express 4 vs. 5 scoping**: chose Express (more interview-standard) and, after a factual side-question, Express 4 specifically over 5 — deliberately, so the manual `try`/`catch` + `next(err)` async-forwarding pattern would have to be exercised directly rather than relying on Express 5's automatic promise-rejection forwarding. Verified Express 4 vs. 5 differences live via the official migration guide (WebFetch) rather than from memory, given how much changed (path syntax, removed methods, `req.query`/`req.body` semantics, automatic promise forwarding).
- **Scoping flag**: noted that a full, dedicated Express study plan already exists and is next in the priority sequence (routing/router composition, REST conventions, validation libraries, auth, testing, hardening) — today's build deliberately stayed light (Node.js plan's Week 3 ask), not pulling forward that plan's content.
- **Middleware conceptual teach-back** (before writing code):
  - `app.use()`/`next()` mechanics: correct unprompted — registers middleware, `next()` advances the chain. Added precision: an omitted `next()` hangs the request forever with no timeout (same "nothing yields" shape as the Session 1 busy-wait bug, one level up the stack), and `next(err)` (with an argument) specifically jumps to the first error-handling middleware, skipping all remaining regular ones.
  - Error-middleware signature/dispatch: correctly named the 4-arg `(err, req, res, next)` signature and that `next(err)` or a thrown error routes to it. Follow-up on *when* Express catches errors automatically: correctly identified that a synchronous `throw` in a route handler is auto-caught; was **not sure** about the async case — flagged as a genuine gap and explained directly (Express 4 only wraps the handler *call* in `try`/`catch`, which cannot catch a promise rejection since calling an `async` function never throws synchronously by spec; Express 5 changed this to auto-forward rejected promises).
- **Build**: rebuilt the 4 `/todos` endpoints (`GET /todos`, `GET /todos/:id`, `POST /todos`, `DELETE /todos/:id`) in Express 4 (`sandbox/Node.js/week-3/express-server/server.js`), routing via `app.get/post/delete` + `:todoId` params instead of manual path-splitting, plus a request-logging middleware (`res.on('finish', ...)`, timestamp + method + path + status + elapsed ms), an auth-stub middleware (`X-Api-Key` header check, 401 missing/403 invalid), manual validation on `POST /todos` (non-empty string `title`), and two chained error-handling middleware (JSON-syntax-error → normalized 400, generic fallback → 500). Solid first-pass structure; route-param ID validation used a `/^\d+$/` regex (better than the original raw-`http` build's `Number.isNaN(Number(id))` check, which would have silently accepted `3.5` as a "valid" id).
- **Live-tested against the running server** (same methodology as Session 5) and surfaced 2 real, non-obvious bugs from middleware **ordering**, both from placing `express.json()`/auth/logging in the order written (json → logging → auth):
  1. A malformed-JSON request never appeared in the access log at all — `express.json()`'s internal `next(err)` on parse failure skips every remaining **regular** (3-arg) middleware, including the logging middleware registered after it, jumping straight to the error handlers. Correctly diagnosed the mechanism unprompted once shown the missing log lines.
  2. A malformed-JSON POST with **no** `X-Api-Key` header still returned `400` (not `401`) — the auth middleware, also registered after `express.json()`, never got a turn either, so an unauthenticated caller could still trigger body-parsing errors.
  - Asked to fix the ordering, correctly re-diagnosed cause #1 unprompted but was **not sure** what the correct order should be — flagged as a genuine design-reasoning gap, not a recall gap. This touches auth/logging/access-control, so guidance was given as **labeled industry best practice (OWASP Logging Cheat Sheet, OWASP REST Security Cheat Sheet)** — flagged as a gap to re-verify against internal security standards before this pattern leaves the sandbox. Correct order landed: logging first (always runs, costs nothing extra since it hooks `res.on('finish')`), then auth (cheap, rejects before expensive/risky body-parsing work), then `express.json()`.
  - Fixed by the user; both re-verified live: malformed JSON + no API key now correctly returns `401`, and all three test requests (400/401/200) now appear in the log.
- **Deliberate async-error crash demonstration** (directly exercising the Week 3 plan task: "confirm a thrown/rejected error in an async handler does *not* automatically reach error middleware unless forwarded"): converted a handler to `async` with an unguarded `throw` placed before the `.find()` call, live-tested it, and the **entire server process crashed** (Node's unhandled-rejection-terminates-process default, Node 20) rather than merely hanging the one request — worse than initially described. **Correction on Claude's side, logged transparently**: I had described the un-forwarded async-error gap as "the request just hangs," which is imprecise — the actual mechanism is that calling an `async` function never throws synchronously (even on an immediate throw in the body), so Express 4's `try`/`catch` around the handler call structurally cannot catch it; the resulting unhandled promise rejection crashes the whole process under Node's modern default, taking down every in-flight and future connection, not just the request that caused it. User then added a dedicated `/async/todos/:todoId` regression-test route with `try`/`catch` + `next(err)`, live-verified: crash → clean `500` with the normalized error shape, logged correctly, and a control request confirmed the process stayed alive afterward. Kept in the codebase as a permanent regression-test route per user's choice.
- **Wind-down teach-back** (2 targeted questions, not a generic summary): both landed correctly and precisely — logging-must-run-for-failures-too and auth-before-parsing reasoning for question 1; the sync-auto-catch vs. async-needs-manual-forwarding distinction, correctly naming the crash-not-just-one-request consequence, for question 2.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Warm-up recheck: 204/304/1xx bodyless-status mechanism | Easy/Med | ⚠️ (named `301` as a third bodyless code, incorrect — real set is 204/304/1xx) | Mechanism itself (RFC-mandated internal flag) was correct |
| Warm-up recheck: `path.parse()` wrong-tool-for-URL-routing reasoning | Easy | ✅ no hints | |
| `app.use()`/`next()` mechanics teach-back | Easy/Med | ✅ no hints, refined with hang-on-omitted-`next()` and `next(err)` short-circuit precision | |
| Error-middleware signature/dispatch teach-back (sync case) | Med | ✅ no hints | |
| Error-middleware dispatch teach-back (async case) | Hard | Explained directly (genuine gap, correctly flagged own uncertainty rather than guessing) | Sets up the crash demo later in the session |
| Express 4 rebuild of 4 `/todos` endpoints + logging/auth/validation/error middleware | Med/Hard | ✅ solid first pass (routing, regex id validation, error handling all present unprompted) | Regex id check is a genuine improvement over the raw-`http` build's `Number.isNaN` check |
| Live-testing surfaced: logging middleware skipped on JSON-parse errors | Hard | ✅ correctly diagnosed unprompted once shown the evidence | Real, non-obvious bug — not visible from reading the code alone |
| Live-testing surfaced: auth bypassed by JSON-parse errors | Hard | ✅ correctly diagnosed unprompted (same root cause as above) | |
| Middleware reordering fix (what the correct order should be) | Hard | Explained directly (genuine design-reasoning gap; answered as labeled OWASP best practice) | Fixed by user, re-verified live: both bugs resolved |
| Deliberate async-error crash demo + fix (`try`/`catch` + `next(err)`) | Hard | ✅ (crash observed and root-caused correctly; fix applied cleanly by user, re-verified live) | Claude's own prior description ("just hangs") corrected to the more severe actual mechanism (full process crash) once empirically observed |
| Wind-down teach-back (middleware ordering rationale + sync/async error-catching distinction) | Med/Hard | ✅ no hints, both precise | |

**Self-rating** (1–5): 4

**Key takeaway**: Middleware order in Express isn't stylistic — it determines what a request is even allowed to reach. `express.json()`'s internal `next(err)` on a parse failure silently skips every regular middleware registered after it (logging *and* auth, in this case), which is the same "next(err) short-circuits" rule from the conceptual teach-back, just encountered as a real, self-inflicted bug instead of an abstract rule. The bigger one: an unguarded thrown/rejected error inside an Express 4 `async` handler doesn't just fail that one request — because calling an `async` function can never throw synchronously (by spec), Express 4's `try`/`catch`-around-the-call pattern structurally cannot catch it, so the rejection goes fully unhandled and **crashes the entire process** under Node's modern default (not merely "hangs," which is what was initially — incorrectly — described before live-testing proved otherwise). That's the concrete, high-stakes reason the manual `try`/`catch` + `next(err)` pattern in every async handler isn't optional in Express 4.

**To revisit**:
- The general middleware-ordering principle ("cheap/security checks before expensive or risky input processing") — this session needed it explained directly rather than self-derived; worth a fresh scenario next time (e.g., where would rate-limiting or a request-size cap belong in the chain?) to check if the principle generalizes or was just recalled for this specific auth/parsing case.
- The crash-vs-hang distinction for unhandled async errors is newly confirmed and solid (correct, unprompted, in the wind-down teach-back) — no dedicated recheck needed, just keep it in mind as a contrast point against the Session 1 busy-wait "hang" bug (different failure shape: hang leaves the process alive but stuck; this crashes it outright).
- Minor: `301` mis-flagged as a bodyless status code during warm-up — resolved same-exchange, not worth a dedicated recheck.

Week 3 remaining: the three timed practical builds (rate limiter, debounced file watcher, in-memory cache with eviction).

---

### [2026-08-30] Session 7 — Week 3 continued: timed build 1/3 (rate limiter), full UMPIRE cycle + Express wiring
**Duration**: Long session — full UMPIRE walkthrough (Understand → Match → Plan → Implement → Review → Evaluate), not just implementation

**Covered**:
- **Warm-up recheck** (2/2, no hints): fresh middleware-ordering scenario (where would a rate limiter and a request-body-size cap go relative to logging/auth/`express.json()`?) — correctly generalized the "cheap/rejecting checks before expensive processing" principle from Session 6 (logging first, then the two new gates, then `express.json()`), confirming last session's flagged gap is resolved. One nuance refined via labeled OWASP guidance: swapped auth and the body-size cap, since both are cheap header-only checks and OWASP API4:2023 groups rate-limiting/size-limits together as resource-consumption controls independent of identity — not a live bug like the JSON-parse-before-auth case, just a convention refinement. Async-error crash-vs-hang distinction also recalled correctly, no hints.
- **Understand**: interviewer-style spec ("rate limiter for an API, `isAllowed(clientId)`"). Correctly scoped storage to single-instance in-memory without prompting once told that was acceptable. Proposed a minimum-interval/cooldown-between-requests model first; when presented with the alternative "N requests per T-second window" model, deliberately chose the latter — the more standard interpretation. Solid clarifying questions on response shape (`429` + `Retry-After`) and config granularity (global per-client now, per-route flagged as a future extension, not built).
- **Match**: only came in fluent on sliding-window-log (correct: high precision, high resource cost). Fixed-window counter, weighted sliding-window counter, and token bucket were a genuine gap — explained directly with the memory/CPU/burst-tolerance trade-offs for each. Chose **token bucket**, correctly justified on burst tolerance (bucket capacity = tunable burst allowance) and lazy on-demand refill (no background timer).
- **Plan**: first draft had two real design bugs, both caught via guided questions before any code was written: (1) originally planned to decrement a token *before* refilling — traced through the 0-token case and self-corrected to refill-then-check-then-consume; (2) refill formula was unbounded — self-corrected to cap with `min(capacity, ...)`. Final design (per-client `{currentTokens, lastRefillTimestamp}`, lazy refill computed from elapsed time on each call) was precise and complete, including both branches (allow/reject) updating state correctly as originally planned.
- **Implement**: built `isAllowed(clientId)` in `sandbox/Node.js/week-3/rate-limiter/rate-limiter-middleware.js`. Self-caught and fixed a `min` vs. `Math.min` typo via running the code before it was even flagged.
- **Review** — three real issues surfaced, all via live testing/tracing rather than reading the code cold:
  1. Asked to check the `O(1)` claim against the actual lookup (`Array.find`) — correctly identified the `O(N)` mismatch unprompted and proposed switching to a keyed structure.
  2. Genuine gap, explained directly (security-adjacent — answered as labeled CWE-1321/OWASP best practice): plain-object keys from attacker-controlled `clientId` risk prototype pollution via `__proto__`; fixed by switching `CLIENTS` from an array to a `Map`. Verified via re-run: no regression (still 5 true/15 false on a tight-loop burst test).
  3. **The interesting one**: initial test only exercised a tight burst (no real elapsed time), so the refill path itself was never verified. Guided toward "test without relying on real wall-clock time" — correctly landed on mocking `Date.now()` (both monkey-patch and dependency-injection variants named), directly previewing Week 4's "mocking timers" goal. This surfaced a real, more serious bug while deriving the `Retry-After` calculation: the original code reset `lastRefillTimestamp` to "now" on **every** call including rejections, which means a client retrying frequently (e.g. every 100ms) would never accumulate enough elapsed time to earn a token — permanent starvation under polling. Correctly diagnosed via tracing and fixed unprompted (move the timestamp update inside the allow-branch only) once asked to trace the scenario.
  4. `Retry-After` formula: two wrong attempts (`lastRefillTimestamp + REFILL_RATE`, then "convert `REFILL_RATE` to milliseconds") both mixed units (a timestamp plus/scaled by a rate) — a genuine gap in dimensional reasoning, not a slip; explained directly (invert the rate: `1/REFILL_RATE` = seconds-per-token, multiply by tokens needed, subtract time already elapsed since the anchor). Implemented correctly once given the formula.
- **Express wiring**: chose `req.ip` for client identification, with solid reasoning (avoids the extra validation burden of a possibly-missing header). Wired `isAllowed`/`getRetryAfterSeconds` into `sandbox/Node.js/week-3/rate-limiter/server.js` as global middleware. One real bug caught via actually starting the server: missing `.js` extension on a relative ESM import (`"./rate-limiter-middleware"` instead of `"./rate-limiter-middleware.js"`) crashed the server outright with `ERR_MODULE_NOT_FOUND` — ties directly back to Week 2's CJS/ESM material (native ESM does no extension inference, unlike `require`). Fixed immediately once shown the error. Full end-to-end test after the fix: 5×`200`, then `429` + `Retry-After: 12` (matches `REFILL_RATE = 5/60`) — exactly as designed.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Warm-up recheck: middleware-ordering generalization (new scenario — rate limiter + body-size cap) | Hard | ✅ (principle generalized correctly; one convention nuance refined via labeled OWASP guidance) | Confirms Session 6's flagged gap is resolved |
| Warm-up recheck: async-error crash-vs-hang distinction | Med | ✅ no hints | |
| Rate limiter — Understand (spec scoping, model choice: fixed-count-per-window vs. min-interval) | Med | ✅ good clarifying questions, correct final model choice | |
| Rate limiter — Match (algorithm survey + choice) | Hard | ⚠️ (3 of 4 algorithms were a genuine gap, explained directly) | Token bucket choice and justification were sound once informed |
| Rate limiter — Plan (token bucket design) | Hard | ✅ (2 real bugs self-corrected via guided tracing before coding) | Consume-before-refill ordering, unbounded refill — both caught pre-implementation |
| Rate limiter — Implement | Med | ✅ (self-caught `min`/`Math.min` typo via running the code) | |
| Review: `O(1)` design claim vs. actual `Array.find` lookup | Med | ✅ no hints, self-identified | |
| Review: prototype-pollution exposure (object keyed by attacker-controlled `clientId`) | Hard | Explained directly (genuine gap, security-adjacent — answered as labeled CWE-1321/OWASP) | Fixed via `Map`, re-verified no regression |
| Review: refill-path never tested (tight-burst test only) → deterministic-testing technique | Med/Hard | ✅ no hints — landed on mocking `Date.now()` unprompted | Previews Week 4 goal directly |
| Review: timestamp-reset starvation bug under repeated polling | Hard | ✅ correctly diagnosed and fixed unprompted once traced | Real, non-obvious bug — same "run it and see" methodology as prior sessions |
| `Retry-After` formula (units/dimensional analysis) | Hard | ⚠️⚠️ (2 wrong attempts, both unit mismatches; explained directly) | Genuine gap in dimensional reasoning — flag for a fresh scenario next time |
| Express middleware wiring + client identification (`req.ip`) | Med | ✅ no hints, well-justified | |
| Live bug: missing `.js` extension on relative ESM import crashing the server | Med | ✅ fixed immediately once shown the error | Ties back to Week 2 CJS/ESM material |
| End-to-end verification (5×200 then 429+`Retry-After: 12`) | — | ✅ matches design exactly | |

**Self-rating** (1–5): 4

**Key takeaway**: The middleware-ordering principle from Session 6 generalized cleanly to a brand-new scenario today — that's real retention, not recall. The rate limiter build's most valuable moment wasn't the token-bucket math itself (which came together fine once the algorithm survey filled the gap), it was catching that testing only a *tight burst* left the refill path completely unverified — which is what surfaced the timestamp-reset starvation bug (a real, non-obvious correctness issue: a client polling frequently would never earn a token back, only one that waited passively would). The recurring theme of the session, though, was **unit/dimensional confusion** in derived calculations (mixing a timestamp with a rate, twice) — distinct from the algorithmic reasoning itself, which was solid throughout.

**To revisit**:
- **Dimensional analysis on derived formulas** (rate ↔ time conversions specifically) — needed direct explanation after two wrong attempts; worth a fresh scenario next session (e.g., a different rate-based calculation) to see if "invert the rate to flip units" generalizes or was just recalled for this one formula.
- The timestamp-reset starvation bug and its fix are solid (self-diagnosed, unprompted) — no dedicated recheck needed, but worth keeping in mind as a general "test the code path you didn't just burst-test" instinct for the remaining two timed builds.
- Algorithm survey gap (fixed-window, weighted sliding-window, token bucket beyond sliding-window-log) — now explained and applied correctly once informed; low priority to re-drill specifically, but worth noticing if a similar "only knew the first thing I learned" pattern shows up choosing an approach for the next two builds.

Week 3 remaining: 2 of 3 timed builds (debounced file watcher, in-memory cache with eviction), the System Design Checklist skim + scaling follow-up question, and the rapid-fire "what would you use here?" drill.

---

### [2026-08-31] Session 8 — Week 3 continued: timed build 2/3 (debounced file watcher), full UMPIRE cycle
**Duration**: Full UMPIRE walkthrough (Understand → Match → Plan → Implement → Review), building on Session 7's debounce/rate-limiter scaffolding

**Covered**:
- **Warm-up recheck** (2/2, one needed one guided retrace): fresh dimensional-analysis scenario (150 MB at 8 MB/sec) — correct formula and answer (18.75s) on first try, and correctly explained *why* division works via unit cancellation (MB/MB cancels, sec remains) — confirms Session 7's flagged gap is resolved, not just recalled. Timestamp-reset starvation bug recall needed one guided retrace (initial explanation conflated "no tokens available" with the actual mechanism — resetting the anchor timestamp on every call, including rejections, discards already-accumulated elapsed time before it can cross the refill threshold) before landing precisely.
- **Understand**: interviewer-style spec ("debounce(fn, delayMs)"). Immediately identified the leading-edge vs. trailing-edge ambiguity unprompted — the single most important clarifying question for this spec. Correctly decided trailing-edge, callback receives the *last* call's arguments. Deliberately scoped `cancel()`/`flush()` out as a stretch goal, keeping the build minimal.
- **Match**: correctly identified `setTimeout` + `clearTimeout` as the core mechanism and explained *why* it produces "reset the clock on every call" behavior (only the last-scheduled timer survives to fire). Correctly named closures as the requirement for remembering the timer ID across multiple invocations of the returned function.
- **Plan**: two real design points caught via guided tracing before any code was written: (1) the timer variable must live in `debounce`'s own scope, not re-declared inside the returned function, or there's nothing to compare against/clear; (2) `clearTimeout` must run before assigning a new `setTimeout` result to the same variable — traced through what happens if reversed (immediately self-cancels the timer just set). Also self-corrected a syntax slip (`fn.apply(this.args)` → recognized `apply` needs separate `(thisArg, argsArray)`, then correctly concluded no `this` binding was even needed, simplifying to `fn(...args)`).
- **Implement**: clean first-pass code in `sandbox/Node.js/week-3/debounce/debounce.js`, matching the planned design exactly — no bugs introduced.
- **Review**: unprompted, noticed the module had no way to be tested/imported (missing `export default`). Correctly predicted behavior for two live-tested cases before running them: (1) a two-call burst 50ms apart — correctly named which call's args survive; on the follow-up "how many ms after the first call" question, needed one guided retrace to correct 50ms → 250ms (missed that the 200ms delay counts from the *second* call's timestamp, not from t=0) — self-corrected immediately once walked through it; (2) a single isolated call — correctly reasoned it fires normally after `delayMs`, since `clearTimeout(undefined)` is a documented safe no-op. Both confirmed via `node test.js` (burst: only `call2` logged, fired ~218ms after the reset; single call: fired ~218ms after, consistent with `setTimeout`'s delay being a floor rather than an exact guarantee — a genuine new fact surfaced by the live run, not a bug).
- **Evaluate**: correctness confirmed for in-scope behavior (trailing-edge, last-call args, single-call case). Known, deliberately out-of-scope gaps named: no `cancel()`/`flush()`, no handling of `fn` throwing inside the `setTimeout` callback (would surface as an uncaught exception).

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Warm-up recheck: dimensional analysis, fresh scenario (MB/(MB/sec)) | Med | ✅ no hints, "why" explained unprompted | Confirms Session 7's flagged gap resolved |
| Warm-up recheck: timestamp-reset starvation mechanism | Med | ⚠️ (1 guided retrace to precise mechanism) | Conclusion/fix was already correct; causal explanation needed sharpening |
| Debounce — Understand (leading/trailing-edge ambiguity, scope decision) | Med | ✅ unprompted, good scoping | |
| Debounce — Match (`setTimeout`/`clearTimeout` + closure reasoning) | Med | ✅ no hints | |
| Debounce — Plan (timer-variable scope, clear-before-reschedule ordering) | Hard | ✅ (2 real design points caught via guided tracing pre-code) | Same discipline as rate limiter's pre-code bug-catching |
| Debounce — Implement | Easy | ✅ clean first pass | |
| Review: missing `export default` for testability | Easy | ✅ self-identified unprompted | |
| Review: burst-call timing prediction (250ms) | Med | ⚠️ (1 wrong attempt: 50ms, missed the reset shifts the anchor) | Self-corrected immediately once retraced |
| Review: single-call edge case (`clearTimeout(undefined)` safety) | Easy | ✅ no hints | |

**Self-rating** (1–5): 5

**Key takeaway**: Session 7's dimensional-analysis gap is genuinely resolved — a fresh, differently-shaped rate/time conversion (MB/sec instead of tokens/sec) was solved correctly with the unit-cancellation reasoning stated unprompted. The debounce build itself had no implementation bugs at all; the two real learning moments were both about *tracing state across time* rather than syntax: catching the clear-before-reschedule self-cancellation bug at the Plan stage (before it could become a runtime bug), and correcting the burst-timing prediction (the delay resets from the *last* call's timestamp, not from the first call) — the same "anchor point" reasoning that drove last session's starvation bug, now showing up as a generalizable habit rather than a one-off fix.

**To revisit**:
- Timestamp-reset starvation mechanism (Session 7) — recall/fix are solid, but the causal explanation needed one guided sharpening today; not concerning yet (resolved same-exchange), but worth a plain "explain why this bug happens" check next time it's relevant, without walking through the trace for them.
- No new gaps flagged from today's build — clean session across warm-up and main work alike.

Week 3 remaining: 1 of 3 timed builds (in-memory cache with eviction), the System Design Checklist skim + scaling follow-up question, and the rapid-fire "what would you use here?" drill.

---

### [2026-08-31] Session 9 — Week 3 completed: timed build 3/3 (LRU cache) + rapid-fire drill
**Duration**: Full UMPIRE walkthrough (Understand → Match → Plan → Implement → Review → Evaluate) + a 6-question rapid-fire drill

**Covered**:
- **Warm-up recheck** (2/2, no hints): debounce-build retention from Session 8 — correctly explained why the timer variable must live in `debounce`'s outer scope (closure, persists across calls) and what breaks if `setTimeout`'s result is assigned before `clearTimeout` is called on it (self-cancels the timer just set).
- **Understand**: interviewer-style spec ("in-memory cache with eviction, fixed capacity"). Immediately identified "what gets evicted" as the core ambiguity unprompted, then pushed further once challenged to distinguish "oldest by insertion" (FIFO) from "oldest by last access" (LRU) — the fork that actually matters. Eviction-policy landscape beyond FIFO (LRU/LFU/random) was a genuine gap, explained directly (same shape as Session 7's rate-limiter algorithm survey) — converged on LRU correctly once given the options, since it's the standard interview default for "cache with eviction."
- **Match**: correctly identified that a plain `Map`/object gives O(1) key lookup but no built-in recency tracking. First instinct (a `retrievalTimestamp` field per record) was reasonable, but self-diagnosed its own O(N) eviction-lookup flaw once traced through (same category as Session 7's `Array.find` O(1)-claim mismatch) — without being told the answer first. Landed on the real mechanism once shown it: `Map`'s iteration order is insertion order, and re-inserting an existing key bumps it to the end, giving O(1) access to both MRU (via re-insertion) and LRU (`map.keys().next().value`).
- **Plan**: two real edge cases caught via guided tracing before any code was written — (1) `get()` on a miss must not attempt to delete/reinsert (nothing to reinsert); (2) `put()` must check "does this key already exist?" before checking capacity, or an update to an existing key could trigger an unneeded eviction.
- **Implement**: clean, correct first-pass code in `sandbox/Node.js/week-3/lru-cache/lru-cache.js`. One spec-fidelity slip caught and self-fixed: method was named `set` instead of the spec's `put` — renamed consistently across the class and test file once flagged.
- **Review**: predicted the full classic 7-step LRU trace (evictions, hits, misses, recency reordering) before running it — all seven correct, no mis-steps, confirmed live via `node test.js`. A second, previously-untested path (updating an existing key's value, including at `capacity = 1` where a naive implementation might wrongly self-evict) also predicted correctly and confirmed live. No bugs surfaced in this build at all — contrast with the rate limiter and debounce builds, which each had at least one real bug caught via live testing.
- **Evaluate**: correctly derived O(1) time complexity for both `get`/`put` (constant number of O(1) Map operations each) and O(capacity) space complexity, unprompted. Named the one deliberately out-of-scope edge case (`capacity = 0` isn't handled correctly — the eviction check fires before there's anything to evict, silently allowing one item in).
- **Rapid-fire drill** (6 scenario questions, raw `http` vs. framework / sync vs. async `fs` / `worker_threads` vs. `child_process`): 5/6 correct with solid reasoning. One genuine misconception caught and corrected — `worker_threads` do **not** share memory by default (each has its own V8 heap; cross-thread data is structurally cloned via message passing unless `SharedArrayBuffer` is used explicitly); the actual reason they fit a CPU-heavy task is lower overhead than a full OS process, not shared memory. This previews Week 4 material ahead of schedule.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Warm-up recheck: debounce closure-scope + ordering-bug reasoning | Med | ✅ no hints | Confirms Session 8 retention |
| LRU cache — Understand (eviction-ambiguity scoping, FIFO vs. LRU distinction) | Med | ✅ unprompted core question, needed direct info on policy names | Policy landscape itself was a genuine gap, correctly applied once informed |
| LRU cache — Match (O(1) access + O(1) recency tracking mechanism) | Hard | ✅ (self-diagnosed own O(N) timestamp-scan flaw before being told) | Same "verify the O(1) claim" instinct as Session 7's `Array.find` catch |
| LRU cache — Plan (miss-path no-op, existence-before-capacity check ordering) | Hard | ✅ (2 real edge cases caught via guided tracing pre-code) | Same discipline as the last two builds |
| LRU cache — Implement | Easy | ✅ clean first pass (one naming slip: `set` vs. spec's `put`, self-fixed) | |
| Review: full 7-step LRU trace prediction | Hard | ✅ all 7 correct, no hints | Matches live run exactly |
| Review: update-existing-key edge case at capacity 1 | Med | ✅ correct prediction, confirmed live | No bugs found in this build at all |
| Complexity analysis (`get`/`put` O(1), space O(capacity)) | Easy | ✅ no hints | |
| Rapid-fire drill (6 scenario questions) | Med | ⚠️ 5/6 (`worker_threads` memory-sharing misconception, corrected) | Previews Week 4 material |

**Self-rating** (1–5): 5

**Key takeaway**: This was the cleanest build of the three Week 3 timed builds — no runtime bugs at all, because the two riskiest edge cases (the miss-path no-op, and existence-check-before-capacity-check ordering) were both caught during Plan, before any code existed, rather than discovered by testing afterward. The pattern from Session 7-8 of "verify an O(1)/design claim by tracing it through, don't just assert it" is now showing up unprompted and correctly on a brand-new problem (the `retrievalTimestamp` O(N)-scan self-catch) — that's a generalized habit, not a one-off recall.

**To revisit**:
- `worker_threads` vs. `child_process` vs. clustering — today's drill surfaced a real memory-sharing misconception ahead of Week 4's formal treatment; worth a fresh scenario when Week 4 covers this properly to confirm the correction stuck.
- No other new gaps — eviction-policy landscape (LRU/LFU/FIFO/random) applied correctly once taught, no need for a dedicated recheck beyond normal spaced repetition.

**Week 3 complete** except the System Design Checklist skim + scaling follow-up question, which the user is doing outside this session as reading.

---

### [2026-09-02] Session 10 — Week 4 started: event-loop blocking, diagnosis, and the `worker_threads` fix

**Duration**: Full diagnose-and-fix cycle (predict → prove → diagnose → fix → prove again → evaluate)

**Covered**:
- **Warm-up**: `worker_threads` memory-sharing fresh scenario (passing a large object via `workerData`/`postMessage`) — honestly flagged as unfamiliar rather than guessed; genuine gap, not yet formally taught, correctly not bluffed. LRU `get()` recency-bump recall (delete+reinsert to move to Map's end; skipping it degrades to FIFO) — ✅ no hints, confirms Session 9 retention.
- **Event-loop-blocking mechanism** (builds on Week 1): initial answer conflated "sync tasks processed first" (implies a priority rule) with the actual mechanism — self-corrected via one guided reframe to "the event loop can only check the micro/macrotask queues once the call stack is empty," a hard mechanical constraint, not a priority scheme.
- **Clustering vs. `worker_threads`/`child_process`**: correctly synthesized unprompted that clustering scales throughput *across* processes/cores but does not fix blocking *within* one worker's event loop — that still needs `worker_threads`/`child_process` (or chunking) inside each cluster worker.
- **Built a deliberately blocking demo** (`sandbox/Node.js/week-4/event-loop-blocking/server.js`): raw `http`, `/ping` (instant) vs. `/hash` (synchronous `crypto.pbkdf2Sync`, 500k iterations). Correctly predicted `/ping` would stall behind `/hash` before running anything. Proved live via concurrent `curl` timing (first attempt used separate tool calls with too much latency between them to actually overlap — redone within a single shell command with backgrounded + foregrounded `curl`, confirming `/ping` sat idle ~245ms waiting for `pbkdf2Sync` to release the stack).
- **Diagnosis tools**: `--inspect` (attach Chrome DevTools/VS Code, CPU-profile flame graph — interactive, dev-time) and `node --prof`/`--prof-process` (CLI sampling profiler) explained directly as genuine gaps. Corrected the plan's own framing of `--trace-warnings` as a blocking-diagnosis tool — it's for full stack traces on process *warnings* (e.g., Week 2's `MaxListenersExceededWarning`), unrelated to this problem. Introduced `perf_hooks.monitorEventLoopDelay()` as the actual production signal (measures drift of a scheduled callback — spikes when the loop is blocked), added live to the demo server and confirmed empirically: baseline ~31ms noise, spiking to 530-762ms exactly when `/hash` ran.
- **GC-pause vs. sustained-block distinction**: asked to reason about alerting-threshold design (single spike vs. sustained signal); user could not derive the distinction unprompted, explained directly (isolated GC pause = one-off blip surrounded by normal samples; real block = sustained elevation, both `mean` and `max` shift, not just `max`). **First live demo was flawed and caught mid-session**: the `/gc-blip` route did a large synchronous allocation loop (5M objects) before calling `global.gc()`, so the "isolated GC pause" demo was actually conflated with another big synchronous block, producing a spike (762ms) just as large as the real `/hash` block (464ms) — no contrast at all. Caught by comparing the two numbers and finding them suspiciously similar, not by an a priori catch. Fixed by shrinking the allocation to 200k objects and timing the `global.gc()` call in isolation (3.8ms) — re-run showed the intended contrast cleanly (GC blip barely above baseline noise at 34-50ms; `/hash` block at mean 143.6ms/max 594.5ms). **Second self-correction**: had told the user a real block would show up "across multiple consecutive sampling intervals" — empirically false; because the monitor's own `setInterval` reporting timer is itself paused by the same block, all accumulated delay lands in a single report once the loop frees up. The real distinguishing signal is spike *magnitude*, not consecutive-interval count — corrected once the data came back, logged here so neither of us re-internalizes the wrong version.
- **The fix — `worker_threads` API taught directly** (genuine new syntax): `Worker` class (main thread) vs. `workerData`/`parentPort` (worker file); data crosses via structured clone in both directions (ties back to Session 9's memory-model correction, now seen from the sending side too); wrapped in a `Promise` since the HTTP handler needs to `await` it.
- **Design question — worker-per-request cost**: user correctly identified the real constraint (CPU-core oversubscription) with a light nudge to sharpen "not a hard limit, a resource/performance cost" (startup overhead per spawn + potential oversubscription under concurrent load); named the standard fix (fixed-size worker pool sized to `os.cpus().length`) and explicitly scoped it out as a follow-up, not built today — same "flag but don't build" pattern as the rate limiter's `Retry-After` extensions.
- **Built `hash-worker.js` + `server-fixed.js`** (raw `http`, port 3001, same lag monitor wired in for a like-for-like comparison). **Review question**: why does the `/hash` branch need `.catch(...)` on the returned promise from the now-`async` `handleHash`, given nothing else awaits it? First answer ("`.catch()` can catch errors in async tasks") was too generic; pushed for the precise mechanism from Session 6 (calling an async function never throws synchronously, so an unhandled rejection here — same as the Express crash demo — would **crash the whole process**, not just fail one request). Landed correctly, but needed one guided nudge this time rather than recalling unprompted — Session 6 had marked this as fully resolved, so this is worth a fresh recheck to confirm it generalizes across contexts (framework vs. raw `http`), not just within the one it was first learned in.
- **User relocated the fix files** mid-session from `sandbox/Node.js/week-4/event-loop-blocking/server-fixed.js` to their own new `sandbox/Node.js/week-4/event-loop-worker-threads/` folder (own initiative, own naming) — verified the relative `WORKER_PATH` resolution still worked correctly from the new location before running.
- **Live-verified the fix**: same concurrent `/hash`+`/ping` test against `server.js` in the new folder — lag monitor stayed at baseline (~31ms) throughout the 613ms `/hash` call, with one blip to 71.5ms (same order of magnitude as the isolated GC pause, not a sustained block). `/ping` no longer stalls behind `/hash`.
- **Evaluate**: asked why the single `/hash` call got slower in absolute terms on the fixed version (613ms vs. ~460-565ms unfixed) despite being "fixed" — correctly identified worker-startup overhead (new V8 isolate/thread spin-up) as the cost; the structured-clone serialization cost of `workerData`/the result was a secondary point added for completeness (negligible here, a 64-byte payload).

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Warm-up: `worker_threads` cross-thread data fresh scenario | Med | Honest "not familiar" (correctly not guessed) | Genuine, expected gap — not yet formally taught before today |
| Warm-up recheck: LRU `get()` recency-bump mechanism | Med | ✅ no hints | Confirms Session 9 retention |
| Event-loop-blocking mechanism (why a sync loop stalls other requests) | Med | ⚠️ (1 guided reframe: priority rule → mechanical call-stack constraint) | |
| Clustering vs. `worker_threads`/`child_process` scoping | Hard | ✅ no hints, correct synthesis | |
| Blocking demo prediction (`/hash` stalls `/ping`) | Med | ✅ correct prediction, confirmed live | First live-test attempt failed to actually overlap requests (tool-call latency); redone within one shell command |
| Diagnosis tools teach-back (`--inspect`, `--prof`, `monitorEventLoopDelay`) | Hard | Explained directly (genuine gaps); one correction of the plan's own `--trace-warnings` framing | |
| GC-pause vs. sustained-block alerting distinction | Hard | Explained directly (could not derive unprompted) | First live demo of this was flawed (Claude's design error, self-caught and fixed); re-run confirmed the intended contrast |
| `worker_threads` API mechanics (`Worker`/`workerData`/`parentPort`) | Med | Explained directly (genuine new syntax) | |
| Worker-per-request cost/design question | Med | ✅ (correct core concern identified, one nudge to sharpen "resource cost" vs. "hard limit") | Pool pattern named and correctly scoped out as a follow-up |
| Review: why `.catch()` is needed on the un-awaited `async handleHash(res)` | Hard | ⚠️ (1 guided nudge to the precise crash consequence) | Same mechanism as Session 6, marked resolved there — reappearing with a nudge needed in a new context (raw `http`, no framework) flags it for a fresh, cleaner recheck |
| Live verification of the `worker_threads` fix (lag stayed at baseline through a 613ms `/hash` call) | — | ✅ matches design exactly | |
| Evaluate: why the fixed version is slower in absolute terms for a single request | Med | ✅ no hints (worker-startup overhead) | |

**Self-rating** (1–5): 4

**Key takeaway**: The full diagnose-and-fix loop for event-loop blocking is now concrete, not just conceptual — measuring real lag with `perf_hooks.monitorEventLoopDelay()`, seeing it spike to 500-700ms under a synchronous `pbkdf2Sync` call, and then watching that same spike disappear (down to GC-pause-level noise) once the work moved to a `worker_thread`. Two of today's most valuable moments were catching **flawed demos, not flawed learner answers**: the first `/gc-blip` design accidentally blocked via its own allocation loop, invalidating the intended contrast, and the "spans multiple consecutive intervals" claim about sustained blocks turned out to be wrong once real data came back (the monitoring timer itself is subject to the same blocking). Both were caught and corrected transparently rather than left standing. On the learner side, the recurring theme was needing one guided nudge to go from "the right general shape of an answer" to "the precise mechanism" — true for the call-stack/priority distinction and, notably, for the async-crash consequence that Session 6 had marked as fully resolved, which reappeared needing a nudge in this new (raw `http`) context.

**To revisit**:
- **Async-error-crash consequence, generalization check** — Session 6 marked this resolved (Express context); today's raw-`http` context needed one guided nudge instead of unprompted recall. Worth a fresh, different-again scenario to see if it's truly generalized or was tied to the specific Express framing.
- GC-blip vs. sustained-block distinction — now demonstrated cleanly and explained correctly; no dedicated recheck needed unless a future scenario surfaces a gap, but worth remembering the corrected framing (magnitude of a single spike, not consecutive-interval count).
- `worker_threads` API mechanics (`Worker`/`workerData`/`parentPort`) — taught directly today with no prior exposure; low risk, but a fresh from-scratch build (not just reviewing today's code) would be the real test of retention.

Week 4 remaining: memory-leak sources, Jest/Vitest tests with mocked timers/I/O, the OWASP Node.js security cheat sheet, and a timed mock interview.

---

### [2026-09-02] Session 11 — Week 4 continued: memory-leak sources (same-day continuation of Session 10)

**Duration**: ~45 min

**Covered**:
- **Warm-up** (2/2, both resolving/confirming Session 10 items): the async-error-crash generalization check, this time in a deliberately non-HTTP scenario (`setInterval` calling an un-awaited async `runNightlyJob()`) — correctly and **fully unprompted** identified the process crashes, resolving the flag from Session 10 (previously needed a nudge in the raw-`http` context; now generalizes cleanly away from web frameworks entirely). Worker-per-request CPU-oversubscription recall (50 concurrent `/hash` calls under the un-pooled fix) — ✅ no hints, confirms Session 10 retention.
- **Memory-leak conceptual foundation**: asked what has to be true for an object to leak despite a running GC — correctly and unprompted derived the core idea: **the object is still reachable from somewhere**. This became the throughline for the rest of the session.
- **Three leak sources, connected back to prior work via the reachability model**:
  1. **`EventEmitter` listeners** (Week 2's leak-and-fix exercise): first answer ("the `.on()` listener" holds itself alive) was directionally right but imprecise; sharpened via one guided question to the actual mechanism — the `EventEmitter` instance itself maintains an internal listener registry per event name, so as long as the emitter is reachable (e.g., a long-lived event bus), every listener in that registry — and anything its closure captured — stays reachable too.
  2. **Closures holding references**: generalized the exact same "container outlives what it holds" logic to a brand-new scenario (a long-lived singleton storing a closure that captured a large object) — ✅ no hints, correct and precise on the first attempt.
  3. **Unbounded caches** (tied directly to Week 3's own `LRUCache`): correctly identified "never evicts, grows unbounded" unprompted; refined with the reachability framing — the `Map` itself is the long-lived container, and since nothing ever removes an old key, every entry ever inserted stays reachable forever.
- **Live demo** (`sandbox/Node.js/week-4/memory-leak-demo/demo.js`, run with `--expose-gc`): reused Week 3's own `LRUCache` class directly rather than reimplementing it. Fed 200,000 unique "requests" through both an unbounded `Map` and the `LRUCache` (capacity 1000), forcing a full GC before each `process.memoryUsage()` reading for accuracy.
  - **Prediction**: correctly ranked the big-picture shape (baseline < LRU < unbounded), but predicted `after-clearing > after-LRU`.
  - **Actual results**: baseline 3.78MB → after-unbounded-cache **81.08MB** (+77MB) → after-clearing 3.97MB → after-LRU-cache 3.97MB. The two middle readings came out identical, not ordered as predicted.
  - **Reflection on why**: first explanation ("`measure()` forces `gc()` at the end in both cases") was incorrect — GC-forcing is identical across all four measurements, so it can't be the differentiator between two of them matching and two not. Corrected directly: it's a **measurement-scale/granularity** issue — 1000 live LRU entries (~0.2-0.3MB) is too small relative to the ~4MB baseline and V8's heap-allocation granularity to reliably register at 2-decimal precision; those entries are still fully reachable (`lru` stays in scope) and were never collected, they're just too small a quantity of memory to show up against rounding/noise — a different, much smaller-scale question than the 80MB unbounded-vs-baseline gap, which was easily visible. Flagged as a useful empirical-methodology lesson: a controlled comparison can be under-powered to detect a real but small effect.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Warm-up: async-error-crash, non-HTTP scenario | Med | ✅ fully unprompted | Resolves Session 10's flagged generalization gap |
| Warm-up recheck: worker-per-request CPU oversubscription | Easy/Med | ✅ no hints | Confirms Session 10 retention |
| Memory-leak core definition (reachability) | Med | ✅ unprompted, no hints | |
| `EventEmitter` leak mechanism (Week 2 tie-back) | Med | ⚠️ (1 guided nudge from "the listener" to "the emitter's internal registry") | |
| Closures-holding-references generalization | Med | ✅ no hints, correct on first attempt | |
| Unbounded-cache leak mechanism (Week 3 LRU tie-back) | Easy/Med | ✅ no hints | |
| Live demo prediction (heap usage ranking across 4 measurements) | Med | ⚠️ (big-picture order correct; fine-grained middle-two ordering wrong) | |
| Reflection: why after-clearing ≈ after-LRU, not ordered as predicted | Hard | ⚠️ (1 incorrect attempt — blamed GC-forcing, which was controlled for; corrected directly to a scale/granularity explanation) | Genuine gap in experimental reasoning, not recall |

**Self-rating** (1–5): 5

**Key takeaway**: The reachability model ("a leak is just unintended reachability, not memory escaping GC's notice") transferred cleanly across all three sources today — `EventEmitter` listeners, closures, and unbounded caches are the same underlying shape, just different containers. The live demo's most valuable moment wasn't the big, obvious 77MB gap (predicted correctly) — it was the small, unpredicted one: a controlled experiment showing "no visible difference" between two conditions doesn't always mean "no real difference," it can mean the effect is real but too small for the measurement's resolution to catch, which is a distinct and important failure mode from "my hypothesis was wrong."

**To revisit**: Nothing flagged as a recurring gap — the one incorrect reflection (blaming GC-forcing instead of measurement scale) resolved same-exchange with a direct explanation, worth remembering conceptually but not a dedicated recheck candidate yet.

Week 4 remaining: Jest/Vitest tests with mocked timers/I/O, the OWASP Node.js security cheat sheet, and a timed mock interview.

---

### [2026-09-02] Session 12 — Week 4 continued: Vitest tests with mocked timers and mocked I/O (same-day continuation of Session 11)

**Duration**: ~1 hour

**Covered**:
- **Warm-up** (2/2, both strong): applied the reachability model to a brand-new scenario (an uncleared `setInterval` closing over a large object) — ✅ correct mechanism, unprompted, no hints. Methodology question (how to *prove* — not infer from a flat memory reading — that cache entries are still live): gave a strong multi-pronged answer, correctly identifying that directly calling `.get()` on the cache is the most rigorous proof (sidesteps the measurement-precision problem entirely) alongside a valid secondary idea (scale up the effect to make it measurable). This became the session's segue: "prove the data is really there" is exactly what a unit test formalizes.
- **Test-runner choice**: chose Vitest over Jest, reasoning correctly from the sandbox's consistent `type: module` convention (native ESM support vs. Jest's extra config burden for ESM).
- **Live security-judgment moment** (unplanned, ties directly to Week 4's dependency-vulnerability-awareness goal): `npm install` surfaced 5 real CVEs (3 moderate/1 high/1 critical) in Vitest's transitive `vite`/`esbuild` dependencies — all specifically in Vite's *dev server* (path traversal, `server.fs.deny` bypass, NTLMv2 hash disclosure via Windows UNC paths). Framed the decision correctly as an exploitability/exposure judgment call rather than reflexive patching, since `vitest run` never starts a dev server. User chose to take the fix anyway (`npm audit fix --force`, Vitest 2.x → 4.x major bump) — re-verified 0 vulnerabilities after.
- **Debounce test suite (mocked timers)**, `sandbox/Node.js/week-3/debounce/`: user independently proposed all 4 test-case categories (trailing-edge, last-call-wins, single-call, burst-timing) from a brief prompt, matching almost exactly what the session had planned. `vi.useFakeTimers()`/`vi.advanceTimersByTime()` explained directly as genuine new API — the whole logical-250ms suite ran in 13ms of real time.
- **Review question on the burst-timing test's two-step time advancement**: two attempts were vague/imprecise ("can't check it wasn't called before" / "that call1 wasn't fired") before landing on the precise mechanism, which needed to be explained directly — a buggy "wrong anchor" implementation (timer reset removed) would still pass a single end-state check at t=250 (both correct and buggy versions have fired exactly once by then), so only the intermediate checkpoint at t=200 (checking `not.toHaveBeenCalled()`) actually catches firing 50ms too early. Genuine gap in test-design reasoning, not recall.
- **Empirically proved the regression tests work**: deliberately removed `clearTimeout(timer)` from `debounce.js`, reran — 2 of 4 tests failed exactly as predicted (`last-call-wins` got 2 calls instead of 1; `burst-timing` caught `fn` already called with `"call1"` at the t=200 checkpoint), restored the fix, reconfirmed 4/4 green.
- **I/O-mocking exercise** (`sandbox/Node.js/week-4/todos-repository/`): since no Week 3 build had real I/O, built a small new `loadTodos(filePath)` function (reads a JSON seed file via `fs/promises`) specifically to demonstrate mocking. **Design decision**: chose asymmetric error handling — missing file throws (a config error), malformed JSON returns `[]` (recoverable) — and gave clear, deliberate reasoning when asked to justify the asymmetry.
- **Correctly derived the `ENOENT` mock shape unprompted**: `readFile.mockRejectedValue({ code: "ENOENT" })`, no hints — showed real understanding that the code only checks `err.code`, not `instanceof Error`, so a plain mocked object suffices.
- Built and ran a 4-test suite (valid file, missing file/throw, malformed JSON/empty array, plus a 4th test Claude added covering the previously-untested "rethrow unexpected I/O errors" branch that neither of the user's two design decisions covered) — all passed on the first run.

**Problems solved**:
| Problem | Difficulty | Result | Notes |
|---|---|---|---|
| Warm-up: reachability model applied to an uncleared `setInterval` | Med | ✅ no hints | Fresh scenario, not one of the 3 sources taught directly in Session 11 |
| Warm-up: methodology for proving cache-entry liveness directly | Hard | ✅ strong, multi-part answer | Segued naturally into today's testing topic |
| Vitest vs. Jest decision | Easy | ✅ correct reasoning from project convention | |
| Live dependency-vulnerability judgment call (patch vs. leave, given actual exposure) | Hard | ✅ reasoned correctly about exploitability before deciding | Real, unplanned example of the Week 4 security-awareness goal |
| Debounce test-case design (4 categories) | Med | ✅ proposed independently, matched the plan almost exactly | |
| Review: why the burst-timing test needs an intermediate checkpoint | Hard | ⚠️⚠️ (2 vague attempts, explained directly) | Genuine test-design reasoning gap, not recall |
| Empirical regression-test verification (broke `clearTimeout`, confirmed 2 tests fail as predicted) | — | ✅ matched prediction exactly | |
| I/O-mocking design decision (asymmetric error handling) | Med | ✅ clear, deliberate reasoning given | |
| `ENOENT` mock shape (`{ code: "ENOENT" }`) | Med | ✅ unprompted, no hints | Correctly reasoned about what the code actually checks |
| I/O-mocking test suite (4 tests, including 1 Claude added for the untested rethrow branch) | Med | ✅ all passed first run | |

**Self-rating** (1–5): 5

**Key takeaway**: Two testing patterns are now concrete and interview-ready: mocked timers (fake clock, instant execution, checkpoint assertions to catch *timing* regressions specifically, not just call-count regressions) and mocked I/O (`vi.mock()` on a built-in module, configuring per-test resolved/rejected values). The empirical proof that the debounce suite actually catches its target bug — not just "the tests pass," but "the tests fail in exactly the predicted way when the bug is reintroduced" — is the same "prove it, don't just assert it" discipline that's run through every build this week. Also worth noting: a real, live dependency-vulnerability decision came up unplanned and was reasoned through with the right instinct (assess exposure before patching), directly previewing the OWASP topic still ahead.

**To revisit**:
- A recurring, cross-session pattern is now visible across 3 different sessions and topics: a **directionally-correct-but-imprecise first-pass answer that needs one guided nudge to reach the precise mechanism** — Session 10 (call-stack-empty framing, not "sync runs first"), Session 11 (EventEmitter's internal registry, not "the listener holds itself"), Session 12 (today's test-design rationale). Each instance resolved same-exchange, but the pattern itself is now worth naming and watching for, not just the individual facts — see tracker.md's Active Weak Areas.

Week 4 remaining: the OWASP Node.js security cheat sheet and a timed mock interview.

---

## Milestone Tracker
| Milestone | Target Date | Done |
|---|---|---|
| Week 1 complete | | [x] 2026-08-24 |
| Week 2 complete | | [x] 2026-08-28 |
| Week 3 complete | | [ ] (raw `http` REST API build, Express 4 rebuild, all 3 timed builds — rate limiter 2026-08-30, debounce 2026-08-31, LRU cache 2026-08-31 — and the rapid-fire drill all done; only the System Design Checklist skim + scaling follow-up remains, in progress outside the session) |

---

## Quiz Results
| Date | Score | Weak areas flagged |
|---|---|---|
| 2026-08-24 | Warm-up 2/2, no hints | Event loop phases / `nextTick` vs. Promise microtask queue: no prior familiarity, explained then verified correct (1 terminology slip). `Promise.all`/`allSettled`: swapped initially, corrected cleanly on first recheck. Busy-wait/deadlock concurrency bug: required full explanation + trace — flagged for unprompted recheck next session. `try`/`catch` vs. `.then()`/`.catch()`: self-corrected via guided question — flagged for unprompted recheck next session |
| 2026-08-24 (Session 2) | Warm-up recheck 2/2 no hints; 4/4 ordering snippets correct (2 minor self-corrected slips) | Both Session-1-flagged items now confirmed retained (unprompted, fresh scenarios). New (minor): event-loop phase order momentarily misstated, self-corrected via guided question. New (minor): async-function-body-runs-sync-until-first-`await` momentarily missed, self-corrected immediately. Noted for the record, not the learner: Claude briefly mis-stated nextTick/microtask drain granularity, caught and corrected via live `node` verification before it propagated further |
| 2026-08-28 (Session 3) | Warm-up 1/2 no hints (nextTick recheck needed 1 guided re-trace); module/core-API/streams content mostly ⚠️ (corrected via guided questions or live verification) rather than ✅ cold | Recurring pattern flagged: CJS/ESM interop and `exports`-field guesses both defaulted to the more permissive/inclusive reading of the semantics, when Node's actual design is deliberately restrictive (static syntactic allowlists). `fs` sync-usage and `Buffer` definition both started as over-generalized/conflated, corrected via guided questions. Both practical builds (EventEmitter leak fix, stream line-processor) succeeded with correct root-cause diagnosis once bugs surfaced through actually running the code |
| 2026-08-28 (Session 4) | Warm-up 2/2 no hints (both Session 3 flagged items confirmed retained); `path` module mostly ✅/⚠️ minor (one 2-attempt correction on `join`/`resolve`, one genuine gap on `extname`/`parse` explained directly then recalled correctly); http/streams drill 3/3 ✅ no hints | Session 3's "permissive-interpretation" pattern on `exports` semantics confirmed resolved via a fresh nested-subpath scenario. `__dirname` misconception (thought relative, is absolute) and `path.join`'s normalization behavior both needed one guided correction each, resolved within the same exchange — not flagged for dedicated recheck. Week 2 fully closed out |
| 2026-08-29 (Session 5) | Warm-up 2/2 no hints; REST API build solid on first structural pass, 4 spec-conformance issues found via live testing (3 self-fixed instantly, 1 needed one explanation) | Two wrong guesses during planning (`req.path`, `path.parse()` for URL routing) corrected via guided questions to the `URL` class. Genuine new fact: Node's `http` module silently strips any body passed to `.end()` on 204/304/1xx responses (spec-mandated bodyless codes) — not a general stream behavior, a status-code-specific internal special case. Nothing flagged for dedicated recheck |
| 2026-08-29 (Session 6) | Warm-up 1/2 no hints (301 misflagged as bodyless, same-exchange correction); Express rebuild solid first pass; 2 real ordering bugs found via live testing (both self-diagnosed once shown evidence, fix itself needed direct explanation); async-crash demo + fix both correct | Middleware-ordering principle (logging first, auth before parsing) needed direct explanation rather than self-derivation — flagged for a fresh scenario next time. Sync-vs-async error-catching distinction and the crash-not-hang consequence landed correctly and precisely in the wind-down teach-back |
| 2026-08-30 (Session 7) | Warm-up 2/2 no hints (middleware-ordering principle generalized to a new scenario — confirms Session 6 retention); rate limiter full UMPIRE cycle: Understand/Plan/Implement/Review mostly ✅ (2 design bugs self-corrected pre-code, 3 real bugs found via live testing/tracing, all self-diagnosed); Match (algorithm survey) and `Retry-After` formula (units) both explained directly as genuine gaps | Rate-limiter algorithm survey beyond sliding-window-log was a genuine gap, explained directly — token bucket choice/justification sound once informed. Dimensional-analysis confusion (mixing a timestamp with a rate) surfaced twice on the `Retry-After` formula — flagged as the session's main recurring gap, worth a fresh scenario next time. Timestamp-reset starvation bug under repeated polling was a strong, unprompted catch — real, non-obvious correctness issue found by testing the refill path instead of only a tight burst |
| 2026-08-31 (Session 8) | Warm-up: dimensional-analysis recheck ✅ no hints (fresh MB/(MB/sec) scenario, unit-cancellation reasoning stated unprompted — Session 7 gap resolved); starvation-mechanism recall ⚠️ (1 guided retrace to precise causal explanation). Debounce build: Understand/Match/Implement ✅ no hints; Plan caught 2 real design points (timer scope, clear-before-reschedule ordering) via guided tracing pre-code; Review self-identified missing export, 1 wrong burst-timing prediction (50ms → corrected to 250ms) | No new gaps — clean session. Burst-timing miscalculation (forgetting the debounce delay resets from the *last* call's timestamp, not the first) self-corrected immediately once retraced; same "anchor point" reasoning as Session 7's starvation bug, now generalizing rather than needing a fresh explanation each time |
| 2026-08-31 (Session 9) | Warm-up recheck 2/2 no hints (debounce closure-scope + ordering-bug reasoning, confirms Session 8 retention); LRU cache full UMPIRE cycle: Understand/Plan/Implement/Review/Evaluate all ✅ (eviction-policy landscape a genuine gap, explained directly; self-diagnosed own O(N) timestamp-scan flaw unprompted; 2 real edge cases caught pre-code; zero runtime bugs — cleanest of the 3 timed builds); rapid-fire drill 5/6 | Eviction-policy names (LRU/LFU/FIFO/random) were a genuine gap, applied correctly once informed. `worker_threads` memory-sharing misconception caught on the rapid-fire drill (threads don't share memory by default, contra what was said) — previews Week 4, flag for a fresh recheck once that week is covered formally |
| 2026-09-02 (Session 10) | Warm-up: `worker_threads` fresh scenario honestly flagged as unfamiliar (expected, not yet formally taught); LRU `get()` recency recheck ✅ no hints. Event-loop-blocking mechanism ⚠️ (1 guided reframe); clustering-scoping ✅ no hints; blocking demo predicted and proved live; diagnosis tools (`--inspect`/`--prof`/`monitorEventLoopDelay`) explained directly as genuine gaps; GC-pause vs. sustained-block distinction explained directly, first live demo flawed and self-corrected; `worker_threads` fix built and live-verified | Async-error-crash consequence (Session 6, marked resolved) needed 1 guided nudge in a new context (raw `http` vs. Express) — flagged for a cleaner generalization recheck. Two of Claude's own errors caught and corrected transparently this session: a flawed GC-pause demo (conflated with its own allocation-loop blocking) and an incorrect claim about sustained blocks spanning "multiple consecutive intervals" (actual mechanism: the monitor's own timer is blocked too, so it's spike magnitude that signals a real block, not interval count) |
| 2026-09-02 (Session 11) | Warm-up 2/2: async-error-crash generalization ✅ fully unprompted in a fresh non-HTTP scenario (resolves Session 10's flag); worker-per-request CPU-oversubscription recall ✅ no hints. Memory-leak reachability model derived unprompted; all 3 leak sources (EventEmitter listeners, closures, unbounded caches) connected correctly to prior work, one needing a precision nudge (EventEmitter). Live heap-usage demo: big-picture prediction correct (77MB gap, unbounded vs. LRU), fine-grained ordering of the two near-baseline readings wrong, with one incorrect reflection attempt before landing on the real (measurement-scale/granularity) explanation | Async-error-crash consequence now confirmed generalized (no longer flagged). New, one-off gap: attributed a "no visible difference" experimental result to the wrong cause (blamed GC-forcing instead of measurement scale/granularity) — resolved same-exchange via direct explanation, not yet a recurring pattern |
| 2026-09-02 (Session 12) | Warm-up 2/2 strong: reachability model applied unprompted to a new `setInterval` scenario; strong multi-part answer on proving cache-entry liveness directly. Vitest test suites built for `debounce` (mocked timers, 4 tests, user-proposed test-case design) and a new `loadTodos` I/O function (mocked `fs/promises`, 4 tests) — both suites empirically verified against deliberately broken implementations. Live, unplanned dependency-vulnerability judgment call reasoned correctly (exposure-based, not reflexive patching) | Recurring cross-session pattern now flagged: directionally-correct-but-imprecise first-pass answers needing one guided nudge to reach the precise mechanism (call-stack framing in Session 10, EventEmitter registry in Session 11, test-design rationale in Session 12) — see tracker.md's Active Weak Areas |
