import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  Check,
  Clock,
  MapPin,
  MessageCircle,
  Plus,
  Star,
  Users,
} from "lucide-react";

import { ExperienceCard } from "@/components/site/ExperienceCard";
import { experiences, getExperience, type Experience } from "@/data/experiences";
import { waLink } from "@/lib/site";
import { useTrip } from "@/lib/trip";

export const Route = createFileRoute("/item/$slug")({
  loader: ({ params }): { item: Experience } => {
    const item = getExperience(params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Experience not found | Travel Africa" }, { name: "robots", content: "noindex" }] };
    }
    const { item } = loaderData;
    const title = `${item.title} — from $${item.price} | Travel Africa`;
    return {
      meta: [
        { title },
        { name: "description", content: item.summary },
        { property: "og:title", content: `${item.title} — ${item.location}, ${item.country}` },
        { property: "og:description", content: item.summary },
      ],
    };
  },
  component: ItemDetail,
});

function ItemDetail() {
  const { item } = Route.useLoaderData() as { item: Experience };
  const { add, remove, has } = useTrip();
  const added = has(item.slug);
  const related = experiences
    .filter((e) => e.slug !== item.slug && (e.country === item.country || e.activity === item.activity))
    .slice(0, 3);

  const bookMessage = `Hi! I'd like to book "${item.title}" (${item.location}, ${item.country}) at $${item.price}/person.`;

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          width={1920}
          height={1000}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Link
            to="/explorer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground/85 hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Explorer
          </Link>
          <p className="mt-8 flex flex-wrap items-center gap-4 text-xs text-primary-foreground/85">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" />
              {item.location}, {item.country}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              {item.duration}
            </span>
            <span className="rounded-full bg-background/15 px-3 py-1">{item.activity}</span>
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold text-primary-foreground sm:text-5xl">
            {item.title}
          </h1>
          <p className="mt-5 flex items-center gap-2 text-sm text-primary-foreground">
            <Star className="h-4 w-4 fill-chart-4 text-chart-4" />
            <span className="font-bold">{item.rating}</span>
            <span className="text-primary-foreground/80">({item.reviews} reviews)</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid lg:grid-cols-[1fr_380px] lg:px-8">
        <div>
          <p className="text-base leading-relaxed text-muted-foreground">{item.summary}</p>

          <h2 className="mt-12 text-2xl font-extrabold">Highlights</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {item.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 rounded-xl bg-surface p-4 text-sm">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                {h}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 text-2xl font-extrabold">Your day</h2>
          <ol className="mt-5 space-y-5 border-l border-border pl-8">
            {item.itinerary.map((step) => (
              <li key={step.time} className="relative">
                <span className="absolute -left-[2.15rem] top-1.5 h-3 w-3 rounded-full bg-primary" />
                <p className="font-display text-sm font-bold">{step.time}</p>
                <p className="mt-1 text-sm text-muted-foreground">{step.detail}</p>
              </li>
            ))}
          </ol>

          <h2 className="mt-12 text-2xl font-extrabold">What's included</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {item.includes.map((inc) => (
              <li key={inc} className="flex items-start gap-3 text-sm text-muted-foreground">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                {inc}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <aside className="mt-12 lg:mt-0">
          <div className="rounded-2xl border border-border bg-card p-7 shadow-lift lg:sticky lg:top-28">
            <p className="text-xs text-muted-foreground">Starting from</p>
            <p className="mt-1 font-display text-4xl font-extrabold">
              ${item.price}
              <span className="text-sm font-medium text-muted-foreground">/person</span>
            </p>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <Users className="h-4 w-4" />
              {item.inclusion} · {item.saved} saved this week
            </p>

            <a
              href={waLink(bookMessage)}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-4 text-sm font-bold text-brand-foreground"
            >
              <MessageCircle className="h-4 w-4" />
              Book on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => (added ? remove(item.slug) : add(item.slug))}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border px-6 py-4 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              {added ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {added ? "In your trip" : "Add to Trip"}
            </button>

            <ul className="mt-7 space-y-3 border-t border-border pt-6 text-xs text-muted-foreground">
              <li>Free cancellation up to 48 hours before</li>
              <li>Licensed local guide on every departure</li>
              <li>Supports the Book &amp; Pen school programme</li>
            </ul>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section className="bg-surface py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-extrabold sm:text-3xl">You may also like</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ExperienceCard key={r.slug} item={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
