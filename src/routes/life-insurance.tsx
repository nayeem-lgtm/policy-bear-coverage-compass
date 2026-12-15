import { createFileRoute } from "@tanstack/react-router";
import photo from "@/assets/photo-life.webp.asset.json";
import bear from "@/assets/bear-life.webp.asset.json";
import { ProductPage, type ProductContent } from "@/components/site/ProductPage";

const title = "Life Insurance | Policy Bear";
const description =
  "Protect the people who depend on you. Policy Bear's licensed agents help you compare term, whole life and final expense coverage — free and without pressure.";

export const Route = createFileRoute("/life-insurance")({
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
  title: "Protect the people ",
  accent: "who count on you.",
  intro:
    "Life insurance doesn't have to be complicated or uncomfortable. We help you work out how much coverage your family would actually need and compare policies that fit your budget.",
  points: ["Coverage sized to your family", "100% free guidance", "Licensed in all 50 states"],
  photo: photo.url,
  image: bear.url,
  imageAlt: "Policy Bear mascot holding a yellow umbrella over a small family home",
  options: {
    eyebrow: "Policy types",
    title: "Life insurance options",
    intro: "There's no single right policy — only the right one for your situation. Here are the main types we help with.",
    items: [
      { tag: "Most affordable", name: "Term Life", text: "Coverage for a set number of years. A simple, lower-cost way to protect your family while the mortgage and kids depend on your income." },
      { tag: "Lifelong", name: "Whole Life", text: "Permanent coverage with level premiums and cash value that builds over time." },
      { tag: "Flexible", name: "Universal Life", text: "Permanent coverage with premiums and benefits you can adjust as your life changes." },
      { tag: "Peace of mind", name: "Final Expense", text: "A smaller policy designed to cover funeral and end-of-life costs so your loved ones aren't left with the bill." },
    ],
  },
  help: {
    title: "Coverage for every stage of life",
    intro: "Whatever you're planning for, we'll help you choose with confidence.",
    items: [
      {
        title: "Families & homeowners",
        text: "Make sure the people who rely on your income are looked after if something happens to you.",
        points: [
          "Replace income your family depends on",
          "Cover the mortgage and other debts",
          "Plan ahead for childcare and education costs",
          "Monthly payments that fit your budget",
        ],
      },
      {
        title: "Seniors & pre-retirees",
        text: "Leave your loved ones with support, not expenses.",
        points: [
          "Cover final expenses and medical bills",
          "Options to compare at different ages and health levels",
          "Leave something behind for the people you love",
          "Clear answers about what each policy really pays",
        ],
      },
    ],
  },
  faqTitle: "Life insurance questions",
  faqWord: "life insurance",
  faqs: [
    { q: "How much life insurance do I need?", a: "It depends on your income, debts, the people who depend on you and what you'd want covered — like a mortgage or college costs. A Policy Bear agent can walk through the numbers with you for free." },
    { q: "What's the difference between term and whole life?", a: "Term life covers you for a set period and usually costs less. Whole life is permanent coverage that also builds cash value, and typically costs more. Many people choose term for the years their family needs the most protection." },
    { q: "Will I need a medical exam?", a: "It depends on the policy and the insurer. Some policies require an exam, others only ask health questions. Your agent will explain what each option involves before you apply." },
    { q: "Can I get life insurance if I have a health condition?", a: "Often, yes. Options and pricing vary between insurers, which is why comparing matters. We'll help you look for coverage that fits your health and budget." },
    { q: "Does it cost anything to work with Policy Bear?", a: "No. Our help is free — we're paid by the insurance companies, not by you." },
  ],
  quote: {
    title: "Let's protect what matters most",
    intro: "Tell us a little about who you're protecting and a licensed agent will show you your options — no pressure, no obligation.",
    type: "life",
    sourcePage: "Life insurance",
  },
};

function Page() {
  return <ProductPage content={content} />;
}
