import { createFileRoute } from "@tanstack/react-router";
import photo from "@/assets/photo-auto.webp.asset.json";
import bear from "@/assets/bear-auto-cutout.webp.asset.json";
import { ProductPage, type ProductContent } from "@/components/site/ProductPage";

const title = "Auto Insurance | Policy Bear";
const description =
  "Get the right auto insurance without overpaying. Policy Bear's licensed agents compare coverage and discounts for you — free, clear and pressure-free.";

export const Route = createFileRoute("/auto-insurance")({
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
  title: "Car insurance that ",
  accent: "has your back.",
  intro:
    "Whether you want to meet your state's requirements or fully protect a new car, we compare coverage for you and explain exactly what you're paying for.",
  points: ["Coverage compared for you", "100% free guidance", "Licensed in all 50 states"],
  photo: photo.url,
  image: bear.url,
  imageAlt: "Policy Bear mascot leaning on a navy blue car and holding car keys",
  options: {
    eyebrow: "Coverage types",
    title: "Auto insurance coverage",
    intro: "A good policy is built from a few key parts. We'll help you choose the ones that make sense for you.",
    items: [
      { tag: "Required", name: "Liability", text: "Pays for injuries and damage you cause to others. Required in almost every state." },
      { tag: "Your car", name: "Collision", text: "Helps repair or replace your car after an accident, no matter who was at fault." },
      { tag: "Beyond crashes", name: "Comprehensive", text: "Covers theft, vandalism, weather, fire and other damage that isn't from a collision." },
      { tag: "Extra protection", name: "Uninsured Motorist", text: "Protects you when the other driver has too little insurance — or none at all." },
    ],
  },
  help: {
    title: "Coverage for every kind of driver",
    intro: "From first cars to full households, we'll help you find the right fit.",
    items: [
      {
        title: "Everyday drivers & families",
        text: "Keep everyone in your household protected without paying for things you don't need.",
        points: [
          "Coverage for one car or several",
          "Help adding a teen or new driver",
          "A check for discounts you may qualify for",
          "Clear explanations of deductibles and limits",
        ],
      },
      {
        title: "New cars & financed vehicles",
        text: "Make sure your coverage meets your lender's requirements and truly protects your investment.",
        points: [
          "Full coverage options explained simply",
          "Guidance on choosing the right deductible",
          "Extras like roadside help and rental cover",
          "Support when you need to make a claim",
        ],
      },
    ],
  },
  faqTitle: "Auto insurance questions",
  faqWord: "auto",
  faqs: [
    { q: "How much auto insurance do I need?", a: "Every state sets its own minimums, but the minimum is often not enough to protect you after a serious accident. Your agent will explain your state's requirements and what extra protection is worth considering." },
    { q: "What does \"full coverage\" mean?", a: "It usually means liability plus collision and comprehensive coverage, so both other people and your own car are protected. Lenders typically require it on financed or leased vehicles." },
    { q: "What affects the price of my car insurance?", a: "Common factors include where you live, your driving record, the car you drive, how much you drive and the coverage and deductibles you choose." },
    { q: "Can I switch insurance before my policy ends?", a: "In most cases, yes. We can help you compare options and time the switch so you're never left without coverage." },
    { q: "Does it cost anything to work with Policy Bear?", a: "No. Our help is free — we're paid by the insurance companies, not by you." },
  ],
  quote: {
    title: "Let's find the right cover for your car",
    intro: "Share a few details and a licensed agent will compare options for you — no pressure, no obligation.",
    type: "auto",
    sourcePage: "Auto insurance",
  },
};

function Page() {
  return <ProductPage content={content} />;
}
