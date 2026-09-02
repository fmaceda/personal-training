import http from "node:http";
import { Worker } from "node:worker_threads";
import { fileURLToPath } from "node:url";
import { monitorEventLoopDelay } from "node:perf_hooks";

const PORT = 3001;
const WORKER_PATH = fileURLToPath(new URL("./hash-worker.js", import.meta.url));

// Same lag monitor as server.js, for a like-for-like before/after comparison.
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

function runHashInWorker(password, salt, iterations) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(WORKER_PATH, { workerData: { password, salt, iterations } });
    worker.on("message", resolve);
    worker.on("error", reject);
    worker.on("exit", (code) => {
      if (code !== 0) reject(new Error(`worker stopped with exit code ${code}`));
    });
  });
}

async function handleHash(res) {
  const start = Date.now();
  const { hash } = await runHashInWorker("correct horse battery staple", "some-salt", 500_000);
  const elapsed = Date.now() - start;
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ hash: hash.slice(0, 16) + "...", elapsedMs: elapsed }));
}

const server = http.createServer((req, res) => {
  if (req.url === "/ping") return handlePing(res);
  if (req.url === "/hash") return handleHash(res).catch((err) => {
    res.writeHead(500);
    res.end(JSON.stringify({ error: err.message }));
  });
  res.writeHead(404);
  res.end();
});

server.listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));
