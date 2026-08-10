import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Plus, Star, Check } from "lucide-react";

import type { Experience } from "@/data/experiences";
import { useCurrency } from "@/lib/currency";
import { useTrip } from "@/lib/trip";

export function ExperienceCard({ item }: { item: Experience }) {
  const { add, remove, has } = useTrip();
  const { formatPrice } = useCurrency();
  const added = has(item.slug);
  const visibleTags = item.tags.slice(0, 3);
  const extra = item.tags.length - visibleTags.length;

  return (
    <article className="card-hover flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card">
      <Link
        to="/item/$slug"
        params={{ slug: item.slug }}
        className="group relative block aspect-[4/3] overflow-hidden"
      >
        <img
          src={item.image}
          alt={item.title}
          width={1024}
          height={768}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent p-4">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-primary-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {item.location}, {item.countryCode}
          </p>
          <p className="mt-1 flex items-center gap-2 text-[11px] text-primary-foreground/85">
            <Clock className="h-3.5 w-3.5" />
            {item.duration}
            <span className="rounded-full bg-background/20 px-2 py-0.5">{item.inclusion}</span>
          </p>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <Link to="/item/$slug" params={{ slug: item.slug }} className="font-display text-lg font-bold leading-snug hover:text-primary">
            {item.title}
          </Link>
          <span className="flex shrink-0 items-center gap-1 text-sm font-semibold">
            <Star className="h-4 w-4 fill-chart-4 text-chart-4" />
            {item.rating}
            <span className="text-xs font-normal text-muted-foreground">({item.reviews})</span>
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {visibleTags.map((tag) => (
            <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
              #{tag}
            </span>
          ))}
          {extra > 0 && <span className="px-1 py-1 text-xs text-muted-foreground">+{extra} more</span>}
        </div>

        <div className="mt-6 flex items-end justify-between border-t border-border pt-5">
          <div>
            <p className="text-xs text-muted-foreground">Starting from</p>
            <p className="font-display text-2xl font-extrabold">
              {formatPrice(item.price)}
              <span className="text-sm font-medium text-muted-foreground">/person</span>
            </p>
          </div>
          <p className="text-xs text-muted-foreground">{item.saved} saved this week</p>
        </div>

        <div className="mt-5 flex gap-3">
          <Link
            to="/item/$slug"
            params={{ slug: item.slug }}
            className="flex-1 rounded-xl bg-primary px-4 py-3 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            View Details
          </Link>
          <button
            type="button"
            onClick={() => (added ? remove(item.slug) : add(item.slug))}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            {added ? "In Trip" : "Add to Trip"}
          </button>
        </div>
      </div>
    </article>
  );
}
