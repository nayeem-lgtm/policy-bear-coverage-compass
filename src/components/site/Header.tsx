import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

const links = [
  { to: "/health-insurance", label: "Health" },
  { to: "/life-insurance", label: "Life" },
  { to: "/auto-insurance", label: "Auto" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="container-page flex h-18 items-center justify-between gap-4 py-3">
        <Link to="/" aria-label="Policy Bear home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-accent"
              activeProps={{ className: "bg-accent" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={site.phoneHref}
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-primary hover:bg-accent md:inline-flex"
          >
            <Phone className="size-4" aria-hidden />
            {site.phoneDisplay}
          </a>
          <Link
            to="/contact"
            hash="quote"
            className="hidden rounded-full bg-leaf px-5 py-2.5 text-sm font-bold text-leaf-foreground shadow-soft transition-transform hover:-translate-y-0.5 sm:inline-flex"
          >
            Get a Free Quote
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-primary hover:bg-accent lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav aria-label="Mobile" className="border-t border-border bg-background lg:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold text-primary hover:bg-accent"
              >
                {l.label} {l.to.endsWith("insurance") ? "Insurance" : ""}
              </Link>
            ))}
            <Link
              to="/contact"
              hash="quote"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-leaf px-5 py-3 text-center text-base font-bold text-leaf-foreground"
            >
              Get a Free Quote
            </Link>
            <a href={site.phoneHref} className="px-4 py-3 text-center text-sm font-semibold text-primary">
              Or call {site.phoneDisplay}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
