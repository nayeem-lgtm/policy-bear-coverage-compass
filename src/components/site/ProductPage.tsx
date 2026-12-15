import { Check } from "lucide-react";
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
  help: {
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
  const { options, help } = content;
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

      <section className="py-20">
        <div className="container-page">
          <SectionHeading eyebrow={options.eyebrow} title={options.title} intro={options.intro} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {options.items.map((o) => (
              <article key={o.name} className="flex flex-col rounded-2xl border border-border bg-card p-7">
                <span className="self-start rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                  {o.tag}
                </span>
                <h3 className="mt-4 text-xl font-bold text-foreground">{o.name}</h3>
                <p className="mt-2.5 leading-relaxed text-muted-foreground">{o.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Who we help" title={help.title} intro={help.intro} />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {help.items.map((h) => (
              <article key={h.title} className="rounded-2xl border border-border bg-card p-8">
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
