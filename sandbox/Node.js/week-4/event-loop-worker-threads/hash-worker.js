import { parentPort, workerData } from "node:worker_threads";
import crypto from "node:crypto";

const { password, salt, iterations } = workerData;

// This runs on its own thread, own V8 heap — pbkdf2Sync blocking THIS thread's
// event loop no longer matters, since the main thread's event loop is untouched.
const hash = crypto.pbkdf2Sync(password, salt, iterations, 64, "sha512");

parentPort.postMessage({ hash: hash.toString("hex") });
