import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Check, ChevronLeft, Clock, MapPin, MessageCircle, ShieldCheck, Star, Target, X } from "lucide-react";

import { experiences, img, type Experience } from "@/data/site";
import { useTrip } from "@/lib/trip";
import { useCurrency } from "@/lib/currency";
import { waLink } from "@/lib/site";

export const Route = createFileRoute("/item/$slug")({
  loader: ({ params }): { item: Experience } => {
    const item = experiences.find((e) => e.id === params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Experience not found" }, { name: "robots", content: "noindex" }] };
    }
    const { item } = loaderData;
    return {
      meta: [
        { title: `${item.title} | ${item.city}, ${item.countryCode}` },
        {
          name: "description",
          content: `${item.longDescription} | ${item.duration} | Starting from $${item.price} per person. Expert-guided ${item.category} experience in ${item.city}.`,
        },
        {
          name: "keywords",
          content: `${item.title}, ${item.city} ${item.countryCode}, ${item.category}, ${item.tags.join(", ")}, African safari, Victoria Falls, travel agency`,
        },
        { property: "og:url", content: `https://www.travelafrica.co.zw/item/${item.id}` },
      ],
    };
  },
  component: ItemDetail,
});

type JournalImage = { src: string; alt: string; aspect: string };
type Journal = { match: string[]; cols: 2 | 3 | 1; images: JournalImage[] };

const journals: Journal[] = [
  {
    match: ["Hwange Elephant Safari"],
    cols: 3,
    images: [
      { src: "/elphant 1.jpg", alt: "Elephant in Hwange", aspect: "aspect-[4/5]" },
      { src: "/elphant 2.jpg", alt: "Elephant herd in Hwange", aspect: "aspect-square" },
      { src: "/elphant 3.jpg", alt: "Elephant close-up in Hwange", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Mana Pools Walking Safari"],
    cols: 3,
    images: [
      { src: "/mana pools 1.jpg", alt: "Mana Pools landscape", aspect: "aspect-[4/5]" },
      { src: "/mana pools 2.jpg", alt: "Mana Pools wildlife", aspect: "aspect-square" },
      { src: "/Mana Pools Walking Safari_ Zimbabwe.jpg", alt: "Mana Pools Walking Safari", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Gonarezhou Remote Safari"],
    cols: 3,
    images: [
      { src: "/gono1.jpg", alt: "Gonarezhou landscape", aspect: "aspect-[4/5]" },
      { src: "/gono2.jpg", alt: "Gonarezhou wildlife", aspect: "aspect-square" },
      { src: "/gono3.jpg", alt: "Gonarezhou safari", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Matusadona Lake Safari"],
    cols: 3,
    images: [
      { src: "/mudo1.jpg", alt: "Matusadona lake view", aspect: "aspect-[4/5]" },
      { src: "/mudo2.jpg", alt: "Matusadona wildlife", aspect: "aspect-square" },
      { src: "/mudo3.jpg", alt: "Matusadona safari", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Lake Kariba Houseboat"],
    cols: 3,
    images: [
      { src: "/kariba1.jpg", alt: "Lake Kariba houseboat", aspect: "aspect-[4/5]" },
      { src: "/kariba2.jpg", alt: "Lake Kariba sunset", aspect: "aspect-square" },
      { src: "/kariba 3.jpg", alt: "Lake Kariba experience", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Pure Africa Sunset Cruise", "Pure Africa Lunch Cruise", "Pure Africa Dinner Cruise"],
    cols: 2,
    images: [
      { src: "/486684033_1096531555849110_8581358281701403874_n.jpg", alt: "Pure Africa cruise experience", aspect: "aspect-[4/5]" },
      { src: "/486480074_1096793549156244_4467759046054382072_n.jpg", alt: "Pure Africa dining", aspect: "aspect-square" },
      { src: "/487548085_1100956965406569_3903795294616124303_n.jpg", alt: "Pure Africa sunset", aspect: "aspect-[4/5]" },
      { src: "/487980286_1102174441951488_6871428034751282196_n.jpg", alt: "Pure Africa premium experience", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Chobe National Park Safari"],
    cols: 3,
    images: [
      { src: "/Chobe National Park Game Drive, Botswana.jpg", alt: "Chobe game drive", aspect: "aspect-[4/5]" },
      { src: "/Chobe National Park.jpg", alt: "Chobe landscape", aspect: "aspect-square" },
      { src: "/chobo33.jpg", alt: "Chobe wildlife", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Matobo Hills Rock Art & Rhino Trek"],
    cols: 3,
    images: [
      { src: "/matobo1.jpg", alt: "Matobo rock art", aspect: "aspect-[4/5]" },
      { src: "/matobo2.jpg", alt: "Matobo hills", aspect: "aspect-square" },
      { src: "/matobo3.jpg", alt: "Matobo rhino trek", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Mbare Musika Market Tour"],
    cols: 3,
    images: [
      { src: "/mbare1.jpg", alt: "Mbare market scene", aspect: "aspect-[4/5]" },
      { src: "/mbare2.jpg", alt: "Mbare market vendors", aspect: "aspect-square" },
      { src: "/mbare3.jpg", alt: "Mbare market atmosphere", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Eastern Highlands Hike"],
    cols: 3,
    images: [
      { src: "/nyanga1.jpg", alt: "Eastern Highlands landscape", aspect: "aspect-[4/5]" },
      { src: "/nyanga2.jpg", alt: "Eastern Highlands hiking", aspect: "aspect-square" },
      { src: "/nyanga3.jpg", alt: "Eastern Highlands mountains", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Shearwater Explorers Hotel"],
    cols: 2,
    images: [
      { src: "/Shearwater Explorers Village.jpg", alt: "Shearwater Explorers Village", aspect: "aspect-[4/5]" },
      { src: "/shewater1.jpg", alt: "Shearwater hotel facilities", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Hwange Main Camp Campsite"],
    cols: 2,
    images: [
      { src: "/camp1.jpg", alt: "Hwange campsite", aspect: "aspect-[4/5]" },
      { src: "/camp2.jpg", alt: "Hwange camping facilities", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Meikles Hotel Harare"],
    cols: 3,
    images: [
      { src: "/Zimbabwe Harare.jpg", alt: "Meikles Hotel Harare", aspect: "aspect-[4/5]" },
      { src: "/Meikles 22.jpg", alt: "Meikles Hotel interior", aspect: "aspect-square" },
      { src: "/meikles1.jpg", alt: "Meikles Hotel luxury", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["4x4 Toyota Hilux"],
    cols: 2,
    images: [
      { src: "/WhatsApp Image 2026-06-01 at 12.57.40.jpeg", alt: "Toyota Hilux", aspect: "aspect-[4/5]" },
      { src: "/WhatsApp Image 2026-06-01 at 12.57.40.jpeg", alt: "Toyota Hilux", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Sedan Toyota Corolla"],
    cols: 2,
    images: [
      { src: "/WhatsApp Image 2026-06-01 at 12.57.40 (1).jpeg", alt: "Toyota Corolla", aspect: "aspect-[4/5]" },
      { src: "/WhatsApp Image 2026-06-01 at 12.57.40 (1).jpeg", alt: "Toyota Corolla", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Victoria Falls Airport Transfer"],
    cols: 1,
    images: [{ src: "/airport transfer.jpeg", alt: "Airport transfer service", aspect: "aspect-[16/9]" }],
  },
];

function journalFor(title: string): Journal | null {
  return journals.find((j) => j.match.some((m) => title.includes(m))) ?? null;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function ItemDetail() {
  const { item } = Route.useLoaderData();
  const { addToTrip, tripItems } = useTrip();
  const { formatPrice } = useCurrency();
  const added = tripItems.some((t) => t.id === item.id);
  const related = [...experiences]
    .filter((e) => e.id !== item.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);
  const journal = journalFor(item.title);

  const testimonials = [
    { name: "Sarah J.", text: "The most authentic connection to nature I've ever experienced. Every detail was handled with such care.", origin: "London, UK" },
    { name: "David M.", text: "A profound experience that stays with you long after you leave the Zambezi. Simply world-class.", origin: "New York, USA" },
  ];

  return (
    <div className="bg-white">
      <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-slate-900">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img src={img(item.image)} alt={item.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/20" />
        </motion.div>

        <div className="absolute left-4 top-24 z-20 sm:left-6 lg:left-8">
          <Link
            to="/explorer"
            className="group flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
          >
            <ChevronLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
            Back to Explorer
          </Link>
        </div>

        <div className="relative z-10 w-full px-4 pb-12 sm:px-6 lg:px-8">
          <div className="section">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="chip border border-white/25 bg-white/15 text-white backdrop-blur-sm">
                  {item.category}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-white/80">
                  <MapPin size={14} className="text-blue-sky" />
                  {item.city}, {item.countryCode}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-white/80">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  {item.rating}
                </span>
              </div>
              <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {item.title}
              </h1>
              <div className="mt-8 flex flex-wrap gap-8 border-t border-white/15 pt-6">
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-white/50">Duration</div>
                  <div className="mt-1 flex items-center gap-1.5 text-lg font-semibold text-white">
                    <Clock size={16} className="text-blue-sky" />
                    {item.duration}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-white/50">From</div>
                  <div className="mt-1 text-lg font-semibold text-white">{formatPrice(item.price)}</div>
                </div>
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-white/50">Per</div>
                  <div className="mt-1 text-lg font-semibold text-white">
                    {item.priceRange?.per || "person"}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="section grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-16 lg:col-span-7">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow text-blue-deep">The Experience</span>
              <p className="mt-5 font-display text-lg leading-relaxed text-slate-700">
                <span className="float-left mr-3 font-display text-5xl font-extrabold leading-[0.9] text-blue-deep">
                  {item.longDescription.charAt(0)}
                </span>
                {item.longDescription.slice(1)}
              </p>
              <p className="mt-5 leading-relaxed text-slate-600">
                Every detail of this journey has been curated to provide a deep, authentic connection
                to the Southern African landscape. We focus on low-impact, high-engagement tourism
                that respects both the environment and the local heritage.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="grid gap-10 sm:grid-cols-2"
            >
              <div>
                <h3 className="mb-5 flex items-center gap-2.5 font-display text-base font-bold text-slate-900">
                  <span className="h-6 w-1 rounded-full bg-blue-deep" />
                  What's Included
                </h3>
                <ul className="space-y-3">
                  {item.includes.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Check size={15} className="mt-0.5 shrink-0 text-emerald-500" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-5 flex items-center gap-2.5 font-display text-base font-bold text-slate-400">
                  <span className="h-6 w-1 rounded-full bg-slate-300" />
                  Exclusions
                </h3>
                <ul className="space-y-3">
                  {item.excludes.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-500">
                      <X size={15} className="mt-0.5 shrink-0 text-slate-400" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {journal && (
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
              >
                <span className="eyebrow text-blue-deep">Visual Journal</span>
                <div
                  className={`mt-5 grid gap-4 ${
                    journal.cols === 1 ? "grid-cols-1" : journal.cols === 2 ? "grid-cols-2" : "grid-cols-3"
                  }`}
                >
                  {journal.images.map((j) => (
                    <div
                      key={j.src + j.aspect}
                      className={`group overflow-hidden rounded-xl bg-slate-100 ${j.aspect}`}
                    >
                      <img
                        src={img(j.src)}
                        className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                        alt={j.alt}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow text-blue-deep">Guest Impressions</span>
              <div className="mt-5 grid gap-6 md:grid-cols-2">
                {testimonials.map((g) => (
                  <figure key={g.name} className="card">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <blockquote className="mt-4 text-sm leading-relaxed text-slate-600 italic">
                      "{g.text}"
                    </blockquote>
                    <figcaption className="mt-4 border-t border-slate-100 pt-3">
                      <div className="text-sm font-bold text-slate-900">{g.name}</div>
                      <div className="text-xs text-slate-500">{g.origin}</div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center gap-5 rounded-2xl bg-blue-bg p-8 text-center sm:flex-row sm:text-left"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-deep shadow-sm">
                <Target size={26} />
              </span>
              <div>
                <h4 className="font-display text-lg font-bold text-slate-900">Conservation Commitment</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  A portion of every booking supports local anti-poaching initiatives and community
                  education programs in the {item.city} region. By choosing this experience, you are
                  directly supporting the preservation of Southern Africa's wild heritage.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/5"
              >
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Starting from
                    </div>
                    <div className="mt-1 font-display text-4xl font-extrabold tracking-tight text-slate-900">
                      {formatPrice(item.price)}
                    </div>
                    <div className="mt-0.5 text-sm text-slate-500">
                      per {item.priceRange?.per || "person"}
                    </div>
                  </div>
                  <span className="chip bg-blue-bg text-blue-deep">
                    <ShieldCheck size={12} />
                    Verified
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    onClick={() => addToTrip(item)}
                    className={`btn w-full !py-4 ${
                      added ? "bg-emerald-600 text-white hover:bg-emerald-600" : "btn-primary"
                    }`}
                  >
                    {added ? "Added to Your Trip" : "Add to Trip"}
                  </button>
                  <a
                    href={waLink(`I'm interested in ${item.title} at ${item.city}. Please send me more details.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-whatsapp w-full !py-4"
                  >
                    <MessageCircle size={18} />
                    Ask on WhatsApp
                  </a>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                      <ShieldCheck size={14} className="text-emerald-500" />
                      Verified
                    </div>
                    <p className="mt-1 text-xs text-slate-500">Local licensed operator</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                      <Clock size={14} className="text-blue-deep" />
                      Flexible
                    </div>
                    <p className="mt-1 text-xs text-slate-500">Dates &amp; customization available</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-slate-50 py-16 md:py-20">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center"
          >
            <span className="eyebrow text-blue-deep">Continue Exploring</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              You May Also Like
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((h, i) => (
              <motion.div
                key={h.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="h-full"
              >
                <Link
                  to="/item/$slug"
                  params={{ slug: h.id }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={img(h.image)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      alt={h.title}
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-base font-bold text-slate-900 transition-colors group-hover:text-blue-deep">
                      {h.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-500">{h.description}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="font-semibold text-blue-deep">{formatPrice(h.price)}</span>
                      <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                        <Clock size={12} />
                        {h.duration}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
