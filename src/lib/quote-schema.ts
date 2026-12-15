import { z } from "zod";

export const quoteRequestSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .max(30)
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Please enter a valid phone number"),
  email: z.string().trim().max(200).email("Please enter a valid email"),
  zipCode: z
    .string()
    .trim()
    .regex(/^\d{5}$/, "Please enter a 5-digit ZIP code"),
  insuranceType: z.enum(["health", "life", "auto", "not_sure"]),
  // Opt-in: an agent may only reach out after the visitor ticks the box.
  consent: z.boolean().refine((v) => v === true, "Please check the box so an agent can contact you"),
  message: z.string().trim().max(1000),
  sourcePage: z.string().max(100),
  // Hidden field a person leaves empty; bots fill it.
  trap: z.string().max(200),
});

export type QuoteRequestInput = z.infer<typeof quoteRequestSchema>;
