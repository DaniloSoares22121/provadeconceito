import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  REDIS_HOST: z.string().default("127.0.0.1"),
  REDIS_PORT: z.coerce.number().int().positive().default(6379),
  REDIS_PASSWORD: z.string().optional(),
  META_API_SIMULATION_URL: z
    .string()
    .url()
    .default("https://jsonplaceholder.typicode.com/posts/1"),
  META_API_TIMEOUT_MS: z.coerce.number().int().positive().default(5000)
});

export const env = envSchema.parse(process.env);
