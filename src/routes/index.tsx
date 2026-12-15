import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Car, Check, HeartPulse, Umbrella, X } from "lucide-react";
import autoBear from "@/assets/bear-auto.webp.asset.json";
import healthBear from "@/assets/bear-health.webp.asset.json";
import heroBear from "@/assets/bear-hero.webp.asset.json";
import lifeBear from "@/assets/bear-life.webp.asset.json";
import {
  FaqSection,
  HowItWorks,
  PageHero,
  QuoteSection,
  SectionHeading,
  Testimonials,
} from "@/components/site/sections";

const title = "Policy Bear — Health, Life & Auto Insurance Made Simple";
const description =
  "Licensed agents helping you compare ACA health, life and auto insurance in all 50 states. 100% free guidance from an advocate, not a salesperson.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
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
  component: Index,
});

const products = [
  {
    to: "/health-insurance",
    icon: HeartPulse,
    name: "ACA Health Insurance",
    text: "Marketplace plans with the subsidies and savings you qualify for — plus dental, vision and other supplemental coverage.",
    points: ["Bronze to Platinum plans", "Subsidy & tax credit help", "Dental & vision add-ons"],
    image: healthBear.url,
    alt: "Policy Bear mascot wearing a stethoscope and holding a heart",
  },
  {
    to: "/life-insurance",
    icon: Umbrella,
    name: "Life Insurance",
    text: "Protect the people who depend on you with coverage sized to your family, your budget and your stage of life.",
    points: ["Term & whole life", "Final expense coverage", "Help choosing the right amount"],
    image: lifeBear.url,
    alt: "Policy Bear mascot sheltering a family home under a yellow umbrella",
  },
  {
    to: "/auto-insurance",
    icon: Car,
    name: "Auto Insurance",
    text: "The right protection for your car and everyone in it — compared across carriers so you don't overpay.",
    points: ["Liability to full coverage", "Discount check on every quote", "Help when you need to claim"],
    image: autoBear.url,
    alt: "Policy Bear mascot leaning on a blue car and holding car keys",
  },
] as const;

const stats = [
  { value: "1000+", label: "Happy customers served" },
  { value: "15+", label: "Trusted insurance partners" },
  { value: "6+", label: "Years helping families" },
  { value: "35", label: "Nationwide licensed agents" },
] as const;

const comparison = [
  {
    feature: "Personalized plan matching",
    us: "Options matched to your needs, your budget and the people you're protecting",
    them: "May offer generic suggestions based on limited info",
  },
  {
    feature: "Savings optimization",
    us: "We look for every subsidy, tax credit and discount you qualify for",
    them: "Often focus less on lowering what you pay",
  },
  {
    feature: "Simple, human guidance",
    us: "Licensed agents explain everything clearly — no jargon, no pressure",
    them: "May rely on jargon or pushy sales tactics",
  },
  {
    feature: "Ongoing support",
    us: "Year-round help with claims, changes and renewals",
    them: "Support often ends after you enroll",
  },
  {
    feature: "Free consultations",
    us: "100% free service with no obligation",
    them: "May include follow-up sales calls",
  },
] as const;

const faqs = [
  {
    q: "Does Policy Bear really offer a free service?",
    a: "Yes. Policy Bear's service is completely free because we're paid by the insurance companies, not by you. You pay the same premium whether you work with us or go directly to the insurer — the expert guidance and ongoing support cost you nothing.",
  },
  {
    q: "What kinds of insurance can you help me with?",
    a: "We help with ACA health insurance (including dental, vision and other supplemental plans), life insurance and auto insurance. You can ask about one, or have an agent look at all three together.",
  },
  {
    q: "Where are you licensed?",
    a: "Policy Bear's agents are licensed in all 50 states for health, life and auto insurance.",
  },
  {
    q: "Can I get more than one type of coverage through Policy Bear?",
    a: "Yes. Many clients start with one policy and add others later. Your agent can review your health, life and auto coverage side by side so nothing important is left unprotected.",
  },
  {
    q: "What happens after I request a quote?",
    a: "A licensed agent contacts you to understand your situation, walks you through your options in plain language and helps you enroll if you decide to move forward. There's no obligation.",
  },
] as const;

function Index() {
  return (
    <>
      <PageHero
        eyebrow="Health · Life · Auto"
        title="You need an advocate, not a salesperson"
        intro="Licensed agents guiding you through health, life and auto insurance — with clarity, not confusion. No jargon, no pressure, just support."
        points={["Personalized plans", "100% free help", "Licensed in all 50 states"]}
        image={heroBear.url}
        imageAlt="Policy Bear mascot, a friendly bear in a teal suit holding a clipboard"
      />

      <section className="py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="What we cover"
            title="One agency for the coverage that matters most"
            intro="Start with what you need today. Your agent can look after the rest whenever you're ready."
          />
          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {products.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-transform hover:-translate-y-1.5"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.alt}
                    width={900}
                    height={900}
                    loading="lazy"
                    className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 grid size-12 place-items-center rounded-2xl bg-card text-primary shadow-soft">
                    <p.icon className="size-6" aria-hidden />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="text-2xl font-bold text-primary">{p.name}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{p.text}</p>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2.5 text-sm font-medium text-foreground/85">
                        <Check className="size-4 shrink-0 text-leaf" aria-hidden />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-2 font-bold text-primary">
                    Explore {p.name.toLowerCase().replace("aca", "ACA")}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mint py-16">
        <div className="container-page">
          <h2 className="text-center text-3xl font-bold text-primary sm:text-4xl">
            Here's why Policy Bear is your trusted advocate
          </h2>
          <dl className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-3xl bg-card p-6 text-center shadow-soft">
                <dd className="font-display text-4xl font-black text-primary sm:text-5xl">{s.value}</dd>
                <dt className="mt-2 text-sm font-medium text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="The difference"
            title="Why Policy Bear stands out"
            intro="See how we put your needs first — not profits."
          />
          <div className="mx-auto mt-12 max-w-5xl overflow-hidden rounded-3xl border border-border shadow-soft">
            <div className="hidden grid-cols-[1fr_1.3fr_1.3fr] bg-primary text-sm font-bold uppercase tracking-wider text-primary-foreground md:grid">
              <div className="p-5">Features & services</div>
              <div className="bg-leaf p-5 text-leaf-foreground">Policy Bear</div>
              <div className="p-5 text-primary-foreground/75">Other providers</div>
            </div>
            {comparison.map((row) => (
              <div key={row.feature} className="grid border-t border-border bg-card first:border-t-0 md:grid-cols-[1fr_1.3fr_1.3fr]">
                <div className="p-5 font-display text-lg font-bold text-primary">{row.feature}</div>
                <div className="flex gap-3 bg-leaf/10 p-5 text-foreground/90">
                  <Check className="mt-0.5 size-5 shrink-0 text-leaf" aria-hidden />
                  <span><span className="sr-only">Policy Bear: </span>{row.us}</span>
                </div>
                <div className="flex gap-3 p-5 text-muted-foreground">
                  <X className="mt-0.5 size-5 shrink-0 text-destructive/70" aria-hidden />
                  <span><span className="sr-only">Other providers: </span>{row.them}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-mint">
        <HowItWorks />
      </div>

      <QuoteSection
        title="Let's find your best coverage"
        intro="You deserve clear, affordable coverage. Tell us what you need and a licensed agent will take it from there."
        sourcePage="Home"
      />

      <Testimonials />

      <FaqSection
        title="Frequently asked questions"
        intro="Answers to common questions about Policy Bear and how we work."
        faqs={faqs}
      />
    </>
  );
}
