import { createFileRoute } from "@tanstack/react-router";
import { Camera, MessageCircle } from "lucide-react";
import { useState } from "react";

import { waLink } from "@/lib/site";
import heroGallery from "@/assets/hero-gallery.jpg";
import expHwange from "@/assets/exp-hwange.jpg";
import expManaPools from "@/assets/exp-mana-pools.jpg";
import expGonarezhou from "@/assets/exp-gonarezhou.jpg";
import expChobe from "@/assets/exp-chobe.jpg";
import expSossusvlei from "@/assets/exp-sossusvlei.jpg";
import expDevilsPool from "@/assets/exp-devils-pool.jpg";
import expVillage from "@/assets/exp-village.jpg";
import expLodge from "@/assets/exp-lodge.jpg";
import expTransfer from "@/assets/exp-transfer.jpg";
import destVictoriaFalls from "@/assets/dest-victoria-falls.jpg";
import destOkavango from "@/assets/dest-okavango.jpg";
import destSunsetCruise from "@/assets/dest-sunset-cruise.jpg";
import classroom from "@/assets/classroom.jpg";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Guest Moments Across Southern Africa | Travel Africa" },
      {
        name: "description",
        content:
          "Photos from our safaris, Zambezi cruises, cultural visits and lodges across Zimbabwe, Zambia, Botswana and Namibia.",
      },
      { property: "og:title", content: "Gallery — Guest Moments" },
      {
        property: "og:description",
        content: "Real photographs from Travel Africa safaris, cruises and community visits.",
      },
    ],
  }),
  component: Gallery,
});

const categories = ["All", "Wildlife", "Water", "Culture", "Stays"] as const;
type Category = (typeof categories)[number];

const photos: { src: string; alt: string; caption: string; category: Exclude<Category, "All"> }[] = [
  { src: expHwange, alt: "Elephant herd on the Ngamo Plains in Hwange", caption: "Ngamo Plains, Hwange", category: "Wildlife" },
  { src: destVictoriaFalls, alt: "Victoria Falls in full flood", caption: "Mosi-oa-Tunya at peak flow", category: "Water" },
  { src: expManaPools, alt: "Walking safari guide in Mana Pools", caption: "On foot in Mana Pools", category: "Wildlife" },
  { src: destSunsetCruise, alt: "Sunset cruise boat on the Zambezi", caption: "Zambezi golden hour", category: "Water" },
  { src: expVillage, alt: "Guests meeting villagers near Victoria Falls", caption: "Chinotimba community visit", category: "Culture" },
  { src: expChobe, alt: "Elephants drinking on the Chobe riverfront", caption: "Chobe riverfront, Botswana", category: "Wildlife" },
  { src: expDevilsPool, alt: "Swimmers at Devil's Pool on the lip of the falls", caption: "Devil's Pool, Zambia", category: "Water" },
  { src: expLodge, alt: "Lodge suite deck overlooking the Zambezi", caption: "Zambezi View Lodge", category: "Stays" },
  { src: destOkavango, alt: "Mokoro poled through Okavango Delta channels", caption: "Okavango channels", category: "Water" },
  { src: expSossusvlei, alt: "Red dunes of Sossusvlei at dawn", caption: "Sossusvlei sunrise", category: "Wildlife" },
  { src: classroom, alt: "Pupils receiving Book and Pen supplies", caption: "Book & Pen delivery day", category: "Culture" },
  { src: expTransfer, alt: "Travel Africa guide welcoming guests at the airport", caption: "Airport welcome, VFA", category: "Stays" },
  { src: expGonarezhou, alt: "Chilojo Cliffs in Gonarezhou National Park", caption: "Chilojo Cliffs, Gonarezhou", category: "Wildlife" },
];

function Gallery() {
  const [category, setCategory] = useState<Category>("All");
  const shown = category === "All" ? photos : photos.filter((p) => p.category === category);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroGallery}
          alt="Guests photographing wildlife from an open safari vehicle"
          width={1920}
          height={800}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <p className="eyebrow text-primary-foreground/85">Gallery</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold text-primary-foreground sm:text-5xl">
            Guest Moments
          </h1>
          <p className="mt-5 max-w-xl text-sm text-primary-foreground/90 sm:text-base">
            Unfiltered frames from the road, the river and the classrooms we support.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-3">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={
                c === category
                  ? "rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
                  : "rounded-full border border-border bg-background px-6 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              }
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3">
          {shown.map((p) => (
            <figure
              key={p.caption}
              className="card-hover mb-6 break-inside-avoid overflow-hidden rounded-2xl bg-card shadow-card"
            >
              <img
                src={p.src}
                alt={p.alt}
                width={1024}
                height={768}
                loading="lazy"
                className="w-full object-cover"
              />
              <figcaption className="flex items-center gap-2 p-5 text-sm text-muted-foreground">
                <Camera className="h-4 w-4 text-primary" />
                {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-10 rounded-3xl bg-surface p-10 text-center">
          <h2 className="text-2xl font-extrabold sm:text-3xl">Your photo could be next</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
            Tell us what you want to see and we'll build the trip around it.
          </p>
          <a
            href={waLink("Hi! I'd love to plan a photography-focused trip.")}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-sm font-bold text-brand-foreground"
          >
            <MessageCircle className="h-4 w-4" />
            Plan your trip
          </a>
        </div>
      </section>
    </>
  );
}
