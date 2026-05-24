import axios from "axios";
import { env } from "../config/env.js";
import type { TakedownJobData, TakedownJobResult } from "../types/violation.js";

export async function requestTakedown(
  _payload: TakedownJobData
): Promise<TakedownJobResult> {
  const response = await axios.get(env.META_API_SIMULATION_URL, {
    timeout: env.META_API_TIMEOUT_MS,
    validateStatus: (status) => status >= 200 && status < 300
  });

  return {
    takedownRequestedAt: new Date().toISOString(),
    externalStatus: response.status
  };
}
