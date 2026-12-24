import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, Phone, Twitter, Youtube } from "lucide-react";
import { site } from "@/lib/site";

const socials = [
  { label: "Facebook", href: "https://www.facebook.com/policybearofficial/", icon: Facebook },
  { label: "Instagram", href: "https://www.instagram.com/policybear/", icon: Instagram },
  { label: "X", href: "https://x.com/policybearllc", icon: Twitter },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/policy-bear", icon: Linkedin },
  { label: "YouTube", href: "https://www.youtube.com/@policybear", icon: Youtube },
] as const;

const sealBase =
  "inline-flex h-[52px] w-40 items-center justify-center rounded-lg font-[Arial,Helvetica,sans-serif] leading-none shadow-[0_3px_10px_oklch(0.211_0.077_279/0.16),0_0_0_1px_oklch(0.211_0.077_279/0.1)]";

function Seals() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-5" aria-label="Accreditation and security">
      <li>
        <span role="img" aria-label="BBB Accredited Business" className={`${sealBase} overflow-hidden border-2 border-white bg-[oklch(0.42_0.08_215)] text-white`}>
          <span className="grid h-full content-center justify-items-center gap-0.5 bg-white px-2.5 text-[oklch(0.42_0.08_215)]">
            <svg viewBox="0 0 24 32" className="h-5 w-4" aria-hidden>
              <path d="M12 1c3 3 4 5 1 8-2 2-3 4-1 6-4-1-6-4-4-8 1-2 3-3 4-6Zm-6 17h12l-2 3H8Zm1 5h10l-1.5 3h-7Z" fill="currentColor" />
            </svg>
            <b className="text-[11px]">BBB</b>
          </span>
          <span className="px-2 text-center text-[11px] font-bold tracking-wide">
            ACCREDITED
            <br />
            BUSINESS
          </span>
        </span>
      </li>
      <li>
        <span role="img" aria-label="HITRUST i1 Certified" className={`${sealBase} gap-2.5 border-2 border-[oklch(0.8_0.01_265)] bg-white px-3`}>
          <span className="text-2xl font-extrabold text-[oklch(0.25_0.02_265)]">i1</span>
          <span className="grid justify-items-center border-l border-[oklch(0.8_0.01_265)] pl-2.5">
            <b className="font-serif text-lg tracking-tight text-[oklch(0.45_0.19_25)]">HITRUST</b>
            <small className="text-[8px] font-bold tracking-[0.18em] text-[oklch(0.45_0.19_25)]">CERTIFIED</small>
          </span>
        </span>
      </li>
      <li>
        <span role="img" aria-label="GeoTrust Secured, powered by DigiCert" className="inline-flex flex-col items-center gap-0.5 font-[Arial,Helvetica,sans-serif] leading-none">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[oklch(0.72_0.18_50)] bg-white py-1 pl-1 pr-3 shadow-[0_3px_10px_oklch(0.211_0.077_279/0.16)]">
            <span className="grid size-7 place-items-center rounded-full bg-[oklch(0.72_0.18_50)] text-white">
              <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="grid text-[13px] text-[oklch(0.25_0.02_265)]">
              GeoTrust
              <b className="text-[10px] tracking-wider text-[oklch(0.6_0.18_45)]">SECURED</b>
            </span>
          </span>
          <small className="text-[9px] text-muted-foreground">
            powered by <b className="text-[oklch(0.6_0.15_240)]">digicert</b>
          </small>
        </span>
      </li>
    </ul>
  );
}

const linkClass =
  "inline-flex min-h-11 items-center px-3.5 text-xs font-medium uppercase text-primary hover:underline sm:text-sm";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface text-foreground">
      <div className="container-page flex flex-col items-center gap-5 pb-5 pt-7 text-center">
        <Seals />
        <nav aria-label="Footer" className="grid w-full grid-cols-2 items-center justify-center gap-x-1 sm:flex sm:flex-wrap">
          <Link to="/contact" hash="quote" className={linkClass}>Get a quote</Link>
          <Link to="/health-insurance" className={linkClass}>Health insurance</Link>
          <Link to="/life-insurance" className={linkClass}>Life insurance</Link>
          <Link to="/auto-insurance" className={linkClass}>Auto insurance</Link>
          <Link to="/about" className={linkClass}>About us</Link>
          <Link to="/contact" className={linkClass}>Contact us</Link>
          <Link to="/terms-and-conditions" className={linkClass}>Terms &amp; Conditions</Link>
          <Link to="/privacy-policy" className={linkClass}>Privacy Policy</Link>
        </nav>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-1">
          <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center gap-2 hover:text-primary">
            <Mail className="size-4 text-primary" aria-hidden />
            {site.email}
          </a>
          <a href={site.phoneHref} aria-label={`Call PolicyBear at ${site.phoneDisplay}`} className="inline-flex min-h-11 items-center gap-2 hover:text-primary">
            <Phone className="size-4 text-primary" aria-hidden />
            {site.phoneDisplay}
          </a>
        </div>
        <ul className="flex items-center justify-center gap-4" aria-label="PolicyBear on social media">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`PolicyBear on ${s.label}`}
                className="grid size-11 place-items-center rounded-lg text-primary transition-colors hover:bg-accent active:bg-accent"
              >
                <s.icon className="size-5" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
        <p className="text-sm">© {new Date().getFullYear()} PolicyBear. All rights reserved.</p>
        <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
          Policy Bear is a licensed insurance agency. We are not affiliated with or endorsed by the
          U.S. Government or the federal marketplace. This website provides general information
          about insurance and is not intended as specific insurance advice.
        </p>
      </div>
    </footer>
  );
}
