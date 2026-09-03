# Stream Backpressure

**Core idea**: backpressure is the mechanism that keeps a fast producer from overwhelming a slow consumer when data is flowing through a stream (file → network, network → file, etc.). Without it, a producer that writes faster than the consumer can drain risks unbounded memory growth as unconsumed data buffers up.

## The mechanism

- Every writable stream has an internal buffer sized by **`highWaterMark`** (default 16KB for most streams).
- `writable.write(chunk)` returns a **boolean**: `true` means keep writing, `false` means the internal buffer is now over `highWaterMark` — the producer *should* pause.
- When the writable stream's buffer drains back down, it emits a **`'drain'`** event — the producer's cue that it's safe to resume writing.
- Manually honoring this means: check `write()`'s return value, and if `false`, stop writing and wait for `'drain'` before writing more.

## Why `.pipe()` (and `pipeline()`) exist

- `.pipe(destination)` automates exactly that check-and-wait cycle for you — it watches the writable side's `write()` return value and pauses/resumes the readable side automatically. Manually reimplementing this (`.on('data', chunk => dest.write(chunk))`) skips backpressure entirely unless you add the same check yourself.
- **`stream.pipeline(...)` is the further upgrade over `.pipe()`**: it adds proper two-way error propagation and cleanup — if any stream in the chain errors or closes early, `pipeline()` destroys the others too. Plain `.pipe()` doesn't do this on its own (a destination-side error won't automatically clean up the source), which can leak file descriptors/sockets on unhappy paths.

## When it actually matters

Backpressure isn't a fixed "total size vs. available resources" comparison — it's about whether a **production/consumption rate mismatch is sustained**, not a one-off burst:
- A small, bounded payload (a few KB response) rarely matters even with a rate mismatch — it's over before buffering becomes a problem.
- A large-or-unbounded stream (multi-GB file, a live/long-running feed) with a sustained rate mismatch is where unbounded buffering actually causes real memory pressure.
- The rate-mismatch problem exists even for a **single slow consumer** (e.g., one slow network client) — it's not only a concurrency/multiple-clients concern.

## Practical example

Serving a large file over HTTP: `fs.readFile(path, (err, buf) => res.end(buf))` loads the whole file into memory before sending anything — no backpressure benefit, and a real risk under many concurrent large-file requests. `fs.createReadStream(path).pipe(res)` (or `pipeline(fs.createReadStream(path), res, cb)`) streams it in chunks, letting `res`'s own backpressure signal pace how fast the file is read off disk.

**Used by**: [Node.js plan](../../study-plans/Node.js/plan.md) (Week 2 — streams/Transform build, Week 3 — raw `http` vs. framework request/response streaming). Relevant to any backend/system-design discussion of large-payload handling, and to Node.js interview questions on `req`/`res` as Readable/Writable streams.
