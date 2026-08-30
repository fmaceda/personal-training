import { Writable } from "node:stream";

// A deliberately slow destination: every write takes 50ms to "finish",
// simulating a slow disk/network, while we generate data instantly.
class SlowWritable extends Writable {
  _write(chunk, encoding, callback) {
    setTimeout(() => {
      console.log(`  -> actually wrote ${chunk.length} bytes`);
      callback();
    }, 50);
  }
}
// Small highWaterMark (1KB) so backpressure kicks in almost immediately,
// instead of needing megabytes of data to see it.
const dest = new SlowWritable({ highWaterMark: 1024 });

let i = 0;
const totalChunks = 10;
const chunkSize = 1024; // 1KB per chunk

function writeChunks() {
  let ok = true;
  while (i < totalChunks && ok) {
    i++;
    const chunk = Buffer.alloc(chunkSize, "a");
    if (i === totalChunks) {
      console.log(`write() call #${i} (final, via end())`);
      dest.end(chunk);
      return;
    }
    ok = dest.write(chunk);
    console.log(`write() call #${i} returned: ${ok}`);
    if (!ok) {
      console.log(">>> BACKPRESSURE: write() returned false, pausing production until 'drain' <<<");
    }
  }
  if (!ok) {
    dest.once("drain", () => {
      console.log(">>> 'drain' event fired, resuming writes <<<");
      writeChunks();
    });
  }
}

writeChunks();
