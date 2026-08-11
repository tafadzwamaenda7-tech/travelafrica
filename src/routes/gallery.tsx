import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { Camera, ChevronLeft, ChevronRight, MapPin, MessageCircle, X } from "lucide-react";
import { useState } from "react";

import { gallery, img, type GalleryItem } from "@/data/site";
import { waLink } from "@/lib/site";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Our Gallery - Real Moments from Southern Africa | Travel Africa" },
      {
        name: "description",
        content:
          "Browse real photos and videos from Travel Africa adventures across Zimbabwe, Zambia, Botswana and Namibia. Victoria Falls, Hwange safaris, Zambezi cruises and more.",
      },
    ],
  }),
  component: Gallery,
});

const wildVideo = gallery.find((g) => g.id === "g1");
const firstImage = gallery.find((g) => g.type === "image");
const mediaList = [wildVideo, ...gallery.filter((g) => g.id !== "g1")].filter(Boolean) as GalleryItem[];
const olderMoments = gallery
  .filter((g) => g.id !== "g1")
  .filter((g) => parseInt(g.id.replace("g", ""), 10) < 14);
const guestMoments = gallery
  .filter((g) => g.id !== "g1")
  .filter((g) => parseInt(g.id.replace("g", ""), 10) >= 14);

function Lightbox({
  mediaList: items,
  initialIndex,
  onClose,
}: {
  mediaList: GalleryItem[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(initialIndex);
  const item = items[index];
  const prev = () => setIndex((p) => (p === 0 ? items.length - 1 : p - 1));
  const next = () => setIndex((p) => (p === items.length - 1 ? 0 : p + 1));

  if (!item) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-slate-950/95 p-4"
      onClick={onClose}
    >
      <div className="absolute left-0 right-0 top-0 z-10 flex items-center justify-between p-4">
        <div className="text-sm text-white/60">
          {index + 1} / {items.length}
        </div>
        <div className="flex items-center gap-3">
          <a
            href={waLink("Hi! I'm interested in the experience shown in your gallery.")}
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp !px-4 !py-2 !text-sm"
          >
            <MessageCircle size={15} />
            Book This
          </a>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
            aria-label="Close gallery"
          >
            <X size={22} />
          </button>
        </div>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
        aria-label="Previous"
      >
        <ChevronLeft size={26} />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
        aria-label="Next"
      >
        <ChevronRight size={26} />
      </button>
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex max-h-[80vh] w-full max-w-6xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {item.type === "video" && item.src.includes("youtube") ? (
          <iframe
            src={item.src}
            title={item.title}
            className="max-h-[75vh] w-full rounded-2xl"
            allow="autoplay; encrypted-media"
            allowFullScreen
          />
        ) : item.type === "video" ? (
          <video
            src={item.src}
            controls
            autoPlay
            playsInline
            preload="metadata"
            className="max-h-[75vh] w-full rounded-2xl object-contain"
            poster={item.thumbnail}
          />
        ) : (
          <img
            src={img(item.src)}
            alt={item.title}
            className="max-h-[75vh] w-full rounded-2xl object-contain"
          />
        )}
      </motion.div>
      <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
        <p className="text-sm text-white/80">
          {item.title} — {item.location}
        </p>
      </div>
    </motion.div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="bg-white">
      <section className="relative flex min-h-[56vh] items-center justify-center overflow-hidden bg-slate-900">
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 16, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={img(firstImage?.src ?? gallery[0]?.src ?? "")}
            alt=""
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 hero-overlay" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 px-4 pb-16 pt-28 sm:px-6 lg:px-8"
        >
          <div className="section flex flex-col items-center text-center">
            <span className="chip border border-white/25 bg-white/10 text-white/90 backdrop-blur-sm">
              <Camera size={13} />
              Travel Africa Agency
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Our Gallery
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
              Real moments from real adventures across Southern Africa.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waLink("Hi! I saw your gallery and I'd like to book an adventure.")}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={16} />
                Book Your Adventure
              </a>
              <Link to="/explorer" className="btn-light">
                Explore Packages
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {wildVideo && (
        <section className="relative z-10 -mt-14 pb-4">
          <div className="section">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-2xl bg-black shadow-2xl"
            >
              {wildVideo.src.includes("youtube") ? (
                <iframe
                  src={wildVideo.src}
                  title={wildVideo.title}
                  className="aspect-[21/9] w-full"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              ) : (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="none"
                  className="aspect-[21/9] w-full object-cover"
                  poster={wildVideo.thumbnail}
                />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-slate-950/80 to-transparent p-5 md:p-6">
                <div>
                  <h3 className="font-display text-lg font-bold text-white md:text-xl">
                    Wild Africa Experience
                  </h3>
                  <p className="text-sm text-white/70">Victoria Falls, Zimbabwe</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <section className="py-14">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-8 flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <span className="eyebrow text-blue-deep">Recent Adventures</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
                Guest Moments
              </h2>
            </div>
            <a
              href={waLink("Hi! I want to create my own African adventure.")}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp !px-5 !py-2.5 !text-sm"
            >
              <MessageCircle size={15} />
              Start Your Adventure
            </a>
          </motion.div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {guestMoments.map((c, i) => (
              <motion.div
                key={c.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ delay: Math.min(i * 0.05, 0.3), duration: 0.4 }}
                onClick={() => setSelected(mediaList.findIndex((m) => m.id === c.id))}
                className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl bg-slate-100"
              >
                <img
                  src={img(c.src)}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 translate-y-full p-3 transition-transform duration-300 group-hover:translate-y-0">
                  <p className="truncate text-xs font-medium text-white">{c.title}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-white/70">
                    <MapPin size={10} />
                    {c.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <span className="eyebrow text-blue-deep">Through Our Lens</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Featured Destinations
            </h2>
            <p className="mt-2 text-slate-500">Explore Southern Africa through our lens.</p>
          </motion.div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {olderMoments.slice(0, 6).map((c, i) => (
              <motion.div
                key={c.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ delay: Math.min(i * 0.06, 0.3), duration: 0.4 }}
                onClick={() => setSelected(mediaList.findIndex((m) => m.id === c.id))}
                className={`group relative cursor-pointer overflow-hidden rounded-xl bg-slate-100 ${
                  i === 0 ? "sm:col-span-2 sm:row-span-2" : ""
                }`}
              >
                <div className={i === 0 ? "aspect-[4/3] sm:h-full sm:aspect-auto" : "aspect-[4/3]"}>
                  <img
                    src={img(c.src)}
                    alt={c.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 transition-colors duration-500 group-hover:bg-slate-950/20" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/70 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <p className="text-sm font-medium text-white">{c.title}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-white/70">
                    <MapPin size={11} />
                    {c.location}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4">
            {olderMoments.slice(6).map((c, i) => (
              <motion.div
                key={c.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ delay: Math.min(i * 0.05, 0.3), duration: 0.4 }}
                onClick={() => setSelected(mediaList.findIndex((m) => m.id === c.id))}
                className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl bg-slate-100"
              >
                <img
                  src={img(c.src)}
                  alt={c.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 transition-colors duration-500 group-hover:bg-slate-950/20" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16">
        <div className="absolute inset-0">
          <img
            src={img("/WhatsApp Image 2026-06-01 at 07.27.20 - Copy.jpeg")}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/60" />
        </div>
        <div className="relative z-10">
          <div className="section flex flex-col items-center text-center">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
                Ready for Your Own Adventure?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-lg text-white/80">
                Every picture tells a story. Let us help you write yours across Southern Africa.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={waLink("Hi! I'd like to plan my African adventure.")}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle size={16} />
                  Book on WhatsApp
                </a>
                <Link to="/explorer" className="btn-light">
                  Browse All Experiences
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected !== null && (
          <Lightbox mediaList={mediaList} initialIndex={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}
