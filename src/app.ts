import Fastify from "fastify";
import { jobRoutes } from "./routes/job.routes.js";
import { webhookRoutes } from "./routes/webhook.routes.js";

export function buildApp() {
  const app = Fastify({
    logger: true
  });

  app.get("/health", async () => ({
    status: "ok"
  }));

  app.register(webhookRoutes);
  app.register(jobRoutes);

  return app;
}
