import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, type LegalSection } from "@/components/site/LegalPage";
import { site } from "@/lib/site";

const title = "Terms & Conditions | Policy Bear";
const description = "Read Policy Bear's website terms, insurance information, quote-request conditions, and contact-consent details.";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Page,
});

const sections: LegalSection[] = [
  { id: "about-these-terms", title: "About these terms", content: <p>These terms govern use of the Policy Bear LLC website and its quote-request forms. By using this website, you agree to these terms. If you do not agree, please do not use the forms. Our <Link to="/privacy-policy">Privacy Policy</Link> explains how information is handled.</p> },
  { id: "insurance-information", title: "Insurance information", content: <><p>Policy Bear is an insurance agency offering assistance with ACA health, life, and auto insurance. We are not an insurance carrier, the U.S. Government, or the federal health insurance marketplace, and we are not affiliated with or endorsed by those government entities.</p><p>Website content provides general information, not legal, tax, financial, or individualized insurance advice. Availability, eligibility, benefits, exclusions, premiums, and underwriting requirements vary by insurer, plan, state, and applicant. The insurer's issued policy and applicable documents control if they differ from website information.</p></> },
  { id: "quotes-and-coverage", title: "Quotes and coverage", content: <><p>Submitting a form requests help from an agent. It is not an insurance application, an enrollment, a binding quote, or a guarantee of acceptance. Coverage does not begin when you submit a form; it begins only when the insurer confirms coverage and its requirements have been met.</p><p>Our quote assistance is free and does not obligate you to purchase insurance. An insurer may charge premiums and other amounts disclosed in its policy documents. Ask a licensed agent to confirm current plan details before making a decision.</p></> },
  { id: "contact-consent", title: "Contact consent", content: <><p>When you voluntarily check the opt-in box and submit a quote request, you authorize Policy Bear and its licensed agents to contact you by phone calls, SMS text messages, or email at the details you provide about your quote, insurance options, and related insurance services. Calls and texts may use an automatic telephone dialing system or other automated technology, and calls may use an artificial or prerecorded voice, even if your number is on a federal or state Do Not Call list.</p><p>Message frequency varies. Message and data rates may apply. Reply STOP to opt out of texts or HELP for help. Consent is not a condition of purchasing insurance. You may choose not to submit the form and instead call us directly. You may withdraw consent by calling <a href={site.phoneHref}>{site.phoneDisplay}</a> or emailing <a href={`mailto:${site.email}`}>{site.email}</a>. Withdrawal does not affect communications already sent. This form's consent does not authorize unrelated third parties to market to you.</p></> },
  { id: "your-responsibilities", title: "Your responsibilities", content: <p>Provide accurate contact information that belongs to you or that you are authorized to use. Do not impersonate others, submit unlawful or misleading information, introduce malicious software, or interfere with the website. Do not send Social Security numbers, payment-card details, medical records, or other sensitive documents through these general enquiry forms.</p> },
  { id: "website-and-links", title: "Website content and external links", content: <><p>Policy Bear's branding and original website content are protected by applicable intellectual-property laws. You may use this website for your personal insurance research; do not reproduce its branding or content commercially without permission.</p><p>Links to external websites, including social media and service-provider policies, are provided for convenience. Those sites operate under their own terms and privacy policies. Policy Bear does not control their content or practices.</p></> },
  { id: "availability", title: "Availability and limitations", content: <p>We aim to keep information accurate and the website available, but content may change and interruptions or errors can occur. To the extent permitted by law, website information is provided without a guarantee of uninterrupted availability or accuracy. Nothing in these terms limits rights or protections that cannot lawfully be excluded.</p> },
  { id: "updates", title: "Changes and questions", content: <p>We may update these terms as the website or services change. The revised terms will appear on this page with an updated date. Review them before using our forms. Contact Policy Bear using the details below with questions about these terms.</p> },
];

function Page() {
  return <LegalPage title="Terms & Conditions" intro="Clear information about using our website, requesting a quote, and choosing how we contact you." sections={sections} />;
}