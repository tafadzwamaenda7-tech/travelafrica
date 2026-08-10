import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  CalendarDays,
  CloudSun,
  CreditCard,
  Landmark,
  Luggage,
  Plane,
  Shield,
  Stamp,
  Syringe,
} from "lucide-react";
import { useState } from "react";

import { waLink } from "@/lib/site";

export const Route = createFileRoute("/travel-guide")({
  head: () => ({
    meta: [
      { title: "Travel Guide — Visas, Seasons & Packing | Travel Africa" },
      {
        name: "description",
        content:
          "Practical Southern Africa travel advice: visas and KAZA UniVisa, best seasons, health, money, packing lists and sample itineraries from local guides.",
      },
      { property: "og:title", content: "Southern Africa Travel Guide" },
      {
        property: "og:description",
        content: "Visas, seasons, health, money and packing advice for Zimbabwe, Zambia, Botswana and Namibia.",
      },
    ],
  }),
  component: TravelGuide,
});

const tabs = ["Destinations", "Travel Tips", "Itineraries", "FAQs"] as const;
type Tab = (typeof tabs)[number];

const destinationGuides = [
  {
    name: "Zimbabwe",
    icon: Landmark,
    blurb:
      "Victoria Falls, Hwange, Mana Pools and Gonarezhou. The heart of our operation and the easiest place to start.",
    facts: ["Currency: USD widely accepted", "Visa on arrival for most nationalities", "Best: May–October"],
  },
  {
    name: "Zambia",
    icon: CloudSun,
    blurb:
      "Livingstone, Devil's Pool and the Lower Zambezi. Walking safaris here are among the finest in Africa.",
    facts: ["Currency: Kwacha (USD accepted)", "KAZA UniVisa available", "Best: June–October"],
  },
  {
    name: "Botswana",
    icon: Plane,
    blurb:
      "Chobe's elephants and the Okavango Delta's waterways. Easy day trips from Victoria Falls via Kazungula.",
    facts: ["Currency: Pula", "Visa-free for many passports", "Best: July–October"],
  },
  {
    name: "Namibia",
    icon: Luggage,
    blurb:
      "Sossusvlei's dunes, Etosha's waterholes and the Skeleton Coast. Best combined with a self-drive 4x4.",
    facts: ["Currency: Namibian Dollar", "Great self-drive roads", "Best: April–October"],
  },
];

const tips = [
  {
    icon: Stamp,
    title: "Visas & Borders",
    body: "The KAZA UniVisa ($50) covers Zimbabwe and Zambia and allows day trips to Botswana via Kazungula. We handle border paperwork on all cross-border tours.",
  },
  {
    icon: CalendarDays,
    title: "Best Time to Travel",
    body: "Dry season (May–October) is best for game viewing. The Falls are at peak flow February–May. December–March brings green landscapes and fewer crowds.",
  },
  {
    icon: Syringe,
    title: "Health",
    body: "Malaria prophylaxis is recommended for Zambezi valley and delta regions. Yellow fever certificates are only needed if arriving from an endemic country.",
  },
  {
    icon: CreditCard,
    title: "Money",
    body: "Carry clean USD notes in small denominations. Cards work in Victoria Falls hotels but rarely in rural areas. We accept bank transfer, cash or mobile money.",
  },
  {
    icon: Luggage,
    title: "Packing",
    body: "Neutral layers, closed shoes, wide-brim hat, binoculars, 30+ sunscreen and a waterproof for the Falls rainforest. Light-aircraft transfers cap luggage at 15kg soft bags.",
  },
  {
    icon: Shield,
    title: "Safety",
    body: "Southern Africa's tourist corridors are safe and welcoming. Our guides are licensed, our vehicles fully insured, and every guest has a 24/7 WhatsApp line to us.",
  },
];

const itineraries = [
  {
    days: "3 Days",
    title: "Victoria Falls Essentials",
    stops: ["Falls rainforest tour", "Zambezi sunset cruise", "Village & school visit"],
    from: 320,
  },
  {
    days: "5 Days",
    title: "Falls, Chobe & Hwange",
    stops: ["Victoria Falls", "Chobe day trip", "Hwange elephant safari", "Sunset cruise"],
    from: 690,
  },
  {
    days: "8 Days",
    title: "Zambezi Grand Circuit",
    stops: ["Victoria Falls", "Livingstone Island", "Lower Zambezi canoe", "Mana Pools walking safari"],
    from: 1480,
  },
  {
    days: "12 Days",
    title: "Four Countries Overland",
    stops: ["Zimbabwe", "Zambia", "Botswana", "Namibia"],
    from: 2450,
  },
];

const faqs = [
  {
    q: "How do I book?",
    a: "Message us on WhatsApp with your dates, group size and interests. We reply with an itinerary and price, then confirm with a deposit.",
  },
  {
    q: "Is a deposit required?",
    a: "A 30% deposit secures your dates. The balance is due on arrival, in cash or by transfer.",
  },
  {
    q: "Can you arrange airport transfers?",
    a: "Yes — we meet every guest at Victoria Falls (VFA), Livingstone (LVI) or Kasane airports.",
  },
  {
    q: "Are your tours family friendly?",
    a: "Most are. Walking safaris have a minimum age of 12; game drives, cruises and cultural tours welcome all ages.",
  },
  {
    q: "What if the weather turns?",
    a: "Game drives and cruises run in light rain. If an activity is cancelled for safety, we reschedule or refund in full.",
  },
];

function TravelGuide() {
  const [tab, setTab] = useState<Tab>("Destinations");

  return (
    <>
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <p className="eyebrow text-primary">Travel Guide</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold sm:text-5xl">
            Everything you need for your African adventure
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Fifteen years of guiding distilled into the practical answers our guests ask most —
            visas, seasons, health, money and what to pack.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {tabs.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={
                  t === tab
                    ? "rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                    : "rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                }
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {tab === "Destinations" && (
          <div className="grid gap-6 md:grid-cols-2">
            {destinationGuides.map((d) => (
              <article key={d.name} className="rounded-2xl border border-border bg-card p-8 shadow-card">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface-2 text-primary">
                  <d.icon className="h-5 w-5" />
                </span>
                <h2 className="mt-5 font-display text-xl font-bold">{d.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d.blurb}</p>
                <ul className="mt-5 space-y-2">
                  {d.facts.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <BadgeCheck className="h-4 w-4 shrink-0 text-brand" />
                      {f}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        {tab === "Travel Tips" && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tips.map((t) => (
              <article key={t.title} className="rounded-2xl border border-border bg-card p-8 shadow-card">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface-2 text-primary">
                  <t.icon className="h-5 w-5" />
                </span>
                <h2 className="mt-5 font-display text-lg font-bold">{t.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{t.body}</p>
              </article>
            ))}
          </div>
        )}

        {tab === "Itineraries" && (
          <div className="grid gap-6 md:grid-cols-2">
            {itineraries.map((it) => (
              <article key={it.title} className="rounded-2xl border border-border bg-card p-8 shadow-card">
                <p className="eyebrow text-brand">{it.days}</p>
                <h2 className="mt-3 font-display text-xl font-bold">{it.title}</h2>
                <ul className="mt-5 space-y-2">
                  {it.stops.map((s) => (
                    <li key={s} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                  <p className="font-display text-2xl font-extrabold">
                    ${it.from}
                    <span className="text-sm font-medium text-muted-foreground">/person</span>
                  </p>
                  <a
                    href={waLink(`I'm interested in the ${it.title} itinerary (${it.days}).`)}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground"
                  >
                    Enquire
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === "FAQs" && (
          <div className="mx-auto max-w-3xl divide-y divide-border rounded-2xl border border-border bg-card px-8 shadow-card">
            {faqs.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="cursor-pointer list-none font-display text-base font-bold marker:hidden">
                  {f.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        )}

        <div className="mt-16 rounded-3xl bg-surface-2 p-10 text-center">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Still have a question?</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
            Our team in Victoria Falls answers WhatsApp messages personally, usually within minutes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={waLink("Hi! I have a question about travelling in Southern Africa.")}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-brand px-8 py-4 text-sm font-bold text-brand-foreground"
            >
              Ask on WhatsApp
            </a>
            <Link
              to="/explorer"
              className="rounded-full border border-border bg-background px-8 py-4 text-sm font-bold"
            >
              Browse experiences
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
