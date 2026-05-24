import type { FastifyInstance } from "fastify";
import { findTakedownJob } from "../queues/takedown.queue.js";

export async function jobRoutes(app: FastifyInstance): Promise<void> {
  app.get<{ Params: { id: string } }>("/jobs/:id", async (request, reply) => {
    const job = await findTakedownJob(request.params.id);

    if (!job) {
      return reply.code(404).send({
        message: "Job not found"
      });
    }

    const state = await job.getState();

    return reply.send({
      jobId: job.id,
      status: state,
      attempts: job.attemptsMade,
      result: job.returnvalue ?? null,
      error: job.failedReason ?? null
    });
  });
}
