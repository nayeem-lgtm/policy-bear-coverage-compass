import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site";

/** Shared disclosure, kept short; legal pages open separately so quote details stay in place. */
export function ConsentCopy() {
  const linkClass =
    "font-semibold text-primary underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
  return (
    <span className="block text-[11px] leading-snug text-muted-foreground">
      <span className="block text-xs font-semibold text-foreground">
        Yes, I agree to be contacted about my insurance quote.
      </span>
      <span className="mt-1 block">
        I authorize Policy Bear and its licensed agents to contact me by phone, text, or email about my
        quote, using automated dialing or prerecorded voices, even if I'm on a Do Not Call list. I agree to
        the{" "}
        <Link
          to="/terms-and-conditions"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Terms &amp; Conditions
        </Link>
        {" "}and{" "}
        <Link
          to="/privacy-policy"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Privacy Policy
        </Link>
        .
      </span>
      <span className="mt-1 block">
        Consent isn't required to buy insurance and can be withdrawn anytime by calling {site.phoneDisplay}.
        Msg &amp; data rates may apply. Reply STOP to opt out.
      </span>
    </span>
  );
}
