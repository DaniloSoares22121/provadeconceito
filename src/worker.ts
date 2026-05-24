import { Worker } from "bullmq";
import { redisConnection } from "./lib/redis.js";
import { takedownQueueName } from "./queues/takedown.queue.js";
import { requestTakedown } from "./services/takedown.service.js";
import type { TakedownJobData, TakedownJobResult } from "./types/violation.js";

const worker = new Worker<TakedownJobData, TakedownJobResult>(
  takedownQueueName,
  async (job) => requestTakedown(job.data),
  {
    connection: redisConnection
  }
);

worker.on("completed", (job, result) => {
  console.info(`Job ${job.id} completed`, result);
});

worker.on("failed", (job, error) => {
  console.error(`Job ${job?.id ?? "unknown"} failed`, error.message);
});

async function shutdown(): Promise<void> {
  await worker.close();
  await redisConnection.quit();
}

process.on("SIGINT", () => {
  void shutdown().finally(() => process.exit(0));
});

process.on("SIGTERM", () => {
  void shutdown().finally(() => process.exit(0));
});
