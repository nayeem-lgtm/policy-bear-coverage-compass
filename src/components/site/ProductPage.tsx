import { Check, CircleCheck, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import type { InsuranceType } from "@/lib/site";
import { FaqSection, PageHero, QuoteSection, SectionHeading, type Faq } from "./sections";

export type ProductContent = {
  title: string;
  accent: string;
  intro: string;
  points: readonly string[];
  photo: string;
  image: string;
  imageAlt: string;
  options: {
    eyebrow: string;
    title: string;
    intro: string;
    items: readonly { name: string; text: string; tag: string }[];
  };
  /** When set, replaces the options grid with detailed plan cards. */
  plans?: readonly {
    name: string;
    tag: string;
    summary: string;
    amount: string;
    ages: string;
    features: readonly string[];
    featured?: boolean;
    badge?: string;
  }[];
  help: {
    eyebrow?: string;
    title: string;
    intro: string;
    items: readonly { title: string; text: string; points: readonly string[] }[];
  };
  faqTitle: string;
  faqWord: string;
  faqs: readonly Faq[];
  quote: { title: string; intro: string; type: InsuranceType; sourcePage: string };
};

export function ProductPage({ content, children }: { content: ProductContent; children?: ReactNode }) {
  const { options, help, plans } = content;
  return (
    <>
      <PageHero
        title={content.title}
        accent={content.accent}
        intro={content.intro}
        points={content.points}
        photo={content.photo}
        defaultType={content.quote.type}
      />

      <section className="py-12 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow={options.eyebrow} title={options.title} intro={options.intro} />
          {plans ? (
            <div className="mx-auto mt-8 grid sm:mt-12 max-w-5xl gap-7 md:grid-cols-2">
              {plans.map((plan, i) => (
                <article
                  key={plan.name}
                  data-reveal={i}
                  className={
                    plan.featured
                      ? "relative flex flex-col rounded-3xl border-2 border-primary bg-card p-5 shadow-lift sm:p-9"
                      : "relative flex flex-col rounded-3xl border-2 border-border bg-card p-5 sm:p-9"
                  }
                >
                  {plan.badge ? (
                    <span className="absolute -top-3.5 right-7 rounded-full bg-sun px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-sun-foreground shadow-soft">
                      {plan.badge}
                    </span>
                  ) : null}
                  <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
                    <span
                      className={
                        plan.featured
                          ? "grid size-14 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground"
                          : "grid size-14 shrink-0 place-items-center rounded-2xl bg-accent text-primary"
                      }
                    >
                      <ShieldCheck className="size-7" strokeWidth={1.75} aria-hidden />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-primary">{plan.tag}</p>
                      <h3 className="mt-1 text-2xl font-extrabold text-foreground">{plan.name}</h3>
                    </div>
                  </div>
                  <p className="mt-5 leading-relaxed text-muted-foreground">{plan.summary}</p>
                  <dl className="mt-6 grid grid-cols-[minmax(0,1fr)_auto] gap-3 rounded-2xl bg-accent/70 p-3 sm:gap-4 sm:p-5">
                    <div className="min-w-0">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Coverage</dt>
                      <dd className="mt-1 text-lg font-extrabold text-foreground sm:text-2xl">{plan.amount}</dd>
                    </div>
                    <div className="border-l border-border pl-3 sm:pl-4">
                      <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Ages</dt>
                      <dd className="mt-1 text-lg font-extrabold text-foreground sm:text-2xl">{plan.ages}</dd>
                    </div>
                  </dl>
                  <ul className="mt-6 flex-1 space-y-3.5">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-3 font-medium text-foreground/90">
                        <CircleCheck className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#quote"
                    className={
                      plan.featured
                        ? "btn-sun mt-8 inline-flex h-13 items-center justify-center rounded-xl text-base font-bold transition-transform hover:-translate-y-0.5"
                        : "mt-8 inline-flex h-13 items-center justify-center rounded-xl border-2 border-primary/30 text-base font-bold text-primary transition-colors hover:bg-accent"
                    }
                  >
                    Get a free quote
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 grid sm:mt-12 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {options.items.map((o, i) => (
                <article key={o.name} data-reveal={i} className="flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-7 transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <span className="self-start rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                    {o.tag}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-foreground">{o.name}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted-foreground">{o.text}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-border bg-surface py-12 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow={help.eyebrow ?? "Who we help"} title={help.title} intro={help.intro} />
          <div className="mt-8 grid sm:mt-12 gap-6 md:grid-cols-2">
            {help.items.map((h, i) => (
              <article key={h.title} data-reveal={i} className="rounded-2xl border border-border bg-card p-5 sm:p-8">
                <h3 className="text-2xl font-bold text-foreground">{h.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{h.text}</p>
                <ul className="mt-5 space-y-3">
                  {h.points.map((p) => (
                    <li key={p} className="flex gap-3 text-foreground/85">
                      <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {children}

      <QuoteSection
        title={content.quote.title}
        intro={content.quote.intro}
        defaultType={content.quote.type}
        sourcePage={content.quote.sourcePage}
      />

      <FaqSection
        title={content.faqTitle}
        faqs={content.faqs}
        image={content.image}
        imageAlt={content.imageAlt}
        ctaWord={content.faqWord}
      />
    </>
  );
}
