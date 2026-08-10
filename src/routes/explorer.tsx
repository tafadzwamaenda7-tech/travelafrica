import { createFileRoute } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";

import { ExperienceCard } from "@/components/site/ExperienceCard";
import {
  experiences,
  type Activity,
  type Audience,
  type Country,
} from "@/data/experiences";
import { useCurrency } from "@/lib/currency";
import { waLink } from "@/lib/site";
import heroExplorer from "@/assets/hero-explorer.jpg";

export const Route = createFileRoute("/explorer")({
  head: () => ({
    meta: [
      { title: "Explorer — Browse Safaris, Cruises & Stays | Travel Africa" },
      {
        name: "description",
        content:
          "Search and filter every Travel Africa experience by country, activity, traveler type and budget across Zimbabwe, Zambia, Botswana and Namibia.",
      },
      { property: "og:title", content: "Explorer — Browse Southern Africa Experiences" },
      {
        property: "og:description",
        content: "Filter safaris, river cruises, lodges, transfers and car hire by country and budget.",
      },
    ],
  }),
  component: Explorer,
});

const countries: Country[] = ["Zimbabwe", "Zambia", "Botswana", "Namibia"];
const activityList: Activity[] = [
  "Safari",
  "Cruise",
  "Village Tour",
  "Accommodation",
  "Car Rental",
  "Transfer",
  "Event",
];
const audienceList: Audience[] = [
  "International",
  "Local (Zim)",
  "Diaspora",
  "Educational",
  "Wedding",
  "Business",
];

type Sort = "featured" | "price-asc" | "price-desc" | "rating";

function Explorer() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState<Country | "All">("All");
  const [activity, setActivity] = useState<Activity | "All">("All");
  const [audience, setAudience] = useState<Audience | "All">("All");
  const [maxPrice, setMaxPrice] = useState(600);
  const [sort, setSort] = useState<Sort>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = experiences.filter((e) => {
      if (country !== "All" && e.country !== country) return false;
      if (activity !== "All" && e.activity !== activity) return false;
      if (audience !== "All" && !e.audiences.includes(audience)) return false;
      if (e.price > maxPrice) return false;
      if (
        q &&
        !`${e.title} ${e.location} ${e.summary} ${e.tags.join(" ")}`.toLowerCase().includes(q)
      )
        return false;
      return true;
    });

    switch (sort) {
      case "price-asc":
        return [...list].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...list].sort((a, b) => b.price - a.price);
      case "rating":
        return [...list].sort((a, b) => b.rating - a.rating);
      default:
        return list;
    }
  }, [query, country, activity, audience, maxPrice, sort]);

  const reset = () => {
    setQuery("");
    setCountry("All");
    setActivity("All");
    setAudience("All");
    setMaxPrice(600);
    setSort("featured");
  };

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroExplorer}
          alt="Safari vehicle crossing golden grassland at sunrise"
          width={1920}
          height={800}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.05] text-primary-foreground sm:text-5xl">
            Explore Southern Africa
          </h1>
          <p className="mt-5 max-w-xl text-sm text-primary-foreground/90 sm:text-base">
            Curated experiences across Zimbabwe, Zambia, Botswana &amp; Namibia. Expert local
            guides, authentic encounters.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#experiences"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-lift"
            >
              Browse Experiences
            </a>
            <a
              href={waLink("Hi! I'd like help planning a Southern Africa trip.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/40 bg-background/10 px-6 py-3 text-sm font-bold text-primary-foreground backdrop-blur transition-colors hover:bg-background/20"
            >
              Learn More
            </a>
          </div>

          <div className="mt-8 flex max-w-2xl items-center gap-3 rounded-2xl bg-background p-2 shadow-lift">
            <Search className="ml-3 h-5 w-5 shrink-0 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search destinations, activities, or tags..."
              aria-label="Search experiences"
              className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid lg:grid-cols-[280px_1fr] lg:px-8">
        <aside className={`${filtersOpen ? "block" : "hidden"} lg:block`}>
          <div className="rounded-2xl border border-border bg-card p-6 shadow-card lg:sticky lg:top-28">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold">Filters</h2>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary"
              >
                <X className="h-3.5 w-3.5" /> Reset
              </button>
            </div>

            <FilterGroup
              label="Country"
              options={["All", ...countries]}
              value={country}
              onChange={(v) => setCountry(v as Country | "All")}
            />
            <FilterGroup
              label="Activity"
              options={["All", ...activityList]}
              value={activity}
              onChange={(v) => setActivity(v as Activity | "All")}
            />
            <FilterGroup
              label="Traveler Type"
              options={["All", ...audienceList]}
              value={audience}
              onChange={(v) => setAudience(v as Audience | "All")}
            />

            <div className="mt-7 border-t border-border pt-6">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Max Budget
              </p>
              <p className="mt-3 font-display text-xl font-extrabold">${maxPrice}</p>
              <input
                type="range"
                min={50}
                max={600}
                step={10}
                value={maxPrice}
                aria-label="Maximum price per person"
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 w-full accent-primary"
              />
            </div>
          </div>
        </aside>

        <div className="mt-8 lg:mt-0">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{results.length}</span> results
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <CurrencyToggle />
              <label className="flex items-center gap-3 text-sm">
                <span className="text-muted-foreground">Sort by</span>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="rating">Top rated</option>
                </select>
              </label>
            </div>
          </div>

          <h2 id="experiences" className="mt-10 font-display text-2xl font-extrabold">
            Explore Experiences
          </h2>

          {results.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-border p-14 text-center">
              <p className="font-display text-lg font-bold">No experiences match those filters</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Try widening your budget or clearing a filter.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((item) => (
                <ExperienceCard key={item.slug} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="mt-7 border-t border-border pt-6">
      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{label}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={
              opt === value
                ? "rounded-full bg-primary px-3.5 py-2 text-xs font-semibold text-primary-foreground"
                : "rounded-full bg-muted px-3.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            }
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function CurrencyToggle() {
  const { currency, setCurrency } = useCurrency();
  return (
    <div className="flex items-center gap-1 rounded-xl border border-border bg-background p-1">
      <button
        type="button"
        onClick={() => setCurrency("USD")}
        className={
          currency === "USD"
            ? "rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground"
            : "rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        }
      >
        $
      </button>
      <button
        type="button"
        onClick={() => setCurrency("ZWL")}
        className={
          currency === "ZWL"
            ? "rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-primary-foreground"
            : "rounded-lg px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        }
      >
        ZW$
      </button>
    </div>
  );
}
