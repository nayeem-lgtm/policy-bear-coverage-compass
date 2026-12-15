import { createFileRoute } from "@tanstack/react-router";
import photo from "@/assets/photo-life.webp.asset.json";
import bear from "@/assets/bear-life.webp.asset.json";
import { ProductPage, type ProductContent } from "@/components/site/ProductPage";

const title = "Life Insurance | Policy Bear";
const description =
  "Final expense life insurance for ages 50 to 85. Compare Policy Bear's two plans — InstaBrain Final Expense and InstaBrain Guaranteed Issue — with free help from a licensed agent.";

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
  title: "Final expense coverage, ",
  accent: "made simple.",
  intro:
    "Two straightforward life insurance plans for ages 50 to 85, designed to take care of funeral and end-of-life costs so your family isn't left with the bill.",
  points: ["For ages 50–85", "Coverage from $5,000", "Licensed in all 50 states"],
  photo: photo.url,
  image: bear.url,
  imageAlt: "Policy Bear mascot holding a yellow umbrella over a small family home",
  options: {
    eyebrow: "Our life insurance plans",
    title: "Two plans. One simple choice.",
    intro: "We keep life insurance focused: two plans for ages 50 to 85. Your agent will help you pick the one that fits.",
    items: [],
  },
  plans: [
    {
      name: "InstaBrain Final Expense",
      tag: "Full coverage from day one",
      badge: "New",
      featured: true,
      summary: "Our go-to plan: no medical exam, full coverage right away and a premium that never changes.",
      amount: "$5,000 – $50,000",
      ages: "50–85",
      features: [
        "No medical exam required",
        "Immediate full coverage",
        "Guaranteed premiums for life",
        "Automatic switch to Guaranteed Issue when applicable",
        "Pay by bank draft or card",
      ],
    },
    {
      name: "InstaBrain Guaranteed Issue",
      tag: "Approval guaranteed",
      summary: "Coverage you can't be turned down for — no health questions asked.",
      amount: "$5,000 – $25,000",
      ages: "50–85",
      features: [
        "Guaranteed approval, no health questions",
        "Graded death benefit in years 1–3, full benefit from year 4",
        "Builds cash value over time",
      ],
    },
  ],
  help: {
    eyebrow: "Which plan fits",
    title: "Not sure which one is right for you?",
    intro: "Here's a quick way to tell them apart. Your agent will confirm the best fit on the call.",
    items: [
      {
        title: "Choose Final Expense if…",
        text: "You want the most coverage and protection that starts right away.",
        points: [
          "You're between 50 and 85",
          "You'd like $5,000 to $50,000 of coverage",
          "You want full coverage from day one",
          "You want a premium that's guaranteed for life",
        ],
      },
      {
        title: "Choose Guaranteed Issue if…",
        text: "You want to be sure of approval, whatever your health.",
        points: [
          "You're between 50 and 85",
          "You'd like $5,000 to $25,000 of coverage",
          "You'd rather not answer health questions",
          "You're comfortable with the full benefit starting in year 4",
        ],
      },
    ],
  },
  faqTitle: "Life insurance questions",
  faqWord: "life insurance",
  faqs: [
    { q: "Which life insurance plans does Policy Bear offer?", a: "Two: InstaBrain Final Expense, with $5,000 to $50,000 of coverage, and InstaBrain Guaranteed Issue, with $5,000 to $25,000 of coverage. Both are for ages 50 to 85." },
    { q: "Do I need a medical exam?", a: "No medical exam is required for Final Expense. Guaranteed Issue goes a step further: approval is guaranteed and there are no health questions." },
    { q: "What does a graded death benefit mean?", a: "With Guaranteed Issue, the benefit is graded during the first three years of the policy and the full benefit is paid from year four onward. Your agent will explain exactly what is paid in those early years before you apply." },
    { q: "What if I don't qualify for Final Expense?", a: "When applicable, your application can switch to Guaranteed Issue automatically, so you can still get covered." },
    { q: "Will my premium go up?", a: "Final Expense premiums are guaranteed for life." },
    { q: "Does it cost anything to work with Policy Bear?", a: "No. Our help is free — we're paid by the insurance companies, not by you." },
  ],
  quote: {
    title: "Let's protect what matters most",
    intro: "Tell us a little about yourself and a licensed agent will walk you through both plans — no pressure, no obligation.",
    type: "life",
    sourcePage: "Life insurance",
  },
};

function Page() {
  return <ProductPage content={content} />;
}
