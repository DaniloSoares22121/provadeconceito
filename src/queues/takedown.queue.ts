import { Job, Queue } from "bullmq";
import { redisConnection } from "../lib/redis.js";
import type { TakedownJobData, TakedownJobResult } from "../types/violation.js";

export const takedownQueueName = "takedown";

export const takedownQueue = new Queue<TakedownJobData, TakedownJobResult>(
  takedownQueueName,
  {
    connection: redisConnection,
    defaultJobOptions: {
      attempts: 3,
      backoff: {
        type: "exponential",
        delay: 1000
      },
      removeOnComplete: false,
      removeOnFail: false
    }
  }
);

export function buildTakedownJobId(tenantId: string, adId: string): string {
  const idempotencyKey = Buffer.from(`${tenantId}:${adId}`).toString("base64url");
  return `takedown-${idempotencyKey}`;
}

export async function findTakedownJob(
  jobId: string
): Promise<Job<TakedownJobData, TakedownJobResult> | undefined> {
  const job = await takedownQueue.getJob(jobId);
  return job ?? undefined;
}
