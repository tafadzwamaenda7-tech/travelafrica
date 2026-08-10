import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Compass, MapPin, MessageCircle, Star, Users } from "lucide-react";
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
  { name: "Victoria Falls", country: "Zimbabwe", image: destVictoriaFalls, tours: 12 },
  { name: "Okavango Delta", country: "Botswana", image: destOkavango, tours: 8 },
  { name: "Lower Zambezi", country: "Zambia", image: destZambezi, tours: 6 },
  { name: "Sunset Cruise", country: "Zambezi River", image: destSunsetCruise, tours: 5 },
];

const stats = [
  { value: "2023", label: "Local Expertise Since" },
  { value: "4", label: "Countries Covered" },
  { value: "15,000+", label: "Travelers Hosted" },
  { value: "4.9/5", label: "Guest Rating" },
];

const audiences: Audience[] = [
  "International",
  "Local (Zim)",
  "Diaspora",
  "Educational",
  "Wedding",
  "Business",
];

function Home() {
  const [audience, setAudience] = useState<Audience>("International");
  const filtered = experiences.filter((e) => e.audiences.includes(audience)).slice(0, 6);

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
          <p className="eyebrow text-primary-foreground/85">Victoria Falls · Zimbabwe</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] text-primary-foreground sm:text-5xl lg:text-6xl">
            Discover Southern Africa Like Never Before
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
            Safaris, river cruises, cultural encounters and seamless transfers — designed and guided
            by locals who call this place home.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/explorer"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-sm font-bold text-brand-foreground shadow-lift transition-transform hover:scale-[1.02]"
            >
              <Compass className="h-4 w-4" />
              Start Exploring
            </Link>
            <a
              href={waLink("Hi! I'd like help planning a Southern Africa trip.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 bg-background/10 px-8 py-4 text-sm font-bold text-primary-foreground backdrop-blur transition-colors hover:bg-background/20"
            >
              <MessageCircle className="h-4 w-4" />
              Plan on WhatsApp
            </a>
          </div>

          <dl className="mt-16 grid max-w-3xl grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-primary-foreground/15 bg-background/10 p-5 backdrop-blur">
                <dt className="text-xs uppercase tracking-wide text-primary-foreground/75">{s.label}</dt>
                <dd className="mt-2 font-display text-2xl font-extrabold text-primary-foreground">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-primary">Top Destinations</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Where will you go first?</h2>
          </div>
          <Link to="/explorer" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
            View all destinations <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
                <p className="flex items-center gap-1.5 text-xs text-primary-foreground/85">
                  <MapPin className="h-3.5 w-3.5" />
                  {d.country}
                </p>
                <p className="mt-1 font-display text-lg font-bold text-primary-foreground">{d.name}</p>
                <p className="mt-1 text-xs text-primary-foreground/80">{d.tours} experiences</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="eyebrow text-primary">Adventures For Everyone</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Find your kind of trip</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Whether you're flying in from abroad, road-tripping from Harare, or bringing a school
              group, we tailor every itinerary to your group.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {audiences.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAudience(a)}
                className={
                  a === audience
                    ? "rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                    : "rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                }
              >
                {a}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <ExperienceCard key={item.slug} item={item} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/explorer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-foreground"
            >
              Browse all experiences <ArrowRight className="h-4 w-4" />
            </Link>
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
            <p className="eyebrow text-brand">Community Impact</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">The Book &amp; Pen Initiative</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Every booking contributes school supplies to rural classrooms around Victoria Falls.
              Travelers can also visit a school in person and hand over the books themselves — one of
              the most moving mornings of any trip.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: BookOpen, text: "Exercise books, pens and stationery packs delivered termly" },
                { icon: Users, text: "Community-led school partnerships, no middlemen" },
                { icon: Star, text: "Optional in-person school visits on any itinerary" },
              ].map((row) => (
                <li key={row.text} className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-brand">
                    <row.icon className="h-5 w-5" />
                  </span>
                  <span className="pt-2 text-sm text-muted-foreground">{row.text}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/book-and-pen"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-sm font-bold text-brand-foreground"
            >
              Learn about Book &amp; Pen <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-surface-2 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold sm:text-4xl">Ready when you are</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Send us your dates and group size on WhatsApp and we'll come back with a tailored
            itinerary and a clear price — usually within a few minutes.
          </p>
          <a
            href={waLink("Hi! Here are my dates and group size:")}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-sm font-bold text-brand-foreground shadow-lift"
          >
            <MessageCircle className="h-4 w-4" />
            Message Travel Africa
          </a>
        </div>
      </section>
    </>
  );
}
