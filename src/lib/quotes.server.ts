import { notifyOwner } from "@lovable.dev/email-js";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { QuoteRequestInput } from "./quote-schema";

const typeLabels: Record<QuoteRequestInput["insuranceType"], string> = {
  health: "Health insurance (ACA)",
  life: "Life insurance",
  auto: "Auto insurance",
  not_sure: "Not sure yet",
};

export async function saveQuoteRequest(data: QuoteRequestInput): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from("quote_requests").insert({
    id,
    full_name: data.fullName,
    phone: data.phone,
    email: data.email,
    zip_code: data.zipCode,
    insurance_type: data.insuranceType,
    message: data.message || null,
    source_page: data.sourcePage || null,
  });
  if (error) {
    console.error("quote request insert failed", error.message);
    return { ok: false };
  }
  if (data.trap) return { ok: true }; // a bot: stored, not emailed

  const result = await notifyOwner(
    {
      subject: "New quote request from the Policy Bear website",
      text: [
        `Name: ${data.fullName}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        `ZIP code: ${data.zipCode}`,
        `Interested in: ${typeLabels[data.insuranceType]}`,
        `Sent from: ${data.sourcePage || "website"}`,
        "",
        data.message || "(no message)",
      ].join("\n"),
      replyTo: data.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `quote-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
