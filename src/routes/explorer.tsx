import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, MessageCircle, Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";

import { ExperienceCard } from "@/components/site/ExperienceCard";
import { activities, countries, experiences, img } from "@/data/site";
import { useCurrency } from "@/lib/currency";
import { waLink } from "@/lib/site";

const explorerIds = new Set([
  "pure-africa-dinner-cruise",
  "luxury-zambezi-sunset-cruise",
  "private-sunset-cruise-kalunda",
  "victoria-falls-bridge-zip-line",
  "victoria-falls-jetboat-adventure",
  "victoria-falls-bridge-bungee-jump",
  "livingstone-zambezi-quarter-day-rafting",
  "victoria-falls-theatre-simunye",
  "victoria-falls-flight-of-angels-helicopter",
  "victoria-falls-zipline-with-transfers",
  "victoria-falls-dinner-cruise-zambezi",
  "victoria-falls-chobe-national-park-day-trip",
  "zimbabwe-zambia-guided-tour-falls-both-sides",
  "from-victoria-falls-livingstone-island-devils-pool",
  "riversong-sunset-luxury-zambezi-cruise",
  "riversong-early-morning-birdwatching-cruise",
  "victoria-falls-sunset-cruise-two-shearwater-activities",
  "victoria-falls-boma-dinner-drum-show",
  "flight-of-angels",
  "zambezi-spectacular",
]);

const explorerExperiences = experiences.filter((e) => explorerIds.has(e.id));

export const Route = createFileRoute("/explorer")({
  head: () => ({
    meta: [
      { title: "Explore Southern Africa - Safari Tours & Adventures" },
      {
        name: "description",
        content:
          "Browse curated safari experiences across Zimbabwe, Zambia, Botswana & Namibia. Expert-guided tours, Victoria Falls experiences, wildlife safaris, and cultural adventures.",
      },
      {
        name: "keywords",
        content:
          "Southern Africa tours, safari experiences, Zimbabwe safaris, Zambia tours, Botswana wildlife, Namibia adventures, Victoria Falls, Hwange, Mana Pools, Chobe",
      },
      { property: "og:url", content: "https://www.travelafrica.co.zw/explorer" },
    ],
  }),
  component: Explorer,
});

function Explorer() {
  const { currency, setCurrency } = useCurrency();
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("all");
  const [activity, setActivity] = useState("all");
  const [type, setType] = useState("all");

  const results = useMemo(() => {
    const q = query.toLowerCase();
    const filtered = explorerExperiences.filter((e) => {
      const countryOk = country === "all" || e.country === country || (e.countries?.includes(country) ?? false);
      const activityOk = activity === "all" || e.category === activity;
      const typeOk = type === "all" || (type === "package" ? e.kind === "package" : e.kind !== "package");
      const textOk =
        e.title.toLowerCase().includes(q) ||
        (e.destination && e.destination.toLowerCase().includes(q)) ||
        (e.tags && e.tags.some((t) => t.toLowerCase().includes(q)));
      return countryOk && activityOk && typeOk && textOk;
    });
    if (query === "" && country === "all" && activity === "all" && type === "all") {
      return [...filtered].sort((a, b) => Number(b.kind === "package") - Number(a.kind === "package"));
    }
    return filtered;
  }, [query, country, activity, type]);

  const hasFilters = country !== "all" || activity !== "all" || type !== "all" || query !== "";
  const clear = () => {
    setQuery("");
    setCountry("all");
    setActivity("all");
    setType("all");
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <>
      <section className="relative flex min-h-[52vh] items-center justify-center overflow-hidden bg-slate-900">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 14, ease: "easeOut" }}
        >
          <img
            src={img("/488259325_1102040208631578_6954282699859656960_n.jpg")}
            alt="Victoria Falls - Southern Africa Landscape"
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
            <h1 className="max-w-3xl font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Explore{" "}
              <span className="bg-gradient-to-r from-blue-sky via-blue-ocean to-blue-light bg-clip-text text-transparent">
                Southern Africa
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
              Curated experiences across Zimbabwe, Zambia, Botswana &amp; Namibia. Expert local
              guides, authentic encounters.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#destinations" className="btn-primary">
                Browse Experiences
                <ArrowRight size={16} />
              </a>
              <Link to="/about" className="btn-light">
                Learn More
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="destinations" className="relative z-10 -mt-10 pb-4">
        <div className="section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-slate-900/5 md:p-6"
          >
            <div className="flex flex-col gap-4 lg:flex-row">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search destinations, activities, or tags..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="field !pl-11"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="field"
                  aria-label="Filter by country"
                >
                  <option value="all">All Countries</option>
                  {countries.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="field"
                  aria-label="Filter by activity"
                >
                  <option value="all">All Activities</option>
                  {activities.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="field"
                  aria-label="Filter by type"
                >
                  <option value="all">All Types</option>
                  <option value="experience">Experiences</option>
                  <option value="package">Packages</option>
                </select>
                <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1">
                  <button
                    onClick={() => setCurrency("USD")}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
                      currency === "USD" ? "bg-white text-blue-deep shadow-sm" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    $
                  </button>
                  <button
                    onClick={() => setCurrency("ZWL")}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition-all ${
                      currency === "ZWL" ? "bg-white text-blue-deep shadow-sm" : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    ZW$
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  <SlidersHorizontal size={13} />
                  Quick filter
                </span>
                {countries.slice(0, 4).map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setCountry(country === c.id ? "all" : c.id)}
                    className={`chip ${
                      country === c.id ? "bg-blue-deep text-white hover:bg-blue-deep" : ""
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                {hasFilters && (
                  <button
                    onClick={clear}
                    className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    <X size={13} />
                    Clear filters
                  </button>
                )}
                <span className="text-sm text-slate-500">
                  <span className="font-semibold text-slate-900">{results.length}</span> experiences
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-16 pt-10">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-8 flex items-end justify-between gap-4"
          >
            <div>
              <span className="eyebrow text-blue-deep">All Adventures</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
                Choose Your Experience
              </h2>
            </div>
            <p className="hidden text-sm text-slate-500 md:block">
              Every journey is guided by certified local experts
            </p>
          </motion.div>

          {results.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  transition={{ delay: Math.min(i * 0.06, 0.4), duration: 0.5 }}
                  className="h-full"
                >
                  <ExperienceCard item={item} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-200 py-20 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <Search size={28} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-slate-900">No experiences found</h3>
              <p className="mt-2 text-slate-500">Try adjusting your search or filters.</p>
              <button onClick={clear} className="btn-secondary mt-6">
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden py-20 md:py-24">
        <div className="absolute inset-0">
          <img
            src={img("/WhatsApp Image 2026-06-01 at 07.27.26 - Copy.jpeg")}
            alt="Premium African photo"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/50 to-slate-950/60" />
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
              Ready to Experience Africa?
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">
              Discover authentic experiences with local guides. Build your perfect Southern Africa
              adventure.
            </p>
            <a
              href={waLink("Hi Mandla, I have a question about traveling in Africa.")}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp mt-8 !px-8 !py-3.5 !text-base"
            >
              <MessageCircle size={18} />
              Get Quote on WhatsApp
            </a>
          </div>
        </motion.div>
      </section>
    </>
  );
}
