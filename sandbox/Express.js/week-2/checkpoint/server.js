import cluster from "node:cluster";
import os from "node:os";
import config from "./config/environment.js";

const numCPUs = os.cpus().length;

if (cluster.isPrimary) {
  // Linux already defaults to SCHED_RR; Windows defaults to SCHED_NONE
  // (OS decides, which can starve workers unevenly). Setting this
  // explicitly and unconditionally costs nothing on Linux and fixes
  // Windows dev-machine behavior, so there's no reason to gate it.
  cluster.schedulingPolicy = cluster.SCHED_RR;

  console.log(`Primary ${process.pid} is running — forking ${numCPUs} workers`);

  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker, code, signal) => {
    console.log(
      `Worker ${worker.process.pid} died (code=${code}, signal=${signal}) — forking a replacement`,
    );
    cluster.fork();
  });
} else {
  // Each worker imports the bare app and listens independently; the OS/
  // primary distributes incoming connections across all workers on this
  // same port.
  const { default: app } = await import("./app.js");

  app.listen(config.port, () => {
    console.log(`Worker ${process.pid} is running on port ${config.port}`);
  });
}
