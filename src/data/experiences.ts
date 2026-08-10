import expHwange from "@/assets/exp-hwange.jpg";
import expManaPools from "@/assets/exp-mana-pools.jpg";
import expGonarezhou from "@/assets/exp-gonarezhou.jpg";
import expChobe from "@/assets/exp-chobe.jpg";
import expSossusvlei from "@/assets/exp-sossusvlei.jpg";
import expDevilsPool from "@/assets/exp-devils-pool.jpg";
import expVillage from "@/assets/exp-village.jpg";
import expLodge from "@/assets/exp-lodge.jpg";
import expTransfer from "@/assets/exp-transfer.jpg";
import destSunsetCruise from "@/assets/dest-sunset-cruise.jpg";
import destZambezi from "@/assets/dest-zambezi.jpg";
import destVictoriaFalls from "@/assets/dest-victoria-falls.jpg";

export type Country = "Zimbabwe" | "Zambia" | "Botswana" | "Namibia";

export type Activity =
  | "Safari"
  | "Cruise"
  | "Village Tour"
  | "Accommodation"
  | "Car Rental"
  | "Transfer"
  | "Event";

export type Audience =
  | "International"
  | "Local (Zim)"
  | "Diaspora"
  | "Educational"
  | "Wedding"
  | "Business";

export type Experience = {
  slug: string;
  title: string;
  location: string;
  countryCode: string;
  country: Country;
  activity: Activity;
  audiences: Audience[];
  duration: string;
  inclusion: string;
  rating: number;
  reviews: number;
  summary: string;
  tags: string[];
  price: number;
  saved: number;
  image: string;
  highlights: string[];
  includes: string[];
  itinerary: { time: string; detail: string }[];
};

export const experiences: Experience[] = [
  {
    slug: "hwange-elephant-safari",
    title: "Hwange Elephant Safari",
    location: "Hwange",
    countryCode: "ZW",
    country: "Zimbabwe",
    activity: "Safari",
    audiences: ["International", "Local (Zim)", "Diaspora", "Educational"],
    duration: "Full day (8-10 hours)",
    inclusion: "All-inclusive",
    rating: 4.9,
    reviews: 127,
    summary:
      "Full day game drive in Hwange's Ngamo Plains. See massive elephant herds, lions, and painted wolves.",
    tags: ["elephants", "big game", "family-friendly"],
    price: 85,
    saved: 89,
    image: expHwange,
    highlights: [
      "Ngamo Plains game drive with a licensed professional guide",
      "Elephant herds of 100+ at the pumped waterholes",
      "Chance of lion, painted wolf and sable antelope",
    ],
    includes: ["Park fees", "Professional guide", "Bottled water & snacks", "Lunch pack", "Transfers"],
    itinerary: [
      { time: "05:30", detail: "Pick-up from your Victoria Falls hotel" },
      { time: "07:30", detail: "Enter Hwange National Park, morning game drive" },
      { time: "12:30", detail: "Picnic lunch at a shaded waterhole hide" },
      { time: "15:00", detail: "Afternoon drive across the Ngamo Plains" },
      { time: "18:30", detail: "Return transfer to Victoria Falls" },
    ],
  },
  {
    slug: "mana-pools-walking",
    title: "Mana Pools Walking Safari",
    location: "Mana Pools",
    countryCode: "ZW",
    country: "Zimbabwe",
    activity: "Safari",
    audiences: ["International", "Diaspora"],
    duration: "Half day (4-5 hours)",
    inclusion: "All-inclusive",
    rating: 4.98,
    reviews: 64,
    summary:
      "Walk with armed guides through one of Africa's last true wilderness areas. Track elephants on foot.",
    tags: ["walking safari", "wilderness", "adventure", "photography"],
    price: 140,
    saved: 42,
    image: expManaPools,
    highlights: [
      "On-foot approach to elephant and buffalo",
      "Cathedral albida forest along the Zambezi floodplain",
      "Maximum 6 guests per armed professional guide",
    ],
    includes: ["Park fees", "Armed professional guide", "Water", "Light refreshments"],
    itinerary: [
      { time: "06:00", detail: "Safety briefing and bush-craft basics at camp" },
      { time: "06:30", detail: "Walking safari along the floodplain" },
      { time: "09:30", detail: "Coffee stop under the albida trees" },
      { time: "11:00", detail: "Return to camp, debrief with your guide" },
    ],
  },
  {
    slug: "gonarezhou-remote",
    title: "Gonarezhou Remote Safari",
    location: "Gonarezhou",
    countryCode: "ZW",
    country: "Zimbabwe",
    activity: "Safari",
    audiences: ["International", "Business"],
    duration: "Full day",
    inclusion: "All-inclusive",
    rating: 4.95,
    reviews: 23,
    summary:
      "Off-the-beaten-path safari in Zimbabwe's wildest park. Few tourists, giant tuskers, stunning canyons.",
    tags: ["off-grid", "remote", "4x4 required", "canyons", "photography"],
    price: 120,
    saved: 18,
    image: expGonarezhou,
    highlights: [
      "Sundowners above the Chilojo Cliffs",
      "Big tusker elephants along the Runde River",
      "Genuinely uncrowded wilderness driving",
    ],
    includes: ["Park fees", "4x4 vehicle & fuel", "Guide", "Meals on safari"],
    itinerary: [
      { time: "06:00", detail: "Depart camp, morning drive along the Runde" },
      { time: "11:00", detail: "Brunch in the shade of a baobab" },
      { time: "15:30", detail: "Drive to the Chilojo Cliffs viewpoint" },
      { time: "18:00", detail: "Sundowners overlooking the valley" },
    ],
  },
  {
    slug: "zambezi-sunset-cruise",
    title: "Zambezi Sunset Cruise",
    location: "Victoria Falls",
    countryCode: "ZW",
    country: "Zimbabwe",
    activity: "Cruise",
    audiences: ["International", "Local (Zim)", "Wedding", "Business"],
    duration: "2.5 hours",
    inclusion: "Drinks & snacks",
    rating: 4.85,
    reviews: 212,
    summary:
      "Glide above the falls at golden hour with hippo, croc and elephant on the banks. Drinks included.",
    tags: ["sunset", "romantic", "drinks included"],
    price: 45,
    saved: 156,
    image: destSunsetCruise,
    highlights: [
      "Upper Zambezi cruise above the falls",
      "Local beers, wine, spirits and soft drinks included",
      "Hippo pods and elephant crossings at dusk",
    ],
    includes: ["Hotel transfers", "Open bar", "Snacks", "River fees"],
    itinerary: [
      { time: "16:00", detail: "Pick-up from your hotel" },
      { time: "16:30", detail: "Board the cruise boat at the jetty" },
      { time: "17:00", detail: "Cruise the upper Zambezi channels" },
      { time: "18:30", detail: "Sunset over the river, return to jetty" },
    ],
  },
  {
    slug: "lower-zambezi-canoe",
    title: "Lower Zambezi Canoe Safari",
    location: "Lower Zambezi",
    countryCode: "ZM",
    country: "Zambia",
    activity: "Cruise",
    audiences: ["International", "Diaspora"],
    duration: "Full day",
    inclusion: "All-inclusive",
    rating: 4.92,
    reviews: 58,
    summary:
      "Paddle the quiet channels of the Lower Zambezi with a river guide. Elephants at eye level.",
    tags: ["canoe", "river", "birding"],
    price: 165,
    saved: 37,
    image: destZambezi,
    highlights: [
      "Guided canoe run through the braided channels",
      "Fish eagle, skimmer and carmine bee-eater colonies",
      "Bush lunch on an island sandbank",
    ],
    includes: ["Park fees", "River guide", "Canoe & safety gear", "Lunch and drinks"],
    itinerary: [
      { time: "07:00", detail: "River briefing and paddle practice" },
      { time: "08:00", detail: "Canoe downstream through the channels" },
      { time: "12:30", detail: "Bush lunch on a sandbank" },
      { time: "16:00", detail: "Final paddle, transfer back to camp" },
    ],
  },
  {
    slug: "devils-pool-livingstone-island",
    title: "Devil's Pool & Livingstone Island",
    location: "Livingstone",
    countryCode: "ZM",
    country: "Zambia",
    activity: "Event",
    audiences: ["International", "Diaspora", "Local (Zim)"],
    duration: "3 hours",
    inclusion: "Meal included",
    rating: 4.88,
    reviews: 341,
    summary:
      "Swim on the very lip of Victoria Falls, then eat breakfast on Livingstone Island. Seasonal.",
    tags: ["adrenaline", "seasonal", "iconic"],
    price: 195,
    saved: 264,
    image: expDevilsPool,
    highlights: [
      "Guided swim in Devil's Pool at the falls' edge",
      "Island meal service overlooking the gorge",
      "Boat transfer from the Zambian bank",
    ],
    includes: ["Boat transfer", "Guides & safety team", "Meal service", "Towels"],
    itinerary: [
      { time: "08:00", detail: "Check in on the Zambian side" },
      { time: "08:30", detail: "Boat to Livingstone Island" },
      { time: "09:00", detail: "Guided swim in Devil's Pool" },
      { time: "10:00", detail: "Breakfast on the island, return boat" },
    ],
  },
  {
    slug: "chobe-day-trip",
    title: "Chobe Day Trip",
    location: "Chobe",
    countryCode: "BW",
    country: "Botswana",
    activity: "Safari",
    audiences: ["International", "Local (Zim)", "Business"],
    duration: "Full day (10 hours)",
    inclusion: "All-inclusive",
    rating: 4.87,
    reviews: 189,
    summary:
      "Cross into Botswana for a Chobe River boat cruise and an afternoon game drive in one day.",
    tags: ["cross-border", "boat safari", "elephants"],
    price: 175,
    saved: 121,
    image: expChobe,
    highlights: [
      "Morning boat cruise on the Chobe River",
      "Lunch at a riverfront lodge",
      "Afternoon game drive in Chobe National Park",
    ],
    includes: ["Border assistance", "Park fees", "Boat cruise", "Lunch", "Game drive"],
    itinerary: [
      { time: "07:00", detail: "Transfer to Kazungula border post" },
      { time: "09:00", detail: "Chobe River boat cruise" },
      { time: "12:30", detail: "Lunch at a riverfront lodge" },
      { time: "15:00", detail: "Game drive in Chobe National Park" },
      { time: "18:30", detail: "Return to Victoria Falls" },
    ],
  },
  {
    slug: "okavango-mokoro",
    title: "Okavango Delta Mokoro Trail",
    location: "Maun",
    countryCode: "BW",
    country: "Botswana",
    activity: "Cruise",
    audiences: ["International", "Wedding"],
    duration: "2 days / 1 night",
    inclusion: "All-inclusive",
    rating: 4.94,
    reviews: 76,
    summary:
      "Poled through the delta by local polers, wild camping on an island under the Milky Way.",
    tags: ["mokoro", "camping", "UNESCO"],
    price: 420,
    saved: 64,
    image: expLodge,
    highlights: [
      "Traditional mokoro poling with local guides",
      "Island fly-camp with bush dinner",
      "Sunrise walk on a delta island",
    ],
    includes: ["Polers & guide", "Camping equipment", "All meals", "Park & community fees"],
    itinerary: [
      { time: "Day 1 AM", detail: "Transfer to the poling station, launch into the delta" },
      { time: "Day 1 PM", detail: "Island camp set-up, sunset walk, bush dinner" },
      { time: "Day 2 AM", detail: "Sunrise walking safari, brunch" },
      { time: "Day 2 PM", detail: "Pole back and transfer to Maun" },
    ],
  },
  {
    slug: "sossusvlei-dunes",
    title: "Sossusvlei Dune Expedition",
    location: "Sesriem",
    countryCode: "NA",
    country: "Namibia",
    activity: "Safari",
    audiences: ["International", "Diaspora", "Wedding"],
    duration: "3 days / 2 nights",
    inclusion: "All-inclusive",
    rating: 4.96,
    reviews: 41,
    summary:
      "Sunrise on Dune 45, the dead trees of Deadvlei, and the deep quiet of the Namib desert.",
    tags: ["desert", "photography", "road trip"],
    price: 690,
    saved: 29,
    image: expSossusvlei,
    highlights: [
      "Sunrise climb of Dune 45",
      "Deadvlei clay pan photography walk",
      "Sesriem Canyon and desert-adapted wildlife",
    ],
    includes: ["4x4 & fuel", "Guide", "Lodging", "Park fees", "All meals"],
    itinerary: [
      { time: "Day 1", detail: "Windhoek pick-up, drive to Sesriem" },
      { time: "Day 2", detail: "Sunrise on Dune 45, Deadvlei and Sossusvlei" },
      { time: "Day 3", detail: "Sesriem Canyon walk, return transfer" },
    ],
  },
  {
    slug: "village-school-visit",
    title: "Village & School Visit",
    location: "Victoria Falls",
    countryCode: "ZW",
    country: "Zimbabwe",
    activity: "Village Tour",
    audiences: ["International", "Educational", "Diaspora"],
    duration: "Half day (4 hours)",
    inclusion: "Community fees included",
    rating: 4.99,
    reviews: 98,
    summary:
      "Meet a partner school, hand over Book & Pen supplies yourself, share a meal with the village.",
    tags: ["community", "Book & Pen", "cultural"],
    price: 55,
    saved: 73,
    image: expVillage,
    highlights: [
      "Guided village walk with a local host",
      "Classroom visit and supplies hand-over",
      "Traditional lunch and drumming",
    ],
    includes: ["Community fees", "Local host & guide", "Lunch", "Transfers"],
    itinerary: [
      { time: "08:30", detail: "Hotel pick-up and orientation" },
      { time: "09:30", detail: "Village walk with your host family" },
      { time: "11:00", detail: "School visit and supplies hand-over" },
      { time: "12:30", detail: "Shared lunch, return transfer" },
    ],
  },
  {
    slug: "zambezi-view-lodge",
    title: "Zambezi View Lodge Suite",
    location: "Victoria Falls",
    countryCode: "ZW",
    country: "Zimbabwe",
    activity: "Accommodation",
    audiences: ["International", "Wedding", "Business"],
    duration: "Per night",
    inclusion: "Breakfast included",
    rating: 4.8,
    reviews: 154,
    summary:
      "Thatched river-view suite with private plunge pool, 10 minutes from the falls entrance.",
    tags: ["lodge", "plunge pool", "river view"],
    price: 240,
    saved: 47,
    image: expLodge,
    highlights: [
      "Private deck and plunge pool over the river",
      "Breakfast and airport transfer included",
      "Walking distance to Victoria Falls town",
    ],
    includes: ["Breakfast", "Airport transfer", "WiFi", "Daily housekeeping"],
    itinerary: [
      { time: "14:00", detail: "Check-in and welcome drink" },
      { time: "17:30", detail: "Sundowners on the lodge deck" },
      { time: "10:00", detail: "Check-out (late check-out on request)" },
    ],
  },
  {
    slug: "airport-transfer-vfa",
    title: "Victoria Falls Airport Transfer",
    location: "Victoria Falls",
    countryCode: "ZW",
    country: "Zimbabwe",
    activity: "Transfer",
    audiences: ["International", "Local (Zim)", "Business", "Diaspora"],
    duration: "30 minutes",
    inclusion: "Private vehicle",
    rating: 4.91,
    reviews: 402,
    summary:
      "Meet-and-greet private transfer between Victoria Falls Airport and your hotel or lodge.",
    tags: ["transfer", "private", "meet & greet"],
    price: 20,
    saved: 88,
    image: expTransfer,
    highlights: [
      "Driver waiting in arrivals with your name board",
      "Air-conditioned private vehicle",
      "Flight tracking for delayed arrivals",
    ],
    includes: ["Private vehicle & driver", "Flight monitoring", "Bottled water"],
    itinerary: [
      { time: "On arrival", detail: "Meet your driver in the arrivals hall" },
      { time: "+10 min", detail: "Depart for your hotel or lodge" },
      { time: "+30 min", detail: "Drop-off and check-in assistance" },
    ],
  },
  {
    slug: "self-drive-4x4-hire",
    title: "Self-Drive 4x4 Hire",
    location: "Victoria Falls",
    countryCode: "ZW",
    country: "Zimbabwe",
    activity: "Car Rental",
    audiences: ["International", "Local (Zim)", "Business"],
    duration: "Per day",
    inclusion: "Insurance included",
    rating: 4.72,
    reviews: 66,
    summary:
      "Fully kitted Land Cruiser with rooftop tent, cross-border papers arranged on request.",
    tags: ["self-drive", "camping kit", "cross-border"],
    price: 130,
    saved: 21,
    image: expTransfer,
    highlights: [
      "Rooftop tent, fridge and recovery gear",
      "Cross-border letters for Zambia and Botswana",
      "24/7 roadside support line",
    ],
    includes: ["Insurance", "Camping kit", "Unlimited mileage", "Support line"],
    itinerary: [
      { time: "Day 1", detail: "Vehicle handover and kit walkthrough" },
      { time: "Daily", detail: "Route advice from our team on WhatsApp" },
      { time: "Last day", detail: "Drop-off and inspection" },
    ],
  },
  {
    slug: "falls-wedding-package",
    title: "Victoria Falls Wedding Package",
    location: "Victoria Falls",
    countryCode: "ZW",
    country: "Zimbabwe",
    activity: "Event",
    audiences: ["Wedding", "Diaspora", "International"],
    duration: "Custom",
    inclusion: "Planner included",
    rating: 5,
    reviews: 19,
    summary:
      "Riverside ceremony, sunset cruise reception and photography, coordinated end to end.",
    tags: ["wedding", "photography", "planning"],
    price: 1450,
    saved: 12,
    image: destVictoriaFalls,
    highlights: [
      "Riverside or rainforest ceremony site",
      "Private sunset cruise reception",
      "Photographer, decor and marriage paperwork",
    ],
    includes: ["Wedding coordinator", "Ceremony site & permits", "Photography", "Cruise reception"],
    itinerary: [
      { time: "Planning", detail: "Video calls, site selection and paperwork" },
      { time: "Day before", detail: "Rehearsal and welcome dinner" },
      { time: "Wedding day", detail: "Ceremony, photos and cruise reception" },
    ],
  },
];

export const COUNTRIES: Country[] = ["Zimbabwe", "Zambia", "Botswana", "Namibia"];

export const ACTIVITIES: Activity[] = [
  "Safari",
  "Cruise",
  "Village Tour",
  "Accommodation",
  "Car Rental",
  "Transfer",
  "Event",
];

export const AUDIENCES: Audience[] = [
  "International",
  "Local (Zim)",
  "Diaspora",
  "Educational",
  "Wedding",
  "Business",
];

export function getExperience(slug: string) {
  return experiences.find((e) => e.slug === slug);
}
