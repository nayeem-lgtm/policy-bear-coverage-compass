import { createFileRoute } from "@tanstack/react-router";
import { Eye, Hospital, Smile, Stethoscope } from "lucide-react";
import photo from "@/assets/photo-health.webp.asset.json";
import bear from "@/assets/bear-health-cutout.webp.asset.json";
import { SectionHeading } from "@/components/site/sections";
import { ProductPage, type ProductContent } from "@/components/site/ProductPage";

const title = "ACA Health Insurance Plans | Policy Bear";
const description =
  "Compare ACA Marketplace health plans with a licensed Policy Bear agent. Free help with subsidies, enrollment and dental, vision and supplemental coverage.";

export const Route = createFileRoute("/health-insurance")({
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

const content: ProductContent = {
  title: "Affordable health coverage, ",
  accent: "made clear.",
  intro:
    "Your income, ZIP code and age all shape your Marketplace options, pricing and savings. We help you compare plans, find the subsidies you qualify for and enroll with confidence.",
  points: ["Subsidy & savings help", "100% free guidance", "Licensed in all 50 states"],
  photo: photo.url,
  image: bear.url,
  imageAlt: "Policy Bear mascot wearing a stethoscope and holding a heart with a medical cross",
  options: {
    eyebrow: "Plan levels",
    title: "ACA health insurance plans",
    intro: "Every Marketplace plan falls into a metal tier. Here's how to think about each one.",
    items: [
      { tag: "Lowest premium", name: "Bronze Plan", text: "Budget-friendly coverage with higher deductibles. Ideal if you're healthy and rarely visit the doctor." },
      { tag: "Best balance", name: "Silver Plan", text: "A great balance of cost and coverage. Often the best choice for households that qualify for extra savings on copays and deductibles." },
      { tag: "Regular care", name: "Gold Plan", text: "Pay more monthly, save more when you need care. A good fit if you see doctors regularly or manage ongoing health needs." },
      { tag: "Top tier", name: "Platinum Plan", text: "The most coverage with the lowest out-of-pocket costs. Best for chronic conditions or frequent medical visits." },
    ],
  },
  help: {
    title: "Plans for families, individuals and the self-employed",
    intro: "Finding the right health plan shouldn't feel overwhelming.",
    items: [
      {
        title: "Individual & family coverage",
        text: "We help families and individuals get the right coverage for their needs — with no pressure.",
        points: [
          "Understand deductibles, networks and prescription coverage",
          "Get plans tailored to your needs and budget",
          "Protection from excessive hospital bills",
          "Manageable monthly payments",
        ],
      },
      {
        title: "Self-employed & small business",
        text: "The ACA offers real opportunities for savings, even when you work for yourself.",
        points: [
          "Premium tax credits you may qualify for",
          "Plans that match your lifestyle",
          "Simple eligibility decoding",
          "Steady payments and real-world savings",
        ],
      },
    ],
  },
  faqTitle: "Health insurance questions",
  faqWord: "health",
  faqs: [
    { q: "Who qualifies for ACA health insurance?", a: "Most U.S. citizens and lawfully present residents who don't have affordable coverage through an employer or a government program can buy a Marketplace plan. Whether you get financial help depends on your household income and size — an agent can check this with you for free." },
    { q: "Can I really get an ACA plan for $0 a month?", a: "Depending on your income, household size and where you live, some people qualify for plans with very low or even $0 monthly premiums after subsidies. We'll check exactly what you qualify for." },
    { q: "What are the ACA enrollment periods?", a: "In most states, open enrollment runs from November 1 to January 15 each year. Outside that window you may still be able to enroll through a Special Enrollment Period." },
    { q: "What is a Special Enrollment Period?", a: "It's a chance to get health coverage outside open enrollment after a qualifying life event — such as losing other coverage, moving, getting married or having a baby." },
    { q: "What happens if I don't have health insurance?", a: "Without coverage, an unexpected illness or accident can leave you with thousands in medical bills, and it can be harder to get care from doctors who require insurance." },
  ],
  quote: {
    title: "Let's find your best ACA health plan",
    intro: "You deserve clear, affordable coverage. We'll help you get it with licensed agents and no pressure.",
    type: "health",
    sourcePage: "Health insurance",
  },
};

const supplemental = [
  { icon: Smile, title: "Dental", text: "Cleanings, fillings and major dental work that most ACA plans don't include for adults." },
  { icon: Eye, title: "Vision", text: "Eye exams, glasses and contacts to keep everyday costs predictable." },
  { icon: Hospital, title: "Hospital stays", text: "Extra cash benefits that help with deductibles and bills when you're admitted." },
  { icon: Stethoscope, title: "Other medical costs", text: "Added protection for the costs your main health plan leaves behind." },
] as const;

function Page() {
  return (
    <ProductPage content={content}>
      <section id="supplemental" className="scroll-mt-28 py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Supplemental plans"
            title="Fill the gaps your health plan leaves"
            intro="Find coverage for dental, vision and other costs not included in your ACA plan. We'll help you find the best match for your needs."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {supplemental.map((s, i) => (
              <article key={s.title} data-reveal={i} className="rounded-2xl border border-border bg-card p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-accent text-primary">
                  <s.icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-bold text-foreground">{s.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted-foreground">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </ProductPage>
  );
}
