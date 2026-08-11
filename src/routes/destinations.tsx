import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock,
  CreditCard,
  FileText,
  Globe,
  ShieldCheck,
  Stamp,
} from "lucide-react";

import { countryCards, img, itineraries, travelInfo } from "@/data/site";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Southern Africa Destinations - Travel Guide & Itineraries" },
      {
        name: "description",
        content:
          "Discover Southern Africa's top destinations with expert travel guides. Zimbabwe, Zambia, Botswana, Namibia, South Africa - safari tips, itineraries, and local insights.",
      },
      {
        name: "keywords",
        content:
          "Southern Africa destinations, travel guide, Zimbabwe travel, Zambia tourism, Botswana safaris, Namibia adventures, South Africa tours, Victoria Falls, Hwange, Mana Pools, Chobe, Okavango Delta",
      },
      { property: "og:url", content: "https://www.travelafrica.co.zw/destinations" },
    ],
  }),
  component: TravelGuide,
});

const infoIcons: Record<string, typeof FileText> = {
  visas: FileText,
  currency: CreditCard,
  health: ShieldCheck,
  bestTime: CalendarDays,
};

const factRows = [
  { icon: Globe, label: "Capital:" },
  { icon: CreditCard, label: "Currency:" },
  { icon: Clock, label: "Best time:" },
  { icon: Stamp, label: "Visa:" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function TravelGuide() {
  return (
    <div>
      <section className="relative flex min-h-[56vh] items-center justify-center overflow-hidden bg-slate-900">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 16, ease: "easeOut" }}
        >
          <img
            src={img("/WhatsApp Image 2026-06-01 at 07.28.46.jpeg")}
            alt="Southern Africa Landscape"
            className="h-full w-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 hero-overlay" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 px-4 pb-16 pt-28 sm:px-6 lg:px-8"
        >
          <div className="section flex flex-col items-center text-center">
            <span className="chip border border-white/25 bg-white/10 text-white/90 backdrop-blur-sm">
              <Globe size={13} />
              Zimbabwe · Zambia · Botswana · Namibia
            </span>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Southern Africa{" "}
              <span className="bg-gradient-to-r from-blue-sky via-blue-ocean to-blue-light bg-clip-text text-transparent">
                Travel Guide
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
              Essential travel information for Zimbabwe, Zambia, Botswana &amp; Namibia. Visas,
              currency, health tips, and curated itineraries.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#destinations" className="btn-primary">
                Explore Destinations
                <ArrowUpRight size={16} />
              </a>
              <a href="#itineraries" className="btn-light">
                View Itineraries
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="destinations" className="py-20">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="eyebrow text-blue-deep">Before You Go</span>
            <h2 className="section-title mt-3">Essential Travel Information</h2>
            <p className="section-lead">
              Everything you need to know for a smooth Southern Africa journey.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(travelInfo).map(([key, info], i) => {
              const Icon = infoIcons[key] ?? FileText;
              return (
                <motion.div
                  key={key}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="card card-hover"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-bg text-blue-deep">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900">{info.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {info.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2 text-sm text-slate-600">
                        <Check size={14} className="mt-0.5 shrink-0 text-blue-ocean" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="eyebrow text-blue-deep">Quick Facts</span>
            <h2 className="section-title mt-3">Country Information</h2>
            <p className="section-lead">Quick facts for planning your journey.</p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {countryCards.map((c, i) => (
              <motion.div
                key={c.name}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="card card-hover"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-sm font-bold text-slate-700">
                    {c.code}
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-900">{c.name}</h3>
                </div>
                <div className="mt-5 space-y-2.5 text-sm">
                  {factRows.map((row, j) => {
                    const Icon = row.icon;
                    const value = [c.capital, c.currency, c.bestMonths, c.visa][j];
                    return (
                      <div key={row.label} className="flex items-center gap-2">
                        <Icon size={14} className="shrink-0 text-slate-400" />
                        <span className="text-slate-600">{row.label}</span>
                        <span className="font-medium text-slate-900">{value}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="mb-2 text-xs font-medium text-slate-500">Popular destinations</p>
                  <div className="flex flex-wrap gap-1.5">
                    {c.popularDestinations.slice(0, 3).map((d) => (
                      <span key={d} className="chip">
                        {d}
                      </span>
                    ))}
                    {c.popularDestinations.length > 3 && (
                      <span className="text-xs text-slate-400">
                        +{c.popularDestinations.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="itineraries" className="py-20">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="eyebrow text-blue-deep">Trip Ideas</span>
            <h2 className="section-title mt-3">Sample Itineraries</h2>
            <p className="section-lead">Route ideas for your Southern Africa adventure.</p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {itineraries.map((it, i) => (
              <motion.div
                key={it.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={img(it.image)}
                    alt={it.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                  <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-slate-900 backdrop-blur-sm">
                    <Clock size={12} />
                    {it.days}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-deep">
                    {it.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    <span className="font-semibold text-slate-900">Route:</span> {it.route}
                  </p>
                  <div className="mt-4 space-y-1.5">
                    {it.highlights.slice(0, 3).map((h) => (
                      <div key={h} className="flex items-center gap-2 text-sm text-slate-600">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-ocean" />
                        {h}
                      </div>
                    ))}
                  </div>
                  <Link
                    to="/explorer"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-deep transition-colors hover:text-blue-ocean"
                  >
                    View similar experiences
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 md:py-24">
        <div className="absolute inset-0">
          <img
            src={img("/668493008_1445659880936274_5546091012089748380_n.jpg")}
            alt="Southern Africa Exploration"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-950/50 to-blue-deep/60" />
        </div>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center"
        >
          <div className="section flex flex-col items-center">
            <h2 className="max-w-2xl font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              Ready to Explore Southern Africa?
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-blue-100">
              Browse our curated experiences and start planning your adventure today.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/explorer" className="btn-light">
                Browse Experiences
                <ArrowUpRight size={16} />
              </Link>
              <Link to="/about" className="btn-whatsapp">
                Learn More
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
