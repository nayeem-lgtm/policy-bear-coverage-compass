import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo onDark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-primary-foreground/75">
            Health, life and auto insurance made simple, affordable and pressure-free — with a
            licensed advocate on your side.
          </p>
        </div>
        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-wider text-sun">Insurance</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/85">
            <li><Link to="/health-insurance" className="hover:text-sun">ACA Health Insurance</Link></li>
            <li><Link to="/life-insurance" className="hover:text-sun">Life Insurance</Link></li>
            <li><Link to="/auto-insurance" className="hover:text-sun">Auto Insurance</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-wider text-sun">Company</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/85">
            <li><Link to="/about" className="hover:text-sun">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-sun">Contact Us</Link></li>
            <li><Link to="/contact" hash="quote" className="hover:text-sun">Get a Free Quote</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="font-sans text-sm font-bold uppercase tracking-wider text-sun">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/85">
            <li className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden /><a href={site.phoneHref} className="hover:text-sun">{site.phoneDisplay}</a></li>
            <li className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden /><a href={`mailto:${site.email}`} className="hover:text-sun">{site.email}</a></li>
            <li className="flex gap-3"><Clock className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden />{site.hours}</li>
            <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-sun" aria-hidden /><span>{site.addressLines.join(", ")}</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="container-page space-y-3 py-6 text-xs leading-relaxed text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Policy Bear. All rights reserved. Licensed insurance agency.</p>
          <p>
            Policy Bear is a licensed insurance agency. We are not affiliated with or endorsed by
            the U.S. Government or the federal marketplace. This website provides general
            information about insurance and is not intended as specific insurance advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
