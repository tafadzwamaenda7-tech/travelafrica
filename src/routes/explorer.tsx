import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, MessageCircle, Search, X } from "lucide-react";
import { useMemo, useState } from "react";

import { ExperienceCard } from "@/components/site/ExperienceCard";
import { activities, countries, experiences, img } from "@/data/site";
import { useCurrency } from "@/lib/currency";
import { waLink } from "@/lib/site";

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

  const results = useMemo(() => {
    const q = query.toLowerCase();
    return experiences.filter((e) => {
      const countryOk = country === "all" || e.country === country;
      const activityOk = activity === "all" || e.category === activity;
      const textOk =
        e.title.toLowerCase().includes(q) ||
        (e.destination && e.destination.toLowerCase().includes(q)) ||
        (e.tags && e.tags.some((t) => t.toLowerCase().includes(q)));
      return countryOk && activityOk && textOk;
    });
  }, [query, country, activity]);

  const hasFilters = country !== "all" || activity !== "all" || query !== "";
  const clear = () => {
    setQuery("");
    setCountry("all");
    setActivity("all");
  };

  return (
    <>
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "linear" }}
        >
          <img
            src={img("/488259325_1102040208631578_6954282699859656960_n.jpg")}
            alt="Victoria Falls - Southern Africa Landscape"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/50" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <div className="space-y-5">
            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight"
              >
                <span className="block">Explore</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-sky via-blue-ocean to-blue-deep">
                  Southern Africa
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="text-base md:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed"
              >
                Curated experiences across Zimbabwe, Zambia, Botswana &amp; Namibia.
                <span className="text-blue-400 font-medium"> Expert local guides, authentic encounters.</span>
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-3 justify-center items-center"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a
                  href="#destinations"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl text-sm"
                >
                  Browse Experiences
                  <ArrowRight size={16} />
                </a>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-2.5 border border-white/20 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm text-sm"
                >
                  Learn More
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section id="destinations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 md:p-6"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search destinations, activities, or tags..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
            </div>
            <div className="flex gap-3 items-center">
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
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
                className="px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              >
                <option value="all">All Activities</option>
                {activities.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.name}
                  </option>
                ))}
              </select>
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl p-1">
                <button
                  onClick={() => setCurrency("USD")}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    currency === "USD" ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  $
                </button>
                <button
                  onClick={() => setCurrency("ZWL")}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    currency === "ZWL" ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  ZW$
                </button>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-4 border-t border-gray-100">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  setCountry("all");
                  setActivity("all");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  country === "all" && activity === "all" && !query
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                All
              </button>
              {countries.slice(0, 4).map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCountry(country === c.id ? "all" : c.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    country === c.id ? "bg-blue-600 text-white shadow-sm" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {hasFilters && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={clear}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-500 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all"
                >
                  <X size={12} />
                  Clear
                </motion.button>
              )}
              <span className="text-xs text-gray-400">
                {results.length} results
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex justify-between items-center mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900">Explore Experiences</h2>
        </motion.div>
        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {results.map((item) => (
              <ExperienceCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-gray-50 rounded-xl p-8 max-w-md mx-auto">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                whileHover={{ rotate: 360 }}
              >
                <Search size={48} className="text-gray-400 mx-auto mb-4" />
              </motion.div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No experiences found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your search or filters</p>
              <button onClick={clear} className="text-blue-600 hover:text-blue-700 font-medium">
                Clear all filters
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="relative py-20 text-white overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "linear" }}
        >
          <img
            src={img("/WhatsApp Image 2026-06-01 at 07.27.26 - Copy.jpeg")}
            alt="Premium African photo"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-light">Ready to Experience Africa?</h2>
            <p className="text-white/90 mb-8 text-lg md:text-xl">
              Discover authentic experiences with local guides. Build your perfect Southern Africa adventure.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <button
                  onClick={() =>
                    window.open(
                      "https://wa.me/263771135905?text=Hi%20Mandla%2C%20I%20have%20a%20question%20about%20traveling%20in%20Africa",
                      "_blank"
                    )
                  }
                  className="bg-whatsapp text-white px-8 py-4 rounded-full font-medium hover:opacity-90 transition-all duration-300 shadow-lg flex items-center gap-2"
                >
                  <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                    <MessageCircle size={20} />
                  </motion.div>
                  <span>Get Quote on WhatsApp</span>
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
