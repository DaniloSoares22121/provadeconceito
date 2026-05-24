import { z } from "zod";
import { severityLevels, violationTypes } from "../types/violation.js";

export const violationPayloadSchema = z.object({
  adId: z.string().trim().min(1, "adId is required"),
  tenantId: z.string().trim().min(1, "tenantId is required"),
  violationType: z.enum(violationTypes),
  severity: z.enum(severityLevels),
  detectedAt: z.string().datetime({ message: "detectedAt must be an ISO 8601 datetime" })
});
