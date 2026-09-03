import { readFile } from "node:fs/promises";

async function loadTodos(filePath) {
  let raw;
  try {
    raw = await readFile(filePath, "utf-8");
  } catch (err) {
    if (err.code === "ENOENT") {
      throw new Error(`Todos seed file not found: ${filePath}`);
    }
    throw err; // some other I/O error (permissions, etc.) -- not ours to swallow
  }

  try {
    return JSON.parse(raw);
  } catch {
    // Malformed JSON: treated as "no usable data yet", not a fatal config error.
    return [];
  }
}

export default loadTodos;
