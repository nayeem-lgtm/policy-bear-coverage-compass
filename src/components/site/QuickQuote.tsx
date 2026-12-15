import { useNavigate } from "@tanstack/react-router";
import { Car, HeartPulse, MapPin, Umbrella } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { InsuranceType } from "@/lib/site";
import { cn } from "@/lib/utils";

const choices = [
  { value: "health", label: "Health", icon: HeartPulse },
  { value: "life", label: "Life", icon: Umbrella },
  { value: "auto", label: "Auto", icon: Car },
] as const;

const steps = ["Your needs", "Your details", "Talk to an agent"] as const;

/** First step of a quote: pick a coverage type and ZIP, then continue to the full form. */
export function QuickQuote({ defaultType = "health" }: { defaultType?: InsuranceType }) {
  const navigate = useNavigate();
  const [type, setType] = useState<InsuranceType>(defaultType);
  const [zip, setZip] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip)) {
      setError("Please enter a 5-digit ZIP code");
      return;
    }
    void navigate({ to: "/contact", search: { type, zip }, hash: "quote" });
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Start a free quote"
      className="mx-auto w-full max-w-[40rem] rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-lift sm:p-8"
    >
      <ol className="flex flex-wrap justify-center gap-2 text-[11px] font-semibold sm:text-xs">
        {steps.map((s, i) => (
          <li
            key={s}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1",
              i === 0 ? "bg-primary text-primary-foreground shadow-soft" : "bg-accent text-muted-foreground",
            )}
          >
            <span className={cn("grid size-4 place-items-center rounded-full text-[10px]", i === 0 ? "bg-primary-foreground/25" : "bg-card")}>
              {i + 1}
            </span>
            {s}
          </li>
        ))}
      </ol>
      <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-accent" aria-hidden>
        <div className="h-full w-1/6 rounded-full bg-primary" />
      </div>
      <h2 className="mt-5 text-center text-xl font-bold text-foreground sm:text-2xl">What do you need covered?</h2>
      <p className="mt-1.5 text-center text-sm text-muted-foreground">
        Plans, prices and eligibility depend on where you live.
      </p>
      <fieldset className="mt-5">
        <legend className="sr-only">Type of insurance</legend>
        <div className="grid grid-cols-3 gap-2.5">
          {choices.map((c) => (
            <label
              key={c.value}
              className={cn(
                "flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border-2 px-2 py-3 text-sm font-semibold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/40",
                type === c.value ? "border-primary bg-accent text-primary" : "border-border text-foreground hover:border-primary/40",
              )}
            >
              <input
                type="radio"
                name="quick-type"
                value={c.value}
                checked={type === c.value}
                onChange={() => setType(c.value)}
                className="sr-only"
              />
              <c.icon className="size-6" aria-hidden />
              {c.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label htmlFor="quick-zip" className="mt-5 block text-sm font-semibold text-foreground">
        ZIP code
      </label>
      <div className="relative mt-1.5">
        <MapPin className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          id="quick-zip"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          placeholder="Enter your ZIP code"
          value={zip}
          onChange={(e) => {
            setZip(e.target.value.replace(/\D/g, ""));
            setError("");
          }}
          aria-invalid={!!error}
          className="h-14 w-full rounded-xl border-2 border-border bg-background pl-12 pr-4 text-lg focus-visible:border-primary focus-visible:outline-hidden"
        />
      </div>
      {error ? <p role="alert" className="mt-1.5 text-sm text-destructive">{error}</p> : null}
      <button type="submit" className="btn-sun mt-3 h-14 w-full rounded-xl text-lg font-bold transition-transform hover:-translate-y-0.5">
        Get my free quote
      </button>
    </form>
  );
}
