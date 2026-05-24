export const violationTypes = [
  "PROHIBITED_TERM",
  "BRAND_VIOLATION",
  "COMPLIANCE_FAIL"
] as const;

export const severityLevels = ["LOW", "MEDIUM", "HIGH", "CRITICAL"] as const;

export type ViolationType = (typeof violationTypes)[number];
export type Severity = (typeof severityLevels)[number];

export type ViolationPayload = {
  adId: string;
  tenantId: string;
  violationType: ViolationType;
  severity: Severity;
  detectedAt: string;
};

export type TakedownJobData = ViolationPayload;

export type TakedownJobResult = {
  takedownRequestedAt: string;
  externalStatus: number;
};
