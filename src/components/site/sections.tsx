import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CarFront, Check, HandHeart, HeartPulse, Phone, ShieldCheck, Star } from "lucide-react";
import type { ReactNode } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { site, type InsuranceType } from "@/lib/site";
import { cn } from "@/lib/utils";
import { QuickQuote } from "./QuickQuote";
import { QuoteForm } from "./QuoteForm";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
}) {
  return (
    <div data-reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 text-[1.75rem] font-bold leading-tight text-foreground sm:text-[2.5rem]">{title}</h2>
      {intro ? <p className="mt-4 text-base leading-relaxed sm:text-lg text-muted-foreground">{intro}</p> : null}
    </div>
  );
}

export function PrimaryCta({ children = "Get my free quote" }: { children?: ReactNode }) {
  return (
    <Link
      to="/contact"
      hash="quote"
      className="btn-sun inline-flex items-center justify-center rounded-xl px-7 py-3.5 text-base font-bold transition-transform hover:-translate-y-0.5"
    >
      {children}
    </Link>
  );
}

/** Dark pill with a yellow icon circle, as on the final-expense page. */
export function ExploreCta({ children = "Explore coverage" }: { children?: ReactNode }) {
  return (
    <Link
      to="/contact"
      hash="quote"
      className="inline-flex shrink-0 items-center gap-3 rounded-full bg-navy-deep py-3 pl-3.5 pr-7 text-base font-bold text-primary-foreground shadow-lift transition-transform hover:-translate-y-0.5"
    >
      <span className="grid size-9 place-items-center rounded-full bg-sun text-sun-foreground">
        <ArrowUpRight className="size-5" aria-hidden />
      </span>
      {children}
    </Link>
  );
}

export function CallCta() {
  return (
    <a
      href={site.phoneHref}
      className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary/25 px-6 py-3 text-base font-bold text-primary transition-colors hover:bg-accent"
    >
      <Phone className="size-4" aria-hidden />
      Call {site.phoneDisplay}
    </a>
  );
}

export function Rating() {
  return (
    <div className="flex items-center justify-center flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground sm:text-sm">
      <span className="flex gap-0.5" aria-hidden>
        {[0, 1, 2, 3, 4].map((i) => (
          <Star key={i} className="size-4 fill-sun text-sun" />
        ))}
      </span>
      <span>
        Rated <strong className="text-foreground">4.8/5</strong> by our customers
      </span>
    </div>
  );
}

/** Photo band with a centered headline and the quote starter card overlapping it. */
export function PageHero({
  title,
  accent,
  intro,
  photo,
  points,
  defaultType,
}: {
  title: string;
  accent: string;
  intro: string;
  photo: string;
  points: readonly string[];
  defaultType?: InsuranceType;
}) {
  return (
    <section className="bg-linear-to-b from-surface to-background pb-10 sm:pb-14">
      <div className="relative isolate overflow-hidden bg-navy-deep">
        <img
          src={photo}
          alt=""
          width={1600}
          height={900}
          fetchPriority="high"
          className="hero-photo absolute inset-0 -z-10 size-full object-cover object-[center_25%]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy-deep/75 via-navy-deep/60 to-navy-deep/80" aria-hidden />
        <div className="container-page pb-32 pt-9 text-center sm:pb-44 sm:pt-16">
          <h1 className="enter mx-auto max-w-4xl text-[2rem] font-extrabold leading-[1.12] text-primary-foreground sm:text-5xl lg:text-[3.25rem]">
            {title}
            <span className="text-sun">{accent}</span>
          </h1>
          <p className="enter-2 mx-auto mt-4 max-w-2xl text-base leading-relaxed text-primary-foreground/90 sm:text-xl">{intro}</p>
        </div>
      </div>
      <div className="relative overflow-x-clip">
        <div aria-hidden="true" className="quote-dots pointer-events-none absolute inset-0 select-none" />
        <div
          aria-hidden="true"
          data-testid="quote-watermarks"
          className="pointer-events-none absolute inset-x-0 top-24 hidden h-80 select-none md:block"
        >
          <div className="quote-watermark absolute left-0 top-0 grid h-full w-[calc((100%_-_42rem)_/_2)] place-items-center">
            <div className="relative grid size-40 place-items-center rounded-full border border-primary/20 bg-primary/[0.04] lg:size-52 xl:size-60">
              <span className="absolute -inset-5 rounded-full border border-dashed border-primary/15" />
              <span className="absolute inset-4 rounded-full border border-primary/15" />
              <ShieldCheck className="size-20 -rotate-12 text-primary/25 lg:size-28 xl:size-32" strokeWidth={1.25} />
              <span className="absolute -right-2 bottom-3 grid size-12 place-items-center rounded-2xl border border-primary/20 bg-background/90 shadow-soft lg:size-14">
                <HeartPulse className="size-6 rotate-6 text-primary/40 lg:size-7" strokeWidth={1.5} />
              </span>
              <span className="absolute -left-1 top-6 size-3.5 rounded-full bg-sun/70 ring-4 ring-sun/20" />
            </div>
          </div>
          <div className="quote-watermark absolute right-0 top-0 grid h-full w-[calc((100%_-_42rem)_/_2)] place-items-center">
            <div className="relative grid size-40 place-items-center rounded-full border border-primary/20 bg-primary/[0.04] lg:size-52 xl:size-60">
              <span className="absolute -inset-5 rounded-full border border-dashed border-primary/15" />
              <span className="absolute inset-4 rounded-full border border-primary/15" />
              <CarFront className="size-20 rotate-12 text-primary/25 lg:size-28 xl:size-32" strokeWidth={1.25} />
              <span className="absolute -left-2 top-3 grid size-12 place-items-center rounded-2xl border border-primary/20 bg-background/90 shadow-soft lg:size-14">
                <HandHeart className="size-6 -rotate-6 text-primary/40 lg:size-7" strokeWidth={1.5} />
              </span>
              <span className="absolute -right-1 bottom-6 size-3.5 rounded-full bg-sun/70 ring-4 ring-sun/20" />
            </div>
          </div>
        </div>
        <div className="container-page relative -mt-24 sm:-mt-32">
          <div className="enter-3 relative z-10">
            <QuickQuote {...(defaultType ? { defaultType } : {})} />
          </div>
          <p className="relative z-10 mx-auto mt-7 max-w-xl text-center text-base font-medium leading-relaxed text-foreground sm:text-xl">
          Real <span className="font-bold text-primary">licensed agents</span> with{" "}
          <mark className="marker bg-transparent text-foreground">100% free help</mark> and{" "}
          <mark className="marker bg-transparent text-foreground">no sales pressure</mark>.
        </p>
          <ul className="relative z-10 mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground sm:text-sm">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <Check className="size-4 text-primary" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
          <div className="relative z-10 mt-4">
            <Rating />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Mascot cut-out standing in a soft round spotlight, with no picture frame. */
export function BearArt({ image, alt }: { image: string; alt: string }) {
  return (
    <div data-reveal className="relative mt-[14%] aspect-square w-full">
      <div className="absolute -inset-[5%] rounded-full border border-primary/15" aria-hidden />
      <div className="absolute inset-0 rounded-full bg-linear-to-b from-highlight/70 to-sun shadow-soft" aria-hidden />
      <div className="absolute inset-0 [clip-path:inset(-30%_0_0_0_round_0_0_9999px_9999px)]">
        <img
          src={image}
          alt={alt}
          width={900}
          height={900}
          loading="lazy"
          className="absolute bottom-0 left-1/2 w-[110%] max-w-none -translate-x-1/2"
        />
      </div>
    </div>
  );
}

export type Faq = { q: string; a: string };

export function FaqSection({
  title,
  faqs,
  image,
  imageAlt,
  ctaWord = "insurance",
}: {
  title: string;
  faqs: readonly Faq[];
  image: string;
  imageAlt: string;
  ctaWord?: string;
}) {
  return (
    <section className="border-t border-border bg-surface py-12 sm:py-16">
      <div className="container-page max-w-5xl">
        <div className="grid items-start gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
          <div className="mx-auto w-full max-w-[200px] md:sticky md:top-28 md:max-w-none">
            <BearArt image={image} alt={imageAlt} />
          </div>
          <div data-reveal="1">
            <h2 className="text-[1.75rem] font-bold text-foreground sm:text-3xl">{title}</h2>
            <Accordion type="single" collapsible className="mt-5 border-t border-border">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`} className="border-b border-border">
                  <AccordionTrigger className="gap-4 py-4 text-base font-semibold text-foreground hover:no-underline [&>svg]:text-primary">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
        <div data-reveal className="mt-8 flex flex-col sm:mt-12 items-start justify-between gap-6 border-t border-border pt-8 sm:flex-row sm:items-center">
          <p className="text-xl font-bold text-foreground sm:text-2xl">
            Find a starting point for your{" "}
            <mark className="marker bg-transparent text-foreground">{ctaWord}</mark> coverage.
          </p>
          <ExploreCta />
        </div>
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
    <section className="py-12 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="Reviews"
          title="What our clients say"
          intro="Real stories from real people who found the right coverage with Policy Bear."
        />
        <div className="mt-8 grid sm:mt-12 gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <figure key={t.name} data-reveal={i} className="flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-7">
              <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-4 fill-sun text-sun" aria-hidden />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-foreground/85">“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-accent text-lg font-bold text-primary" aria-hidden>
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-foreground">{t.name}</span>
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
  defaultZip,
  sourcePage,
}: {
  title: string;
  intro: string;
  defaultType?: InsuranceType;
  defaultZip?: string;
  sourcePage: string;
}) {
  return (
    <section id="quote" className="scroll-mt-28 border-y border-border bg-linear-to-b from-accent/70 to-surface py-12 sm:py-20">
      <div className="container-page grid items-center gap-8 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Free quote" title={title} intro={intro} align="left" />
          <ul className="mt-8 space-y-4 text-base text-foreground/90">
            {[
              "100% free — we're paid by the insurance companies, never by you",
              "A licensed agent compares options for your situation",
              "No obligation and no pushy follow-ups",
            ].map((p) => (
              <li key={p} className="flex gap-3">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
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
        <div data-reveal="1">
        <QuoteForm
          sourcePage={sourcePage}
          {...(defaultType ? { defaultType } : {})}
          {...(defaultZip ? { defaultZip } : {})}
        />
        </div>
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
    <section className="py-12 sm:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="How it works"
          title="Coverage in three simple steps"
          intro="No jargon, no pressure — just a clear path from questions to coverage."
        />
        <ol className="mt-8 grid sm:mt-12 gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal={i} className="rounded-2xl border border-border bg-card p-5 sm:p-7 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-soft">
              <span className="grid size-11 place-items-center rounded-xl bg-primary text-lg font-extrabold text-primary-foreground">
                {i + 1}
              </span>
              <h3 className="mt-5 text-xl font-bold text-foreground">{s.title}</h3>
              <p className="mt-2.5 leading-relaxed text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
