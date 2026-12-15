import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";

/** Shared disclosure; legal pages open separately so quote details stay in place. */
export function ConsentCopy() {
  const linkClass = "font-semibold text-primary underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
  return (
    <span className="block text-sm leading-relaxed text-foreground">
      <span className="block font-semibold">Yes, I agree to be contacted about my insurance quote.</span>
      <span className="mt-2 block text-xs leading-relaxed text-muted-foreground">
        By checking this box and submitting, I authorize Policy Bear and its licensed agents to contact me
        by phone calls, SMS text messages, or email at the number and address I provided about my quote,
        coverage options, and related insurance services. Calls and texts may use an automatic telephone
        dialing system or other automated technology, and calls may use an artificial or prerecorded voice,
        even if my number is on a federal or state Do Not Call list. I agree to the{" "}
        <Link to="/terms-and-conditions" target="_blank" rel="noopener noreferrer" className={linkClass}>Terms &amp; Conditions</Link>
        {" "}and acknowledge the{" "}
        <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer" className={linkClass}>Privacy Policy</Link>.
        {" "}These links open in a new tab.
      </span>
      <span className="mt-2 block text-xs leading-relaxed text-muted-foreground">
        Consent is not a condition of purchasing insurance. I can withdraw it at any time by calling
        {" "}{site.phoneDisplay} or emailing {site.email}. If I prefer not to submit this form, I can call
        Policy Bear directly for help. Message frequency varies. Message and data rates may apply.
        Reply STOP to opt out of texts or HELP for help.
      </span>
    </span>
  );
}