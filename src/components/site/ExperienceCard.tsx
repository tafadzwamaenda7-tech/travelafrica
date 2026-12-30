import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Clock,
  Flag,
  GraduationCap,
  Heart,
  Link2,
  MapPin,
  MessageCircle,
  Plus,
  ShieldCheck,
  Star,
} from "lucide-react";
import { useMemo } from "react";

import { SmartImage } from "@/components/site/SmartImage";
import { useTrip } from "@/lib/trip";
import { useCurrency } from "@/lib/currency";
import { waLink } from "@/lib/site";
import { onImgError } from "@/lib/image";
import type { Experience, PersonaId } from "@/data/site";
import { countries } from "@/data/site";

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
      return { label: "Resident Rate", color: "bg-emerald-600", icon: <MapPin size={10} />, priceNote: "Local ID required" };
    case "school":
      return { label: "Educational", color: "bg-blue-600", icon: <GraduationCap size={10} />, priceNote: "Group rate applies" };
    case "wedding":
      return { label: "Romantic", color: "bg-rose-600", icon: <Heart size={10} />, priceNote: "Honeymoon deal" };
    case "business":
      return { label: "Tax Invoice", color: "bg-slate-800", icon: <ShieldCheck size={10} />, priceNote: "VAT Exclusive" };
    case "diaspora":
      return { label: "Homecoming", color: "bg-blue-sky", icon: <MapPin size={10} />, priceNote: "Family discount" };
    case "tourist":
      return { label: "Visitor Top Pick", color: "bg-blue-sky", icon: <ArrowRight size={10} />, priceNote: "All-inclusive" };
    default:
      return null;
  }
}

function countryCodes(item: Experience) {
  return item.countries?.length
    ? item.countries.map((c) => countries.find((x) => x.id === c)?.code ?? c.toUpperCase())
    : [];
}

export function ExperienceCard({ item }: { item: Experience }) {
  const isPackage = item.kind === "package";
  const { addToTrip, tripItems, persona } = useTrip();
  const { formatPrice } = useCurrency();
  const inTrip = tripItems.some((v) => v.id === item.id);
  const badge = useMemo(() => personaBadge(persona), [persona]);
  const codes = countryCodes(item);
  const location = codes.length ? codes.join(" · ") : `${item.city}, ${item.countryCode}`;

  const copyLink = () => {
    navigator.clipboard.writeText(`${window.location.origin}/item/${item.id}`);
  };

  return (
    <motion.div
      layout
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 30 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-300 hover:shadow-[0_20px_50px_-16px_rgba(26,82,118,0.25)]"
    >
      <Link
        to="/item/$slug"
        params={{ slug: item.id }}
        className="relative block h-60 overflow-hidden"
        aria-label={item.title}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-black/5 opacity-90" />
        <SmartImage
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full"
          imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
          onError={onImgError}
        />

        <div className="absolute left-4 top-4 flex items-center gap-2">
          {isPackage ? (
            <span className="chip bg-blue-deep text-white shadow-sm">
              <Flag size={11} />
              Multi-Day Package
            </span>
          ) : (
            <span className="chip bg-white/95 text-slate-700 shadow-sm backdrop-blur-sm">
              <MapPin size={11} />
              {location}
            </span>
          )}
        </div>

        <div className="absolute right-4 top-4 flex items-center gap-2">
          {badge && (
            <span className={`chip ${badge.color} text-white shadow-sm`}>
              {badge.icon}
              {badge.label}
            </span>
          )}
          <span className="chip bg-white/95 text-slate-700 shadow-sm backdrop-blur-sm">
            <Clock size={11} />
            {item.duration}
          </span>
        </div>

        <div className="absolute inset-x-4 bottom-4">
          <div className="flex items-center gap-1.5 text-white/90">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            <span className="text-sm font-semibold">{item.rating}</span>
            <span className="text-xs text-white/70">({item.reviewCount} reviews)</span>
          </div>
          {isPackage && (
            <div className="mt-1 text-xs font-semibold tracking-wide text-blue-sky">
              {item.duration} · {codes.length} Countries
            </div>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link to="/item/$slug" params={{ slug: item.id }} className="group/title">
          <h3 className="font-display text-lg font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover/title:text-blue-deep line-clamp-2">
            {item.title}
          </h3>
        </Link>

        <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">{item.description}</p>

        {item.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="chip bg-slate-100 text-slate-600">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
              {isPackage ? "From, per person sharing" : "Starting from"}
            </div>
            {item.priceNote ? (
              <div className="font-display text-lg font-bold text-slate-900">{item.priceNote}</div>
            ) : (
              <div className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold text-slate-900">
                  {formatPrice(item.price)}
                </span>
                {item.originalPrice && (
                  <span className="text-sm font-medium text-slate-400 line-through">
                    {formatPrice(item.originalPrice)}
                  </span>
                )}
                <span className="text-xs text-slate-500">{isPackage ? "pp" : "/person"}</span>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => window.open(waLink(`I'm interested in ${item.title}`), "_blank")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-whatsapp transition-all duration-200 hover:border-whatsapp hover:bg-whatsapp hover:text-white"
              aria-label={`Inquire about ${item.title}`}
            >
              <MessageCircle size={16} />
            </button>
            <button
              onClick={copyLink}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-200 hover:border-blue-deep hover:bg-blue-deep hover:text-white"
              aria-label={`Copy link to ${item.title}`}
            >
              <Link2 size={15} />
            </button>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <Link to="/item/$slug" params={{ slug: item.id }} className="w-full">
            <span className="btn-secondary w-full !py-2.5 text-xs">
              {isPackage ? "View The Journey" : "View Details"}
              <ArrowRight size={14} />
            </span>
          </Link>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => addToTrip(item)}
            className={`w-full rounded-full py-2.5 text-xs font-semibold transition-all duration-200 ${
              inTrip
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-blue-deep text-white hover:bg-blue-ocean"
            }`}
          >
            {inTrip ? (
              <>
                <Check size={14} className="mr-1.5 inline" />
                In Trip
              </>
            ) : (
              <>
                <Plus size={14} className="mr-1.5 inline" />
                Add to Trip
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
