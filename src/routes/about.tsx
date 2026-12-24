import { createFileRoute } from "@tanstack/react-router";
import { HandHeart, Lightbulb, MessageCircleHeart, ShieldCheck } from "lucide-react";
import photo from "@/assets/photo-home.webp.asset.json";
import { HowItWorks, PageHero, QuoteSection, SectionHeading, Testimonials } from "@/components/site/sections";

const title = "About Policy Bear | Your Insurance Advocate";
const description =
  "Policy Bear is a licensed insurance agency that puts people before sales. Learn about our mission, our values and the team behind your coverage.";

export const Route = createFileRoute("/about")({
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

const values = [
  { icon: HandHeart, title: "Compassion over conversion", text: "We take the time to understand your unique needs. Our advice is always personal, never just a sales pitch." },
  { icon: Lightbulb, title: "Empowerment over pressure", text: "We give you clear information so you can choose the best coverage for your situation with confidence." },
  { icon: MessageCircleHeart, title: "Clarity over confusion", text: "No jargon. No tricks. We make insurance simple, so you know exactly what you're getting." },
  { icon: ShieldCheck, title: "Service over sales", text: "We focus on your long-term wellbeing, not just a policy. Lasting relationships matter most." },
] as const;

const team = [
  { title: "Licensed insurance agents", badge: "Licensed & certified", text: "Certified professionals who help you understand your options and enroll in the right coverage for your needs and budget." },
  { title: "Customer support specialists", badge: "Here when you need us", text: "Your go-to for questions, status updates and assistance — before and after you're covered." },
  { title: "Enrollment coordinators", badge: "Fast processing", text: "Behind-the-scenes experts who manage paperwork, deadlines and application accuracy so your coverage starts on time." },
] as const;

function Page() {
  return (
    <>
      <PageHero
        title="We don't just sell policies, "
        accent="we solve problems."
        intro="Affordable, expert-backed health, life and auto insurance from licensed agents who treat you like family."
        points={["Licensed in all 50 states", "100% free help", "Personalized plans"]}
        photo={photo.url}
      />

      <section className="py-12 sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our mission" title="Helping you live healthier, happier, more secure lives" align="left" />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We're here to make coverage easy and affordable for everyone — especially the families
              and communities who need it most. Our experts guide you to the right plan for your
              needs and budget, every step of the way.
            </p>
          </div>
          <div className="grid gap-5">
            <article className="rounded-2xl border border-border bg-card p-5 sm:p-7">
              <h3 className="text-xl font-bold text-foreground">The problem</h3>
              <p className="mt-2.5 leading-relaxed text-muted-foreground">
                It's rarely the insurance itself — it's the process. People don't give up on coverage
                because they don't need it. They give up because the system makes it hard to
                understand.
              </p>
            </article>
            <article className="rounded-2xl bg-accent p-5 sm:p-7">
              <h3 className="text-xl font-bold text-foreground">Our solution</h3>
              <p className="mt-2.5 leading-relaxed text-foreground/80">
                We simplify it. From comparing options to enrolling, we guide you in plain language,
                step by step, with support from real licensed agents. Insurance should work for your
                life — not the other way around.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface py-12 sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Our values" title="What sets Policy Bear apart" />
          <div className="mt-8 grid sm:mt-12 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <article key={v.title} data-reveal={i} className="rounded-2xl border border-border bg-card p-5 sm:p-7">
                <span className="grid size-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <v.icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-bold text-foreground">{v.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted-foreground">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />

      <section className="border-y border-border bg-surface py-12 sm:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our team"
            title="Real experts & real support"
            intro="Professional agents standing on a solid business foundation."
          />
          <div className="mt-8 grid sm:mt-12 gap-6 md:grid-cols-3">
            {team.map((t, i) => (
              <article key={t.title} data-reveal={i} className="rounded-2xl border border-border bg-card p-5 sm:p-7">
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                  {t.badge}
                </span>
                <h3 className="mt-4 text-xl font-bold text-foreground">{t.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted-foreground">{t.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <QuoteSection
        title="Ready to skip the hassle?"
        intro="Talk to a licensed agent about health, life or auto coverage. It's free, and there's no obligation."
        sourcePage="About"
      />
    </>
  );
}
