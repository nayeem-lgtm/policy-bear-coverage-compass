import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

export type LegalSection = { id: string; title: string; content: ReactNode };

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <section className="border-b border-border bg-accent py-12 sm:py-16">
        <div className="container-page">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Policy Bear · Legal</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{intro}</p>
          <p className="mt-5 text-sm font-medium text-muted-foreground">Last updated: December 15, 2026</p>
        </div>
      </section>
      <div className="container-page grid items-start gap-10 py-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-16 lg:py-16">
        <aside className="rounded-2xl border border-border bg-surface p-5 lg:sticky lg:top-28">
          <p className="font-bold text-foreground">On this page</p>
          <nav aria-label="On this page" className="mt-3 flex flex-col gap-1">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`} className="py-2 text-sm leading-snug text-muted-foreground hover:text-primary hover:underline">{section.title}</a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-3 border-t border-border pt-4 text-sm font-semibold text-primary">
            <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
          </div>
        </aside>
        <article className="min-w-0 max-w-3xl space-y-9 text-sm leading-7 text-muted-foreground sm:text-base">
          {sections.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-28">
              <h2 className="mb-3 text-xl font-bold tracking-tight text-foreground sm:text-2xl">{index + 1}. {section.title}</h2>
              <div className="space-y-3 [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">{section.content}</div>
            </section>
          ))}
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-lg font-bold text-foreground">Questions? Contact Policy Bear.</h2>
            <p className="mt-2"><a href={`mailto:${site.email}`}>{site.email}</a> · <a href={site.phoneHref}>{site.phoneDisplay}</a></p>
            <p className="mt-2">{site.addressLines.join(", ")}</p>
          </div>
        </article>
      </div>
    </>
  );
}