import http from "node:http";
import crypto from "node:crypto";
import { monitorEventLoopDelay } from "node:perf_hooks";

const PORT = 3000;

// Event-loop lag monitor: samples the loop's actual delay vs. expected on a
// resolution-ms interval. `.mean`/`.max` are in nanoseconds; we log milliseconds.
const loopDelayMonitor = monitorEventLoopDelay({ resolution: 20 });
loopDelayMonitor.enable();
setInterval(() => {
  const maxMs = loopDelayMonitor.max / 1e6;
  const meanMs = loopDelayMonitor.mean / 1e6;
  console.log(`[loop-lag] mean: ${meanMs.toFixed(1)}ms  max: ${maxMs.toFixed(1)}ms`);
  loopDelayMonitor.reset();
}, 200).unref();

function handlePing(res) {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ pong: true, at: Date.now() }));
}

function handleHash(res) {
  const start = Date.now();
  // Deliberately CPU-heavy, synchronous: password hashing with a high iteration count.
  const hash = crypto.pbkdf2Sync("correct horse battery staple", "some-salt", 500_000, 64, "sha512");
  const elapsed = Date.now() - start;
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ hash: hash.toString("hex").slice(0, 16) + "...", elapsedMs: elapsed }));
}

function handleGcBlip(res) {
  // Small allocation (fast loop, not itself a meaningful block) so the forced
  // GC pause below is isolated and not conflated with allocation-loop time.
  let garbage = [];
  for (let i = 0; i < 200_000; i++) garbage.push({ i });
  garbage = null;
  const gcStart = process.hrtime.bigint();
  if (global.gc) global.gc();
  const gcMs = Number(process.hrtime.bigint() - gcStart) / 1e6;
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ gcTriggered: Boolean(global.gc), gcPauseMs: gcMs.toFixed(1) }));
}

const server = http.createServer((req, res) => {
  if (req.url === "/ping") return handlePing(res);
  if (req.url === "/hash") return handleHash(res);
  if (req.url === "/gc-blip") return handleGcBlip(res);
  res.writeHead(404);
  res.end();
});

server.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));

// /ping just echoes back instantly. /hash synchronously runs crypto.pbkdf2Sync with 500,000 iterations — deliberately CPU-heavy, and note it's Sync, not the callback/promise-based pbkdf2.

// Prediction before we run anything: if I fire a request to /hash and, a few milliseconds later while it's still running, fire a request to /ping — what do you expect to happen to the /ping response, and roughly why (tie it back to what we just covered about the call stack)?
// R. The process running for /hash would block any other request, even to /ping. It's mainly because JavaScript is Single-Threaded, and the event loop gets blocked with the first process