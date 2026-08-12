import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowRight,
  Globe,
  Heart,
  MessageCircle,
  Plus,
  Star,
  Users,
} from "lucide-react";
import { useMemo, useRef } from "react";

import { ExperienceCard } from "@/components/site/ExperienceCard";
import { SmartImage } from "@/components/site/SmartImage";
import { experiences, gallery, personas, img, type PersonaId } from "@/data/site";
import { useTrip } from "@/lib/trip";
import { waLink } from "@/lib/site";

const HERO_IMAGE = img("/654000370_1426611416174454_8064724270255052151_n.jpg");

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
    links: [{ rel: "preload", as: "image", href: HERO_IMAGE, fetchPriority: "high" }],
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
  { icon: Globe, value: "4", label: "Countries", description: "Zimbabwe, Zambia, Botswana, Namibia" },
  { icon: Users, value: "15,000+", label: "Travelers", description: "Satisfied clients worldwide" },
  { icon: Star, value: "4.9/5", label: "Rating", description: "Across 2,400+ reviews" },
  { icon: Heart, value: "2,450+", label: "Students", description: "Supported via Book & Pen" },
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

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function Home() {
  const { persona, setPersona } = useTrip();
  const filtered = useMemo(() => getFiltered(persona), [persona]);
  const packages = useMemo(() => experiences.filter((e) => e.kind === "package"), []);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <div>
      <section
        ref={heroRef}
        className="relative flex min-h-[92vh] items-center justify-center overflow-hidden bg-slate-900"
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 12, ease: "easeOut" }}
        >
          <img
            src={HERO_IMAGE}
            alt="Victoria Falls - Southern Africa Landscape"
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 hero-overlay" />
        </motion.div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 w-full px-4 pb-20 pt-28 sm:px-6 lg:px-8"
        >
          <div className="section flex flex-col items-center text-center lg:items-start lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7, ease: "easeOut" }}
              className="max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              Discover the Wild Heart
              <span className="mt-2 block bg-gradient-to-r from-blue-sky via-blue-ocean to-blue-light bg-clip-text text-transparent">
                of Southern Africa
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl"
            >
              Immersive safaris, thundering Victoria Falls and intimate cultural encounters —
              crafted by local experts, led by guides who grew up here.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-8 flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <Link to="/explorer" className="btn-primary group !px-8 !py-3.5 !text-base">
                Explore Experiences
                <ArrowRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
              <Link to="/build-your-trip" className="btn-light !px-8 !py-3.5 !text-base">
                <Plus size={18} />
                Build Your Own Journey
              </Link>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 md:block"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/40 p-1.5"
            aria-hidden="true"
          >
            <div className="h-2 w-1 rounded-full bg-white/70" />
          </motion.div>
        </motion.div>
      </section>

      <section className="relative z-10 -mt-20 pb-4">
        <div className="section">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {heroDestinations.map((dest, i) => (
              <motion.div
                key={dest.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <Link
                  to={dest.link}
                  className="group relative block overflow-hidden rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={img(dest.image)}
                      alt={`${dest.name}, ${dest.country}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/10 to-transparent" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-blue-sky">
                      {dest.country}
                    </span>
                    <h3 className="font-display text-base font-bold text-white">{dest.name}</h3>
                    <p className="mt-0.5 text-xs text-white/70">{dest.description}</p>
                  </div>
                  <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-900 opacity-0 shadow transition-all duration-300 group-hover:opacity-100">
                    <ArrowRight size={15} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {packages.length > 0 && (
        <section className="bg-slate-50 py-16 md:py-20">
          <div className="section">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="eyebrow text-blue-deep">Curated Journeys</span>
              <h2 className="section-title mt-3">Multi-Day Safari Packages</h2>
              <p className="section-lead mx-auto max-w-2xl">
                Pre-planned adventures across Zimbabwe, Zambia &amp; Botswana — ready to book, easy to customize.
              </p>
            </motion.div>

            <div className={`mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 ${packages.length > 1 ? "lg:grid-cols-3" : ""}`}>
              {packages.map((pkg, i) => (
                <motion.div
                  key={pkg.id}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="h-full"
                >
                  <ExperienceCard item={pkg} />
                </motion.div>
              ))}

              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ delay: packages.length * 0.08, duration: 0.5 }}
                className="h-full"
              >
                <Link
                  to="/build-your-trip"
                  className="flex h-full min-h-[320px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-deep/25 bg-blue-bg/40 p-8 text-center transition-all duration-300 hover:border-blue-deep/60 hover:bg-blue-bg"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-deep text-white shadow-md">
                    <Plus size={24} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900">
                    Build Your Own Journey
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
                    Mix and match experiences into your own multi-day trip, then send it to us for a custom quote.
                  </p>
                  <span className="btn-secondary mt-6 !py-2.5 text-xs">Start Building</span>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      <section className="py-20 md:py-24">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="eyebrow text-blue-deep">Why Travel With Us</span>
            <h2 className="section-title mt-3">Local Expertise Since 2023</h2>
            <p className="section-lead mx-auto max-w-2xl">
              Based in Victoria Falls with deep knowledge across Southern Africa.
            </p>
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
            {homeStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group bg-white p-8 text-center transition-colors duration-300 hover:bg-blue-bg"
              >
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-bg text-blue-deep transition-all duration-300 group-hover:bg-blue-deep group-hover:text-white">
                  <stat.icon size={22} />
                </span>
                <div className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-slate-700">{stat.label}</div>
                <p className="mt-1 text-xs text-slate-500">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 md:py-24">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="eyebrow text-blue-deep">Curated For You</span>
            <h2 className="section-title mt-3">
              {persona
                ? `Adventures for ${personas.find((p) => p.id === persona)?.label ?? "You"}`
                : "Choose Your Travel Style"}
            </h2>
            <p className="section-lead">
              {persona
                ? "Hand-picked experiences matched to your travel style and budget."
                : "Select your traveler type for personalized recommendations and pricing."}
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-10"
          >
            <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm">
              <span className="px-3 text-sm font-medium text-slate-500">Filter by:</span>
              {[
                { id: null as PersonaId | null, label: "All" },
                ...personas.map((p) => ({ id: p.id as PersonaId, label: p.label })),
              ].map((opt) => {
                const active = persona === opt.id;
                return (
                  <button
                    key={opt.label}
                    onClick={() => setPersona(opt.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                      active
                        ? "bg-blue-deep text-white shadow-md"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="mt-10 flex items-center justify-between gap-4">
            <h3 className="font-display text-xl font-bold text-slate-900">
              {persona ? "Your Adventures" : "Featured Experiences"}
            </h3>
            <span className="text-sm text-slate-500">{filtered.length} experiences available</span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((experience, i) => (
              <motion.div
                key={experience.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="h-full"
              >
                <ExperienceCard item={experience} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mt-12 text-center"
          >
            <Link to="/explorer" className="btn-primary">
              {persona ? "View All Adventures" : "Explore Experiences"}
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {wildAfricaVideo && (
        <section className="py-20 md:py-24">
          <div className="section">
            <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-12">
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="w-full lg:w-[38%]"
              >
                <span className="eyebrow text-blue-deep">Watch &amp; Wonder</span>
                <h2 className="section-title mt-3">
                  See{" "}
                  <span className="bg-gradient-to-r from-blue-deep to-blue-ocean bg-clip-text text-transparent">
                    Yourself Here
                  </span>
                </h2>
                <p className="section-lead">
                  Watch what an African adventure looks like. This is what awaits you.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link to="/gallery" className="btn-secondary">
                    View Full Gallery
                    <ArrowRight size={16} />
                  </Link>
                  <a
                    href={waLink("Hi! I saw your wild Africa video and I'd like to book a similar adventure.")}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-whatsapp"
                  >
                    <MessageCircle size={16} />
                    Book This Experience
                  </a>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="relative w-full flex-1 overflow-hidden rounded-2xl bg-black shadow-2xl"
              >
                {wildAfricaVideo.type === "video" && wildAfricaVideo.src.includes("youtube") ? (
                  <iframe
                    src={wildAfricaVideo.src}
                    title={wildAfricaVideo.title}
                    className="aspect-video w-full"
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
                    className="aspect-video w-full object-cover"
                    poster={wildAfricaVideo.thumbnail}
                  />
                )}
              </motion.div>
            </div>
          </div>
        </section>
      )}

      <section className="pb-20 md:pb-24">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-3xl"
          >
            <div className="absolute inset-0">
              <img
                src={img("/Gambian%20classroom.jpg")}
                alt="Classroom in Africa"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-900/40" />
            </div>
            <div className="relative px-6 py-16 md:px-16 md:py-20">
              <div className="max-w-xl">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-blue-sky backdrop-blur-sm">
                    <Heart size={22} />
                  </span>
                  <span className="eyebrow text-blue-sky">Book &amp; Pen Initiative</span>
                </div>
                <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-white md:text-4xl">
                  Your Travel Transforms Local Education
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-white/85">
                  Every booking contributes directly to purchasing school supplies for rural
                  communities in Zimbabwe.
                </p>
                <div className="mt-8 grid max-w-md grid-cols-2 gap-6">
                  <div>
                    <div className="font-display text-3xl font-extrabold text-blue-sky">2,500+</div>
                    <div className="mt-1 text-sm text-white/75">Students Assisted</div>
                  </div>
                  <div>
                    <div className="font-display text-3xl font-extrabold text-blue-sky">14</div>
                    <div className="mt-1 text-sm text-white/75">Schools Supported</div>
                  </div>
                </div>
                <Link to="/book-and-pen" className="btn-primary mt-9 !bg-blue-sky hover:!bg-blue-ocean">
                  Learn How We Give Back
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
