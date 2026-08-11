import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { Camera, ChevronLeft, ChevronRight, Heart, MapPin, MessageCircle, X } from "lucide-react";
import { useState } from "react";

import { gallery, img, type GalleryItem } from "@/data/site";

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
      className="fixed inset-0 z-[200] bg-black/95 flex flex-col items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 z-10">
        <div className="text-white/60 text-sm">
          {index + 1} / {items.length}
        </div>
        <div className="flex items-center gap-3">
          <a
            href="https://wa.me/263771135905?text=Hi! I'm interested in the experience shown in your gallery."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 bg-whatsapp text-white px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-all"
          >
            <MessageCircle size={16} /> Book This
          </a>
          <button onClick={onClose} className="p-2 text-white/80 hover:text-white">
            <X size={28} />
          </button>
        </div>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          prev();
        }}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white z-10"
      >
        <ChevronLeft size={32} />
      </button>
      <button
        onClick={(e) => {
          e.stopPropagation();
          next();
        }}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-white/80 hover:text-white z-10"
      >
        <ChevronRight size={32} />
      </button>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="max-w-6xl w-full max-h-[80vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {item.type === "video" && item.src.includes("youtube") ? (
          <iframe
            src={item.src}
            title={item.title}
            className="w-full h-full object-contain max-h-[75vh] rounded-2xl"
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
            className="w-full h-full object-contain max-h-[75vh] rounded-2xl"
            poster={item.thumbnail}
          />
        ) : (
          <img src={img(item.src)} alt={item.title} className="w-full h-full object-contain max-h-[75vh] rounded-2xl" />
        )}
      </motion.div>
      <div className="absolute bottom-0 left-0 right-0 p-4 text-center z-10">
        <p className="text-white/80 text-sm">
          {item.title} — {item.location}
        </p>
      </div>
    </motion.div>
  );
}

function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-gray-900">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "linear" }}
          className="absolute inset-0"
        >
          <img src={img(firstImage?.src ?? gallery[0]?.src)} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/70" />
        </motion.div>
        <div className="relative text-center px-4 z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/60 text-sm uppercase tracking-[0.2em] mb-4 font-medium"
            >
              Travel Africa Agency
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-5xl md:text-7xl font-bold text-white mb-4"
            >
              Our Gallery
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-lg text-white/70 max-w-xl mx-auto mb-8"
            >
              Real moments from real adventures across Southern Africa.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex items-center justify-center gap-3"
            >
              <a
                href="https://wa.me/263771135905?text=Hi! I saw your gallery and I'd like to book an adventure."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-whatsapp text-white px-6 py-3 rounded-xl font-semibold text-sm hover:opacity-90 transition-all shadow-lg"
              >
                <MessageCircle size={18} /> Book Your Adventure
              </a>
              <Link
                to="/explorer"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold text-sm border border-white/20 hover:bg-white/20 transition-all"
              >
                Explore Packages
                <MessageCircle size={16} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {wildVideo && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl bg-black"
          >
            {wildVideo.src.includes("youtube") ? (
              <iframe
                src={wildVideo.src}
                title={wildVideo.title}
                className="w-full aspect-[21/9]"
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
                className="w-full aspect-[21/9] object-cover"
                poster={wildVideo.thumbnail}
              />
            )}
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 bg-gradient-to-t from-black/70 to-transparent pointer-events-none flex items-end justify-between">
              <div>
                <h3 className="text-white text-lg md:text-xl font-bold">Wild Africa Experience</h3>
                <p className="text-white/70 text-sm">Victoria Falls, Zimbabwe</p>
              </div>
            </div>
          </motion.div>
      </section>
      )}

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center justify-between mb-6"
        >
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Guest Moments</h2>
            <p className="text-gray-500 text-sm mt-1">Recent adventures from our travelers</p>
          </div>
          <a
            href="https://wa.me/263771135905?text=Hi! I want to create my own African adventure."
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-whatsapp text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:opacity-90 transition-all shadow-lg"
          >
            <MessageCircle size={16} /> Start Your Adventure
          </a>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {guestMoments.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.4 }}
              className="group cursor-pointer relative overflow-hidden rounded-xl bg-gray-100 aspect-[4/3]"
              onClick={() => setSelected(mediaList.findIndex((m) => m.id === c.id))}
            >
              <img
                src={img(c.src)}
                alt={c.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-xs font-medium truncate">{c.title}</p>
              </div>
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-[10px] font-semibold px-2 py-1 rounded-full">
                  View
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={img("/WhatsApp Image 2026-06-01 at 07.27.20 - Copy.jpeg")} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Heart size={32} className="mx-auto text-white/80 mb-3" />
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Ready for Your Own Adventure?</h2>
            <p className="text-white/80 mb-6 max-w-lg mx-auto">
              Every picture tells a story. Let us help you write yours across Southern Africa.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://wa.me/263771135905?text=Hi! I'd like to plan my African adventure."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-xl font-bold text-sm hover:bg-gray-100 transition-all shadow-xl"
              >
                <MessageCircle size={18} /> Book on WhatsApp
              </a>
              <Link
                to="/explorer"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold text-sm border border-white/30 hover:bg-white/20 transition-all"
              >
                Browse All Experiences
                <MessageCircle size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
            <Camera size={20} className="inline mr-2 text-blue-500" />
            Featured Destinations
          </h2>
          <p className="text-gray-500 text-sm mt-1">Explore Southern Africa through our lens</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {olderMoments.slice(0, 6).map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className={`group cursor-pointer relative overflow-hidden rounded-xl bg-gray-100 ${
                i === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
              onClick={() => setSelected(mediaList.findIndex((m) => m.id === c.id))}
            >
              <div className={`${i === 0 ? "aspect-[4/3] sm:aspect-auto sm:h-full" : "aspect-[4/3]"}`}>
                <img
                  src={img(c.src)}
                  alt={c.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm font-medium">{c.title}</p>
                <div className="flex items-center gap-1 text-white/70 text-xs mt-0.5">
                  <MapPin size={10} />
                  <span>{c.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-4 md:mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {olderMoments.slice(6).map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="group cursor-pointer relative overflow-hidden rounded-xl bg-gray-100 aspect-[4/3]"
              onClick={() => setSelected(mediaList.findIndex((m) => m.id === c.id))}
            >
              <img
                src={img(c.src)}
                alt={c.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
        {gallery.length === 0 && (
          <div className="text-center py-20">
            <Camera size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No media found</h3>
            <p className="text-gray-500">Check back soon for new content.</p>
          </div>
        )}
      </section>

      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0">
          <img src={img("/WhatsApp Image 2026-06-01 at 07.27.11 - Copy.jpeg")} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Don't Just Watch — Experience It</h2>
            <p className="text-white/80 mb-6 max-w-lg mx-auto">
              From Victoria Falls to the Okavango Delta, your African story starts here.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="https://wa.me/263771135905?text=Hi! I'm ready to book my African adventure."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-whatsapp text-white px-8 py-3.5 rounded-xl font-bold text-base hover:opacity-90 transition-all shadow-xl"
              >
                <MessageCircle size={20} /> Chat & Book Now
              </a>
              <Link
                to="/explorer"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold text-sm border border-white/20 hover:bg-white/20 transition-all"
              >
                View Packages
                <MessageCircle size={16} />
              </Link>
            </div>
          </motion.div>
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
