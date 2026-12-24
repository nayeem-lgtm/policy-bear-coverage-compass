import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

const links = [
  { to: "/health-insurance", label: "Health", full: "Health Insurance" },
  { to: "/life-insurance", label: "Life", full: "Life Insurance" },
  { to: "/auto-insurance", label: "Auto", full: "Auto Insurance" },
  { to: "/about", label: "About", full: "About Us" },
  { to: "/contact", label: "Contact", full: "Contact Us" },
] as const;

/** "Want To Speak Live?" call block used in the header. */
export function HeaderCall() {
  return (
    <a
      href={site.phoneHref}
      aria-label={`Call PolicyBear at ${site.phoneDisplay}`}
      className="group flex flex-col items-end whitespace-nowrap text-right leading-tight"
    >
      <span className="hidden text-xs font-semibold text-foreground sm:block sm:text-sm">
        Want To Speak Live?
      </span>
      <strong className="text-sm font-extrabold tracking-tight text-primary group-hover:underline min-[360px]:text-base sm:text-[1.7rem] sm:leading-8">
        {site.phoneDisplay}
      </strong>
      <span className="mt-0.5 inline-flex items-center gap-1.5 text-[9px] font-medium text-muted-foreground min-[360px]:text-[10px] sm:text-xs">
        <span className="size-1.5 rounded-full bg-leaf ring-4 ring-leaf/20" aria-hidden />
        Licensed Agents Available
      </span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="container-page flex h-[72px] items-center gap-1 min-[360px]:gap-2 sm:h-[94px] sm:gap-4 lg:gap-8">
        <Link to="/" aria-label="PolicyBear home" onClick={() => setOpen(false)} className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Main" className="ml-4 hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-lg px-3.5 py-2 text-[15px] font-semibold text-foreground transition-colors hover:bg-accent hover:text-primary"
              activeProps={{ className: "text-primary bg-accent" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 min-[360px]:gap-2 sm:gap-3">
          <HeaderCall />
          <button
            type="button"
            className="grid size-11 shrink-0 place-items-center rounded-xl border border-border text-foreground transition-colors hover:bg-accent active:bg-accent lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-navigation" aria-label="Mobile" className="menu-enter absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain border-y border-border bg-background shadow-lift lg:hidden">
          <div className="container-page flex flex-col gap-1 py-4">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-base font-semibold text-foreground transition-colors hover:bg-accent active:bg-accent"
                activeProps={{ className: "bg-accent text-primary" }}
              >
                {l.full}
              </Link>
            ))}
            <Link
              to="/contact"
              hash="quote"
              onClick={() => setOpen(false)}
              className="btn-sun mt-2 rounded-xl px-5 py-3.5 text-center text-base font-bold"
            >
              Get my free quote
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
