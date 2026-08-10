import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { useState } from "react";

import { ExperienceCard } from "@/components/site/ExperienceCard";
import { experiences, type Audience } from "@/data/experiences";
import { waLink } from "@/lib/site";
import heroFalls from "@/assets/hero-falls.jpg";
import destVictoriaFalls from "@/assets/dest-victoria-falls.jpg";
import destOkavango from "@/assets/dest-okavango.jpg";
import destZambezi from "@/assets/dest-zambezi.jpg";
import destSunsetCruise from "@/assets/dest-sunset-cruise.jpg";
import classroom from "@/assets/classroom.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Travel Africa Agency — Discover Southern Africa Like Never Before" },
      {
        name: "description",
        content:
          "Locally owned Victoria Falls agency offering safaris, Zambezi cruises, cultural tours and transfers across Zimbabwe, Zambia, Botswana and Namibia.",
      },
      { property: "og:title", content: "Discover Southern Africa Like Never Before" },
      {
        property: "og:description",
        content:
          "Safaris, river cruises and cultural experiences planned by local guides in Victoria Falls. Book instantly on WhatsApp.",
      },
    ],
  }),
  component: Home,
});

const destinations = [
  {
    name: "Victoria Falls",
    country: "Zimbabwe",
    tagline: "World's Largest Waterfall",
    image: destVictoriaFalls,
  },
  { name: "Okavango Delta", country: "Botswana", tagline: "UNESCO World Heritage", image: destOkavango },
  { name: "Lower Zambezi", country: "Zambia", tagline: "Premier Safari Destination", image: destZambezi },
  { name: "Sunset Cruise", country: "Zambezi River", tagline: "Zambezi River Experience", image: destSunsetCruise },
];

const stats = [
  { value: "4 Countries", label: "Zimbabwe, Zambia, Botswana, Namibia" },
  { value: "15,000+ Travelers", label: "Satisfied clients worldwide" },
  { value: "4.9/5 Rating", label: "Consistent excellence" },
  { value: "Community Impact", label: "Supporting local education" },
];

const audiences: Audience[] = [
  "International",
  "Local (Zim)",
  "Diaspora",
  "Educational",
  "Wedding",
  "Business",
];

const WILD_AFRICA_VIDEO =
  "https://www.youtube.com/embed/-1ikXOSEFjc?autoplay=1&mute=1&loop=1&playlist=-1ikXOSEFjc";

type Filter = Audience | "All";

function Home() {
  const [filter, setFilter] = useState<Filter>("International");
  const filtered =
    filter === "All" ? experiences : experiences.filter((e) => e.audiences.includes(filter));

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroFalls}
          alt="Aerial view of Victoria Falls with mist rising from the Zambezi gorge"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8 lg:py-40">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.05] text-primary-foreground sm:text-5xl lg:text-6xl">
            Discover Southern Africa Like Never Before
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
            Expertly crafted journeys across Zimbabwe, Zambia, Botswana &amp; Namibia with local
            professional guidance.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((d) => (
            <Link
              key={d.name}
              to="/explorer"
              className="card-hover group relative block overflow-hidden rounded-2xl shadow-card"
            >
              <img
                src={d.image}
                alt={`${d.name}, ${d.country}`}
                width={800}
                height={1000}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="hero-overlay absolute inset-0" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-lg font-bold text-primary-foreground">{d.name}</p>
                <p className="mt-1 text-xs text-primary-foreground/80">{d.tagline}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold sm:text-4xl">Local Expertise Since 2023</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Based in Victoria Falls with deep knowledge across Southern Africa
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div
                key={s.value}
                className="rounded-2xl border border-border bg-card p-6 text-center shadow-card"
              >
                <p className="font-display text-2xl font-extrabold">{s.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            {filter === "All" ? "Choose Your Travel Style" : `Personalized For ${filter}`}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {filter === "All"
              ? "Select your traveler type for personalized recommendations and pricing"
              : "Hand-picked adventures selected for your travel style"}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm font-medium text-muted-foreground">Filter by:</span>
          {(["All", ...audiences] as Filter[]).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setFilter(a)}
              className={
                a === filter
                  ? "rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                  : "rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              }
            >
              {a}
            </button>
          ))}
        </div>

        <div className="mt-12 text-center">
          <h3 className="text-xl font-bold">Your Adventures</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {filtered.length} experience{filtered.length === 1 ? "" : "s"} available
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <ExperienceCard key={item.slug} item={item} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/explorer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-foreground"
          >
            View All Adventures <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="eyebrow text-primary">Wild Africa Experience</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">See Yourself Here</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Watch what an African adventure looks like. This is what awaits you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-2.5 text-sm font-semibold text-background shadow-lg transition-colors hover:bg-foreground/80"
            >
              View Full Gallery <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={waLink(
                "Hi! I saw your wild Africa video and I'd like to book a similar adventure.",
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-lg transition-colors hover:opacity-90"
            >
              <MessageCircle className="h-4 w-4" />
              Book This Experience
            </a>
          </div>
          <div className="mt-10 overflow-hidden rounded-2xl bg-black shadow-2xl">
            <iframe
              src={WILD_AFRICA_VIDEO}
              title="Wild Africa Experience"
              className="aspect-video w-full"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl shadow-lift">
            <img
              src={classroom}
              alt="Zimbabwean pupils in a rural classroom with new exercise books"
              width={1200}
              height={900}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <p className="eyebrow text-brand">Book &amp; Pen Initiative</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Your Travel Transforms Local Education
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Every booking contributes directly to purchasing school supplies for rural communities
              in Zimbabwe.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-card">
                <p className="font-display text-3xl font-extrabold text-brand">2,500+</p>
                <p className="mt-1 text-sm text-muted-foreground">Students Assisted</p>
              </div>
              <div className="rounded-2xl border border-border bg-card p-6 text-center shadow-card">
                <p className="font-display text-3xl font-extrabold text-brand">14</p>
                <p className="mt-1 text-sm text-muted-foreground">Schools Supported</p>
              </div>
            </div>
            <Link
              to="/book-and-pen"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-sm font-bold text-brand-foreground"
            >
              Learn How We Give Back <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}