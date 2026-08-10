import { Link } from "@tanstack/react-router";
import { MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";

import { NAV, waLink } from "@/lib/site";
import logo from "@/assets/logo.png";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Travel Africa Agency logo"
            width={44}
            height={44}
            className="h-11 w-11 rounded-xl border border-border object-cover"
          />
          <span className="font-display text-lg font-extrabold uppercase tracking-tight sm:text-xl">
            Travel Africa
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{
                className:
                  "rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:text-primary-foreground",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={waLink("Hi! I'd like a quote for a Southern Africa trip.")}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-brand-foreground shadow-card transition-transform hover:scale-[1.02] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Quote
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border text-foreground lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground"
                activeProps={{ className: "rounded-lg bg-muted px-3 py-3 text-sm font-semibold text-foreground" }}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={waLink("Hi! I'd like a quote for a Southern Africa trip.")}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-bold text-brand-foreground"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
