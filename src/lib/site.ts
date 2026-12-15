export const site = {
  name: "Policy Bear",
  phoneDisplay: "(844) POL-BEAR",
  phoneHref: "tel:+18447652327",
  email: "info@policybear.com",
  addressLines: ["Policy Bear LLC", "222 S. Rainbow Boulevard STE 216", "Las Vegas, NV 89145"],
  hours: "Mon–Fri, 8AM–8PM EST",
} as const;

export const insuranceTypes = [
  { value: "health", label: "Health insurance (ACA)" },
  { value: "life", label: "Life insurance" },
  { value: "auto", label: "Auto insurance" },
  { value: "not_sure", label: "Not sure yet" },
] as const;

export type InsuranceType = (typeof insuranceTypes)[number]["value"];
