import type { FastifyInstance } from "fastify";
import { ZodError } from "zod";
import { buildTakedownJobId, takedownQueue } from "../queues/takedown.queue.js";
import { violationPayloadSchema } from "../schemas/violation.schema.js";

export async function webhookRoutes(app: FastifyInstance): Promise<void> {
  app.post("/webhook/violation", async (request, reply) => {
    try {
      const payload = violationPayloadSchema.parse(request.body);
      const jobId = buildTakedownJobId(payload.tenantId, payload.adId);

      const job = await takedownQueue.add("takedown", payload, { jobId });

      return reply.code(202).send({
        jobId: job.id,
        status: await job.getState()
      });
    } catch (error) {
      if (error instanceof ZodError) {
        return reply.code(400).send({
          message: "Invalid webhook payload",
          errors: error.flatten()
        });
      }

      throw error;
    }
  });
}
