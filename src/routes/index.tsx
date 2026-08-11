import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowRight,
  Globe,
  Heart,
  MessageCircle,
  Star,
  Users,
} from "lucide-react";
import { useMemo } from "react";

import { ExperienceCard } from "@/components/site/ExperienceCard";
import { experiences, gallery, personas, img, type PersonaId } from "@/data/site";
import { useTrip } from "@/lib/trip";
import { waLink } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Travel Africa Agency - Southern Africa Tours & Safaris | Zimbabwe, Zambia, Botswana" },
      {
        name: "description",
        content:
          "Experience authentic African adventures with Travel Africa Agency. Expert-guided safaris, Victoria Falls tours, cultural experiences, and luxury accommodations across Zimbabwe, Zambia, and Botswana.",
      },
      {
        name: "keywords",
        content:
          "African safari, Victoria Falls, Zimbabwe tours, Zambia safaris, Botswana wildlife, Hwange National Park, Mana Pools, Chobe National Park, travel agency, safari packages, adventure travel",
      },
      { property: "og:title", content: "Travel Africa Agency - Southern Africa Tours & Safaris" },
      {
        property: "og:description",
        content:
          "Experience authentic African adventures with expert-guided safaris, Victoria Falls tours, and cultural experiences across Zimbabwe, Zambia, and Botswana.",
      },
      { property: "og:url", content: "https://www.travelafrica.co.zw/" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/logo.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Travel Africa Agency - Southern Africa Tours & Safaris" },
      {
        name: "twitter:description",
        content:
          "Experience authentic African adventures with expert-guided safaris, Victoria Falls tours, and cultural experiences across Zimbabwe, Zambia, and Botswana.",
      },
      { name: "twitter:image", content: "/logo.jpg" },
    ],
  }),
  component: Home,
});

const heroDestinations = [
  {
    name: "Victoria Falls",
    country: "Zimbabwe",
    image: "/487471942_1101286492040283_3306311007441018119_n.jpg",
    description: "World's Largest Waterfall",
    link: "/explorer" as const,
  },
  {
    name: "Okavango Delta",
    country: "Botswana",
    image: "/Little%20Vumbura%20_%20Botswana%20_%20Safari%20Lifestyles.jpg",
    description: "UNESCO World Heritage",
    link: "/explorer" as const,
  },
  {
    name: "Lower Zambezi",
    country: "Zambia",
    image: "/Zambezi%20River%20cruise%20(almost)%20to%20Victoria%20Falls.jpg",
    description: "Premier Safari Destination",
    link: "/explorer" as const,
  },
  {
    name: "Sunset Cruise",
    country: "Zimbabwe",
    image: "/Sunset%20Cruise%20Victoria%20Falls.jpg",
    description: "Zambezi River Experience",
    link: "/explorer" as const,
  },
];

const homeStats = [
  {
    icon: Globe,
    label: "4 Countries",
    description: "Zimbabwe, Zambia, Botswana, Namibia",
    circle: "bg-blue-100",
    iconClass: "text-blue-600",
    animate: { rotate: 360 },
    transition: { duration: 20, repeat: Infinity, ease: "linear" as const },
  },
  {
    icon: Users,
    label: "15,000+ Travelers",
    description: "Satisfied clients worldwide",
    circle: "bg-blue-light",
    iconClass: "text-blue-ocean",
    animate: { opacity: [0, 1, 0] },
    transition: { duration: 2 },
  },
  {
    icon: Star,
    label: "4.9/5 Rating",
    description: "Consistent excellence",
    circle: "bg-blue-100",
    iconClass: "text-blue-600",
    animate: { pathLength: 1 },
    transition: { duration: 1.5 },
  },
  {
    icon: Heart,
    label: "Community Impact",
    description: "Supporting local education",
    circle: "bg-blue-light",
    iconClass: "text-blue-ocean",
    animate: { scale: [1, 1.2, 1] },
    transition: { duration: 2, repeat: Infinity },
  },
];

const wildAfricaVideo = gallery.find((g) => g.id === "g1");

function getFiltered(persona: PersonaId | null) {
  if (!persona) return experiences.slice(0, 3);
  const matched = experiences.filter((p) => {
    switch (persona) {
      case "tourist":
        return p.popularity === "popular" || p.popularity === "premium";
      case "local":
        return p.price < 100 && p.country === "zimbabwe";
      case "wedding":
        return p.tags.includes("romantic") || p.popularity === "premium";
      case "school":
        return p.category === "village" || p.tags.includes("culture");
      case "business":
        return p.category === "car" || p.city === "Victoria Falls";
      case "diaspora":
        return p.tags.includes("local-life") || p.country === "zimbabwe";
      default:
        return true;
    }
  });
  return matched.length >= 3 ? matched.slice(0, 3) : experiences.slice(0, 3);
}

function Home() {
  const { persona, setPersona } = useTrip();
  const filtered = useMemo(() => getFiltered(persona), [persona]);

  return (
    <div className="space-y-20 pb-20">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "linear" }}
        >
          <img
            src={img("/654000370_1426611416174454_8064724270255052151_n.jpg")}
            alt="Victoria Falls - Southern Africa Landscape"
            className="w-full h-full object-cover"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/30" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10"
        >
          <div className="text-center space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
              className="space-y-6"
            >
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-6xl md:text-8xl font-display font-bold text-white leading-tight tracking-tight"
              >
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="block">
                  Discover
                </motion.span>
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-sky via-blue-ocean to-blue-deep"
                >
                  Southern Africa
                </motion.span>
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} className="block">
                  Like Never Before
                </motion.span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.6 }}
                className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed font-light"
              >
                Expertly crafted journeys across Zimbabwe, Zambia, Botswana &amp; Namibia with
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6 }}
                  className="text-blue-400 font-medium"
                >
                  {" "}local professional guidance
                </motion.span>
                .
              </motion.p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.8 }}
              className="max-w-5xl mx-auto"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {heroDestinations.map((dest, i) => (
                  <motion.div
                    key={dest.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2 + i * 0.1, duration: 0.6 }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="group block"
                  >
                    <Link to={dest.link}>
                      <div className="relative overflow-hidden rounded-xl border-2 border-white/10 bg-black/20 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-black/30">
                        <div className="aspect-[4/3] overflow-hidden">
                          <img
                            src={img(dest.image)}
                            alt={`${dest.name}, ${dest.country}`}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4">
                          <h3 className="text-white font-semibold text-sm mb-1">{dest.name}</h3>
                          <p className="text-white/70 text-xs">{dest.description}</p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Local Expertise Since 2023</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Based in Victoria Falls with deep knowledge across Southern Africa
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {homeStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.2, duration: 0.6 }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.2 }}
                  className={`w-16 h-16 ${stat.circle} rounded-full flex items-center justify-center mx-auto mb-4`}
                >
                  <motion.div
                    initial={stat.animate}
                    animate={stat.animate}
                    transition={stat.transition}
                  >
                    <stat.icon size={24} className={stat.iconClass} />
                  </motion.div>
                </motion.div>
                <h3 className="font-semibold text-lg text-gray-900 mb-2">{stat.label}</h3>
                <p className="text-gray-600">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {persona
                ? `Personalized For ${personas.find((p) => p.id === persona)?.label ?? ""}`
                : "Choose Your Travel Style"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {persona
                ? "Hand-picked adventures selected for your travel style"
                : "Select your traveler type for personalized recommendations and pricing"}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mb-8"
          >
            <div className="flex flex-wrap items-center justify-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200">
              <span className="text-sm font-medium text-gray-700">Filter by:</span>
              <div className="flex flex-wrap gap-2">
                <motion.button
                  initial={{ scale: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setPersona(null)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    persona
                      ? "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
                      : "bg-blue-600 text-white shadow-md"
                  }`}
                >
                  All
                </motion.button>
                {personas.map((p) => (
                  <motion.button
                    key={p.id}
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setPersona(p.id)}
                    transition={{ delay: 0.1 * personas.indexOf(p) }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      persona === p.id
                        ? "bg-blue-600 text-white shadow-md"
                        : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
                    }`}
                  >
                    {p.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-center mb-8"
          >
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl font-bold text-gray-900 mb-2"
            >
              {persona ? "Your Adventures" : "Featured Experiences"}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-sm text-gray-600"
            >
              {filtered.length} experiences available
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-6"
          >
            {filtered.map((experience) => (
              <motion.div
                key={experience.id}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group"
              >
                <ExperienceCard item={experience} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="text-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-700 p-0.5 rounded-xl shadow-lg"
            >
              <Link
                to="/explorer"
                className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-lg font-bold text-gray-900 hover:bg-gray-50 transition-all duration-300 group text-sm"
              >
                {persona ? "View All Adventures" : "Explore Experiences"}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {wildAfricaVideo && (
        <section className="py-16 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col lg:flex-row items-center gap-6 lg:gap-10"
            >
              <div className="w-full lg:w-[35%] shrink-0">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                  See{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-deep to-blue-ocean">
                    Yourself Here
                  </span>
                </h2>
                <p className="text-base text-gray-600 mb-5">
                  Watch what an African adventure looks like. This is what awaits you.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Link
                      to="/gallery"
                      className="inline-flex items-center gap-2 bg-gray-900 text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-800 transition-colors shadow-lg"
                    >
                      View Full Gallery
                      <ArrowRight size={16} />
                    </Link>
                  </motion.div>
                  <a
                    href={waLink("Hi! I saw your wild Africa video and I'd like to book a similar adventure.")}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 bg-whatsapp text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:opacity-90 transition-all shadow-lg"
                  >
                    <MessageCircle size={16} />
                    Book This Experience
                  </a>
                </div>
              </div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative w-full lg:w-[65%] rounded-2xl overflow-hidden shadow-2xl bg-black"
              >
                {wildAfricaVideo.type === "video" && wildAfricaVideo.src.includes("youtube") ? (
                  <iframe
                    src={wildAfricaVideo.src}
                    title={wildAfricaVideo.title}
                    className="w-full aspect-[16/9]"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={wildAfricaVideo.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                    className="w-full aspect-[16/9] object-cover"
                    poster={wildAfricaVideo.thumbnail}
                  />
                )}
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-2xl overflow-hidden">
            <div className="absolute inset-0">
              <img
                src={img("/Gambian%20classroom.jpg")}
                alt="Classroom in Africa"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/60" />
            </div>
            <div className="relative p-8 md:p-12 text-white">
              <div className="max-w-3xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-ocean rounded-xl flex items-center justify-center">
                    <Heart size={24} />
                  </div>
                  <h3 className="text-2xl font-bold">Book &amp; Pen Initiative</h3>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Your Travel Transforms Local Education
                </h2>
                <p className="text-lg text-white/90 mb-8">
                  Every booking contributes directly to purchasing school supplies for rural communities in Zimbabwe.
                </p>
                <div className="grid grid-cols-2 gap-8 mb-8">
                  <div>
                    <div className="text-3xl font-bold text-blue-sky">2,500+</div>
                    <div className="text-white/80">Students Assisted</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-blue-sky">14</div>
                    <div className="text-white/80">Schools Supported</div>
                  </div>
                </div>
                <Link
                  to="/book-and-pen"
                  className="inline-flex items-center gap-2 bg-blue-ocean text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-deep transition-colors"
                >
                  Learn How We Give Back
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

