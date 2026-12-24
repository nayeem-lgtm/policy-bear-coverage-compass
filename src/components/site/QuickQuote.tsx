import { useMutation } from "@tanstack/react-query";
import { useLocation } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, CarFront, Check, CheckCircle2, HandHeart, HeartPulse, Loader2, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { quoteRequestSchema } from "@/lib/quote-schema";
import { submitQuoteRequest } from "@/lib/quotes.functions";
import { site, type InsuranceType } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ConsentCopy } from "./ConsentCopy";

const choices = [
  { value: "health", label: "Health", hint: "ACA plans", icon: HeartPulse },
  { value: "life", label: "Life", hint: "Final expense", icon: HandHeart },
  { value: "auto", label: "Auto", hint: "Car coverage", icon: CarFront },
] as const;

const steps = ["Your needs", "Your details", "Complete"] as const;
const progress = ["w-1/6", "w-1/2", "w-full"] as const;

type Errors = Partial<Record<"zipCode" | "fullName" | "phone" | "email" | "consent", string>>;

const inputClass =
  "h-13 w-full rounded-xl border-2 border-border bg-background px-4 text-base transition-colors focus-visible:border-primary focus-visible:outline-hidden";

/** The whole quote request, completed inside one card: needs, details, confirmation. */
export function QuickQuote({ defaultType = "health" }: { defaultType?: InsuranceType }) {
  const pathname = useLocation({ select: (l) => l.pathname });
  const submit = useServerFn(submitQuoteRequest);
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [type, setType] = useState<InsuranceType>(defaultType);
  const [zip, setZip] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const mutation = useMutation({
    mutationFn: submit,
    onSuccess: (res) => {
      if (res.ok) setStep(2);
      else setFailed(true);
    },
    onError: () => setFailed(true),
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (step === 0) {
      if (!/^\d{5}$/.test(zip)) {
        setErrors({ zipCode: "Please enter a 5-digit ZIP code" });
        return;
      }
      setErrors({});
      setStep(1);
      return;
    }
    if (step !== 1 || mutation.isPending) return;
    const parsed = quoteRequestSchema.safeParse({
      fullName,
      phone,
      email,
      zipCode: zip,
      insuranceType: type,
      message: "",
      sourcePage: `Quote starter (${pathname})`,
      consent,
      trap: "",
    });
    if (!parsed.success) {
      const next: Errors = {};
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

  const chosen = choices.find((c) => c.value === type);

  return (
    <div className="relative mx-auto w-full max-w-[42rem]">
      <div
        className="absolute -inset-1 rounded-[1.75rem] bg-linear-to-br from-sun via-primary to-sun opacity-80 blur-md"
        aria-hidden
      />
      <form
        onSubmit={onSubmit}
        noValidate
        aria-label="Free quote"
        className="relative rounded-3xl bg-card p-4 text-card-foreground shadow-lift sm:p-8"
      >
        <ol className="grid grid-cols-3 gap-1 text-[10px] font-semibold sm:gap-2 sm:text-xs">
          {steps.map((s, i) => (
            <li
              key={s}
              aria-current={i === step ? "step" : undefined}
              className={cn(
                "inline-flex items-center justify-center gap-1 rounded-full px-1 py-1.5 transition-colors sm:gap-1.5 sm:px-2.5",
                i === step
                  ? "bg-primary text-primary-foreground shadow-soft"
                  : i < step
                    ? "bg-accent text-primary"
                    : "bg-accent text-muted-foreground",
              )}
            >
              <span
                className={cn(
                  "grid size-4 place-items-center rounded-full text-[10px]",
                  i === step ? "bg-primary-foreground/25" : "bg-card",
                )}
              >
                {i < step ? <Check className="size-3" aria-hidden /> : i + 1}
              </span>
              {s}
            </li>
          ))}
        </ol>
        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-accent" aria-hidden>
          <div
            className={cn(
              "h-full rounded-full bg-linear-to-r from-primary to-sun transition-[width] duration-500",
              progress[step],
            )}
          />
        </div>

        {step === 0 ? (
          <div key="needs" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <h2 className="mt-6 text-center text-2xl font-extrabold text-foreground sm:text-[1.75rem]">
              What do you need covered?
            </h2>
            <p className="mt-1.5 text-center text-sm text-muted-foreground">
              Pick one to start — your agent can add the others later.
            </p>
            <fieldset className="mt-5">
              <legend className="sr-only">Type of insurance</legend>
              <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
                {choices.map((c) => {
                  const active = type === c.value;
                  const Icon = c.icon;
                  return (
                    <label
                      key={c.value}
                      className={cn(
                        "quote-choice group relative flex cursor-pointer flex-col items-center rounded-2xl border-2 px-1 py-3 text-center transition-all duration-200 has-focus-visible:ring-3 has-focus-visible:ring-ring/50 sm:px-2 sm:py-6",
                        active
                          ? "-translate-y-1 border-primary bg-linear-to-b from-primary to-primary/85 text-primary-foreground shadow-lift"
                          : "border-border bg-card text-foreground hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-soft",
                      )}
                    >
                      <input
                        type="radio"
                        name="quick-type"
                        value={c.value}
                        checked={active}
                        onChange={() => setType(c.value)}
                        className="sr-only"
                      />
                      {active ? (
                        <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-sun text-sun-foreground shadow-soft ring-2 ring-card sm:size-7">
                          <Check className="size-4" strokeWidth={3} aria-hidden />
                        </span>
                      ) : null}
                      <span
                        className={cn(
                          "grid size-12 place-items-center rounded-2xl transition-colors sm:size-18",
                          active
                            ? "bg-primary-foreground/15 text-primary-foreground"
                            : "bg-accent text-primary group-hover:bg-primary/10",
                        )}
                      >
                        <Icon className="size-6 sm:size-9" strokeWidth={1.75} aria-hidden />
                      </span>
                      <span className="mt-3 block text-base font-extrabold sm:text-lg">{c.label}</span>
                      <span
                        className={cn(
                          "block text-[11px] font-medium sm:text-xs",
                          active ? "text-primary-foreground/80" : "text-muted-foreground",
                        )}
                      >
                        {c.hint}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
            <label htmlFor="quick-zip" className="mt-5 block text-sm font-semibold text-foreground">
              ZIP code
            </label>
            <div className="relative mt-1.5">
              <MapPin
                className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary"
                aria-hidden
              />
              <input
                id="quick-zip"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                placeholder="Enter your ZIP code"
                value={zip}
                onChange={(e) => {
                  setZip(e.target.value.replace(/\D/g, ""));
                  setErrors({});
                }}
                aria-invalid={!!errors.zipCode}
                className={cn(inputClass, "h-14 pl-12 text-lg")}
              />
            </div>
            {errors.zipCode ? (
              <p role="alert" className="mt-1.5 text-sm text-destructive">
                {errors.zipCode}
              </p>
            ) : null}
            <button
              type="submit"
              className="btn-sun mt-3 h-14 w-full rounded-xl text-lg font-bold transition-transform hover:-translate-y-0.5"
            >
              Continue
            </button>
          </div>
        ) : null}

        {step === 1 ? (
          <div key="details" className="animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="mt-6 text-center text-2xl font-extrabold text-foreground sm:text-[1.75rem]">
              Where should we send your quote?
            </h2>
            <p className="mt-1.5 text-center text-sm text-muted-foreground">
              {chosen?.label} insurance · ZIP {zip}
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="quick-name" className="text-sm font-semibold text-foreground">
                  Full name
                </label>
                <input
                  id="quick-name"
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  aria-invalid={!!errors.fullName}
                  className={cn(inputClass, "mt-1.5")}
                />
                {errors.fullName ? <p className="mt-1 text-sm text-destructive">{errors.fullName}</p> : null}
              </div>
              <div>
                <label htmlFor="quick-phone" className="text-sm font-semibold text-foreground">
                  Phone
                </label>
                <input
                  id="quick-phone"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  aria-invalid={!!errors.phone}
                  className={cn(inputClass, "mt-1.5")}
                />
                {errors.phone ? <p className="mt-1 text-sm text-destructive">{errors.phone}</p> : null}
              </div>
              <div>
                <label htmlFor="quick-email" className="text-sm font-semibold text-foreground">
                  Email
                </label>
                <input
                  id="quick-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={!!errors.email}
                  className={cn(inputClass, "mt-1.5")}
                />
                {errors.email ? <p className="mt-1 text-sm text-destructive">{errors.email}</p> : null}
              </div>
            </div>
            {failed ? (
              <p role="alert" className="mt-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                Sorry, we couldn't send your request. Please try again or call {site.phoneDisplay}.
              </p>
            ) : null}
            <label
              htmlFor="quick-consent"
              className={cn(
                "mt-5 flex cursor-pointer items-start gap-2.5 rounded-xl border-2 p-3 transition-colors",
                consent
                  ? "border-primary/45 bg-accent"
                  : errors.consent
                    ? "border-destructive bg-destructive/5"
                    : "border-border bg-card hover:border-primary/40",
              )}
            >
              <input
                id="quick-consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  setErrors((prev) => {
                    if (!prev.consent) return prev;
                    const next = { ...prev };
                    delete next.consent;
                    return next;
                  });
                }}
                aria-invalid={!!errors.consent}
                className="peer sr-only"
              />
              <span
                aria-hidden
                className={cn(
                  "mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border-2 transition-colors peer-focus-visible:ring-3 peer-focus-visible:ring-ring/50",
                  consent ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background",
                )}
              >
                {consent ? <Check className="size-4" strokeWidth={3} /> : null}
              </span>
              <ConsentCopy />
            </label>
            {errors.consent ? (
              <p role="alert" className="mt-1.5 text-sm text-destructive">
                {errors.consent}
              </p>
            ) : null}
            <div className="mt-5 grid grid-cols-1 gap-2 min-[420px]:grid-cols-[auto_minmax(0,1fr)] min-[420px]:gap-3">
              <button
                type="button"
                onClick={() => setStep(0)}
                className="order-2 inline-flex h-12 items-center justify-center gap-2 rounded-xl border-2 border-border px-4 font-bold text-foreground hover:bg-accent min-[420px]:order-none min-[420px]:h-14"
              >
                <ArrowLeft className="size-4" aria-hidden />
                Back
              </button>
              <button
                type="submit"
                disabled={mutation.isPending}
                className="btn-sun inline-flex h-14 items-center justify-center gap-2 rounded-xl px-2 text-base font-bold transition-transform hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 sm:text-lg"
              >
                {mutation.isPending ? <Loader2 className="size-5 animate-spin" aria-hidden /> : null}
                {mutation.isPending ? "Sending…" : "Get my free quote"}
              </button>
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div key="done" role="status" className="animate-in fade-in slide-in-from-bottom-2 pt-6 duration-300 sm:pt-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-primary">
              <CheckCircle2 className="size-5 shrink-0" aria-hidden />
              Request received
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-[1.75rem]">
              Thank you, {fullName.trim().split(" ")[0]}.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Your request is with us. A licensed agent will contact you to help you explore your options.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-border py-3 text-sm">
              <span className="font-semibold text-foreground">{chosen?.label} insurance</span>
              <span className="text-muted-foreground">ZIP {zip}</span>
            </div>
            <div className="mt-5 rounded-2xl bg-accent p-5 sm:p-6">
              <h3 className="text-lg font-bold text-foreground">Rather speak with us now?</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                Call Policy Bear for personal help with your coverage.
              </p>
              <a
                href={site.phoneHref}
                className="btn-sun mt-4 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-xl px-3 py-3 text-base font-extrabold transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:text-lg"
              >
                <Phone className="size-5 shrink-0" aria-hidden />
                Call {site.phoneDisplay}
              </a>
              <p className="mt-3 text-center text-xs text-muted-foreground">{site.hours}</p>
            </div>
          </div>
        ) : null}
      </form>
    </div>
  );
}
