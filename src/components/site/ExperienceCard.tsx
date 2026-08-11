import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  GraduationCap,
  Heart,
  Home,
  Link2,
  MapPin,
  MessageCircle,
  Plus,
  ShieldCheck,
  Star,
} from "lucide-react";
import { useMemo } from "react";

import { useTrip } from "@/lib/trip";
import { useCurrency } from "@/lib/currency";
import { waLink } from "@/lib/site";
import { onImgError } from "@/lib/image";
import type { Experience, PersonaId } from "@/data/site";

type BadgeConfig = {
  label: string;
  color: string;
  icon: React.ReactNode;
  priceNote: string;
};

function personaBadge(persona: PersonaId | null): BadgeConfig | null {
  if (!persona) return null;
  switch (persona) {
    case "local":
      return { label: "RESIDENT RATE", color: "bg-green text-white", icon: <MapPin size={10} />, priceNote: "Local ID required" };
    case "school":
      return { label: "EDUCATIONAL", color: "bg-blue text-white", icon: <GraduationCap size={10} />, priceNote: "Group rate applies" };
    case "wedding":
      return { label: "ROMANTIC", color: "bg-blue-deep text-white", icon: <Heart size={10} />, priceNote: "Honeymoon deal" };
    case "business":
      return { label: "TAX INVOICE", color: "bg-dark text-white", icon: <ShieldCheck size={10} />, priceNote: "VAT Exclusive" };
    case "diaspora":
      return { label: "HOMECOMING", color: "bg-blue-sky text-white", icon: <Home size={10} />, priceNote: "Family discount" };
    case "tourist":
      return { label: "VISITOR TOP PICK", color: "bg-blue-sky text-white", icon: <ArrowRight size={10} />, priceNote: "All-inclusive" };
    default:
      return null;
  }
}

export function ExperienceCard({ item }: { item: Experience }) {
  const { addToTrip, tripItems, persona } = useTrip();
  const { formatPrice } = useCurrency();
  const inTrip = tripItems.some((v) => v.id === item.id);
  const badge = useMemo(() => personaBadge(persona), [persona]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="group relative bg-white rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-lg hover:shadow-gray-500/5 transition-all duration-200 overflow-hidden"
    >
      <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={() => window.open(waLink(`I'm interested in ${item.title}`), "_blank")}
          className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-all"
          title="Quick inquiry"
        >
          <MessageCircle size={16} className="text-whatsapp" />
        </button>
        <button
          onClick={() => {
            const url = `${window.location.origin}/item/${item.id}`;
            navigator.clipboard.writeText(url);
          }}
          className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-all"
          title="Copy link"
        >
          <Link2 size={16} className="text-blue-500" />
        </button>
      </div>

      <Link to="/item/$slug" params={{ slug: item.id }} className="relative h-72 overflow-hidden block">
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none z-10" />
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
          onError={onImgError}
        />
        <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-4 z-20">
          <div className="flex justify-between items-end">
            <div className="flex items-center gap-3 text-white/90 text-[11px] font-medium">
              <MapPin size={12} className="text-blue-400" />
              <span>
                {item.city}, {item.countryCode}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="bg-white/20 backdrop-blur-sm text-white text-[10px] font-medium px-2 py-1 rounded-full">
                {item.duration}
              </span>
              {badge?.priceNote && (
                <span className="bg-blue-500/80 backdrop-blur-sm text-white text-[9px] font-medium px-2 py-1 rounded-full">
                  {badge.priceNote}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>

      <div className="p-8 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1 min-w-0">
            <Link to="/item/$slug" params={{ slug: item.id }} className="group block">
              <h3 className="text-xl font-bold text-gray-900 leading-tight mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
                {item.title}
              </h3>
            </Link>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <MapPin size={14} className="text-blue-500" />
                <span className="font-medium">
                  {item.city}, {item.countryCode}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Star size={14} className="text-blue-sky fill-blue-sky" />
                <span className="font-semibold">{item.rating}</span>
                <span className="text-gray-400">({item.reviewCount} reviews)</span>
              </div>
            </div>
          </div>
          <button className="p-2 text-gray-400 hover:text-gray-500 transition-colors" title="Save to favorites">
            <Heart size={20} className={inTrip ? "fill-blue-deep text-blue-deep" : ""} />
          </button>
        </div>

        <p className="text-gray-600 leading-relaxed mb-6 line-clamp-3">{item.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {item.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium hover:bg-gray-200 transition-colors"
            >
              #{tag}
            </span>
          ))}
          {item.tags.length > 3 && (
            <span className="text-gray-400 text-xs">+{item.tags.length - 3} more</span>
          )}
        </div>

        <div className="mt-auto pt-6 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <div className="text-xs text-gray-500 font-medium uppercase tracking-wider">Starting from</div>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold text-gray-900">{formatPrice(item.price)}</span>
                <span className="text-sm text-gray-500">/person</span>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-2 text-xs font-medium text-blue-ocean bg-blue-light px-3 py-1 rounded-full border border-blue-light"
              >
                <GraduationCap size={12} />
                <span>{item.savedCount} saved this week</span>
              </motion.div>
            </div>

            <div className="flex flex-col gap-3 w-full sm:w-auto min-w-[140px]">
              <Link to="/item/$slug" params={{ slug: item.id }} className="w-full">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white text-dark border-2 border-dark/10 py-2.5 rounded-xl font-bold text-xs hover:bg-dark hover:text-white hover:border-dark transition-all duration-300 flex items-center justify-center gap-2"
                >
                  View Details <ArrowRight size={14} />
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => addToTrip(item)}
                className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all duration-300 ${
                  inTrip ? "bg-green text-white shadow-lg shadow-green/20" : "bg-blue-600 text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
                }`}
              >
                {inTrip ? (
                  <>
                    <Check size={14} /> In Trip
                  </>
                ) : (
                  <>
                    <Plus size={14} /> Add to Trip
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
