import { createReadStream, createWriteStream } from "node:fs";
import { Transform } from "node:stream";
import { pipeline } from "node:stream/promises";

class LineNumberer extends Transform {
  constructor(options) {
    super(options);
    this._leftover = "";
    this._lineNumber = 1;
  }

  _transform(chunk, encoding, callback) {
    const data = this._leftover + chunk.toString();
    const lines = data.split("\n");
    this._leftover = lines.pop();
    if (lines.length > 0) {
      const processed =
        lines
          .map((line) => `${String(this._lineNumber++)}. ${line}`)
          .join("\n") + "\n";
      this.push(processed);
    }
    callback();
  }

  _flush(callback) {
    if (this._leftover)
      this.push(`${String(this._lineNumber++)}. ${this._leftover}`);
    callback();
  }
}

const source = createReadStream("input.txt", { highWaterMark: 3 });
const destination = createWriteStream("output.txt");

await pipeline(source, new LineNumberer(), destination);
console.log("done");
