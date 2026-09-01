import LRUCache from "./lru-cache.js";

const cache = new LRUCache(2);
cache.put(1, 1);
cache.put(2, 2);
console.log("get(1):", cache.get(1)); // expect 1
cache.put(3, 3); // evicts 2
console.log("get(2):", cache.get(2)); // expect null (evicted)
cache.put(4, 4); // evicts 1
console.log("get(1):", cache.get(1)); // expect null (evicted)
console.log("get(3):", cache.get(3)); // expect 3
console.log("get(4):", cache.get(4)); // expect 4
