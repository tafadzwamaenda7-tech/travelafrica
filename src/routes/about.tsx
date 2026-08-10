import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Heart, Leaf, Mail, MapPin, MessageCircle, Phone, Users } from "lucide-react";

import { CONTACT, waLink } from "@/lib/site";
import heroAbout from "@/assets/hero-about.jpg";
import founder from "@/assets/founder.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Travel Africa Agency — Local Guides in Victoria Falls" },
      {
        name: "description",
        content:
          "Founded by Mandla Candy Clive with 15+ years in Zimbabwean tourism, Travel Africa Agency puts community first on every safari it plans.",
      },
      { property: "og:title", content: "About Travel Africa Agency" },
      {
        property: "og:description",
        content: "Our story, our team and the community-first values behind every trip we plan.",
      },
    ],
  }),
  component: About;
});

const values = [
  {
    icon: Heart,
    title: "Community First",
    body: "We hire locally, buy locally and give back through Book & Pen. Tourism only works when the village benefits.",
  },
  {
    icon: Leaf,
    title: "Low-Impact Travel",
    body: "Small groups, licensed guides, no off-track driving and partner lodges with real conservation credentials.",
  },
  {
    icon: Award,
    title: "Guide-Led Quality",
    body: "Every itinerary is built by a guide who has walked it, not by an office that has only read about it.",
  },
  {
    icon: Users,
    title: "Every Traveler",
    body: "International visitors, Zimbabweans at home, diaspora families, schools, weddings and corporate groups.",
  },
];

const timeline = [
  { year: "2009", text: "Mandla starts guiding in Hwange and Victoria Falls." },
  { year: "2018", text: "Leads cross-border safaris into Zambia, Botswana and Namibia." },
  { year: "2023", text: "Travel Africa Agency opens its doors in Victoria Falls." },
  { year: "2024", text: "Book & Pen launches with its first three partner schools." },
  { year: "2026", text: "15,000+ travelers hosted across four countries." },
];

function About() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroAbout}
          alt="Safari guide pointing out wildlife to guests at sunset"
          width={1920}
          height={900}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <p className="eyebrow text-primary-foreground/85">About Us</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold text-primary-foreground sm:text-5xl">
            Locally owned, community first
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
            We are a Victoria Falls agency run by guides — people who grew up beside the Zambezi and
            still get excited every time the spray rises.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[420px_1fr]">
          <img
            src={founder}
            alt="Mandla Candy Clive, founder of Travel Africa Agency"
            width={840}
            height={1050}
            loading="lazy"
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-lift"
          />
          <div>
            <p className="eyebrow text-primary">Our Story</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Founded by a guide, not a call centre
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              <p>
                Mandla Candy Clive spent more than fifteen years guiding in Hwange, Mana Pools and
                along the Zambezi before starting Travel Africa Agency in 2023. He kept meeting
                travelers who had paid a fortune abroad for a trip that gave almost nothing back to
                the communities they photographed.
              </p>
              <p>
                So we built the opposite: honest pricing, local guides on every departure, and a
                school-supplies programme funded by every single booking. When you message us on
                WhatsApp, you are talking to the same people who will meet you at the airport.
              </p>
            </div>
            <div className="mt-8 rounded-2xl border border-border bg-card p-6 shadow-card">
              <p className="font-display text-lg font-bold">Mandla Candy Clive</p>
              <p className="mt-1 text-sm text-muted-foreground">Founder &amp; Lead Guide</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-brand">What we stand for</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Our values</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <article key={v.title} className="rounded-2xl border border-border bg-card p-7 shadow-card">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface-2 text-primary">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="eyebrow text-primary">Milestones</p>
        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">How we got here</h2>
        <ol className="mt-10 space-y-6 border-l border-border pl-8">
          {timeline.map((t) => (
            <li key={t.year} className="relative">
              <span className="absolute -left-[2.15rem] top-1.5 h-3 w-3 rounded-full bg-primary" />
              <p className="font-display text-lg font-bold">{t.year}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-surface-2 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-extrabold sm:text-4xl">Come and see us</h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Our office is a short walk from the Victoria Falls town centre. Drop in for coffee, or
                just message us — we plan most trips entirely over WhatsApp.
              </p>
              <ul className="mt-8 space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  {CONTACT.street}, {CONTACT.city}
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}>{CONTACT.phone}</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                </li>
              </ul>
            </div>
            <div className="rounded-3xl bg-background p-10 shadow-lift">
              <h3 className="font-display text-xl font-bold">Start planning</h3>
              <p className="mt-3 text-sm text-muted-foreground">
                Send your dates and group size and we'll reply with a tailored itinerary.
              </p>
              <a
                href={waLink("Hi Travel Africa! I'd like to plan a trip.")}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 text-sm font-bold text-brand-foreground"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <Link
                to="/explorer"
                className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-border px-8 py-4 text-sm font-bold"
              >
                Browse experiences
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
