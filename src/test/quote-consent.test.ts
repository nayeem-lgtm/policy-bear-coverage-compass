import { describe, expect, it } from "vitest";
import { quoteRequestSchema } from "@/lib/quote-schema";

const request = { fullName: "Test Visitor", phone: "5551234567", email: "test@example.com", zipCode: "10001", insuranceType: "health", message: "", sourcePage: "test", trap: "" };

describe("Quote contact opt-in", () => {
  it("rejects a request when consent is unchecked", () => {
    const result = quoteRequestSchema.safeParse({ ...request, consent: false });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.issues.some((issue) => issue.path[0] === "consent")).toBe(true);
  });
  it("accepts a valid request after explicit opt-in", () => {
    expect(quoteRequestSchema.safeParse({ ...request, consent: true }).success).toBe(true);
  });
});