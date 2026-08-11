import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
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

function TravelGuide() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <motion.section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden" style={{ y }}>
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "linear" }}
        >
          <img
            src={img("/WhatsApp Image 2026-06-01 at 07.28.46.jpeg")}
            alt="Southern Africa Landscape"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{ opacity }}
          className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <div className="space-y-8">
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight"
              >
                <span className="block">Southern Africa</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-sky via-blue-ocean to-blue-deep">
                  Travel Guide
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed"
              >
                Essential travel information for Zimbabwe, Zambia, Botswana &amp; Namibia.
                <span className="text-blue-400 font-medium"> Visas, currency, health tips, and curated itineraries.</span>
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.div initial={{ scale: 0.8 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a
                  href="#destinations"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Explore Destinations
                  <motion.span initial={{ x: 0 }} whileHover={{ x: 2 }} transition={{ duration: 0.2 }}>
                    <ArrowUpRight size={18} />
                  </motion.span>
                </a>
              </motion.div>
              <motion.div initial={{ scale: 0.8 }} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <a
                  href="#itineraries"
                  className="inline-flex items-center gap-2 px-8 py-3 border border-white/20 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  View Itineraries
                </a>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </motion.section>

      <motion.section
        id="destinations"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.4 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Essential Travel Information</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Everything you need to know for a smooth Southern Africa journey
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(travelInfo).map(([key, info], i) => {
              const Icon = infoIcons[key] ?? FileText;
              return (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, scale: 0.9, y: 30 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="space-y-4">
                    <motion.div
                      className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 group-hover:bg-blue-200 transition-colors duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon size={20} />
                    </motion.div>
                    <h3 className="text-lg font-semibold text-gray-900">{info.title}</h3>
                    <ul className="text-gray-600 space-y-2">
                      {info.tips.map((tip, j) => (
                        <motion.li
                          key={tip}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ delay: 1 + j * 0.1, duration: 0.4 }}
                          className="flex items-start gap-2 text-sm"
                        >
                          <motion.span
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ delay: 1.2 + j * 0.1, duration: 0.3 }}
                          >
                            <Check size={14} className="text-blue-ocean mt-0.5 flex-shrink-0" />
                          </motion.span>
                          <span>{tip}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.4 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Country Information</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Quick facts for planning your journey</p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {countryCards.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, scale: 1.03 }}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className="space-y-4">
                  <motion.div
                    className="flex items-center gap-3"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gray-200 transition-colors duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <span className="text-sm font-bold text-gray-700">{c.code}</span>
                    </motion.div>
                    <h3 className="text-lg font-semibold text-gray-900">{c.name}</h3>
                  </motion.div>
                  <div className="space-y-2 text-sm">
                    {factRows.map((row, j) => {
                      const Icon = row.icon;
                      const value = [c.capital, c.currency, c.bestMonths, c.visa][j];
                      return (
                        <motion.div
                          key={row.label}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ delay: 1 + i * 0.1 + j * 0.05, duration: 0.4 }}
                          className="flex items-center gap-2"
                        >
                          <Icon size={14} className="text-gray-400" />
                          <span className="text-gray-600">{row.label}</span>
                          <span className="font-medium text-gray-900">{value}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: 1.4 + i * 0.1, duration: 0.4 }}
                    className="pt-3 border-t border-gray-100"
                  >
                    <p className="text-xs text-gray-500 mb-2">Popular destinations:</p>
                    <div className="flex flex-wrap gap-1">
                      {c.popularDestinations.slice(0, 3).map((d, j) => (
                        <motion.span
                          key={d}
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ delay: 1.6 + i * 0.1 + j * 0.05, duration: 0.3 }}
                          className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded-full hover:bg-gray-200 transition-colors duration-300 cursor-pointer"
                        >
                          {d}
                        </motion.span>
                      ))}
                      {c.popularDestinations.length > 3 && (
                        <span className="text-xs text-gray-500">+{c.popularDestinations.length - 3}</span>
                      )}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        id="itineraries"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="py-20 bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.4 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Sample Itineraries</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Route ideas for your Southern Africa adventure
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {itineraries.map((it, i) => (
              <motion.div
                key={it.id}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: 0.8 + i * 0.1, duration: 0.6 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer group"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <motion.img
                    src={img(it.image)}
                    alt={it.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7 }}
                  />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                  />
                </div>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: 1 + i * 0.1, duration: 0.4 }}
                  className="p-6 space-y-4"
                >
                  <motion.div
                    className="flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.span whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                      <Clock size={16} className="text-blue-600" />
                    </motion.span>
                    <span className="text-sm font-medium text-blue-600">{it.days}</span>
                  </motion.div>
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                    {it.title}
                  </h3>
                  <motion.p
                    className="text-sm text-gray-600"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span className="font-medium">Route:</span> {it.route}
                  </motion.p>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-900">Highlights:</p>
                    <div className="space-y-1">
                      {it.highlights.slice(0, 3).map((h, j) => (
                        <motion.div
                          key={h}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ delay: 1.2 + i * 0.1 + j * 0.05, duration: 0.4 }}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <motion.span
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ delay: 1.4 + i * 0.1 + j * 0.05, duration: 0.3 }}
                            className="w-1.5 h-1.5 bg-blue-500 rounded-full"
                          />
                          <span>{h}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ delay: 1.6 + i * 0.1, duration: 0.4 }}
                  >
                    <Link
                      to="/explorer"
                      className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors group/link"
                    >
                      <span className="group-hover/link:translate-x-1 transition-transform duration-300">
                        View similar experiences
                      </span>
                      <motion.span initial={{ x: 0 }} whileHover={{ x: 2 }} transition={{ duration: 0.2 }}>
                        <ArrowUpRight size={14} />
                      </motion.span>
                    </Link>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="relative py-20 text-white overflow-hidden"
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "linear" }}
        >
          <img
            src={img("/668493008_1445659880936274_5546091012089748380_n.jpg")}
            alt="Southern Africa Exploration"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-blue-900/40" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Explore Southern Africa?</h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Browse our curated experiences and start planning your adventure today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/explorer"
                  className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-600 hover:bg-gray-50 font-medium rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  <span>Browse Experiences</span>
                  <motion.span initial={{ rotate: 0 }} whileHover={{ rotate: 45 }} transition={{ duration: 0.3 }}>
                    <ArrowUpRight size={18} />
                  </motion.span>
                </Link>
              </motion.div>
              <motion.div
                initial={{ scale: 0.8 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-8 py-3 border border-white/20 text-white font-medium rounded-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  Learn More
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </motion.section>
    </div>
  );
}
