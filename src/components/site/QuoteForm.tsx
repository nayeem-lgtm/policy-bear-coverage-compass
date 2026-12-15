import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Check, CheckCircle2, Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { quoteRequestSchema } from "@/lib/quote-schema";
import { submitQuoteRequest } from "@/lib/quotes.functions";
import { insuranceTypes, site, type InsuranceType } from "@/lib/site";

type FieldErrors = Partial<Record<"fullName" | "phone" | "email" | "zipCode" | "consent", string>>;

export function QuoteForm({
  defaultType = "not_sure",
  defaultZip = "",
  sourcePage,
}: {
  defaultType?: InsuranceType;
  defaultZip?: string;
  sourcePage: string;
}) {
  const submit = useServerFn(submitQuoteRequest);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [failed, setFailed] = useState(false);
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (res) => setFailed(!res.ok),
    onError: () => setFailed(true),
  });

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mutation.isPending) return;
    const fd = new FormData(e.currentTarget);
    const read = (k: string) => String(fd.get(k) ?? "");
    const parsed = quoteRequestSchema.safeParse({
      fullName: read("fullName"),
      phone: read("phone"),
      email: read("email"),
      zipCode: read("zipCode"),
      insuranceType: read("insuranceType"),
      message: read("message"),
      sourcePage,
      consent: fd.get("consent") === "on",
      trap: read("company"),
    });
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          key === "fullName" ||
          key === "phone" ||
          key === "email" ||
          key === "zipCode" ||
          key === "consent"
        ) {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setFailed(false);
    mutation.mutate({ data: parsed.data });
  }

  if (mutation.isSuccess && !failed) {
    return (
      <div role="status" className="rounded-2xl border border-border bg-card p-8 text-center shadow-lift sm:p-10">
        <CheckCircle2 className="mx-auto size-14 text-primary" aria-hidden />
        <h3 className="mt-4 text-2xl font-bold text-foreground">Thanks — we got your request</h3>
        <p className="mt-3 text-muted-foreground">
          A licensed Policy Bear agent will reach out to go over your options. Prefer to talk now?
          Call{" "}
          <a href={site.phoneHref} className="font-semibold text-primary underline">
            {site.phoneDisplay}
          </a>
          .
        </p>
      </div>
    );
  }

  const fieldClass = "mt-1.5 h-12 rounded-xl bg-background text-base";
  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-lift sm:p-8">
      <h3 className="text-2xl font-bold text-foreground">Get your free quote</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">No cost, no obligation, no pressure.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="q-name">Full name</Label>
          <Input id="q-name" name="fullName" autoComplete="name" className={fieldClass} aria-invalid={!!errors.fullName} />
          {errors.fullName ? <p className="mt-1 text-sm text-destructive">{errors.fullName}</p> : null}
        </div>
        <div>
          <Label htmlFor="q-phone">Phone</Label>
          <Input id="q-phone" name="phone" type="tel" autoComplete="tel" className={fieldClass} aria-invalid={!!errors.phone} />
          {errors.phone ? <p className="mt-1 text-sm text-destructive">{errors.phone}</p> : null}
        </div>
        <div>
          <Label htmlFor="q-zip">ZIP code</Label>
          <Input id="q-zip" name="zipCode" defaultValue={defaultZip} inputMode="numeric" autoComplete="postal-code" maxLength={5} className={fieldClass} aria-invalid={!!errors.zipCode} />
          {errors.zipCode ? <p className="mt-1 text-sm text-destructive">{errors.zipCode}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="q-email">Email</Label>
          <Input id="q-email" name="email" type="email" autoComplete="email" className={fieldClass} aria-invalid={!!errors.email} />
          {errors.email ? <p className="mt-1 text-sm text-destructive">{errors.email}</p> : null}
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="q-type">What do you need covered?</Label>
          <select
            id="q-type"
            name="insuranceType"
            defaultValue={defaultType}
            className="mt-1.5 h-12 w-full rounded-xl border border-input bg-background px-3 text-base focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40"
          >
            {insuranceTypes.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="q-message">Anything we should know? (optional)</Label>
          <Textarea id="q-message" name="message" rows={3} maxLength={1000} className="mt-1.5 rounded-xl bg-background text-base" />
        </div>
        <div className="hidden" aria-hidden>
          <label htmlFor="q-company">Company</label>
          <input id="q-company" name="company" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      {failed ? (
        <p role="alert" className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          Sorry, we couldn't send your request. Please try again or call {site.phoneDisplay}.
        </p>
      ) : null}
      <label
        htmlFor="q-consent"
        className="mt-6 flex cursor-pointer items-start gap-3 rounded-xl border-2 border-border bg-card p-3.5 transition-colors has-[:checked]:border-primary/45 has-[:checked]:bg-accent hover:border-primary/40"
      >
        <input
          id="q-consent"
          name="consent"
          type="checkbox"
          aria-invalid={!!errors.consent}
          onChange={() =>
            setErrors((prev) => {
              if (!prev.consent) return prev;
              const next = { ...prev };
              delete next.consent;
              return next;
            })
          }
          className="peer sr-only"
        />
        <span
          aria-hidden
          className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border-2 border-border bg-background text-primary-foreground opacity-40 transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:opacity-100"
        >
          <Check className="size-4" strokeWidth={3} />
        </span>
        <span className="text-sm font-medium leading-snug text-foreground">
          Yes, I'd like a licensed Policy Bear agent to contact me about my quote.
        </span>
      </label>
      {errors.consent ? (
        <p role="alert" className="mt-1.5 text-sm text-destructive">
          {errors.consent}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={mutation.isPending}
        className="mt-6 inline-flex h-13 w-full items-center justify-center gap-2 rounded-xl btn-sun px-6 py-3.5 text-base font-bold  transition-transform hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
      >
        {mutation.isPending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : null}
        {mutation.isPending ? "Sending…" : "Request My Free Quote"}
      </button>
    </form>
  );
}
