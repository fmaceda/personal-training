import debounce from "./debounce.js";

const start = Date.now();
const debounced = debounce((msg) => {
  console.log(`[${Date.now() - start}ms] fired with: ${msg}`);
}, 200);

console.log(`[${Date.now() - start}ms] call1`);
debounced("call1");

setTimeout(() => {
  console.log(`[${Date.now() - start}ms] call2`);
  debounced("call2");
}, 50);
