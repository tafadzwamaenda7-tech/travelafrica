import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  BadgeCheck,
  BedDouble,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  Clock,
  Flag,
  Footprints,
  Globe,
  Helicopter,
  Info,
  MapPin,
  MessageCircle,
  PawPrint,
  Plane,
  Plus,
  Quote,
  ShieldCheck,
  Ship,
  Sparkles,
  Star,
  Sun,
  Target,
  Users,
  Utensils,
  X,
  ZoomIn,
} from "lucide-react";
import { useState } from "react";

import { experiences, countries, img, type Experience } from "@/data/site";
import { useTrip } from "@/lib/trip";
import { useCurrency } from "@/lib/currency";
import { waLink } from "@/lib/site";

export const Route = createFileRoute("/item/$slug")({
  loader: ({ params }): { item: Experience } => {
    const item = experiences.find((e) => e.id === params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Experience not found" }, { name: "robots", content: "noindex" }] };
    }
    const { item } = loaderData;
    const isPackage = item.kind === "package";
    return {
      meta: [
        { title: `${item.title} | ${isPackage ? "Multi-Day Safari Package" : `${item.city}, ${item.countryCode}`}` },
        {
          name: "description",
          content: `${item.longDescription} | ${item.duration} | Starting from $${item.price} per person. Expert-guided ${item.category} experience in ${item.city}.`,
        },
        {
          name: "keywords",
          content: `${item.title}, ${item.city} ${item.countryCode}, ${item.category}, ${item.tags.join(", ")}, African safari, Victoria Falls, travel agency`,
        },
        { property: "og:url", content: `https://www.travelafrica.co.zw/item/${item.id}` },
      ],
    };
  },
  component: ItemDetail,
});

type JournalImage = { src: string; alt: string; aspect: string };
type Journal = { match: string[]; cols: 2 | 3 | 1; images: JournalImage[] };

const journals: Journal[] = [
  {
    match: ["Hwange Elephant Safari"],
    cols: 3,
    images: [
      { src: "/elphant 1.jpg", alt: "Elephant in Hwange", aspect: "aspect-[4/5]" },
      { src: "/elphant 2.jpg", alt: "Elephant herd in Hwange", aspect: "aspect-square" },
      { src: "/elphant 3.jpg", alt: "Elephant close-up in Hwange", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Mana Pools Walking Safari"],
    cols: 3,
    images: [
      { src: "/mana pools 1.jpg", alt: "Mana Pools landscape", aspect: "aspect-[4/5]" },
      { src: "/mana pools 2.jpg", alt: "Mana Pools wildlife", aspect: "aspect-square" },
      { src: "/Mana Pools Walking Safari_ Zimbabwe.jpg", alt: "Mana Pools Walking Safari", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Gonarezhou Remote Safari"],
    cols: 3,
    images: [
      { src: "/gono1.jpg", alt: "Gonarezhou landscape", aspect: "aspect-[4/5]" },
      { src: "/gono2.jpg", alt: "Gonarezhou wildlife", aspect: "aspect-square" },
      { src: "/gono3.jpg", alt: "Gonarezhou safari", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Matusadona Lake Safari"],
    cols: 3,
    images: [
      { src: "/mudo1.jpg", alt: "Matusadona lake view", aspect: "aspect-[4/5]" },
      { src: "/mudo2.jpg", alt: "Matusadona wildlife", aspect: "aspect-square" },
      { src: "/mudo3.jpg", alt: "Matusadona safari", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Lake Kariba Houseboat"],
    cols: 3,
    images: [
      { src: "/kariba1.jpg", alt: "Lake Kariba houseboat", aspect: "aspect-[4/5]" },
      { src: "/kariba2.jpg", alt: "Lake Kariba sunset", aspect: "aspect-square" },
      { src: "/kariba 3.jpg", alt: "Lake Kariba experience", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Pure Africa Sunset Cruise", "Pure Africa Lunch Cruise"],
    cols: 2,
    images: [
      { src: "/486684033_1096531555849110_8581358281701403874_n.jpg", alt: "Pure Africa cruise experience", aspect: "aspect-[4/5]" },
      { src: "/486480074_1096793549156244_4467759046054382072_n.jpg", alt: "Pure Africa dining", aspect: "aspect-square" },
      { src: "/487548085_1100956965406569_3903795294616124303_n.jpg", alt: "Pure Africa sunset", aspect: "aspect-[4/5]" },
      { src: "/487980286_1102174441951488_6871428034751282196_n.jpg", alt: "Pure Africa premium experience", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Victoria Falls: Sunset Cruise and Dinner at The Eatery"],
    cols: 3,
    images: [
      { src: "/sunset1.jpeg", alt: "Zambezi Explorer sunset cruise", aspect: "aspect-[4/5]" },
      { src: "/sunset2.jpeg", alt: "Sunset views over the Zambezi River", aspect: "aspect-square" },
      { src: "/sunset3.jpeg", alt: "Luxury and Signature Deck on the Zambezi Explorer", aspect: "aspect-[4/5]" },
      { src: "/sunset4.jpeg", alt: "Wildlife viewing from the river", aspect: "aspect-square" },
      { src: "/sunset5.jpeg", alt: "Refreshing beverages on board", aspect: "aspect-[4/5]" },
      { src: "/sunset6.jpeg", alt: "Signature Deck gourmet canapés", aspect: "aspect-square" },
      { src: "/sunset7.jpeg", alt: "Lantern-lit riverside dinner at The Eatery", aspect: "aspect-[4/5]" },
      { src: "/sunset8.jpeg", alt: "Three-course dinner beside the Zambezi", aspect: "aspect-square" },
      { src: "/sunset9.jpeg", alt: "Evening hospitality at The Eatery", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Victoria Falls: 2-Hour Luxury Zambezi River Sunset Cruise"],
    cols: 3,
    images: [
      { src: "/lux1.jpeg", alt: "Zambezi Explorer luxury sunset cruise", aspect: "aspect-[4/5]" },
      { src: "/lux2.jpeg", alt: "Sunset over the Zambezi River", aspect: "aspect-square" },
      { src: "/lux3.jpeg", alt: "Signature Deck premium service", aspect: "aspect-[4/5]" },
      { src: "/lux4.jpeg", alt: "Luxury Deck lounge seating", aspect: "aspect-square" },
      { src: "/lux5.jpeg", alt: "Wildlife along the Zambezi River", aspect: "aspect-[4/5]" },
      { src: "/lux6.jpeg", alt: "Canapés and beverages on board", aspect: "aspect-square" },
      { src: "/lux7.jpeg", alt: "Victoria Falls spray in the distance", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Victoria Falls: Private Sunset Cruise on the Zambezi River with Kalunda"],
    cols: 3,
    images: [
      { src: "/pri1.jpeg", alt: "Private sunset cruise aboard Kalunda", aspect: "aspect-[4/5]" },
      { src: "/pri2.jpeg", alt: "Kalunda cruising the Zambezi River", aspect: "aspect-square" },
      { src: "/pri3.jpeg", alt: "Peaceful river channels away from the crowds", aspect: "aspect-[4/5]" },
      { src: "/pri4.jpeg", alt: "Canapés and premium beverages on board", aspect: "aspect-square" },
      { src: "/pri5.jpeg", alt: "Orange-tinged sunset over the Zambezi", aspect: "aspect-[4/5]" },
      { src: "/pri6.jpeg", alt: "Attentive private service on Kalunda", aspect: "aspect-square" },
    ],
  },
  {
    match: ["From Victoria Falls: Zip Line from the Victoria Falls Bridge"],
    cols: 3,
    images: [
      { src: "/jum1.jpeg", alt: "Zip line from the Victoria Falls Bridge", aspect: "aspect-[4/5]" },
      { src: "/jum2.jpeg", alt: "Launching into the Batoka Gorge", aspect: "aspect-square" },
      { src: "/jum3.jpeg", alt: "Zambezi River far below the bridge", aspect: "aspect-[4/5]" },
      { src: "/jum4.jpeg", alt: "Harnessed and ready to zip across", aspect: "aspect-square" },
      { src: "/jum5.jpeg", alt: "Victoria Falls Bridge zip line experience", aspect: "aspect-[4/5]" },
      { src: "/jum6.jpeg", alt: "Sights over the Zambezi gorge", aspect: "aspect-square" },
      { src: "/jum7.jpeg", alt: "Adrenaline rush across the chasm", aspect: "aspect-[4/5]" },
      { src: "/jum8.jpeg", alt: "Expert zip line guides", aspect: "aspect-square" },
      { src: "/jum9.jpeg", alt: "Arriving on the Zimbabwean side of the bridge", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Victoria Falls: Jetboat Adventure Experience"],
    cols: 3,
    images: [
      { src: "/jet1.jpeg", alt: "Adventure Jetboat beneath Victoria Falls", aspect: "aspect-[4/5]" },
      { src: "/jet2.jpeg", alt: "Approaching the Boiling Pot", aspect: "aspect-square" },
      { src: "/jet3.jpeg", alt: "Spray and mist from Victoria Falls", aspect: "aspect-[4/5]" },
      { src: "/jet4.jpeg", alt: "Jetboat navigating the rapids", aspect: "aspect-square" },
      { src: "/jet5.jpeg", alt: "Batoka Gorge cliffs and lush flora", aspect: "aspect-[4/5]" },
      { src: "/jet6.jpeg", alt: "435-horsepower Adventure Jetboat", aspect: "aspect-square" },
      { src: "/jet7.jpeg", alt: "Thundering might of Victoria Falls from below", aspect: "aspect-[4/5]" },
      { src: "/jet8.jpeg", alt: "Life jackets and helmets on board", aspect: "aspect-square" },
      { src: "/jet9.jpeg", alt: "Speeding through the Batoka Gorge", aspect: "aspect-[4/5]" },
      { src: "/jet10.jpeg", alt: "Up close to the Falls", aspect: "aspect-square" },
      { src: "/jet11.jpeg", alt: "Adrenaline-fuelled jetboat ride", aspect: "aspect-[4/5]" },
      { src: "/jet12.jpeg", alt: "Zambezi rapids and spray", aspect: "aspect-square" },
      { src: "/jet13.jpeg", alt: "Victoria Falls Jetboat Adventure Experience", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Victoria Falls Bridge Bungee Jump"],
    cols: 3,
    images: [
      { src: "/bun1.jpeg", alt: "Bungee jump off the Victoria Falls Bridge", aspect: "aspect-[4/5]" },
      { src: "/bun2.jpeg", alt: "Four seconds of freefall into the gorge", aspect: "aspect-square" },
      { src: "/bun3.jpeg", alt: "111 metres above the Zambezi River", aspect: "aspect-[4/5]" },
      { src: "/bun4.jpeg", alt: "Harness and jumpmaster safety briefing", aspect: "aspect-square" },
      { src: "/bun5.jpeg", alt: "Leaping from the bridge catwalk", aspect: "aspect-[4/5]" },
      { src: "/bun6.jpeg", alt: "Victoria Falls Bridge bungee cord", aspect: "aspect-square" },
      { src: "/bun7.jpeg", alt: "The Batoka Gorge below the bridge", aspect: "aspect-[4/5]" },
      { src: "/bun8.jpeg", alt: "Bungee certificate moment", aspect: "aspect-square" },
      { src: "/bun9.jpeg", alt: "Hoisted back up to the catwalk", aspect: "aspect-[4/5]" },
      { src: "/bun10.jpeg", alt: "Victoria Falls Bridge bungee experience", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Livingstone: Zambezi River Quarter-Day Rafting Adventure"],
    cols: 3,
    images: [
      { src: "/water1.jpeg", alt: "Rafting on the Zambezi River", aspect: "aspect-[4/5]" },
      { src: "/water2.jpeg", alt: "Big Water Thrill through Grade IV–V rapids", aspect: "aspect-square" },
      { src: "/water3.jpeg", alt: "Batoka Gorge rafting adventure", aspect: "aspect-[4/5]" },
      { src: "/water4.jpeg", alt: "Professional rafting guides and safety orientation", aspect: "aspect-square" },
      { src: "/water5.jpeg", alt: "Paddling the Boiling Pot below Victoria Falls", aspect: "aspect-[4/5]" },
      { src: "/water6.jpeg", alt: "Family-friendly rapids on the Zambezi", aspect: "aspect-square" },
      { src: "/water7.jpeg", alt: "Waves and spray in the gorge", aspect: "aspect-[4/5]" },
      { src: "/water8.jpeg", alt: "Rafting safety gear", aspect: "aspect-square" },
      { src: "/water9.jpeg", alt: "Swimming under Victoria Falls", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Victoria Falls: Theatre Simunye The Spirit of Africa, Zimbabwe"],
    cols: 3,
    images: [
      { src: "/spi1.jpeg", alt: "Simunye: The Spirit of Africa theatre production", aspect: "aspect-[4/5]" },
      { src: "/spi2.jpeg", alt: "Bomani and Ndlovu on stage", aspect: "aspect-square" },
      { src: "/spi3.jpeg", alt: "Captivating puppetry at Victoria Falls Theatre", aspect: "aspect-[4/5]" },
      { src: "/spi4.jpeg", alt: "Local dancers performing", aspect: "aspect-square" },
      { src: "/spi5.jpeg", alt: "Soul-stirring live music", aspect: "aspect-[4/5]" },
      { src: "/spi6.jpeg", alt: "Open-air theatre in Victoria Falls", aspect: "aspect-square" },
      { src: "/spi7.jpeg", alt: "Costumes and staging from Simunye", aspect: "aspect-[4/5]" },
      { src: "/spi8.jpeg", alt: "Mesmerising dance performance", aspect: "aspect-square" },
      { src: "/spi9.jpeg", alt: "Cast of Simunye: The Spirit of Africa", aspect: "aspect-[4/5]" },
      { src: "/spi10.jpeg", alt: "Theatre visuals and lighting", aspect: "aspect-square" },
      { src: "/spi11.jpeg", alt: "African culture and unity on stage", aspect: "aspect-[4/5]" },
      { src: "/spi12.jpeg", alt: "Post-show photo opportunity with the cast", aspect: "aspect-square" },
      { src: "/spi13.jpeg", alt: "Victoria Falls Theatre experience", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Victoria Falls: Flight of Angels Helicopter Experience"],
    cols: 3,
    images: [
      { src: "/fli1.jpeg", alt: "Flight of Angels helicopter over Victoria Falls", aspect: "aspect-[4/5]" },
      { src: "/fli2.jpeg", alt: "Aerial view of Mosi oa Tunya", aspect: "aspect-square" },
      { src: "/fli3.jpeg", alt: "Zambezi River from the air", aspect: "aspect-[4/5]" },
      { src: "/fli4.jpeg", alt: "Bubble window helicopter views", aspect: "aspect-square" },
      { src: "/fli5.jpeg", alt: "Victoria Falls curtain of water", aspect: "aspect-[4/5]" },
      { src: "/fli6.jpeg", alt: "Zambezi National Park from above", aspect: "aspect-square" },
      { src: "/fli7.jpeg", alt: "Helicopter flight four circuits", aspect: "aspect-[4/5]" },
      { src: "/fli8.jpeg", alt: "Scenes so lovely, gazed upon by angels", aspect: "aspect-square" },
      { src: "/fli9.jpeg", alt: "Panoramic views of the Falls", aspect: "aspect-[4/5]" },
      { src: "/fli10.jpeg", alt: "Flight of Angels experience", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Victoria Falls: Zipline Experience with Transfers"],
    cols: 3,
    images: [
      { src: "/zip1.jpeg", alt: "Zipline across the Batoka Gorge", aspect: "aspect-[4/5]" },
      { src: "/zip2.jpeg", alt: "Flying 120 metres above the Zambezi River", aspect: "aspect-square" },
      { src: "/zip3.jpeg", alt: "Harness and pulley zipline adventure", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Victoria Falls: Dinner Cruise on the Zambezi River"],
    cols: 2,
    images: [
      { src: "/vicfall1.jpeg", alt: "Zambezi River dinner cruise at dusk", aspect: "aspect-[4/5]" },
      { src: "/vicfall3.jpeg", alt: "Four-course dinner served on board", aspect: "aspect-square" },
      { src: "/vicfalls2.jpeg", alt: "Sunset over the Zambezi River", aspect: "aspect-[4/5]" },
      { src: "/vicfalls3.jpeg", alt: "Victoria Falls river views", aspect: "aspect-square" },
      { src: "/vicfalls4.jpeg", alt: "Dinner cruise dining experience", aspect: "aspect-[4/5]" },
      { src: "/vicfalls7.jpeg", alt: "Wildlife along the Zambezi River", aspect: "aspect-square" },
      { src: "/vicfalls5.jpeg", alt: "Zambezi sunset cruise atmosphere", aspect: "aspect-[4/5]" },
      { src: "/vicfalls6.jpeg", alt: "Evening on the Zambezi River", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Victoria Falls: Chobe National Park Day Trip with Lunch"],
    cols: 3,
    images: [
      { src: "/cho1.jpeg", alt: "Chobe National Park game viewing", aspect: "aspect-[4/5]" },
      { src: "/cho2.jpeg", alt: "Chobe River game cruise", aspect: "aspect-square" },
      { src: "/cho3.jpeg", alt: "Elephant herds along the Chobe River", aspect: "aspect-[4/5]" },
      { src: "/cho4.jpeg", alt: "Open 4x4 Big 5 game drive", aspect: "aspect-square" },
      { src: "/cho5.jpeg", alt: "Buffet lunch at Cresta Mowana Resort", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Zimbabwe & Zambia: Guided Tour of the Falls from Both Sides"],
    cols: 3,
    images: [
      { src: "/zz1.jpeg", alt: "Victoria Falls from the Zimbabwean and Zambian sides", aspect: "aspect-[4/5]" },
      { src: "/zz2.jpeg", alt: "Rainforest trails and mist at Victoria Falls", aspect: "aspect-square" },
      { src: "/zz3.jpeg", alt: "Crossing the historic Victoria Falls Bridge", aspect: "aspect-[4/5]" },
      { src: "/zz4.jpeg", alt: "Scenic lookouts over the Zambezi River", aspect: "aspect-square" },
      { src: "/zz5.jpeg", alt: "Local market souvenir stop", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["From Victoria Falls: Livingstone Island Tour & Devil’s Pool"],
    cols: 2,
    images: [
      { src: "/pool.jpeg", alt: "Livingstone Island and Devil’s Pool at Victoria Falls", aspect: "aspect-[4/5]" },
      { src: "/pool2.jpeg", alt: "Swimming at the edge of Victoria Falls", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Riversong Sunset Luxury Zambezi Cruise"],
    cols: 2,
    images: [
      { src: "/set1.jpeg", alt: "Luxury Zambezi sunset cruise", aspect: "aspect-[4/5]" },
      { src: "/set2.jpeg", alt: "Hors d’oeuvres and cocktails on board", aspect: "aspect-square" },
      { src: "/set3.jpeg", alt: "African sunset over the Zambezi River", aspect: "aspect-[4/5]" },
      { src: "/set4.jpeg", alt: "Wildlife along the Zambezi riverbanks", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Riversong Early Morning Birdwatching Cruise"],
    cols: 1,
    images: [
      { src: "/song.jpeg", alt: "Sunrise birdwatching cruise on the Zambezi River", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Victoria Falls: Sunset Cruise with 2 Shearwater Activities"],
    cols: 2,
    images: [
      { src: "/sun1.jpeg", alt: "Zambezi River sunset cruise", aspect: "aspect-[4/5]" },
      { src: "/sun2.jpeg", alt: "Shearwater sunset cruise experience", aspect: "aspect-square" },
      { src: "/sun3.jpeg", alt: "Sunset over the Zambezi River", aspect: "aspect-[4/5]" },
      { src: "/sun4.jpeg", alt: "Adventure add-on activities at Victoria Falls", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Victoria Falls: Boma Dinner & Drum Show Dining Experience"],
    cols: 2,
    images: [
      { src: "/boma1.jpeg", alt: "Boma Dinner and Drum Show dining experience", aspect: "aspect-[4/5]" },
      { src: "/boma2.jpeg", alt: "Traditional Zimbabwean buffet cuisine", aspect: "aspect-square" },
      { src: "/boma3.jpeg", alt: "Interactive drum-beating session", aspect: "aspect-[4/5]" },
      { src: "/boma4.jpeg", alt: "Cultural dance performances at the Boma", aspect: "aspect-square" },
    ],
  },
  {
    match: ["FLIGHT OF ANGELS"],
    cols: 2,
    images: [
      { src: "/flight1.jpeg", alt: "Flight of Angels helicopter over Victoria Falls", aspect: "aspect-[4/5]" },
      { src: "/flight2.jpeg", alt: "Figure-eight flight over the Falls", aspect: "aspect-square" },
    ],
  },
  {
    match: ["ZAMBEZI SPECTACULAR"],
    cols: 2,
    images: [
      { src: "/flight3.jpeg", alt: "Zambezi Spectacular 25-minute helicopter flight", aspect: "aspect-[4/5]" },
      { src: "/flight4.jpeg", alt: "Aerial views of the Falls and Batoka Gorge", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Chobe National Park Safari"],
    cols: 3,
    images: [
      { src: "/Chobe National Park Game Drive, Botswana.jpg", alt: "Chobe game drive", aspect: "aspect-[4/5]" },
      { src: "/Chobe National Park.jpg", alt: "Chobe landscape", aspect: "aspect-square" },
      { src: "/chobo33.jpg", alt: "Chobe wildlife", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Matobo Hills Rock Art & Rhino Trek"],
    cols: 3,
    images: [
      { src: "/matobo1.jpg", alt: "Matobo rock art", aspect: "aspect-[4/5]" },
      { src: "/matobo2.jpg", alt: "Matobo hills", aspect: "aspect-square" },
      { src: "/matobo3.jpg", alt: "Matobo rhino trek", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Mbare Musika Market Tour"],
    cols: 3,
    images: [
      { src: "/mbare1.jpg", alt: "Mbare market scene", aspect: "aspect-[4/5]" },
      { src: "/mbare2.jpg", alt: "Mbare market vendors", aspect: "aspect-square" },
      { src: "/mbare3.jpg", alt: "Mbare market atmosphere", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Eastern Highlands Hike"],
    cols: 3,
    images: [
      { src: "/nyanga1.jpg", alt: "Eastern Highlands landscape", aspect: "aspect-[4/5]" },
      { src: "/nyanga2.jpg", alt: "Eastern Highlands hiking", aspect: "aspect-square" },
      { src: "/nyanga3.jpg", alt: "Eastern Highlands mountains", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["Shearwater Explorers Hotel"],
    cols: 2,
    images: [
      { src: "/Shearwater Explorers Village.jpg", alt: "Shearwater Explorers Village", aspect: "aspect-[4/5]" },
      { src: "/shewater1.jpg", alt: "Shearwater hotel facilities", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Hwange Main Camp Campsite"],
    cols: 2,
    images: [
      { src: "/camp1.jpg", alt: "Hwange campsite", aspect: "aspect-[4/5]" },
      { src: "/camp2.jpg", alt: "Hwange camping facilities", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Meikles Hotel Harare"],
    cols: 3,
    images: [
      { src: "/Zimbabwe Harare.jpg", alt: "Meikles Hotel Harare", aspect: "aspect-[4/5]" },
      { src: "/Meikles 22.jpg", alt: "Meikles Hotel interior", aspect: "aspect-square" },
      { src: "/meikles1.jpg", alt: "Meikles Hotel luxury", aspect: "aspect-[4/5]" },
    ],
  },
  {
    match: ["4x4 Toyota Hilux"],
    cols: 2,
    images: [
      { src: "/WhatsApp Image 2026-06-01 at 12.57.40.jpeg", alt: "Toyota Hilux", aspect: "aspect-[4/5]" },
      { src: "/WhatsApp Image 2026-06-01 at 12.57.40.jpeg", alt: "Toyota Hilux", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Sedan Toyota Corolla"],
    cols: 2,
    images: [
      { src: "/WhatsApp Image 2026-06-01 at 12.57.40 (1).jpeg", alt: "Toyota Corolla", aspect: "aspect-[4/5]" },
      { src: "/WhatsApp Image 2026-06-01 at 12.57.40 (1).jpeg", alt: "Toyota Corolla", aspect: "aspect-square" },
    ],
  },
  {
    match: ["Victoria Falls Airport Transfer"],
    cols: 1,
    images: [{ src: "/airport transfer.jpeg", alt: "Airport transfer service", aspect: "aspect-[16/9]" }],
  },
  {
    match: ["Zimbabwe, Zambia & Botswana Safari"],
    cols: 2,
    images: [
      { src: "/victoria-falls-zambia-new.jpg", alt: "Victoria Falls from the air", aspect: "aspect-[4/5]" },
      { src: "/Sunset Cruise Victoria Falls.jpg", alt: "Zambezi sunset cruise", aspect: "aspect-square" },
      { src: "/Chobe National Park Game Drive, Botswana.jpg", alt: "Chobe elephants in Botswana", aspect: "aspect-[4/5]" },
      { src: "/Helicopter Ride in Victoria Falls.jpg", alt: "Flight over Victoria Falls", aspect: "aspect-square" },
    ],
  },
];

function journalFor(title: string): Journal | null {
  return journals.find((j) => j.match.some((m) => title.includes(m))) ?? null;
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function countryCodes(item: Experience) {
  return item.countries?.length
    ? item.countries.map((c) => countries.find((x) => x.id === c)?.code ?? c.toUpperCase())
    : [];
}

function ItemDetail() {
  const { item } = Route.useLoaderData();
  return item.kind === "package" ? <PackagePage item={item} /> : <StandardDetail />;
}

/* ---------------------------------- *
 *  MULTI-DAY PACKAGE (flagship page) *
 * ---------------------------------- */

function PackagePage({ item }: { item: Experience }) {
  const { addToTrip, tripItems } = useTrip();
  const { formatPrice } = useCurrency();
  const added = tripItems.some((t) => t.id === item.id);
  const [openDay, setOpenDay] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const journal = journalFor(item.title);
  const codes = countryCodes(item);
  const itinerary = item.itinerary ?? [];
  const countriesList = item.countryHighlights ?? [];
  const highlights = item.highlights ?? [];
  const faqs = item.faqs ?? [];
  const highlightIcons = [Ship, Helicopter, Footprints, PawPrint] as const;
  const related = [...experiences]
    .filter((e) => e.id !== item.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);
  const testimonials = [
    { name: "Sarah J.", text: "The most authentic connection to nature I've ever experienced. Every detail was handled with such care.", origin: "London, UK" },
    { name: "David M.", text: "A profound experience that stays with you long after you leave the Zambezi. Simply world-class.", origin: "New York, USA" },
  ];
  const wa = waLink(`I'm interested in the 7-Day Zimbabwe, Zambia & Botswana Safari Adventure at $4,300 per person. Please send me more details.`);

  return (
    <div className="bg-white pb-0">
      {/* ============ HERO ============ */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-slate-950">
        <motion.div
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src={img(item.image)}
            alt={item.title}
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/20 to-transparent" />
        </motion.div>

        <div className="absolute left-4 top-24 z-20 sm:left-6 lg:left-8">
          <Link
            to="/explorer"
            className="group flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
          >
            <ChevronLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
            Back to Explorer
          </Link>
        </div>
        <div className="absolute right-4 top-24 z-20 sm:right-6 lg:right-8">
          <span className="chip border border-white/25 bg-white/10 text-white backdrop-blur-md">
            <Flag size={12} className="text-blue-sky" />
            Multi-Day Package
          </span>
        </div>

        <div className="relative z-10 w-full px-4 pb-14 sm:px-6 lg:px-8">
          <div className="section">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7 }}
            >
              <span className="eyebrow text-amber-400">Travel Africa · Safari Package</span>
              <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {item.title}
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">{item.description}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                {codes.map((c) => (
                  <span key={c} className="chip border border-white/20 bg-white/10 text-white backdrop-blur-sm">
                    <Flag size={11} className="text-amber-300" />
                    {c}
                  </span>
                ))}
                <span className="flex items-center gap-1.5 text-sm text-white/80">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  {item.rating}
                  <span className="text-white/60">({item.reviewCount} reviews)</span>
                </span>
                <span className="flex items-center gap-1.5 text-sm text-white/80">
                  <Clock size={14} className="text-blue-sky" />
                  {item.duration}
                </span>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => addToTrip(item)}
                  className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 ${
                    added
                      ? "bg-emerald-500 text-white"
                      : "bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/30 hover:bg-amber-300 hover:-translate-y-0.5"
                  }`}
                >
                  {added ? <Check size={16} /> : <Plus size={16} />}
                  {added ? "Added to Your Trip" : "Customize This Package"}
                </motion.button>
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
                >
                  <MessageCircle size={16} />
                  Ask on WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-4"
            >
              {[
                { icon: CalendarDays, label: "Duration", value: "7 Days / 6 Nights" },
                { icon: Globe, label: "Countries", value: codes.join(" · ") },
                { icon: Users, label: "Group", value: item.groupSize ?? "Private" },
                { icon: Star, label: "From", value: formatPrice(item.price), sub: "per person sharing" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wide text-white/50">
                    <s.icon size={13} className="text-amber-300" />
                    {s.label}
                  </div>
                  <div className="mt-1.5 font-display text-base font-bold text-white sm:text-lg">{s.value}</div>
                  {s.sub && <div className="text-xs text-white/60">{s.sub}</div>}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ EXPERIENCE + HIGHLIGHTS + INCLUDES + BOOKING ============ */}
      <section className="py-16 md:py-24">
        <div className="section grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-14 lg:col-span-7">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow text-blue-deep">The Experience</span>
              <p className="mt-5 font-display text-lg leading-relaxed text-slate-700">
                <span className="float-left mr-3 font-display text-5xl font-extrabold leading-[0.9] text-blue-deep">
                  {item.longDescription.charAt(0)}
                </span>
                {item.longDescription.slice(1)}
              </p>
              <p className="mt-5 leading-relaxed text-slate-600">
                Every detail of this journey has been curated to provide a deep, authentic connection
                to the Southern African landscape. We focus on low-impact, high-engagement tourism
                that respects both the environment and the local heritage.
              </p>
            </motion.div>

            {highlights.length > 0 && (
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
              >
                <span className="eyebrow text-blue-deep">Journey Highlights</span>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {highlights.map((h, i) => {
                    const Icon = highlightIcons[i % highlightIcons.length] ?? Ship;
                    return (
                      <div
                        key={h.title}
                        className="group rounded-2xl border border-slate-100 bg-slate-50 p-5 transition-all duration-300 hover:border-blue-deep/20 hover:bg-white hover:shadow-lg"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-deep text-white shadow-sm transition-colors group-hover:bg-amber-400 group-hover:text-slate-950">
                          <Icon size={20} />
                        </span>
                        <h3 className="mt-4 font-display text-base font-bold text-slate-900">{h.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{h.text}</p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            )}

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="grid gap-10 sm:grid-cols-2"
            >
              <div>
                <h3 className="mb-5 flex items-center gap-2.5 font-display text-base font-bold text-slate-900">
                  <span className="h-6 w-1 rounded-full bg-blue-deep" />
                  What's Included
                </h3>
                <ul className="space-y-3">
                  {item.includes.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Check size={15} className="mt-0.5 shrink-0 text-emerald-500" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-5 flex items-center gap-2.5 font-display text-base font-bold text-slate-400">
                  <span className="h-6 w-1 rounded-full bg-slate-300" />
                  Exclusions
                </h3>
                <ul className="space-y-3">
                  {item.excludes.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-500">
                      <X size={15} className="mt-0.5 shrink-0 text-slate-400" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {item.bestMonths && (
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
              >
                <h3 className="mb-4 flex items-center gap-2.5 font-display text-base font-bold text-slate-900">
                  <span className="h-6 w-1 rounded-full bg-amber-400" />
                  Best Months to Travel
                </h3>
                <div className="flex flex-wrap gap-2">
                  {item.bestMonths.map((m) => (
                    <span key={m} className="chip bg-blue-bg text-blue-deep">
                      <Sun size={11} />
                      {m}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/5"
              >
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="eyebrow text-blue-deep">From</div>
                    <div className="mt-1 font-display text-4xl font-extrabold tracking-tight text-slate-900">
                      {formatPrice(item.price)}
                    </div>
                    <div className="mt-0.5 text-sm text-slate-500">per person sharing</div>
                  </div>
                  <span className="chip bg-blue-bg text-blue-deep">
                    <CalendarDays size={12} />
                    Customizable
                  </span>
                </div>

                <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
                  {[
                    { icon: CalendarDays, text: "7 days · 6 nights" },
                    { icon: Globe, text: "Victoria Falls to Chobe" },
                    { icon: Users, text: item.groupSize ?? "Private & small groups" },
                    { icon: Plane, text: "All transfers & airport pickup" },
                    { icon: BedDouble, text: "6 nights at lodges & hotels" },
                    { icon: Sun, text: "Best season: May – October" },
                  ].map((r) => (
                    <div key={r.text} className="flex items-center gap-3 text-sm text-slate-600">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-bg text-blue-deep">
                        <r.icon size={15} />
                      </span>
                      {r.text}
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-3">
                  <motion.button
                    whileTap={{ scale: 0.98 }}
                    onClick={() => addToTrip(item)}
                    className={`w-full rounded-full px-6 py-4 text-sm font-semibold transition-all duration-300 ${
                      added
                        ? "bg-emerald-600 text-white hover:bg-emerald-600"
                        : "bg-blue-deep text-white shadow-lg shadow-blue-deep/25 hover:bg-blue-ocean hover:-translate-y-0.5"
                    }`}
                  >
                    {added ? "Added to Your Trip" : "Customize This Package"}
                  </motion.button>
                  <a href={wa} target="_blank" rel="noreferrer" className="btn-whatsapp w-full !py-4">
                    <MessageCircle size={18} />
                    Ask on WhatsApp
                  </a>
                  <p className="text-center text-xs text-slate-400">
                    No payment now — reserve and we'll confirm your dates.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                      <BadgeCheck size={14} className="text-emerald-500" />
                      Verified
                    </div>
                    <p className="mt-1 text-xs text-slate-500">Local licensed operator</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                      <ShieldCheck size={14} className="text-blue-deep" />
                      Flexible
                    </div>
                    <p className="mt-1 text-xs text-slate-500">Dates &amp; customization available</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ ITINERARY ============ */}
      <section className="border-t border-slate-100 bg-slate-50 py-16 md:py-24">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <span className="eyebrow text-blue-deep">Your Itinerary</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Seven Days, Three Countries, One Journey
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500">
              From the thunder of Victoria Falls to the elephants of Chobe, every day brings a new chapter. Tap a day to explore it.
            </p>
          </motion.div>

          <div className="mx-auto mt-10 max-w-4xl">
            <div className="flex flex-wrap justify-center gap-2">
              {itinerary.map((d, i) => (
                <button
                  key={d.day}
                  onClick={() => setOpenDay(openDay === i ? null : i)}
                  aria-expanded={openDay === i}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 ${
                    openDay === i
                      ? "bg-blue-deep text-white shadow-md"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-blue-deep hover:text-blue-deep"
                  }`}
                >
                  Day {i + 1}
                </button>
              ))}
            </div>

            <div className="mt-8 space-y-3">
              {itinerary.map((d, i) => {
                const open = openDay === i;
                return (
                  <div
                    key={d.day}
                    className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                      open ? "border-blue-deep/20 bg-white shadow-lg shadow-slate-900/5" : "border-slate-200 bg-white shadow-sm"
                    }`}
                  >
                    <button
                      onClick={() => setOpenDay(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full items-center gap-4 p-5 text-left"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold transition-colors ${
                          open ? "bg-blue-deep text-white" : "bg-blue-bg text-blue-deep"
                        }`}
                      >
                        {i + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-base font-bold text-slate-900">{d.title}</span>
                        <span className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                          <Flag size={12} className="text-amber-500" />
                          {d.countryCode} · {d.location}
                        </span>
                      </span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-slate-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                      />
                    </button>

                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="flex flex-col gap-5 border-t border-slate-100 p-5 sm:flex-row">
                          <div className="shrink-0 overflow-hidden rounded-xl sm:w-56">
                            <img src={img(d.image)} alt={d.title} loading="lazy" className="h-40 w-full object-cover sm:h-full" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm leading-relaxed text-slate-600">{d.summary}</p>
                            <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                              {d.items.map((it) => (
                                <li key={it} className="flex items-start gap-2 text-sm text-slate-600">
                                  <Check size={14} className="mt-0.5 shrink-0 text-emerald-500" />
                                  {it}
                                </li>
                              ))}
                            </ul>
                            <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
                              <span className="flex items-center gap-1.5">
                                <Utensils size={13} className="text-blue-sky" />
                                Meals: {d.meals}
                              </span>
                              <span className="flex items-center gap-1.5">
                                <BedDouble size={13} className="text-blue-sky" />
                                {d.accommodation}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ============ COUNTRIES ============ */}
      {countriesList.length > 0 && (
        <section className="border-t border-slate-100 bg-white py-16 md:py-24">
          <div className="section">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <span className="eyebrow text-blue-deep">Three Countries</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
                Zimbabwe · Zambia · Botswana
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500">
                Discover the "smoke that thunders", track white rhinos on foot, and sail among the elephants of Chobe.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {countriesList.map((c, i) => (
                <motion.div
                  key={c.code}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl"
                >
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={img(c.image ?? item.image)}
                      alt={c.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
                    <span className="absolute left-4 top-4 chip bg-white/90 text-slate-800 shadow-sm backdrop-blur-sm">
                      <Flag size={11} className="text-amber-500" />
                      {c.code}
                    </span>
                    <span className="absolute bottom-4 left-4 font-display text-xl font-bold text-white">{c.name}</span>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-2.5">
                      {c.items.map((it) => (
                        <li key={it} className="flex items-start gap-2 text-sm text-slate-600">
                          <Check size={14} className="mt-0.5 shrink-0 text-emerald-500" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ VISUAL JOURNAL ============ */}
      {journal && (
        <section className="border-t border-slate-100 bg-slate-50 py-16 md:py-24">
          <div className="section">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <span className="eyebrow text-blue-deep">Visual Journal</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
                A Glimpse of the Journey
              </h2>
            </motion.div>

            <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {journal.images.map((j, i) => (
                <button
                  key={j.src + i}
                  onClick={() => setLightbox(j.src)}
                  className={`group relative overflow-hidden rounded-2xl bg-slate-100 text-left ${
                    i === 0 ? "col-span-2 row-span-2" : ""
                  }`}
                  aria-label={`View ${j.alt}`}
                >
                  <img
                    src={img(j.src)}
                    alt={j.alt}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                      i === 0 ? "h-64 md:h-full" : "h-40 md:h-56"
                    }`}
                  />
                  <div className="absolute inset-0 bg-slate-950/0 transition-colors duration-300 group-hover:bg-slate-950/30" />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-slate-700 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <ZoomIn size={15} />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ REVIEWS ============ */}
      <section className="border-t border-slate-100 bg-white py-16 md:py-24">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <span className="eyebrow text-blue-deep">Guest Impressions</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Loved by Travellers
            </h2>
          </motion.div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
            <div className="card flex flex-col items-center justify-center p-8 text-center">
              <div className="font-display text-6xl font-extrabold tracking-tight text-slate-900">{item.rating}</div>
              <div className="mt-3 flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="mt-3 text-sm text-slate-500">{item.reviewCount} verified reviews</div>
            </div>
            {testimonials.map((g) => (
              <figure key={g.name} className="card relative p-6">
                <Quote size={28} className="text-blue-bg" />
                <blockquote className="mt-3 text-sm leading-relaxed text-slate-600 italic">"{g.text}"</blockquote>
                <figcaption className="mt-4 border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-sm font-bold text-slate-900">{g.name}</div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-emerald-600">
                      <BadgeCheck size={13} className="fill-emerald-500 text-white" />
                      Verified
                    </span>
                  </div>
                  <div className="mt-2 flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <div className="text-xs text-slate-500">{g.origin}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      {faqs.length > 0 && (
        <section className="border-t border-slate-100 bg-slate-50 py-16 md:py-24">
          <div className="section">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <span className="eyebrow text-blue-deep">Good to Know</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <div className="mx-auto mt-10 max-w-3xl space-y-3">
              {faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <div key={f.q} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    <button
                      onClick={() => setOpenFaq(open ? null : i)}
                      aria-expanded={open}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <span className="font-display text-sm font-bold text-slate-900">{f.q}</span>
                      <ChevronDown
                        size={16}
                        className={`shrink-0 text-slate-400 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                      />
                    </button>
                    {open && (
                      <div className="border-t border-slate-100 p-5 text-sm leading-relaxed text-slate-600">{f.a}</div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ============ CTA BANNER ============ */}
      <section className="relative overflow-hidden bg-slate-950 py-20 md:py-28">
        <img src={img(item.image)} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-blue-deep/60" />
        <div className="relative section text-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow text-amber-400">Safari Package</span>
            <h2 className="mx-auto mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight text-white md:text-5xl">
              Three Countries. One Journey. Ready When You Are.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-white/75 md:text-base">
              Let us tailor this seven-day safari to your dates, group and budget — the wild is waiting.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <motion.button
                whileTap={{ scale: 0.98 }}
                onClick={() => addToTrip(item)}
                className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 ${
                  added
                    ? "bg-emerald-500 text-white"
                    : "bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/30 hover:bg-amber-300 hover:-translate-y-0.5"
                }`}
              >
                {added ? <Check size={16} /> : <Plus size={16} />}
                {added ? "Added to Your Trip" : "Customize This Package"}
              </motion.button>
              <a
                href={wa}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
              >
                <MessageCircle size={16} />
                Ask on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ RELATED ============ */}
      <section className="border-t border-slate-100 bg-slate-50 py-16 pb-32 md:py-20 lg:pb-20">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center"
          >
            <span className="eyebrow text-blue-deep">Continue Exploring</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              You May Also Like
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((h, i) => (
              <motion.div
                key={h.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="h-full"
              >
                <Link
                  to="/item/$slug"
                  params={{ slug: h.id }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={img(h.image)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      alt={h.title}
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-base font-bold text-slate-900 transition-colors group-hover:text-blue-deep">
                      {h.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-500">{h.description}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="font-semibold text-blue-deep">{formatPrice(h.price)}</span>
                      <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                        <Clock size={12} />
                        {h.duration}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ MOBILE STICKY CTA ============ */}
      <div className="fixed inset-x-0 bottom-0 z-[10000] border-t border-slate-200 bg-white/95 p-3 shadow-[0_-8px_30px_rgba(15,23,42,0.12)] backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-medium uppercase tracking-wide text-slate-500">From</div>
            <div className="font-display text-lg font-bold text-slate-900">
              {formatPrice(item.price)}
              <span className="text-xs font-normal text-slate-500"> /person</span>
            </div>
          </div>
          <button
            onClick={() => addToTrip(item)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-200 ${
              added ? "bg-emerald-600 text-white" : "bg-blue-deep text-white hover:bg-blue-ocean"
            }`}
          >
            {added ? "Added" : "Reserve"}
          </button>
          <a
            href={wa}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white"
            aria-label="Ask on WhatsApp"
          >
            <MessageCircle size={16} />
          </a>
        </div>
      </div>

      {/* ============ LIGHTBOX ============ */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X size={18} />
          </button>
          <img
            src={img(lightbox)}
            alt="Enlarged journal photo"
            className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

/* ---------------------------------- *
 *  STANDARD EXPERIENCE DETAIL PAGE   *
 * ---------------------------------- */

function StandardDetail() {
  const { item } = Route.useLoaderData();
  const { addToTrip, tripItems } = useTrip();
  const { formatPrice } = useCurrency();
  const added = tripItems.some((t) => t.id === item.id);
  const related = [...experiences]
    .filter((e) => e.id !== item.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);
  const journal = journalFor(item.title);

  const testimonials = item.guestReview
    ? [item.guestReview]
    : [
        { name: "Sarah J.", text: "The most authentic connection to nature I've ever experienced. Every detail was handled with such care.", origin: "London, UK" },
        { name: "David M.", text: "A profound experience that stays with you long after you leave the Zambezi. Simply world-class.", origin: "New York, USA" },
      ];

  return (
    <div className="bg-white">
      <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-slate-900">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img src={img(item.image)} alt={item.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/20" />
        </motion.div>

        <div className="absolute left-4 top-24 z-20 sm:left-6 lg:left-8">
          <Link
            to="/explorer"
            className="group flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
          >
            <ChevronLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
            Back to Explorer
          </Link>
        </div>

        <div className="relative z-10 w-full px-4 pb-12 sm:px-6 lg:px-8">
          <div className="section">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="chip border border-white/25 bg-white/15 text-white backdrop-blur-sm">
                  {item.category}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-white/80">
                  <MapPin size={14} className="text-blue-sky" />
                  {item.city}, {item.countryCode}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-white/80">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  {item.rating}
                </span>
              </div>
              <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
                {item.title}
              </h1>
              <div className="mt-8 flex flex-wrap gap-8 border-t border-white/15 pt-6">
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-white/50">Duration</div>
                  <div className="mt-1 flex items-center gap-1.5 text-lg font-semibold text-white">
                    <Clock size={16} className="text-blue-sky" />
                    {item.duration}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-white/50">From</div>
                  <div className="mt-1 flex items-baseline gap-2">
                    {item.priceNote ? (
                      <span className="text-lg font-semibold text-white">{item.priceNote}</span>
                    ) : (
                      <>
                        <span className="text-lg font-semibold text-white">{formatPrice(item.price)}</span>
                        {item.originalPrice && (
                          <span className="text-sm font-medium text-white/50 line-through">
                            {formatPrice(item.originalPrice)}
                          </span>
                        )}
                      </>
                    )}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium uppercase tracking-wide text-white/50">Per</div>
                  <div className="mt-1 text-lg font-semibold text-white">
                    {item.priceRange?.per || "person"}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="section grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-16 lg:col-span-7">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow text-blue-deep">The Experience</span>
              <p className="mt-5 whitespace-pre-line font-display text-lg leading-relaxed text-slate-700">
                <span className="float-left mr-3 font-display text-5xl font-extrabold leading-[0.9] text-blue-deep">
                  {item.longDescription.charAt(0)}
                </span>
                {item.longDescription.slice(1)}
              </p>
              <p className="mt-5 leading-relaxed text-slate-600">
                Every detail of this journey has been curated to provide a deep, authentic connection
                to the Southern African landscape. We focus on low-impact, high-engagement tourism
                that respects both the environment and the local heritage.
              </p>
            </motion.div>

            {item.highlightsList && item.highlightsList.length > 0 && (
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
              >
                <h3 className="mb-5 flex items-center gap-2.5 font-display text-base font-bold text-slate-900">
                  <span className="h-6 w-1 rounded-full bg-blue-deep" />
                  Highlights
                </h3>
                <ul className="space-y-3">
                  {item.highlightsList.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Sparkles size={15} className="mt-0.5 shrink-0 text-blue-deep" />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="grid gap-10 sm:grid-cols-2"
            >
              <div>
                <h3 className="mb-5 flex items-center gap-2.5 font-display text-base font-bold text-slate-900">
                  <span className="h-6 w-1 rounded-full bg-blue-deep" />
                  What's Included
                </h3>
                <ul className="space-y-3">
                  {item.includes.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <Check size={15} className="mt-0.5 shrink-0 text-emerald-500" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-5 flex items-center gap-2.5 font-display text-base font-bold text-slate-400">
                  <span className="h-6 w-1 rounded-full bg-slate-300" />
                  Exclusions
                </h3>
                <ul className="space-y-3">
                  {item.excludes.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-500">
                      <X size={15} className="mt-0.5 shrink-0 text-slate-400" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {(item.knowBeforeYouGo?.length || item.notSuitableFor?.length || item.whatToBring?.length) ? (
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
                className="rounded-2xl border border-amber-100 bg-amber-50/60 p-6"
              >
                <h3 className="flex items-center gap-2.5 font-display text-base font-bold text-slate-900">
                  <Info size={18} className="shrink-0 text-amber-600" />
                  Important Information — Know Before You Go
                </h3>
                {item.knowBeforeYouGo && item.knowBeforeYouGo.length > 0 && (
                  <ul className="mt-4 space-y-3">
                    {item.knowBeforeYouGo.map((note) => (
                      <li key={note} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                        {note}
                      </li>
                    ))}
                  </ul>
                )}
                {item.notSuitableFor && item.notSuitableFor.length > 0 && (
                  <div className="mt-5 border-t border-amber-200/70 pt-4">
                    <h4 className="font-display text-sm font-bold text-slate-900">Not suitable for</h4>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {item.notSuitableFor.map((note) => (
                        <li key={note} className="flex items-start gap-2 text-sm text-slate-700">
                          <X size={14} className="mt-0.5 shrink-0 text-amber-600" />
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {item.whatToBring && item.whatToBring.length > 0 && (
                  <div className="mt-5 border-t border-amber-200/70 pt-4">
                    <h4 className="font-display text-sm font-bold text-slate-900">What to bring</h4>
                    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                      {item.whatToBring.map((note) => (
                        <li key={note} className="flex items-start gap-2 text-sm text-slate-700">
                          <Check size={14} className="mt-0.5 shrink-0 text-amber-600" />
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </motion.div>
            ) : null}

            {journal && (
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                variants={fadeUp}
                transition={{ duration: 0.6 }}
              >
                <span className="eyebrow text-blue-deep">Visual Journal</span>
                <div
                  className={`mt-5 grid gap-4 ${
                    journal.cols === 1 ? "grid-cols-1" : journal.cols === 2 ? "grid-cols-2" : "grid-cols-3"
                  }`}
                >
                  {journal.images.map((j) => (
                    <div
                      key={j.src + j.aspect}
                      className={`group overflow-hidden rounded-xl bg-slate-100 ${j.aspect}`}
                    >
                      <img
                        src={img(j.src)}
                        className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                        alt={j.alt}
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow text-blue-deep">Guest Impressions</span>
              <div className="mt-5 grid gap-6 md:grid-cols-2">
                {testimonials.map((g) => (
                  <figure key={g.name} className="card p-6">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <blockquote className="mt-4 text-sm leading-relaxed text-slate-600 italic">
                      "{g.text}"
                    </blockquote>
                    <figcaption className="mt-4 border-t border-slate-100 pt-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-sm font-bold text-slate-900">{g.name}</div>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-emerald-600">
                          <BadgeCheck size={13} className="fill-emerald-500 text-white" />
                          Verified
                        </span>
                      </div>
                      <div className="text-xs text-slate-500">{g.origin}</div>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center gap-5 rounded-2xl bg-blue-bg p-8 text-center sm:flex-row sm:text-left"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-blue-deep shadow-sm">
                <Target size={26} />
              </span>
              <div>
                <h4 className="font-display text-lg font-bold text-slate-900">Conservation Commitment</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  A portion of every booking supports local anti-poaching initiatives and community
                  education programs in the {item.city} region. By choosing this experience, you are
                  directly supporting the preservation of Southern Africa's wild heritage.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-900/5"
              >
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Starting from
                    </div>
                    {item.priceNote ? (
                      <div className="mt-1 font-display text-3xl font-extrabold tracking-tight text-slate-900">
                        {item.priceNote}
                      </div>
                    ) : (
                      <>
                        <div className="mt-1 flex flex-wrap items-baseline gap-2">
                          <span className="font-display text-4xl font-extrabold tracking-tight text-slate-900">
                            {formatPrice(item.price)}
                          </span>
                          {item.originalPrice && (
                            <span className="text-lg font-medium text-slate-400 line-through">
                              {formatPrice(item.originalPrice)}
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 text-sm text-slate-500">
                          per {item.priceRange?.per || "person"}
                        </div>
                      </>
                    )}
                  </div>
                  <span className="chip bg-blue-bg text-blue-deep">
                    {item.originalPrice ? "Promo" : <ShieldCheck size={12} />}
                    {item.originalPrice ? "Price" : "Verified"}
                  </span>
                </div>

                {item.bookingPerks && item.bookingPerks.length > 0 && (
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {item.bookingPerks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2 text-xs leading-relaxed text-slate-600">
                        <Check size={14} className="mt-0.5 shrink-0 text-emerald-500" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 space-y-3">
                  <button
                    onClick={() => addToTrip(item)}
                    className={`btn w-full !py-4 ${
                      added ? "bg-emerald-600 text-white hover:bg-emerald-600" : "btn-primary"
                    }`}
                  >
                    {added ? "Added to Your Trip" : "Add to Trip"}
                  </button>
                  <a
                    href={waLink(`I'm interested in ${item.title} at ${item.city}. Please send me more details.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-whatsapp w-full !py-4"
                  >
                    <MessageCircle size={18} />
                    Ask on WhatsApp
                  </a>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                      <ShieldCheck size={14} className="text-emerald-500" />
                      Verified
                    </div>
                    <p className="mt-1 text-xs text-slate-500">Local licensed operator</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                      <Clock size={14} className="text-blue-deep" />
                      Flexible
                    </div>
                    <p className="mt-1 text-xs text-slate-500">Dates &amp; customization available</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-100 bg-slate-50 py-16 md:py-20">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center"
          >
            <span className="eyebrow text-blue-deep">Continue Exploring</span>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              You May Also Like
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((h, i) => (
              <motion.div
                key={h.id}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="h-full"
              >
                <Link
                  to="/item/$slug"
                  params={{ slug: h.id }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={img(h.image)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      alt={h.title}
                      loading="lazy"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-base font-bold text-slate-900 transition-colors group-hover:text-blue-deep">
                      {h.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-500">{h.description}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                      <span className="font-semibold text-blue-deep">{formatPrice(h.price)}</span>
                      <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                        <Clock size={12} />
                        {h.duration}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
