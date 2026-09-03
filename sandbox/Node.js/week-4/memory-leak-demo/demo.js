import LRUCache from "../../week-3/lru-cache/lru-cache.js";

const REQUEST_COUNT = 200_000;
const CAPACITY = 1000;

// Simulates a moderately-sized cached response body per "request".
function makeValue(i) {
  return `response-payload-${i}-` + "x".repeat(200);
}

function measure(label) {
  if (global.gc) global.gc(); // force a full GC so the reading reflects truly-reachable memory only
  const { heapUsed } = process.memoryUsage();
  console.log(`${label}: heapUsed = ${(heapUsed / 1024 / 1024).toFixed(2)} MB`);
}

measure("baseline (before either phase)");

// --- Phase 1: unbounded cache (the leak) ---
// Simulates a naive per-key response cache with no eviction, growing forever.
const unboundedCache = new Map();
for (let i = 0; i < REQUEST_COUNT; i++) {
  unboundedCache.set(`key-${i}`, makeValue(i));
}
measure(`after ${REQUEST_COUNT} unique "requests" through the UNBOUNDED cache`);

// Prove it's reachability-based: drop the only reference, then re-measure.
unboundedCache.clear();
measure("after clearing the unbounded cache (proves the memory was reachable, not \"stuck\")");

// --- Phase 2: bounded LRU cache (Week 3's own implementation) ---
const lru = new LRUCache(CAPACITY);
for (let i = 0; i < REQUEST_COUNT; i++) {
  lru.put(`key-${i}`, makeValue(i));
}
measure(`after the SAME ${REQUEST_COUNT} "requests" through the LRU cache (capacity ${CAPACITY})`);
