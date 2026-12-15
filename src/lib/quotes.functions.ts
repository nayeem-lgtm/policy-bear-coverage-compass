import { createServerFn } from "@tanstack/react-start";
import { quoteRequestSchema } from "./quote-schema";
import { saveQuoteRequest } from "./quotes.server";

export const submitQuoteRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => quoteRequestSchema.parse(d))
  .handler(async ({ data }) => saveQuoteRequest(data));
