import { describe, expect, it } from "vitest";
import { violationPayloadSchema } from "../src/schemas/violation.schema.js";

describe("violationPayloadSchema", () => {
  it("accepts a valid violation payload", () => {
    const result = violationPayloadSchema.safeParse({
      adId: "ad_123",
      tenantId: "tenant_456",
      violationType: "PROHIBITED_TERM",
      severity: "HIGH",
      detectedAt: "2026-05-24T12:00:00.000Z"
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid violation data", () => {
    const result = violationPayloadSchema.safeParse({
      adId: "",
      tenantId: "tenant_456",
      violationType: "UNKNOWN",
      severity: "HIGH",
      detectedAt: "not-a-date"
    });

    expect(result.success).toBe(false);
  });
});
