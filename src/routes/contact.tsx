import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { QuoteSection, Rating } from "@/components/site/sections";
import { site, type InsuranceType } from "@/lib/site";

const title = "Contact Policy Bear | Get a Free Insurance Quote";
const description =
  "Questions about health, life or auto insurance? Request a free quote or talk to a licensed Policy Bear agent — honest answers, no sales pressure.";

type ContactSearch = { type?: InsuranceType; zip?: string };

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearch => {
    const type = search["type"];
    const zip = search["zip"];
    return {
      ...(type === "health" || type === "life" || type === "auto" ? { type } : {}),
      ...(typeof zip === "string" && /^\d{5}$/.test(zip)
        ? { zip }
        : typeof zip === "number" && /^\d{5}$/.test(String(zip))
          ? { zip: String(zip) }
          : {}),
    };
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  const search = Route.useSearch();
  const cards = [
    { icon: Phone, title: "Call us", line: site.phoneDisplay, href: site.phoneHref, text: "Speak with an expert. Real people, no robots." },
    { icon: Mail, title: "Email us", line: site.email, href: `mailto:${site.email}`, text: "Ideal for document requests or detailed coverage questions." },
    { icon: Clock, title: "Hours", line: site.hours, href: undefined, text: "Send a request any time and we'll follow up." },
  ] as const;
  return (
    <>
      <section className="bg-surface py-16 lg:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">Contact us</p>
            <h1 className="mt-5 text-4xl font-bold leading-tight text-primary sm:text-5xl">
              We're here to answer every question, big or small
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Questions about health, life or auto coverage? Our team is here to help — no sales
              pressure, just honest answers.
            </p>
            <div className="mt-6 flex justify-center">
              <Rating />
            </div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {cards.map((c, i) => (
              <article key={c.title} data-reveal={i} className="rounded-2xl border border-border bg-card p-7 text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <c.icon className="size-6" aria-hidden />
                </span>
                <h2 className="mt-5 text-xl font-bold text-foreground">{c.title}</h2>
                {c.href ? (
                  <a href={c.href} className="mt-2 block break-words text-lg font-semibold text-primary hover:underline">
                    {c.line}
                  </a>
                ) : (
                  <p className="mt-2 text-lg font-semibold text-primary">{c.line}</p>
                )}
                <p className="mt-2.5 text-muted-foreground">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <QuoteSection
        title="Tell us what you need covered"
        intro="Drop your details and a licensed agent will reach out to go over your options. No obligations, just friendly help."
        sourcePage="Contact"
        {...(search.type ? { defaultType: search.type } : {})}
        {...(search.zip ? { defaultZip: search.zip } : {})}
      />

      <section className="py-20">
        <div className="container-page">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-2xl border border-border bg-card p-8 text-center sm:flex-row sm:text-left">
            <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
              <MapPin className="size-6" aria-hidden />
            </span>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Office address</h2>
              <address className="mt-2 not-italic leading-relaxed text-muted-foreground">
                {site.addressLines.map((l) => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
