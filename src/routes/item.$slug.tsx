import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ChevronLeft, Clock, MapPin, MessageCircle, Star, Target } from "lucide-react";

import { experiences, img, type Experience } from "@/data/site";
import { useTrip } from "@/lib/trip";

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

function ItemDetail() {
  const { item } = Route.useLoaderData();
  const { addToTrip, tripItems } = useTrip();
  const added = tripItems.some((t) => t.id === item.id);
  const related = [...experiences]
    .filter((e) => e.id !== item.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);
  const journal = journalFor(item.title);

  return (
    <>
      <div className="min-h-screen bg-white">
        <div className="fixed top-32 left-8 z-[70]">
          <Link to="/explorer">
            <motion.div
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-0 hover:gap-3 bg-dark/20 backdrop-blur-2xl border border-white/10 p-2 pr-2 hover:pr-6 rounded-full text-white transition-all duration-500 shadow-2xl"
            >
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-dark shadow-lg group-hover:bg-blue-600 group-hover:text-white transition-colors duration-500">
                <ChevronLeft size={20} />
              </div>
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap">
                Back to Explorer
              </span>
            </motion.div>
          </Link>
        </div>

        <section className="relative h-[85vh] min-h-[600px] overflow-hidden bg-dark">
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0"
          >
            <img src={img(item.image)} alt={item.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-80" />
          </motion.div>
          <div className="absolute bottom-0 left-0 w-full pb-20 px-6">
            <div className="max-w-5xl mx-auto space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-4">
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] bg-blue-400/10 backdrop-blur-md px-4 py-2 rounded-full border border-blue-400/20">
                    {item.category}
                  </span>
                  <span className="flex items-center gap-2 text-white/60 text-[10px] font-black uppercase tracking-widest">
                    <MapPin size={12} className="text-blue-400" /> {item.city}
                  </span>
                </div>
                <h1 className="text-5xl md:text-8xl text-white font-display leading-[0.9] tracking-tighter max-w-4xl">
                  {item.title}
                </h1>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="flex flex-wrap gap-12 pt-8 border-t border-white/10"
              >
                <div className="space-y-1">
                  <div className="text-[10px] font-black text-white/30 uppercase tracking-widest">Duration</div>
                  <div className="text-lg font-light text-white">{item.duration}</div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-black text-white/30 uppercase tracking-widest">Guest Rating</div>
                  <div className="text-lg font-light text-white flex items-center gap-2">
                    <Star size={16} className="text-blue-400 fill-blue-400" /> {item.rating}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] font-black text-white/30 uppercase tracking-widest">Start Price</div>
                  <div className="text-lg font-light text-white">${item.price}</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-12 gap-24">
            <div className="lg:col-span-7 space-y-32">
              <div className="space-y-8">
                <h2 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.4em] mb-4">The Experience</h2>
                <div className="space-y-6 text-xl text-dark/70 font-light leading-relaxed">
                  <p className="first-letter:text-5xl first-letter:font-display first-letter:text-blue-600 first-letter:mr-3 first-letter:float-left">
                    {item.longDescription}
                  </p>
                  <p>
                    Every detail of this journey has been curated to provide a deep, authentic connection to the Southern
                    African landscape. We focus on low-impact, high-engagement tourism that respects both the environment
                    and the local heritage.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-16 pt-12 border-t border-gray-100">
                <div className="space-y-8">
                  <h3 className="text-xs font-black uppercase tracking-widest text-dark flex items-center gap-3">
                    <div className="w-1 h-6 bg-blue-600" /> What's Included
                  </h3>
                  <ul className="space-y-5">
                    {item.includes.map((h) => (
                      <li key={h} className="flex items-center gap-4 text-sm font-medium text-dark/60">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-600" /> {h}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-8">
                  <h3 className="text-xs font-black uppercase tracking-widest text-gray-400 flex items-center gap-3">
                    <div className="w-1 h-6 bg-gray-200" /> Exclusions
                  </h3>
                  <ul className="space-y-5">
                    {item.excludes.map((h) => (
                      <li key={h} className="flex items-center gap-4 text-sm font-medium text-gray-400">
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-200" /> {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {journal && (
                <div className="space-y-12">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600">Visual Journal</h3>
                  <div className={`grid gap-4 ${journal.cols === 1 ? "grid-cols-1" : journal.cols === 2 ? "grid-cols-2" : "grid-cols-3"}`}>
                    {journal.images.map((j) => (
                      <motion.div
                        key={j.src + j.aspect}
                        whileHover={{ scale: 1.02 }}
                        className={`rounded-3xl overflow-hidden ${j.aspect} bg-gray-100 shadow-xl`}
                      >
                        <img
                          src={img(j.src)}
                          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                          alt={j.alt}
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-16">
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-600 text-center">
                  Guest Impressions
                </h3>
                <div className="grid md:grid-cols-2 gap-12">
                  {[
                    { name: "Sarah J.", text: "The most authentic connection to nature I've ever experienced. Every detail was handled with such care.", origin: "London, UK" },
                    { name: "David M.", text: "A profound experience that stays with you long after you leave the Zambezi. Simply world-class.", origin: "New York, USA" },
                  ].map((g) => (
                    <div key={g.name} className="space-y-4">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={10} className="text-blue-600 fill-blue-600" />
                        ))}
                      </div>
                      <p className="text-lg font-light text-dark italic leading-relaxed">"{g.text}"</p>
                      <div className="pt-2">
                        <div className="text-xs font-black uppercase tracking-widest text-dark">{g.name}</div>
                        <div className="text-[10px] font-medium text-gray-400">{g.origin}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 pt-12">
                <div className="bg-blue-50/30 rounded-[3rem] p-12 flex flex-col md:flex-row gap-12 items-center">
                  <div className="w-20 h-20 rounded-full bg-blue-600/10 flex items-center justify-center shrink-0">
                    <Target size={32} className="text-blue-600" />
                  </div>
                  <div className="space-y-3 text-center md:text-left">
                    <h4 className="text-xl font-display text-dark">Conservation Commitment</h4>
                    <p className="text-sm text-gray-500 leading-relaxed font-light">
                      A portion of every booking is dedicated to local anti-poaching initiatives and community education
                      programs in the {item.city} region. By choosing this experience, you are directly supporting the
                      preservation of Southern Africa's wild heritage.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-32 space-y-8">
                <div className="bg-white p-12 rounded-[3rem] border border-gray-100 shadow-2xl shadow-gray-200/50 space-y-10">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Secure Portal</div>
                      <div className="text-5xl font-light text-dark">${item.price}</div>
                    </div>
                    <div className="text-right text-[10px] font-black text-gray-400 uppercase tracking-widest">
                      Per {item.priceRange?.per || "person"}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => addToTrip(item)}
                      className={`w-full py-6 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all duration-500 shadow-xl ${
                        added ? "bg-blue-600 text-white shadow-blue-600/30" : "bg-dark text-white shadow-dark/20 hover:bg-blue-600"
                      }`}
                    >
                      {added ? "Added to Itinerary" : "Confirm & Add to Trip"}
                    </motion.button>
                    <button
                      onClick={() => window.open(`https://wa.me/263771135905?text=I'm interested in ${item.title}`, "_blank")}
                      className="w-full py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] border-2 border-whatsapp text-whatsapp hover:bg-whatsapp hover:text-white transition-all duration-300 flex items-center justify-center gap-3"
                    >
                      <MessageCircle size={16} /> Instant Inquiry
                    </button>
                  </div>
                  <div className="pt-10 border-t border-gray-50 grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-dark">
                        <Target size={16} />
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-dark/40">Verified</div>
                    </div>
                    <div className="space-y-2">
                      <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-dark">
                        <Clock size={16} />
                      </div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-dark/40">Flexible</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-32 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display text-dark">You May Also Like</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {related.map((h) => (
                <Link
                  key={h.id}
                  to="/item/$slug"
                  params={{ slug: h.id }}
                  className="group block bg-blue-bg rounded-[2.5rem] overflow-hidden hover:shadow-xl transition-all duration-500 border border-gray-100"
                >
                  <div className="p-2">
                    <div className="aspect-[4/3] rounded-[2rem] overflow-hidden">
                      <img
                        src={img(h.image)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        alt={h.title}
                      />
                    </div>
                  </div>
                  <div className="p-8 pt-4 space-y-3">
                    <h3 className="text-xl font-display text-dark leading-tight group-hover:text-blue-600 transition-colors">
                      {h.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{h.description}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
