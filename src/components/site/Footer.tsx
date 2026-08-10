import { Link } from "@tanstack/react-router";
import { Compass, Facebook, Globe, Instagram, Mail, MapPin, Phone, PhoneCall } from "lucide-react";

import { CONTACT, NAV, waLink } from "@/lib/site";

const logo = "/logo.jpg";

const activities = [
  { label: "Game Drives", to: "/explorer" },
  { label: "River Cruises", to: "/explorer" },
  { label: "Cultural Tours", to: "/explorer" },
  { label: "Lodges & Hotels", to: "/explorer" },
] as const;

const guideTabs = ["Destinations", "Travel Tips", "Itineraries", "FAQs"] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-gradient-to-b from-surface to-background">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logo}
                alt="Travel Africa Agency logo"
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 rounded-xl border border-border object-cover"
              />
              <div>
                <p className="font-display text-xl font-extrabold uppercase">Travel Africa</p>
                <p className="eyebrow text-muted-foreground">Victoria Falls, Zimbabwe</p>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Your gateway to authentic African adventures. We craft unforgettable safari experiences
              while supporting local communities through our Book &amp; Pen program.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:text-primary"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-muted-foreground transition-colors hover:text-primary"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 text-primary">
                <Globe className="h-4 w-4" />
              </span>
              <h3 className="text-base font-bold">Explore</h3>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {NAV.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 text-primary">
                <Compass className="h-4 w-4" />
              </span>
              <h3 className="text-base font-bold">Activities</h3>
            </div>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {activities.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-surface-2 text-primary">
                <MapPin className="h-4 w-4" />
              </span>
              <h3 className="text-base font-bold">Get in Touch</h3>
            </div>
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-primary">
                  <MapPin className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-medium">{CONTACT.city}</span>
                  <span className="block text-muted-foreground">{CONTACT.street}</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-primary">
                  <Phone className="h-4 w-4" />
                </span>
                <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="font-medium hover:text-primary">
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-primary">
                  <Mail className="h-4 w-4" />
                </span>
                <a href={`mailto:${CONTACT.email}`} className="font-medium hover:text-primary">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 rounded-2xl bg-surface-2 p-8 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-base font-bold">Travel Information</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Everything you need for your African adventure
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {guideTabs.map((tab) => (
              <Link
                key={tab}
                to="/destinations"
                className="rounded-xl bg-background px-5 py-3 text-sm font-medium shadow-card transition-colors hover:text-primary"
              >
                {tab}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-6 border-t border-border pt-8 text-sm text-muted-foreground lg:flex-row lg:justify-between">
          <p>
            © {new Date().getFullYear()} Travel Africa Agency <span className="px-2">•</span> All rights
            reserved
          </p>
          <div className="flex items-center gap-6">
            <a
              href={waLink("Hi! I'd like to chat about a trip.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 font-bold text-brand-foreground"
            >
              <PhoneCall className="h-4 w-4" />
              WhatsApp Us
            </a>
            <Link to="/about" className="hover:text-primary">
              About
            </Link>
          </div>
          <p className="text-muted-foreground/70">Based in Victoria Falls</p>
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground/60">Powered by SwutchTab</p>
      </div>
    </footer>
  );
}
