import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Phone, Star } from "lucide-react";
import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { site, type InsuranceType } from "@/lib/site";
import { cn } from "@/lib/utils";
import { QuoteForm } from "./QuoteForm";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  onDark = false,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  onDark?: boolean;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className={cn("text-sm font-bold uppercase tracking-[0.14em]", onDark ? "text-sun" : "text-leaf-foreground/70")}>
          <span className={cn(!onDark && "rounded-full bg-leaf/25 px-3 py-1 text-primary")}>{eyebrow}</span>
        </p>
      ) : null}
      <h2 className={cn("mt-4 text-3xl font-bold leading-tight sm:text-4xl", onDark ? "text-primary-foreground" : "text-primary")}>
        {title}
      </h2>
      {intro ? (
        <p className={cn("mt-4 text-lg leading-relaxed", onDark ? "text-primary-foreground/80" : "text-muted-foreground")}>
          {intro}
        </p>
      ) : null}
    </div>
  );
}

/** Mascot picture inside the brand's shield silhouette with a yellow edge. */
export function ShieldImage({
  src,
  alt,
  priority = false,
  className,
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative aspect-square w-full", className)}>
      <div className="shield-shape absolute inset-0 translate-x-3 translate-y-3 bg-sun" aria-hidden />
      <img
        src={src}
        alt={alt}
        width={900}
        height={900}
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
        className="shield-shape relative size-full object-cover"
      />
    </div>
  );
}

export function PrimaryCta({ children = "Start My Free Quote" }: { children?: ReactNode }) {
  return (
    <Link
      to="/contact"
      hash="quote"
      className="inline-flex items-center justify-center gap-2 rounded-full bg-sun px-7 py-3.5 text-base font-bold text-sun-foreground shadow-soft transition-transform hover:-translate-y-0.5"
    >
      {children}
      <ArrowRight className="size-4" aria-hidden />
    </Link>
  );
}

export function CallCta({ onDark = true }: { onDark?: boolean }) {
  return (
    <a
      href={site.phoneHref}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border-2 px-7 py-3 text-base font-bold transition-colors",
        onDark
          ? "border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
          : "border-primary/25 text-primary hover:bg-accent",
      )}
    >
      <Phone className="size-4" aria-hidden />
      Call {site.phoneDisplay}
    </a>
  );
}

export function Rating({ onDark = true }: { onDark?: boolean }) {
  return (
    <div className={cn("flex items-center gap-3 text-sm", onDark ? "text-primary-foreground/85" : "text-muted-foreground")}>
      <span className="flex gap-0.5" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} className="size-4 fill-sun text-sun" />
        ))}
      </span>
      <span>
        Rated <strong className={onDark ? "text-primary-foreground" : "text-primary"}>4.8/5</strong> by our customers
      </span>
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  points,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  points: readonly string[];
  image: string;
  imageAlt: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
      <div className="absolute -left-40 -top-40 -z-10 size-[34rem] rounded-full bg-teal/20 blur-3xl" aria-hidden />
      <div className="absolute -bottom-52 right-0 -z-10 size-[30rem] rounded-full bg-leaf/15 blur-3xl" aria-hidden />
      <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <p className="inline-flex rounded-full bg-primary-foreground/10 px-4 py-1.5 text-sm font-semibold text-sun">
            {eyebrow}
          </p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.12] sm:text-5xl lg:text-[3.5rem]">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/85">{intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <PrimaryCta />
            <CallCta />
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-medium text-primary-foreground/90">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-2">
                <Check className="size-4 text-leaf" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-7">
            <Rating />
          </div>
          {children}
        </div>
        <ShieldImage src={image} alt={imageAlt} priority className="mx-auto max-w-sm lg:max-w-md" />
      </div>
    </section>
  );
}

export type Faq = { q: string; a: string };

export function FaqSection({ title, intro, faqs }: { title: string; intro?: string; faqs: readonly Faq[] }) {
  return (
    <section className="py-20">
      <div className="container-page">
        <SectionHeading eyebrow="FAQ" title={title} {...(intro ? { intro } : {})} />
        <Accordion type="single" collapsible className="mx-auto mt-10 max-w-3xl space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} value={`faq-${i}`} className="rounded-2xl border border-border bg-card px-5 shadow-xs">
              <AccordionTrigger className="py-5 text-base font-semibold text-primary hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

const testimonials = [
  {
    quote:
      "Policy Bear helped me find an affordable plan that covers my family's needs without breaking the bank. The whole process was simple, and I felt supported every step.",
    name: "Sarah Mitchell",
    role: "Small Business Owner",
  },
  {
    quote:
      "Big thanks to Policy Bear for bringing me the right health coverage for my family. Now we can afford our medical costs without the burden.",
    name: "Michael Rodriguez",
    role: "Freelance Designer",
  },
  {
    quote:
      "Excellent service! They handled all the paperwork and made sure my family's coverage started exactly when we needed it. Highly recommended!",
    name: "Jennifer Thompson",
    role: "Working Mother",
  },
] as const;

export function Testimonials() {
  return (
    <section className="bg-mint py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Reviews"
          title="What our clients say"
          intro="Real stories from real people who found the right coverage with Policy Bear."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-3xl bg-card p-7 shadow-soft">
              <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-4 fill-sun text-sun" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground/85">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-primary font-display text-lg font-bold text-primary-foreground" aria-hidden>
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-primary">{t.name}</span>
                  <span className="block text-sm text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function QuoteSection({
  title,
  intro,
  defaultType,
  sourcePage,
}: {
  title: string;
  intro: string;
  defaultType?: InsuranceType;
  sourcePage: string;
}) {
  return (
    <section id="quote" className="relative isolate scroll-mt-24 overflow-hidden bg-primary py-20 text-primary-foreground">
      <div className="absolute -right-32 -top-32 -z-10 size-[28rem] rounded-full bg-teal/25 blur-3xl" aria-hidden />
      <div className="container-page grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Free quote" title={title} intro={intro} onDark align="left" />
          <ul className="mt-8 space-y-4 text-base text-primary-foreground/90">
            {[
              "100% free — we're paid by the insurance companies, never by you",
              "A licensed agent compares options for your situation",
              "No obligation and no pushy follow-ups",
            ].map((p) => (
              <li key={p} className="flex gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-leaf text-leaf-foreground">
                  <Check className="size-4" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <CallCta />
          </div>
        </div>
        <QuoteForm sourcePage={sourcePage} {...(defaultType ? { defaultType } : {})} />
      </div>
    </section>
  );
}

const steps = [
  {
    title: "Tell us what you need",
    text: "Share your ZIP code and a few details about what you want covered — health, life, auto or all three.",
  },
  {
    title: "Talk to a licensed agent",
    text: "Get your questions answered for free and see options that fit your needs and budget, in plain language.",
  },
  {
    title: "Get covered, stay supported",
    text: "We handle the forms and follow-ups, and we're still here after you enroll for renewals and changes.",
  },
] as const;

export function HowItWorks() {
  return (
    <section className="py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="How it works"
          title="Coverage in three simple steps"
          intro="No jargon, no pressure — just a clear path from questions to coverage."
        />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="relative rounded-3xl border border-border bg-card p-7 shadow-xs">
              <span className="grid size-12 place-items-center rounded-2xl bg-sun font-display text-xl font-bold text-sun-foreground">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl font-bold text-primary">{s.title}</h3>
              <p className="mt-2.5 leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
