// Auto-generated from live site bundle extraction. Do not hand-edit beyond data shape.

export type PersonaId = "tourist" | "local" | "diaspora" | "school" | "wedding" | "business";

export type Experience = {
  id: string;
  kind?: "experience" | "package";
  title: string;
  category: string;
  country: string;
  countryCode: string;
  destination: string;
  city: string;
  region: string;
  price: number;
  originalPrice?: number;
  priceNote?: string;
  bookingPerks?: string[];
  notSuitableFor?: string[];
  whatToBring?: string[];
  guestReview?: { name: string; text: string; origin: string };
  rating: number;
  reviewCount: number;
  savedCount: number;
  popularity: string;
  duration: string;
  image: string;
  description: string;
  longDescription: string;
  includes: string[];
  excludes: string[];
  bestMonths?: string[];
  tags: string[];
  personaAvailability: PersonaId[];
  bookable: boolean;
  recurrence?: string;
  dayOfWeek?: string;
  time?: string;
  dates?: string;
  priceRange?: { per?: string };
  countries?: string[];
  itinerary?: ItineraryDay[];
  countryHighlights?: CountryHighlight[];
  highlights?: Highlight[];
  highlightsList?: string[];
  knowBeforeYouGo?: string[];
  faqs?: Faq[];
  groupSize?: string;
};

export type ItineraryDay = {
  day: string;
  title: string;
  countryCode: string;
  location: string;
  summary: string;
  items: string[];
  meals: string;
  accommodation: string;
  image: string;
};

export type CountryHighlight = {
  code: string;
  name: string;
  items: string[];
  image?: string;
};

export type Highlight = {
  title: string;
  text: string;
};

export type Faq = {
  q: string;
  a: string;
};

export type GalleryItem = {
  id: string;
  type: "image" | "video";
  src: string;
  thumbnail?: string;
  title: string;
  description?: string;
  clientName?: string;
  location: string;
  experience?: string;
  rating?: number;
  date?: string;
  likes?: number;
  tags?: string[];
};

export type Itinerary = {
  id: string;
  title: string;
  days: string;
  route: string;
  highlights: string[];
  bestFor: string[];
  image: string;
};

export type CountryCard = {
  name: string;
  code: string;
  capital: string;
  currency: string;
  bestMonths: string;
  visa: string;
  language: string;
  popularDestinations: string[];
};

export const experiences: Experience[] = [
 {
   "id": "hwange-elephant-safari",
   "title": "Hwange Full Day Safari Game Drive",
   "category": "safari",
   "country": "zimbabwe",
   "countryCode": "ZW",
   "destination": "hwange",
   "city": "Hwange",
   "region": "Northwest",
   "price": 450,
  "rating": 4.9,
  "reviewCount": 127,
  "savedCount": 89,
  "popularity": "popular",
  "duration": "Full day (8-10 hours)",
  "image": "/elphant 1.jpg",
  "description": "Full day game drive in Hwange's Ngamo Plains. See massive elephant herds, lions, and painted wolves.",
  "longDescription": "Hwange National Park is Zimbabwe's largest game reserve. This safari takes you deep into the heart of the park where you can witness massive elephant herds and the elusive African painted dogs.",
  "includes": [
   "Park fees",
   "Experienced guide",
   "Picnic lunch",
   "Bottled water"
  ],
  "excludes": [
   "Tips",
   "Alcoholic drinks",
   "Transfers to park gate"
  ],
  "bestMonths": [
   "June",
   "July",
   "August",
   "September",
   "October"
  ],
  "tags": [
   "elephants",
   "big game",
   "family-friendly"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "mana-pools-walking",
  "title": "Mana Pools Walking Safari",
  "category": "safari",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "mana-pools",
  "city": "Mana Pools",
  "region": "North",
  "price": 140,
  "rating": 4.98,
  "reviewCount": 64,
  "savedCount": 42,
  "popularity": "premium",
  "duration": "Half day (4-5 hours)",
  "image": "/mana pools 1.jpg",
  "description": "Walk with armed guides through one of Africa's last true wilderness areas. Track elephants on foot.",
  "longDescription": "Mana Pools is a UNESCO World Heritage site offering some of Africa's best walking safaris. Experience the thrill of tracking wildlife on foot with experienced armed guides.",
  "includes": [
   "Armed guide",
   "Park fees",
   "Walking stick",
   "Bottled water"
  ],
  "excludes": [
   "Tips",
   "Alcoholic drinks",
   "Transfers"
  ],
  "bestMonths": [
   "May",
   "June",
   "July",
   "August",
   "September"
  ],
  "tags": [
   "walking safari",
   "wilderness",
   "adventure",
   "premium"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "school",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "gonarezhou-remote",
  "title": "Gonarezhou Remote Safari",
  "category": "safari",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "gonarezhou",
  "city": "Gonarezhou",
  "region": "Southeast",
  "price": 120,
  "rating": 4.95,
  "reviewCount": 23,
  "savedCount": 18,
  "popularity": "premium",
  "duration": "Full day",
  "image": "/gono3.jpg",
  "description": "Off-the-beaten-path safari in Zimbabwe's wildest park. Few tourists, giant tuskers, stunning canyons.",
  "longDescription": "Gonarezhou is Zimbabwe's second-largest park and remains largely untouched by tourism. Experience pristine wilderness with giant elephant tuskers and spectacular Chilojo Cliffs.",
  "includes": [
   "Park fees",
   "4x4 vehicle",
   "Guide",
   "Picnic lunch"
  ],
  "excludes": [
   "Tips",
   "Alcoholic drinks",
   "Transfers"
  ],
  "bestMonths": [
   "April",
   "May",
   "June",
   "July",
   "August",
   "September"
  ],
  "tags": [
   "off-grid",
   "remote",
   "4x4 required",
   "wilderness",
   "hidden-gem"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "matusadona-lake-safari",
  "title": "Matusadona Lake Safari",
  "category": "safari",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "matusadona",
  "city": "Lake Kariba",
  "region": "Northwest",
  "price": 110,
  "rating": 4.85,
  "reviewCount": 45,
  "savedCount": 28,
  "popularity": "premium",
  "duration": "Full day",
  "image": "/kariba1.jpg",
  "description": "Lake Kariba shoreline safari. Elephants, lions, buffalo. Boat transfer to remote areas.",
  "longDescription": "Matusadona offers unique lake-shore game viewing. Access remote areas by boat and see wildlife in a stunning lakeside setting.",
  "includes": [
   "Boat transfer",
   "Game drive",
   "Picnic lunch",
   "Park fees"
  ],
  "excludes": [
   "Tips",
   "Alcoholic drinks",
   "Transfers"
  ],
  "bestMonths": [
   "May",
   "June",
   "July",
   "August",
   "September",
   "October"
  ],
  "tags": [
   "lake",
   "boat safari",
   "remote",
   "wildlife"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "zambezi-sunset-cruise",
  "title": "Zambezi Sunset Cruise",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 55,
  "rating": 4.85,
  "reviewCount": 342,
  "savedCount": 189,
  "popularity": "essential",
  "duration": "2 hours",
  "image": "/Sunset Cruise Victoria Falls.jpg",
  "description": "Relaxing 2-hour cruise on the Zambezi River. Drinks, snacks, hippos, crocodiles, and stunning African sunset.",
  "longDescription": "The classic Zambezi sunset cruise is a must-do experience. Enjoy drinks and snacks while watching hippos, crocodiles, and spectacular birdlife as the sun sets over the river.",
  "includes": [
   "Welcome drink",
   "Snacks",
   "Life jacket",
   "Guide"
  ],
  "excludes": [
   "National Park fees ($10)",
   "Tips"
  ],
  "bestMonths": [
   "All year",
   "April-May for best views"
  ],
  "tags": [
   "sunset",
   "relaxing",
   "family-friendly",
   "romantic"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "kariba-houseboat",
  "title": "Lake Kariba Houseboat",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "kariba",
  "city": "Kariba",
  "region": "Northwest",
  "price": 180,
  "rating": 4.9,
  "reviewCount": 89,
  "savedCount": 56,
  "popularity": "premium",
  "duration": "Overnight (2-7 days)",
  "image": "/Binga House Boats - Lake Kariba holidays.jpg",
  "description": "Live on a houseboat for 2-7 days. Fish, watch wildlife from the water, sleep under the stars.",
  "longDescription": "Experience the ultimate Kariba adventure on a houseboat. Fish for tiger fish, watch wildlife from the water, and sleep under the stars in this unique floating accommodation.",
  "includes": [
   "Houseboat accommodation",
   "Captain",
   "Fuel",
   "Basic meals"
  ],
  "excludes": [
   "Fishing equipment",
   "Alcoholic drinks",
   "Tips"
  ],
  "bestMonths": [
   "April-October"
  ],
  "tags": [
   "houseboat",
   "overnight",
   "fishing",
   "romantic"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "pure-africa-sunset-cruise",
  "title": "Pure Africa Sunset Cruise",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 65,
  "rating": 4.9,
  "reviewCount": 445,
  "savedCount": 278,
  "popularity": "premium",
  "duration": "2 hours",
  "image": "/Zambezi River cruise (almost) to Victoria Falls.jpg",
  "description": "Premium sunset cruise with Pure Africa. Open bar, gourmet snacks, and exceptional wildlife viewing.",
  "longDescription": "Experience the Zambezi River in style with Pure Africa's premium sunset cruise. Enjoy unlimited drinks, gourmet snacks, and expert guides who ensure the best wildlife sightings.",
  "includes": [
   "Open bar",
   "Gourmet snacks",
   "Expert guide",
   "Life jacket",
   "Hotel pickup/dropoff"
  ],
  "excludes": [
   "National Park fees ($12)",
   "Tips"
  ],
  "bestMonths": [
   "All year",
   "April-May for best views"
  ],
  "tags": [
   "sunset",
   "premium",
   "open-bar",
   "romantic",
   "wildlife"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "pure-africa-dinner-cruise",
  "title": "Victoria Falls: Sunset Cruise and Dinner at The Eatery",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 110,
  "rating": 4.95,
  "reviewCount": 234,
  "savedCount": 156,
  "popularity": "premium",
  "duration": "3 hours",
  "image": "/sunset1.jpeg",
  "description": "Zambezi Explorer sunset cruise with Luxury or Signature Deck options, followed by a three-course riverside dinner at The Eatery.",
  "longDescription": "Combine two of Pure Africa's most memorable Zambezi experiences with a breathtaking Sunset Cruise aboard the Zambezi Explorer, followed by a delicious three-course dinner at The Eatery on the banks of the iconic Zambezi River.\n\nCruise through the river's wilderness as the sun sets, with comfortable lounge seating, refreshing beverages and stunning views surrounding you. Guests can choose between the relaxed comfort of the Luxury Decks or upgrade to the exclusive Signature Deck on the vessel's uppermost level, offering elevated views, gourmet canapés, premium beverages and dedicated mixologist service.\n\nAfter your cruise, follow the glow of lantern light back to The Eatery, where a memorable riverside dinner awaits beneath the African night sky. Enjoy freshly prepared cuisine featuring quality local ingredients and warm Pure Africa hospitality",
  "highlightsList": [
   "Experience a Zambezi Explorer Sunset Cruise and Riverside Dinner at The Eatery",
   "Cruise aboard the Zambezi Explorer with Luxury Deck or Signature Deck options",
   "Enjoy a delicious three-course dinner at The Eatery beside the Zambezi River",
   "Spot wildlife and soak in unforgettable sunset views over the African wilderness",
   "Relax with warm hospitality, scenic views and a memorable evening experience"
  ],
  "includes": [
   "Zambezi Explorer Sunset Cruise",
   "Luxury Deck or Signature Deck options",
   "Refreshing beverages and comfortable lounge seating on board",
   "Three-course riverside dinner at The Eatery",
   "Complimentary pick-up for Victoria Falls Town lodges/hotels within 5km"
  ],
  "excludes": [
   "Signature Deck upgrade (unless selected)",
   "Pick-up from Livingstone hotels (Zambia)",
   "Gratuities"
  ],
  "knowBeforeYouGo": [
   "Complimentary pick-up is only offered for guests staying in Victoria Falls Town’s Lodges/Hotels Zimbabwe within a 5-km radius. We do not pick up guests staying in Livingstone Hotels Zambia",
   "Please inform us of any dietary requirements at the time of booking under special requests or at least 24 hours before the activity via the WhatsApp number on this voucher. Dietary requests not communicated in advance cannot be guaranteed"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "sunset",
   "cruise",
   "dinner",
   "three-course",
   "riverside",
   "wildlife",
   "romantic"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "luxury-zambezi-sunset-cruise",
  "title": "Victoria Falls: 2-Hour Luxury Zambezi River Sunset Cruise",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 60,
  "rating": 4.9,
  "reviewCount": 180,
  "savedCount": 120,
  "popularity": "popular",
  "duration": "2 hours",
  "image": "/lux1.jpeg",
  "description": "Two-hour luxury sunset cruise aboard the Zambezi Explorer with Luxury or Signature Deck options, canapés, beverages and hotel transfers.",
  "longDescription": "Enjoy pick-up from your Victoria Falls hotel/lodge, then head to the vibrant Zambezi River waterfront, where the Zambezi Explorer awaits you for the evening. There are three decks on board. The \"Signature Deck\" on the uppermost level is pure extravagance, with premium canapés and premium beverages served by a dedicated mixologist. The two lower \"Luxury Decks\" offer inviting lounge seating and a range of beverages and mocktails, as well as delicious snacks to savour while relaxing into the setting and service.\n\nThe tour begins with a friendly greeting from the staff and a welcome drink as you find your seats on the deck that you booked. The cruise then sets sail upstream along the mighty Zambezi River, the fourth longest river in Africa. From the boat, admire the wildlife along the river, from crocodiles lazing in the water and hippos submerging here and there to, if you’re lucky, elephants bathing.\n\nAs the sun begins to set, watch as the surrounding landscape is transformed by the colours of the sky, and soak up the incredible atmosphere of the river. Next, head back towards the imposing Victoria Falls and see its spray in the distance. After 2 hours of sailing and an unforgettable sunset, arrive back at the waterfront for transfer to your hotel.",
  "highlightsList": [
   "Enjoy complimentary pick-up from your Victoria Falls hotel/lodge and transfer to the Zambezi Explorer waterfront",
   "Choose the exclusive Signature Deck with premium canapés, premium beverages and a dedicated mixologist, or relax on a Luxury Deck",
   "Sail upstream along the Zambezi River spotting crocodiles, hippos and, if you’re lucky, elephants bathing",
   "Watch the sunset transform the landscape, with views of the spray of Victoria Falls in the distance",
   "Includes a 2-hour cruise, canapés and beverages, plus return hotel transfer"
  ],
  "includes": [
   "Complimentary transfers to and from hotel/lodge in Victoria Falls, Zimbabwe only",
   "Canapés and beverages on Luxury Decks",
   "Premium canapés and premium beverages on Signature Deck",
   "2-hour cruise",
   "National Park Fees (USD 12 per person, payable at check-in)"
  ],
  "excludes": [
   "Pick-up from Livingstone",
   "Gratuities"
  ],
  "knowBeforeYouGo": [
   "Complimentary pick-up is only offered for guests staying in Victoria Falls Town’s Lodges/Hotels Zimbabwe within a 5km radius. We do not pick up guests staying in Livingstone",
   "National Park Fees (USD 12 per person) are payable at check-in"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "sunset",
   "cruise",
   "luxury",
   "signature-deck",
   "canapes",
   "wildlife"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "private-sunset-cruise-kalunda",
  "title": "Victoria Falls: Private Sunset Cruise on the Zambezi River with Kalunda",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 113,
  "rating": 4.95,
  "reviewCount": 96,
  "savedCount": 70,
  "popularity": "premium",
  "duration": "2 hours",
  "image": "/pri1.jpeg",
  "description": "Escape into the sunset and spend an intimate couple of hours as a family or couple aboard Kalunda on a private cruise along the Zambezi River.",
  "longDescription": "An escape into the sunset is the ideal way to spend an intimate couple of hours as a family or small group with Kalunda, the ultimate choice for your indulgent, hosted Private Sunset Cruise. Small and charming with a distinct personality, Kalunda allows guests to peacefully and intimately explore the Zambezi River's navigable channels as it idles quietly up and downstream. Whatever the occasion, enjoy exclusive use with decadent canapés and premium beverages served by attentive staff. As the sun sets, toast the orange-tinged sky, the lull of the waters and each other.",
  "highlightsList": [
   "Enjoy an intimate private sunset cruise aboard Kalunda on the Zambezi River",
   "Enjoy exclusive use of a charming boat perfect for couples and small families",
   "Explore the peaceful river channels away from the crowds",
   "Indulge in decadent canapés and premium beverages served on board",
   "Enjoy a personalised and memorable experience with attentive service"
  ],
  "includes": [
   "Complimentary transfers to/from hotel/lodge in Victoria Falls, Zimbabwe only",
   "Canapés",
   "Beverages",
   "Exclusive private use of Kalunda",
   "National Park Fees (USD 12 per person, payable directly at check-in)"
  ],
  "excludes": [
   "Pick-up from Livingstone",
   "Gratuities"
  ],
  "knowBeforeYouGo": [
   "Complimentary pick-up is only offered for guests staying in Victoria Falls Town’s lodges/hotels in Zimbabwe within a 5-km radius. We do not pick up guests staying in Livingstone",
   "National Park Fees (USD 12 per person) are payable directly at check-in"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "private",
   "sunset",
   "cruise",
   "canapes",
   "romantic",
   "small-group"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-bridge-zip-line",
  "title": "From Victoria Falls: Zip Line from the Victoria Falls Bridge",
  "category": "adventure",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 58,
  "priceNote": "US$58 solo | $82 tandem",
  "rating": 4.9,
  "reviewCount": 380,
  "savedCount": 250,
  "popularity": "popular",
  "duration": "On request",
  "image": "/jum1.jpeg",
  "description": "Zip across the Batoka Gorge from the Victoria Falls Bridge at up to 106 km/h, 120 metres above the Zambezi River, with expert guides.",
  "longDescription": "Feel the thrill: zip across the gorge at 106 km/h, 120 metres above the breathtaking beauty of the Zambezi water below. Expert guides ensure a safe adventure.\n\nThe Bridge Slide is exciting and mildly adventurous, but friendly for all ages from six years and up. Start from a platform on the Zambian edge with incomparable views of Victoria Falls before gently coming to rest on the Zimbabwean side of the bridge.\n\nThe zip line runs 120 metres above the Batoka Gorge, spanning 425 metres from one side of the Zambezi to the other. On the zip-line ride, experience a real adrenaline high, as you are harnessed and then launched into the deep gorge, rushing across the scenic chasm at speeds of up to 106 km/h on a pulley. This is the longest zip line in the world and is suitable for ages six and up.\n\nExperienced guides will make you feel at ease, as you take a leap of faith knowing that they are backed up with a 100% safety record, 17 years of experience under their belt and a team willing to make this adrenaline kick a breeze.",
  "highlightsList": [
   "Glide over the Zambezi River from a height of 100 metres",
   "Experience Africa’s biggest adrenaline rush",
   "Experience the longest zip line in Victoria Falls"
  ],
  "includes": [
   "All safety equipment",
   "Food and drinks",
   "Expert guides"
  ],
  "excludes": [
   "Tips",
   "Transfers (available for an extra charge of US$12 for a return transfer; minimum 2 participants)"
  ],
  "knowBeforeYouGo": [
   "Suitable for ages six and up",
   "Transfers are available for an extra charge of US$12 for a return transfer (minimum 2 participants)"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "zip-line",
   "adrenaline",
   "bridge",
   "gorge",
   "victoria-falls"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-jetboat-adventure",
  "title": "Victoria Falls: Jetboat Adventure Experience",
  "category": "adventure",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 141,
  "rating": 4.9,
  "reviewCount": 220,
  "savedCount": 140,
  "popularity": "premium",
  "duration": "2 hours 30 minutes",
  "image": "/jet1.jpeg",
  "description": "Experience the rush as our Adventure Jetboat takes you beneath Victoria Falls, through rapids and into the heart of the Boiling Pot. Feel the spray on your face and hear the roar of the Falls.",
  "longDescription": "Experience the rush as our Adventure Jetboat takes you beneath Victoria Falls, through rapids and into the heart of the Boiling Pot. Feel the spray on your face and hear the roar of the Falls.\n\nReady to embrace the rush of adrenaline as our Adventure Jetboat captains navigate the Zambezi’s tumultuous waters? Our specially crafted Adventure Jetboat, boasting 435 horsepower, is primed to lead you through the rapids, bringing you up close to the thundering might of Victoria Falls, right into the heart of the Boiling Pot. Experience the sheer power and intensity of the Falls from below, enveloped in their misty embrace.\n\nFollowing your exploration of the Boiling Pot, get ready for an exhilarating journey as we speed through the Batoka Gorge, manoeuvring up and down the rapids for an adrenaline-fuelled thrill ride. Safety remains our top priority, with our Jetboat meticulously designed for the Zambezi’s challenges, and our captains undergoing rigorous training to ensure your safety throughout the adventure. Life jackets and helmets are provided for your safety and must be worn at all times.\n\nYour journey with us spans approximately 35 to 45 minutes on the water, but the overall experience lasts around 2 hours 30 minutes. Capture the memories with optional photo and video packages available for purchase. Remember to pack sunscreen, clothing suitable for getting wet, a hat and a waterproof camera. Comfortable shoes are a must for navigating the gorge’s steep terrain. Ensure any valuables or items susceptible to water are secured, and be prepared for moderate physical exertion, as you’ll need to climb in and out of the gorge.",
  "highlightsList": [
   "Feel the rush of adrenaline as the Jetboat expertly navigates the roaring rapids",
   "Feel the power & intensity of the Victoria Falls as you get up close & personal",
   "Soak up the incredible scenery of the Gorge, surrounded by cliffs & lush flora",
   "See the power & beauty of the Falls from a unique perspective in the Boiling Pot"
  ],
  "includes": [
   "Bus transfers to and from Victoria Falls Town",
   "Refreshments (water for the hike into the gorge and boat ride, soft drinks on completion of the trip)",
   "All safety equipment",
   "Life jackets and helmets (must be worn at all times)"
  ],
  "excludes": [
   "National Park Fees (Internationals US$12pp, Local adults US$5pp)",
   "Videos and photos (available for viewing and purchase)",
   "Gratuities"
  ],
  "bookingPerks": [
   "Free cancellation — cancel up to 24 hours in advance for a full refund",
   "Reserve now and pay later — keep your travel plans flexible, book your spot and pay nothing today"
  ],
  "notSuitableFor": [
   "People with respiratory issues",
   "Pregnant women",
   "People with back problems",
   "People with epilepsy",
   "Wheelchair users",
   "People with mobility impairments",
   "People with recent surgeries",
   "Children under 10 years"
  ],
  "knowBeforeYouGo": [
   "Approximately 35 to 45 minutes on the water; around 2 hours 30 minutes overall",
   "National Park Fees: Internationals US$12pp, Local adults US$5pp",
   "Pack sunscreen, clothing suitable for getting wet, a hat, a waterproof camera and comfortable shoes",
   "Be prepared for moderate physical exertion, climbing in and out of the gorge, and secure any valuables or items susceptible to water"
  ],
  "guestReview": {
   "name": "Verified Guest",
   "text": "Amazing experience to see the falls from a very different perspective. The Jet Boat is awesome. The walk down is very steep with some steel ladder sections with inclines around 60 degrees+.",
   "origin": "Victoria Falls"
  },
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "jetboat",
   "adrenaline",
   "rapids",
   "boiling-pot",
   "victoria-falls"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-bridge-bungee-jump",
  "title": "Victoria Falls Bridge Bungee Jump",
  "category": "adventure",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 160,
  "originalPrice": 194,
  "rating": 4.9,
  "reviewCount": 540,
  "savedCount": 320,
  "popularity": "premium",
  "duration": "On request",
  "image": "/bun1.jpeg",
  "description": "Jump into the rainbow at the world's greatest bungee jump, the famous original Victoria Falls Bridge. Feel four seconds of freefall and 111 metres of pure adrenaline.",
  "longDescription": "Jump into the rainbow at the world's greatest bungee jump, the famous original Victoria Falls Bridge. Feel four seconds of freefall and 111 metres of pure adrenaline.\n\nTake a death-defying leap into the gorge off the Victoria Falls Bridge, between the Zimbabwean and Zambian border posts. The bridge is 111 metres from the water level and is one of the highest jumps in the world. For the more experienced jumpers, speak to your jumpmaster and make it more adventurous by doing an ankle-tied backflip or star elevator.\n\nYou are issued with a gate pass at the border, so you must remember your passport. Allow an hour before your jump for customs formalities and walking time. Before jumping, there is a safety talk and you will learn how the harness system works, what to expect, and the recovery procedure.\n\nThe cords are safe and the ankle harness has two components. There is also a waist harness with a separate attachment to the cord as a backup system. There have been over 500,000 jumps worldwide with this system without any incidents of slipping or coming undone. Jumpers are hoisted back up to the catwalk below the bridge after the jump, assisted by the crew.",
  "highlightsList": [
   "Jump into 111 metres of pure African air",
   "Experience the only bungee in Victoria Falls",
   "Feel four seconds of free fall"
  ],
  "includes": [
   "Bungee certificate",
   "Transfers to and from the activity",
   "Safety talk and harness system briefing",
   "Recovery assistance back to the catwalk below the bridge"
  ],
  "excludes": [
   "Gratuities"
  ],
  "notSuitableFor": [
   "People with back problems",
   "People with heart problems",
   "People afraid of heights",
   "People with high blood pressure",
   "People under 88 lbs (40 kg)",
   "People over 264 lbs (120 kg)"
  ],
  "whatToBring": [
   "Passport"
  ],
  "knowBeforeYouGo": [
   "You must bring your passport",
   "You must be at least 14 years old and if you are under 18 years old you need parental written consent",
   "Please note that everyone is screened by the crew for fitness",
   "You must advise us of any medical problems",
   "The minimum weight is 40 kilograms and the maximum weight is 120 kilograms",
   "The site operates daily from 9:00 a.m. but is subject to spray and rain"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "bungee",
   "adrenaline",
   "bridge",
   "gorge",
   "victoria-falls"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "livingstone-zambezi-quarter-day-rafting",
  "title": "Livingstone: Zambezi River Quarter-Day Rafting Adventure",
  "category": "adventure",
  "country": "zambia",
  "countryCode": "ZM",
  "destination": "livingstone",
  "city": "Livingstone",
  "region": "South",
  "price": 173,
  "priceNote": "US$173 Low Water | US$161 High Water",
  "rating": 4.9,
  "reviewCount": 310,
  "savedCount": 190,
  "popularity": "popular",
  "duration": "4 hours",
  "image": "/water1.jpeg",
  "description": "Experience the thrill of rafting on the Zambezi River with a professional guide. Choose between a big water thrill or a family-friendly adventure.",
  "longDescription": "Take on the legendary Zambezi River in a quarter-day rafting adventure designed for both thrill-seekers and families.\n\nAfter pick-up from your hotel in Livingstone or Victoria Falls, you’ll head to the Batoka Gorge, where professional guides prepare you with safety gear and a full orientation.\n\nChoose your adventure:\n• Big Water Thrill (Rapids 1–7): Start just below Victoria Falls in the “Boiling Pot” and paddle through some of the most famous Grade IV–V rapids in the world.\n• Family & Easy Adventure (Rapids 7–14): A gentler section with fun waves and calm stretches, suitable for families and children aged 12 and over.\n\nFinish with a climb out of the gorge, light snacks and cold water before returning to your hotel.",
  "highlightsList": [
   "Feel the thrill of rafting on the Zambezi River with a professional guide",
   "Choose between a big-water thrill or a family-friendly adventure",
   "Enjoy a scenic drive to the Batoka Gorge and a full safety orientation",
   "Relax with hotel pickup and drop-off in Livingstone or Victoria Falls"
  ],
  "includes": [
   "Hotel pickup and drop-off in Livingstone",
   "If staying in Victoria Falls town, pickups are from the Victoria Falls border exit gate towards Zambia",
   "Professional guide",
   "Safety gear",
   "Swimming under the falls from August to January",
   "Orientation",
   "Light snacks",
   "Cold water"
  ],
  "excludes": [
   "Gratuities"
  ],
  "bookingPerks": [
   "Free cancellation — cancel up to 24 hours in advance for a full refund",
   "Reserve now and pay later — keep your travel plans flexible, book your spot and pay nothing today"
  ],
  "notSuitableFor": [
   "Pregnant women",
   "People with back problems",
   "People with mobility impairments",
   "People with heart problems",
   "People with epilepsy",
   "Children under 12 years"
  ],
  "knowBeforeYouGo": [
   "The hike down to the river is steep and rocky, and the climb back up at the end is higher and more strenuous",
   "Swimming under the falls is available from August to January",
   "The Family & Easy Adventure is suitable for families and children aged 12 and over"
  ],
  "guestReview": {
   "name": "Verified Guest",
   "text": "The rafting was great fun and exciting. Andrew, Moses and the rest of team took great care of us. Be warned, the hike down to river is steep and rocky. The climb back up at the end of trip is even higher and more strenuous. We’re 65 and 67 years old and in decent shape but is a tough climb. Andrew and the team were very patient and helpful the whole time. Overall, we are happy we did it!",
   "origin": "Livingstone"
  },
  "bestMonths": [
   "All year",
   "August-January for swimming under the falls"
  ],
  "tags": [
   "rafting",
   "zambezi",
   "batoka-gorge",
   "adrenaline",
   "family-friendly"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-theatre-simunye",
  "title": "Victoria Falls: Theatre Simunye The Spirit of Africa, Zimbabwe",
  "category": "event",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 58,
  "priceNote": "US$58 Adults | US$29 Children (under 12)",
  "rating": 5,
  "reviewCount": 92,
  "savedCount": 64,
  "popularity": "popular",
  "duration": "1 hour",
  "image": "/spi1.jpeg",
  "description": "A captivating adventure, SIMUNYE: The Spirit of Africa! Join Bomani on his quest for belonging with his loyal elephant friend, Ndlovu, with stunning visuals, music, puppetry, dance, love & community.",
  "longDescription": "Join us on a captivating adventure with SIMUNYE: The Spirit of Africa. Follow Bomani, brother of Chief Ekanjo, as he searches for a home alongside his loyal elephant friend, Ndlovu.\n\nPresented by Victoria Falls Theatre Company, this production intertwines breathtaking visuals, soul-stirring music, captivating puppetry and mesmerising dance performances.\n\nDirected by acclaimed handspring puppeteer Mongiwekhaya, the show features talented local artists in an intimate 195-seater open-air theatre. SIMUNYE delivers a profound message of love and community.\n\nThe award-winning theatre production is 1 hour long. We would advise guests to arrive at least 20 minutes before the show's starting time of 8 pm. There is an opportunity to purchase drinks which can be taken into the theatre when the show starts. After the show, there is an opportunity for all guests to get on stage and take photos with the cast, which takes approximately 20–30 minutes depending on how many guests wish to take photos. The theatre has wheelchair and pushchair access so everyone can enjoy the show. Taxis are available to and from the theatre, which is in the centre of Victoria Falls.\n\nJoin Bomani and Ndlovu on their quest and immerse yourself in the rich tapestry of African culture and unity.",
  "highlightsList": [
   "The Victoria Falls Theatre is the only theatre in Victoria Falls",
   "Enjoy a powerful message of love, belonging, strength of community & unity",
   "Awesome soul-stirring music, captivating puppetry & gripping dance performances",
   "The Victoria Falls Theatre supports the training of local dancers & performers"
  ],
  "includes": [
   "Entry ticket to Simunye – The Spirit of Africa show",
   "Photo opportunity with the cast after the show"
  ],
  "excludes": [
   "Drinks (available to purchase)",
   "Taxis to and from the theatre"
  ],
  "bookingPerks": [
   "Free cancellation — cancel up to 24 hours in advance for a full refund",
   "Reserve now and pay later — keep your travel plans flexible, book your spot and pay nothing today"
  ],
  "knowBeforeYouGo": [
   "Show starts at 8 pm; arrive at least 20 minutes before the show",
   "Check availability to see starting times",
   "Post-show cast photos take approximately 20–30 minutes",
   "English host or greeter; wheelchair and pushchair accessible",
   "Taxis are available to and from the theatre in the centre of Victoria Falls"
  ],
  "guestReview": {
   "name": "Juan",
   "text": "Better than I expected. This is on par with Hollywood and New York broadway theater.",
   "origin": "United States"
  },
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "theatre",
   "culture",
   "puppetry",
   "dance",
   "family-friendly"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-flight-of-angels-helicopter",
  "title": "Victoria Falls: Flight of Angels Helicopter Experience",
  "category": "adventure",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 173,
  "rating": 4.95,
  "reviewCount": 410,
  "savedCount": 260,
  "popularity": "premium",
  "duration": "12 minutes",
  "image": "/fli1.jpeg",
  "description": "The \"Flight of Angels\" is an amazing journey over the 1,700m vast curtain of water known locally as the \"Mosi oa Tunya\" (the smoke that thunders), along the Zambezi River and the Zambezi National Park.",
  "longDescription": "The \"Flight of Angels\" is an amazing journey over the 1,700m vast curtain of water known locally as the \"Mosi oa Tunya\" (the smoke that thunders), along the Zambezi River and the Zambezi National Park.\n\nThis \"Flight of Angels\" adventure is all about views and perspectives as envisioned in David Livingstone's famous quote – “Scenes so lovely, must have been gazed upon by Angels in their Flight”.\n\nBe picked up from your accommodation in Victoria Falls about 30 minutes before your flight time. On this flight, everyone has a window seat – no \"piggy in the middle\" – for clear, uninterrupted views. The helicopters are equipped with famous bubble windows to ensure a maximum 360-degree effect. On this spectacular 12-minute helicopter ride, take in the views you never could have imagined. See the beauty of the falls, the Zambezi River and the National Park from a unique, heavenly perspective.",
  "highlightsList": [
   "Experience an unforgettable helicopter journey comprising 4 circuits",
   "Get unrivalled views and amazing opportunities for photos and filming",
   "See the mighty Victoria Falls from all sides"
  ],
  "includes": [
   "Helicopter experience (4 circuits)",
   "Hotel pick-up and drop-off",
   "Window seat for every guest with bubble windows"
  ],
  "excludes": [
   "US$37 per person government fees and fuel surcharge (paid at check-in)",
   "Visa fees and related costs"
  ],
  "knowBeforeYouGo": [
   "Be picked up from your accommodation in Victoria Falls about 30 minutes before your flight time",
   "US$37 per person government fees and fuel surcharge are payable at check-in",
   "Everyone has a window seat with bubble windows for a 360-degree view"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "helicopter",
   "flight-of-angels",
   "aerial",
   "victoria-falls",
   "scenic"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-zipline-with-transfers",
  "title": "Victoria Falls: Zipline Experience with Transfers",
  "category": "adventure",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 0,
  "priceNote": "Price on request",
  "rating": 4.9,
  "reviewCount": 120,
  "savedCount": 80,
  "popularity": "popular",
  "duration": "On request",
  "image": "/zip1.jpeg",
  "description": "Experience the thrill of a zipline ride over the Batoka Gorge in Victoria Falls. Feel the adrenaline rush as you fly over the Zambezi River at speeds of up to 106 km/h.",
  "longDescription": "Experience the thrill of a zipline ride over the Batoka Gorge in Victoria Falls. Feel the adrenaline rush as you fly over the Zambezi River at speeds of up to 106 km/h.\n\nExperience the thrill of a zipline adventure in Zimbabwe. Travel at a speed of 106 km/h, hurtling 425 m across the gorge, while suspended 120 m above the breathtaking beauty of the Zambezi water below.\n\nAs the river zigzags down the Batoka Gorges, your cable is suspended across from one side to the other. Be harnessed and attached to a pulley, then launched over the edge, picking up speed as you descend over the water and reaching a speed of 106 km/h.\n\nEnjoy the convenience of scheduled transfers from Victoria Falls Town or your hotel. Pay the park fees and get ready for an unforgettable adventure.",
  "highlightsList": [
   "Feel the adrenaline rush as you zip across the Batoka Gorge at 106 km/h",
   "Enjoy the thrill of flying over the Zambezi River from a height of 120 metres",
   "Take in the breathtaking views of the river and the surrounding landscape",
   "Feel secure with a harness and pulley system that keeps you safe at all times",
   "Benefit from return transfers from your hotel in Victoria Falls"
  ],
  "includes": [
   "Zip line",
   "Scheduled transfers from/to Victoria Falls Town/hotels",
   "Park fees of $3.00"
  ],
  "excludes": [
   "Items of a personal nature",
   "Transfers outside Victoria Falls, Zimbabwe"
  ],
  "notSuitableFor": [
   "People afraid of heights",
   "Children under 16 years"
  ],
  "whatToBring": [
   "Sunscreen",
   "Comfortable clothes",
   "Hair tie"
  ],
  "knowBeforeYouGo": [
   "Parents or guardians of any child under 16 must be present and available to sign an indemnity on the child's behalf. Management retains the right to turn a child away at its own discretion should it feel that the child is not able to cope with the experience in any way",
   "There is no maximum age limit",
   "Valuables are not allowed",
   "Park fees are payable before the adventure"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "zip-line",
   "batoka-gorge",
   "adrenaline",
   "transfers",
   "victoria-falls"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-dinner-cruise-zambezi",
  "title": "Victoria Falls: Dinner Cruise on the Zambezi River",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 110,
  "rating": 4.95,
  "reviewCount": 234,
  "savedCount": 156,
  "popularity": "premium",
  "duration": "3 hours",
  "image": "/vicfall1.jpeg",
  "description": "Sunset cruise and freshly prepared four-course dinner on the Zambezi River, with beverages included and wildlife views from your table.",
  "longDescription": "Board this dinner cruise and delight in the magical colours of the Zambezi River at dusk and enjoy a truly unique four-course dinner. This journey is ideal for food and nature lovers wanting it all.\n\nSavour the splendour of the setting sun as you embark from the Pure Africa Waterfront and head off into the evening. After your favourite drink is poured, you’ll be ushered to your set table, where a delectable series of dishes freshly prepared on the boat is served, with beverages included. Silhouettes of elephants against the sunset and hippos noisily grunting in the distance will most certainly add to the ambience.",
  "highlightsList": [
   "Combine two unforgettable moments in one with a sunset cruise and dinner",
   "Choose a unique, freshly prepared four-course dinner served on board",
   "Admire spectacular sunset views over the Zambezi River in golden evening light",
   "Watch wildlife from the comfort of your table as the river comes alive",
   "Sip beverages and enjoy attentive on-board service"
  ],
  "includes": [
   "Sunset cruise on the Zambezi River",
   "Freshly prepared four-course dinner served on board",
   "Beverages included",
   "Attentive on-board service",
   "Complimentary pick-up for Victoria Falls Town lodges/hotels within 5km"
  ],
  "excludes": [
   "Pick-up from Livingstone hotels (Zambia)",
   "Dietary requests not communicated in advance",
   "Gratuities"
  ],
  "knowBeforeYouGo": [
   "Complimentary pick-up is only offered for guests staying in Victoria Falls Town’s Lodges/Hotels Zimbabwe within a 5km radius. We do not pick up guests staying in Livingstone Hotels Zambia",
   "Please inform us of any dietary requirements at the time of booking under special requests or at least 24 hours before the activity via the WhatsApp number on this voucher. Dietary requests not communicated in advance cannot be guaranteed"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "dinner",
   "sunset",
   "cruise",
   "four-course",
   "wildlife",
   "romantic"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-chobe-national-park-day-trip",
  "title": "Victoria Falls: Chobe National Park Day Trip with Lunch",
  "category": "safari",
  "country": "botswana",
  "countryCode": "BW",
  "destination": "chobe",
  "city": "Kasane",
  "region": "North",
  "price": 229,
  "rating": 4.9,
  "reviewCount": 310,
  "savedCount": 210,
  "popularity": "premium",
  "duration": "Full day",
  "image": "/cho1.jpeg",
  "description": "Explore Chobe National Park, Botswana, with a Chobe River game cruise, an open 4x4 Big 5 game drive and buffet lunch, departing from Victoria Falls or Livingstone.",
  "longDescription": "Explore Chobe National Park, one of Africa's top safari destinations and a must-do wildlife experience when travelling to Botswana. Renowned for its exceptional game viewing, Chobe is famous for hosting some of the largest elephant herds in Africa, often seen along the iconic Chobe River, alongside lions, buffalo, giraffes, hippos, crocodiles and diverse birdlife.\n\nThis full-day Chobe safari tour departs daily from Victoria Falls (Zimbabwe) and Livingstone (Zambia). After hotel pickup, travel approximately one hour to the Kazungula Border, where your guide assists with Botswana immigration formalities. Begin your adventure with a Chobe River game cruise, offering incredible close-up sightings of aquatic wildlife and animals gathering along the riverbanks.\n\nIn the afternoon, enjoy a delicious buffet lunch @ Cresta Mowana Resort or Kumuzi Boma Restaurant before heading out on an exciting open 4x4 game drive in Chobe National Park. This land safari provides excellent opportunities to spot the Big Five and experience Botswana's rich wildlife up close. Depending on animal movement and guide expertise, the itinerary may alternate between the boat cruise and game drive.\n\nIdeal for nature lovers, photographers and safari enthusiasts, this Chobe National Park day trip from Victoria Falls or Livingstone delivers a complete and unforgettable African safari experience.",
  "highlightsList": [
   "View the Quadripoint from afar, the geographic point where 4 countries meet",
   "Cruise the Chobe River spotting game on a guided day trip from Victoria Falls",
   "Explore Chobe National Park, Botswana, on an exciting afternoon Big 5 game drive",
   "See the new Kazungula Bridge between Zambia and Botswana",
   "Enjoy a buffet lunch @ Cresta Mowana Resort/Kumuzi Boma Restaurant"
  ],
  "includes": [
   "Hotel and lodge pick-up and drop-off within 7 km of Victoria Falls town and within 12 km of Livingstone town",
   "Transport in an air-conditioned vehicle",
   "Game cruise along the Chobe River",
   "Afternoon game drive in a 4x4 open-top vehicle",
   "Local tour guide",
   "Buffet lunch @ Cresta Mowana Resort/Kumuzi Boma Restaurant",
   "Soft drinks and water"
  ],
  "excludes": [
   "National park fees (USD 25 per person)",
   "Gratuities/Tip",
   "Visa fees"
  ],
  "knowBeforeYouGo": [
   "Departs daily from Victoria Falls (Zimbabwe) and Livingstone (Zambia); approximately one hour to the Kazungula Border for Botswana immigration formalities",
   "National park fees (USD 25 per person) and visa fees are not included",
   "Depending on animal movement and guide expertise, the itinerary may alternate between the boat cruise and game drive"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "chobe",
   "safari",
   "botswana",
   "game-drive",
   "river-cruise",
   "big-5"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "zimbabwe-zambia-guided-tour-falls-both-sides",
  "title": "Zimbabwe & Zambia: Guided Tour of the Falls from Both Sides",
  "category": "safari",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 48,
  "rating": 4.9,
  "reviewCount": 210,
  "savedCount": 130,
  "popularity": "popular",
  "duration": "On request",
  "image": "/zz1.jpeg",
  "description": "See Victoria Falls from both the Zimbabwean and Zambian sides with expert local guides, historic bridge views, a local market stop and hotel pick-up.",
  "longDescription": "Get to experience the very best that Victoria Falls has to offer on a guided tour that takes you to see the falls from both the Zimbabwean and Zambian sides. Enjoy a convenient hotel pick-up from Livingstone or Victoria Falls, visit different viewpoints and stop at a local market to buy souvenirs.\n\nStart your tour of one of the world’s most dramatic waterfalls with a pick-up from your hotel. Then, drive out to view this magnificent natural wonder from both sides of the border.\n\nVictoria Falls are part of the Zambezi River, which runs for 2,574 kilometres. The waterfall lies almost exactly halfway along the river, with the Zambezi continuing beyond the falls and flowing into the Indian Ocean.\n\nJoin your guide as you travel to a scenic lookout and learn other interesting facts about Victoria Falls. Feel the power of the water flowing from the river above and discover why locals refer to this waterfall as the smoke that thunders.\n\nTake a guided tour of Victoria Falls from either the Zambian or Zimbabwean side (cost not included) and learn about the history of this important natural wonder.\n\nRound off your tour with a stop at a local market and pick out the perfect souvenir from one of the vendors. End your tour with a comfortable ride back to your accommodation.",
  "highlightsList": [
   "Walk rainforest trails and feel the mist & roar of the world’s largest waterfall",
   "Visit a local market for souvenirs and take home a memento of your day",
   "Admire breathtaking views of Victoria Falls from Zimbabwean & Zambian lookouts",
   "Cross the historic Victoria Falls Bridge with panoramic views",
   "Learn history, geology & culture from expert local guides"
  ],
  "includes": [
   "Live guides on both the Zambian and Zimbabwean sides",
   "Bottled water",
   "Hotel pick-up and drop-off included in the tour price",
   "Raincoats provided – ideal during high spray/flood season"
  ],
  "excludes": [
   "Food and drinks",
   "Entrance fee on the Zambian side ($20)",
   "Entrance fee on the Zimbabwean side ($58)"
  ],
  "knowBeforeYouGo": [
   "Hotel pick-up available from Livingstone or Victoria Falls",
   "Entrance fees are not included: Zambian side $20, Zimbabwean side $58",
   "Raincoats are provided, ideal during high spray/flood season"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "victoria-falls",
   "guided-tour",
   "zimbabwe",
   "zambia",
   "bridge",
   "market"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "from-victoria-falls-livingstone-island-devils-pool",
  "title": "From Victoria Falls: Livingstone Island Tour & Devil’s Pool",
  "category": "adventure",
  "country": "zambia",
  "countryCode": "ZM",
  "destination": "livingstone",
  "city": "Livingstone",
  "region": "South",
  "price": 249,
  "rating": 4.95,
  "reviewCount": 280,
  "savedCount": 175,
  "popularity": "premium",
  "duration": "On request",
  "image": "/pool.jpeg",
  "description": "Visit Livingstone Island, tour the falls from the Zambian edge and swim in Devil's Pool or another edge pool depending on water levels, with breakfast included.",
  "longDescription": "Relax as you are taken by minibus across the border into Zambia to the Royal Livingstone Hotel for a detailed safety briefing before a 5-minute boat ride to Livingstone Island. Your guide will navigate through the Zambezi River current heading towards the column of spray rising from the Falls.\n\nOnce you get to rocky Livingstone Island, the staff will welcome you with a traditional African energy drink. Your guide will take you first to the eastern side of the island to view Rainbow Falls and the Horseshoe.\n\nDiscover the island’s western side to see the Main Falls, where you’ll enjoy the magnificent torrent of water cascading over the basalt edge of the falls.\n\nThis unique view of Victoria Falls offers a perspective completely different from that of the Zimbabwean side of the canyon. As the morning sun hits the mist rising from the falls, expect to see stunning rainbows.\n\nDepending on the water level, have the chance to swim in one of the following pools at the edge of Victoria Falls: Devil’s Pool, Rocky Pool, Angel’s Pool or Devil’s Cataract Pool – a once-in-a-lifetime experience. Your guide will lead you as you swim upstream in a slow current. Sit at the edge of the falls, gazing at Victoria Falls as immense water torrents flow just feet away.\n\nWhen you return to the island, fill up on breakfast before your journey back to your hotel.",
  "highlightsList": [
   "Swim in famous pools at the edge of the mighty Victoria Falls",
   "Explore Livingstone Island and enjoy a specially prepared breakfast",
   "Peer over the basalt edge and see the magnificent torrent of water cascading over",
   "Take pictures of the stunning views as the morning sun hits the water"
  ],
  "includes": [
   "Qualified guides",
   "Round-trip boat trip to Livingstone Island",
   "Guided swimming in Devil’s Pool or Devil’s Cataract Pool",
   "Tour of Livingstone Island",
   "Breakfast"
  ],
  "excludes": [
   "Visa fees and applications",
   "All transfers to the activity and back are charged $20 per person if you are in Victoria Falls or Livingstone town area",
   "Transfers outside Victoria Falls town area attract an additional charge from $20 depending on the pick-up location",
   "Transfers must be paid only in cash to the driver"
  ],
  "knowBeforeYouGo": [
   "A detailed safety briefing takes place at the Royal Livingstone Hotel before the 5-minute boat ride to Livingstone Island",
   "Depending on the water level, you may swim in Devil’s Pool, Rocky Pool, Angel’s Pool or Devil’s Cataract Pool",
   "Transfers are charged $20 per person in the Victoria Falls or Livingstone town area and must be paid in cash to the driver; transfers outside town attract an additional charge from $20 depending on pick-up location"
  ],
  "bestMonths": [
   "Low water season for Devil's Pool"
  ],
  "tags": [
   "livingstone-island",
   "devils-pool",
   "victoria-falls",
   "zambia",
   "swimming"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "riversong-sunset-luxury-zambezi-cruise",
  "title": "Riversong Sunset Luxury Zambezi Cruise",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 100,
  "rating": 4.9,
  "reviewCount": 195,
  "savedCount": 120,
  "popularity": "premium",
  "duration": "2 hours",
  "image": "/set1.jpeg",
  "description": "Embark on a luxurious Zambezi sunset cruise, indulging in hors d'oeuvres & cocktails as vibrant oranges, reds & soft pinks/purples are reflected by tranquil waters & the calls of wildlife fill the air.",
  "longDescription": "Embark on a luxurious Zambezi sunset cruise, indulging in hors d'oeuvres & cocktails as vibrant oranges, reds & soft pinks/purples are reflected by tranquil waters & the calls of wildlife fill the air.\n\nStep aboard our Zambezi Luxury Sunset Boat Cruise for an evening of unparalleled elegance and relaxation. As the sun dips below the horizon, casting a golden glow over the river, indulge in a sumptuous selection of hors d'oeuvres, perfectly complemented by a variety of cocktails, premium drinks, beers, juice, water and soft drinks.\n\nPicture yourself reclining on plush seating, a chilled cocktail in hand, as you glide effortlessly along the tranquil waters of the Zambezi. The soft rustle of the breeze, the gentle lapping of the waves against the boat and the distant calls of wildlife create an atmosphere of pure serenity.\n\nThroughout the cruise, our attentive staff will ensure your every need is met, providing impeccable service and hospitality. Whether you're mingling with fellow guests, savouring the delectable hors d'oeuvres or simply soaking in the breathtaking scenery, every moment promises to be a delight for the senses.\n\nAs the sky transforms into a canvas of vibrant hues – from fiery oranges to soft pinks and purples – you'll find yourself captivated by the beauty of the African sunset. Snap photos to treasure forever or simply bask in the magical moment, knowing that you're experiencing something truly special.\n\nIn addition to the culinary delights and stunning views, our Zambezi Luxury Sunset Boat Cruise offers an opportunity to marvel at the wildlife sightings along the riverbanks. From spotting majestic elephants grazing peacefully to observing playful hippos and crocodiles basking in the fading sunlight, there's a wealth of wildlife to discover as you cruise into the evening.\n\nWhether you're an avid nature enthusiast, simply seeking a tranquil escape, or celebrating a special occasion with loved ones, the chance to encounter Africa's iconic wildlife adds an extra layer of magic to your sunset experience. So sit back, relax and let the beauty of the Zambezi River and its inhabitants captivate your senses as you embark on this unforgettable journey into the heart of nature.",
  "highlightsList": [
   "See a breathtaking spectacle of nature’s artistry on a luxury sunset cruise",
   "Encounter an array of wildlife such as elephants, hippos, crocodiles & birds",
   "Return transfers are included from any accommodation in the Victoria Falls area"
  ],
  "includes": [
   "2 hours on the water",
   "Hors d’oeuvres, as well as a selection of cocktails, premium drinks, beers, juice, water and soft drinks, are served on the cruise",
   "Your return transfer from hotels in Victoria Falls"
  ],
  "excludes": [
   "National Park Fees: Sunset Cruise – Internationals US$12pp, Local adults US$5pp"
  ],
  "whatToBring": [
   "Personal medication",
   "Insect repellent",
   "Weather-appropriate clothing",
   "Camera",
   "Binoculars",
   "Sunscreen"
  ],
  "knowBeforeYouGo": [
   "We recommend smart casual dress and warm clothing in winter",
   "All ages are welcomed",
   "Children are welcome on river cruises but must be accompanied by adults",
   "National Park Fees: Sunset Cruise – Internationals US$12pp, Local adults US$5pp",
   "Unaccompanied minors are not allowed"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "sunset",
   "cruise",
   "luxury",
   "zambezi",
   "wildlife",
   "cocktails"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "riversong-early-morning-birdwatching-cruise",
  "title": "Riversong Early Morning Birdwatching Cruise",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 100,
  "rating": 4.9,
  "reviewCount": 110,
  "savedCount": 70,
  "popularity": "popular",
  "duration": "On request",
  "image": "/song.jpeg",
  "description": "At sunrise, the water is at its stillest and the tranquillity is only broken by bird song. Away from all the crowds, the noise & the crashing waterfalls, this cruise allows you to enjoy the peaceful side of the Zambezi.",
  "longDescription": "At sunrise, the water is at its stillest and the tranquillity is only broken by bird song. Away from all the crowds, the noise & the crashing waterfalls, this cruise allows you to enjoy the peaceful side of the Zambezi.\n\nWatching the river come to life as the sun rises over the Victoria Falls is a magical experience that’s popular with guests on their last day at the Falls as a farewell to Zimbabwe and the majestic Zambezi. Tea, coffee, juice, water, and muffins are served on the cruise, but you’ll be back at your hotel in time to enjoy the hotel breakfast too.",
  "includes": [
   "Tea, coffee, juice, water and muffins served on the cruise"
  ],
  "excludes": [
   "Hotel breakfast",
   "Gratuities"
  ],
  "knowBeforeYouGo": [
   "You’ll be back at your hotel in time to enjoy the hotel breakfast too",
   "Popular with guests on their last day at the Falls as a farewell to Zimbabwe and the majestic Zambezi"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "birdwatching",
   "sunrise",
   "cruise",
   "zambezi",
   "peaceful"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-sunset-cruise-two-shearwater-activities",
  "title": "Victoria Falls: Sunset Cruise with 2 Shearwater Activities",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 110,
  "rating": 4.9,
  "reviewCount": 165,
  "savedCount": 105,
  "popularity": "popular",
  "duration": "On request",
  "image": "/sun1.jpeg",
  "description": "Experience the magic of a sunset cruise on the Zambezi River with a drink in hand, plus two Shearwater activities of your choice and return transfers.",
  "longDescription": "Experience the magic of a sunset cruise on the Zambezi River as you unwind with refreshing drinks and take in the stunning scenery. Then, elevate your adventure with two thrilling Shearwater activities of your choice.\n\nSoar over Victoria Falls on the iconic Helicopter Flight of Angels, explore the Victoria Falls Bridge on a Historical Bridge Tour, or dive into adrenaline with whitewater rafting, a high-speed Jetboat ride, or the heart-pounding Bungee Jump, Bridge Swing or Bridge Slide.\n\nFor wildlife lovers, choose from a Game Drive, Game Walk or Night Game Drive with dinner. This exclusive offer perfectly blends relaxation, wildlife and adventure for the ultimate Victoria Falls experience.\n\nTransfers are included to and from any Victoria Falls (Zimbabwe) accommodation.",
  "highlightsList": [
   "Feel the wind in your hair as you speed through the water on a jet boat ride",
   "Take in the stunning views of the Zambezi River on a relaxing sunset cruise",
   "Choose from a variety of activities to add to your sunset cruise experience",
   "Experience the thrill of bungee jumping or a bridge swing at Victoria Falls",
   "Enjoy a game drive, game walk or night game drive with dinner in the bush"
  ],
  "includes": [
   "Standard Sunset Cruise",
   "Choice of 2 Shearwater Adventures",
   "Transfers from any Victoria Falls (Zimbabwe) accommodation"
  ],
  "excludes": [
   "National Park Fees for Sunset Cruise – £12pp for internationals, £5pp for local adults",
   "Other park fees will vary according to the activity chosen"
  ],
  "whatToBring": [
   "Hat",
   "Camera",
   "Sunscreen",
   "Comfortable clothes"
  ],
  "knowBeforeYouGo": [
   "Wear comfortable clothes and shoes for the activities",
   "Bring a camera to capture the stunning views",
   "Sunscreen and a hat are recommended to protect against the sun",
   "Avoid carrying valuable items during the adventures",
   "Smoking, alcohol and drugs are not allowed"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "sunset-cruise",
   "shearwater",
   "adventure",
   "victoria-falls",
   "transfers"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-boma-dinner-drum-show",
  "title": "Victoria Falls: Boma Dinner & Drum Show Dining Experience",
  "category": "event",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 80,
  "rating": 4.9,
  "reviewCount": 260,
  "savedCount": 155,
  "popularity": "popular",
  "duration": "3 hours",
  "image": "/boma1.jpeg",
  "description": "Experience the best traditional Zimbabwean cuisine and vibrant cultural entertainment. Enjoy a memorable evening of authentic local flavours, drumming and captivating cultural dance performances.",
  "longDescription": "Experience the best traditional Zimbabwean cuisine and vibrant cultural entertainment. Enjoy a memorable evening of authentic local flavours, drumming and captivating cultural dance performances.\n\nThe Boma offers an immersive African dining experience where food, music, dance and cultural traditions come together to create lasting holiday memories. Join the interactive drumming experience, enjoy captivating performances and discover the warmth and hospitality of Zimbabwean culture. The Boma starts at 19:00 and finishes at 22:00. Our guide will pick you up 15 minutes before the activity starts and transfer you in an air-conditioned minibus, and the guide will assist with check-in so that you can start your activity. Guests have ample time to enjoy their meals as well as participating during the drumming show. Guests can savour a four-course feast on a buffet self-service arrangement featuring a variety of meats, traditional Zimbabwean dishes, local specialities and delicious desserts. Adventurous food lovers can discover distinctive African delicacies, including mopane worms and kapenta, while enjoying Zimbabwe’s rich culinary heritage.\n\nGuests with specific allergies or dietary needs should communicate these in advance to help ensure suitable options are available.",
  "highlightsList": [
   "Experience the best Zimbabwean cuisine with a buffet option",
   "Participate in the drum-beating session",
   "Enjoy cultural entertainment during dinner"
  ],
  "includes": [
   "Hotel pick-up and drop-off",
   "Buffet meals (self-service)",
   "Drum-beating session"
  ],
  "excludes": [
   "Drinks (paid directly)"
  ],
  "knowBeforeYouGo": [
   "Boma Dinner starts at 19:00. Pick-up is 15 minutes before the activity",
   "Drinks are excluded and you pay directly",
   "This activity starts from Victoria Falls on the Zimbabwean side. For guests staying in Livingstone, Zambia, we pick you up at the Zimbabwean border or arrange transfers at an extra cost",
   "Guests with specific allergies or dietary needs should communicate these in advance"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "boma",
   "dinner",
   "drum-show",
   "culture",
   "zimbabwean-cuisine",
   "buffet"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "flight-of-angels",
  "title": "FLIGHT OF ANGELS",
  "category": "adventure",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 173,
  "rating": 4.95,
  "reviewCount": 410,
  "savedCount": 260,
  "popularity": "premium",
  "duration": "12–13 minutes",
  "image": "/flight1.jpeg",
  "description": "Named after David Livingstone’s famous quote, “Scenes so lovely must have been gazed upon by Angels in their flight.” Figure-eight helicopter flight over the Falls with bubble windows and hotel transfers.",
  "longDescription": "Named after David Livingstone’s famous quote, “Scenes so lovely must have been gazed upon by Angels in their flight.”. After take-off, we head straight for the Falls. After doing a figure of eight over the Falls, which gives you the best views possible.\n\nFlight of Angels – Quick Facts\nDuration: 12–13 minutes of flight time\nIncludes: Hotel transfers within Victoria Falls town; Bubble windows for panoramic views; Expert guides; No middle seats\nAges: All ages welcome; children under 2 fly free on adult’s lap; ages 2+ pay full price\nWeight limit: ~120 kg per passenger; adjustments possible for overall flight weight balance\nHighlights: Figure-eight flight over Victoria Falls, plus scenic views of Batoka Gorge, Victoria Falls Bridge, Zambezi River, and possibly Zambezi National Park\nHelicopter: Bell 206 Long Ranger/Jet Ranger fleet maintained to high safety standards; $5 m public liability insurance\nBooking perks: Free cancellation up to 24 hours before; price-match guarantee\nWhat to bring: Passport; Camera; Hat/sunglasses; Light jacket in winter; Cash for park fees & photos/videos\nNot suitable for: Those with severe health or mobility issues—consult provider if in doubt\nNot included: US$37 Government Fees and Fuel Surcharge\nAdd-Ons: Premier Lounge Access – available ($58 pp)",
  "highlightsList": [
   "Figure-eight flight over Victoria Falls",
   "Scenic views of Batoka Gorge, Victoria Falls Bridge, Zambezi River, and possibly Zambezi National Park",
   "Bubble windows for panoramic views and no middle seats",
   "Hotel transfers within Victoria Falls town and expert guides"
  ],
  "includes": [
   "Hotel transfers within Victoria Falls town",
   "Bubble windows for panoramic views",
   "Expert guides",
   "No middle seats"
  ],
  "excludes": [
   "US$37 Government Fees and Fuel Surcharge",
   "Premier Lounge Access add-on ($58 pp)"
  ],
  "bookingPerks": [
   "Free cancellation up to 24 hours before",
   "Price-match guarantee"
  ],
  "whatToBring": [
   "Passport",
   "Camera",
   "Hat/sunglasses",
   "Light jacket in winter",
   "Cash for park fees & photos/videos"
  ],
  "notSuitableFor": [
   "Those with severe health or mobility issues—consult provider if in doubt"
  ],
  "knowBeforeYouGo": [
   "Duration: 12–13 minutes of flight time",
   "All ages welcome; children under 2 fly free on adult’s lap; ages 2+ pay full price",
   "Weight limit: ~120 kg per passenger; adjustments possible for overall flight weight balance",
   "Bell 206 Long Ranger/Jet Ranger fleet maintained to high safety standards; $5 m public liability insurance",
   "US$37 Government Fees and Fuel Surcharge not included",
   "Premier Lounge Access available as an add-on ($58 pp)"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "helicopter",
   "flight-of-angels",
   "victoria-falls",
   "batoka-gorge",
   "aerial"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "zambezi-spectacular",
  "title": "ZAMBEZI SPECTACULAR",
  "category": "adventure",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 328,
  "rating": 4.95,
  "reviewCount": 175,
  "savedCount": 110,
  "popularity": "premium",
  "duration": "25 minutes",
  "image": "/flight3.jpeg",
  "description": "On our 25-minute flight combine the beauty and thrills of the Flight of The Angels with a flight downstream over the Batoka Gorge and additional time over the Zambezi National Park, where you have another opportunity to spot wildlife.",
  "longDescription": "On our 25-minute flight combine the beauty and thrills of the Flight of The Angels with a flight downstream over the Batoka Gorge and additional time over the Zambezi National Park, where you have another opportunity to spot wildlife.\n\nThis flight allows you to view the magnificent Zambezi in its three states: the meandering peaceful river above the Falls, the Falls themselves and the rapids and white water of the Zambezi below the Falls. This flight should not be missed.\n\nZambezi Spectacular – Quick Facts\nActivity: 25‑minute helicopter flight combining the Flight of Angels, a glide downstream through Batoka Gorge, plus a scenic loop over Zambezi National Park\nIncludes: Hotel transfers; expert pilot commentary; bubble‑window Bell 206 helicopter; no middle seats\nPassengers: Hotel transfers included; expert pilot-guides with live narration\nHighlights: Aerial views of Victoria Falls, Batoka Gorge rapids, Long Island, and wildlife (elephants, hippos, buffalo, giraffes, crocodiles) along the Zambezi\nSafety & Insurance: Fleet maintained to IBAC/HAI standards; US $5 million liability coverage\nCancellation: Free up to 24 hours before flight\nWhat to bring: Passport; Camera/Binoculars; Hat/sunglasses; Light jacket in winter; Cash for levies & media\nNot included: US$50 Government Fees and Fuel Surcharge\nAdd-Ons: Premier Lounge Access – available ($58 pp)",
  "highlightsList": [
   "Aerial views of Victoria Falls and the Flight of Angels",
   "Glide downstream over the Batoka Gorge rapids and Long Island",
   "Scenic loop over Zambezi National Park spotting elephants, hippos, buffalo, giraffes and crocodiles",
   "Bubble‑window Bell 206 helicopter with no middle seats and expert pilot commentary"
  ],
  "includes": [
   "Hotel transfers",
   "Expert pilot commentary",
   "Bubble‑window Bell 206 helicopter",
   "No middle seats",
   "Pickup included"
  ],
  "excludes": [
   "US$50 Government Fees and Fuel Surcharge",
   "Premier Lounge Access add-on ($58 pp)"
  ],
  "bookingPerks": [
   "Free cancellation up to 24 hours before flight"
  ],
  "whatToBring": [
   "Passport",
   "Camera/Binoculars",
   "Hat/sunglasses",
   "Light jacket in winter",
   "Cash for levies & media"
  ],
  "knowBeforeYouGo": [
   "25-minute helicopter flight combining the Flight of Angels, Batoka Gorge and Zambezi National Park",
   "Children under 2 fly for free",
   "Fleet maintained to IBAC/HAI standards; US $5 million liability coverage",
   "US$50 Government Fees and Fuel Surcharge not included",
   "Premier Lounge Access available as an add-on ($58 pp)"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "helicopter",
   "zambezi-spectacular",
   "flight-of-angels",
   "batoka-gorge",
   "victoria-falls",
   "wildlife"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "pure-africa-lunch-cruise",
  "title": "Pure Africa Lunch Cruise",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 95,
  "rating": 4.88,
  "reviewCount": 189,
  "savedCount": 134,
  "popularity": "popular",
  "duration": "2.5 hours",
  "image": "/shewater1.jpg",
  "description": "Scenic lunch cruise with freshly prepared meals. Plus $12 park fee included.",
  "longDescription": "Enjoy a leisurely lunch on the Zambezi with Pure Africa. Freshly prepared meals, wildlife viewing, and the perfect midday river experience.",
  "includes": [
   "Lunch",
   "Drinks",
   "Park fees ($12)",
   "Guide"
  ],
  "excludes": [
   "Tips",
   "Additional activities"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "lunch",
   "scenic",
   "family-friendly",
   "value"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "chobe-national-park",
  "title": "Chobe National Park Safari",
  "category": "safari",
  "country": "botswana",
  "countryCode": "BW",
  "destination": "chobe",
  "city": "Kasane",
  "region": "North",
  "price": 85,
  "rating": 4.9,
  "reviewCount": 234,
  "savedCount": 156,
  "popularity": "essential",
  "duration": "Full day",
  "image": "/Chobe National Park.jpg",
  "description": "Full day safari in Chobe National Park. Elephants, lions, buffalo, diverse wildlife.",
  "longDescription": "Experience Botswana's premier wildlife destination. Chobe National Park boasts Africa's largest elephant population and incredible biodiversity with expert guides.",
  "includes": [
   "Park fees",
   "Game drive vehicle",
   "Professional guide",
   "Picnic lunch",
   "Bottled water"
  ],
  "excludes": [
   "Tips",
   "Alcoholic drinks",
   "Transfers"
  ],
  "bestMonths": [
   "May-October"
  ],
  "tags": [
   "history",
   "UNESCO",
   "ancient",
   "cultural"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "matobo-rock-art",
  "title": "Matobo Hills Rock Art & Rhino Trek",
  "category": "village",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "matobo",
  "city": "Matobo",
  "region": "Southwest",
  "price": 65,
  "rating": 4.92,
  "reviewCount": 89,
  "savedCount": 67,
  "popularity": "premium",
  "duration": "Full day",
  "image": "/matobo1.jpg",
  "description": "Walk among ancient rock art (13,000+ years old) and track endangered black rhinos on foot.",
  "longDescription": "Matobo Hills offers a unique combination of ancient rock art and wildlife. Explore 13,000-year-old San paintings and track endangered black rhinos with expert guides.",
  "includes": [
   "Rock art guide",
   "Armed rhino ranger",
   "Park fees",
   "Bottled water"
  ],
  "excludes": [
   "Tips",
   "Meals"
  ],
  "bestMonths": [
   "May-September"
  ],
  "tags": [
   "history",
   "wildlife",
   "hiking",
   "UNESCO",
   "premium"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "school"
  ],
  "bookable": true
 },
 {
  "id": "harare-mbare-market",
  "title": "Mbare Musika Market Tour",
  "category": "village",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "harare",
  "city": "Harare",
  "region": "Harare",
  "price": 20,
  "rating": 4.7,
  "reviewCount": 89,
  "savedCount": 45,
  "popularity": "popular",
  "duration": "2-3 hours",
  "image": "/mbare1.jpg",
  "description": "Tour Harare's largest and most authentic market. Fresh produce, local goods, vibrant atmosphere.",
  "longDescription": "Experience the vibrant heart of Harare at Mbare Musika market. See how locals shop, discover traditional foods, and immerse yourself in authentic Zimbabwean market culture.",
  "includes": [
   "Local guide",
   "Market introduction"
  ],
  "excludes": [
   "Personal purchases",
   "Tips"
  ],
  "tags": [
   "market",
   "urban",
   "authentic",
   "budget"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "eastern-highlands-hiking",
  "title": "Eastern Highlands Hike",
  "category": "village",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "eastern-highlands",
  "city": "Nyanga",
  "region": "East",
  "price": 45,
  "rating": 4.85,
  "reviewCount": 67,
  "savedCount": 34,
  "popularity": "popular",
  "duration": "Full day",
  "image": "/nyanga1.jpg",
  "description": "Hike through misty mountains, waterfalls, and tea estates. Cool climate, stunning views.",
  "longDescription": "Escape the heat in Zimbabwe's Eastern Highlands. Hike through misty mountains, discover hidden waterfalls, and explore historic tea plantations.",
  "includes": [
   "Local guide",
   "Park fees"
  ],
  "excludes": [
   "Meals",
   "Tips"
  ],
  "bestMonths": [
   "April-May",
   "August-October"
  ],
  "tags": [
   "hiking",
   "mountains",
   "cool climate",
   "nature"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "shearwater-explorers-hotel",
  "title": "Shearwater Explorers Hotel",
  "category": "accommodation",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 85,
  "rating": 4.75,
  "reviewCount": 1245,
  "savedCount": 567,
  "popularity": "popular",
  "duration": "per night",
  "image": "/Shearwater Explorers Village.jpg",
  "description": "Mid-range hotel 400m from Victoria Falls. Pool, restaurant, family rooms, camping available.",
  "longDescription": "Shearwater Explorers Hotel offers comfortable accommodation just steps from Victoria Falls. Perfect for families and budget-conscious travelers.",
  "includes": [
   "Accommodation",
   "Pool access",
   "WiFi",
   "Breakfast (select rooms)"
  ],
  "excludes": [
   "Lunch",
   "Dinner",
   "Activities"
  ],
  "tags": [
   "mid-range",
   "pool",
   "family-friendly",
   "value"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "hwange-campsite",
  "title": "Hwange Main Camp Campsite",
  "category": "accommodation",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "hwange",
  "city": "Hwange",
  "region": "Northwest",
  "price": 15,
  "rating": 4.5,
  "reviewCount": 342,
  "savedCount": 212,
  "popularity": "popular",
  "duration": "per night per person",
  "image": "/camp1.jpg",
  "description": "Basic campsite inside Hwange. No fence - wildlife walks through. Real bush camping.",
  "longDescription": "Experience authentic bush camping in Hwange National Park. No fences means wildlife walks freely through the campsite - an unforgettable wilderness experience.",
  "includes": [
   "Campsite",
   "Shared ablutions",
   "Water"
  ],
  "excludes": [
   "Food",
   "Equipment",
   "Park fees"
  ],
  "tags": [
   "camping",
   "budget",
   "wildlife",
   "adventure"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school"
  ],
  "bookable": true
 },
 {
  "id": "meikles-harare",
  "title": "Meikles Hotel Harare",
  "category": "accommodation",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "harare",
  "city": "Harare",
  "region": "Harare",
  "price": 120,
  "rating": 4.7,
  "reviewCount": 456,
  "savedCount": 234,
  "popularity": "premium",
  "duration": "per night",
  "image": "/meikles1.jpg",
  "description": "Luxury hotel in central Harare. Great for business travelers. Pool, gym, multiple restaurants.",
  "longDescription": "Harare's iconic luxury hotel since 1915. Perfect for business travelers and those seeking premium accommodation in the city center.",
  "includes": [
   "Accommodation",
   "Breakfast",
   "WiFi",
   "Pool access",
   "Gym"
  ],
  "excludes": [
   "Lunch",
   "Dinner",
   "Business center"
  ],
  "tags": [
   "luxury",
   "business",
   "city center",
   "premium"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "4x4-toyota-hilux",
  "title": "4x4 Toyota Hilux (Double Cab)",
  "category": "car",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "nationwide",
  "city": "Various",
  "region": "Nationwide",
  "price": 90,
  "rating": 4.8,
  "reviewCount": 234,
  "savedCount": 156,
  "popularity": "popular",
  "duration": "per day",
  "image": "/WhatsApp Image 2026-06-01 at 12.57.40.jpeg",
  "description": "Reliable 4x4 for self-drive safaris. Unlimited km, full insurance, roadside assistance.",
  "longDescription": "Perfect for self-drive safaris and exploring Zimbabwe's national parks. This Toyota Hilux comes with unlimited kilometers and comprehensive support.",
  "includes": [
   "Unlimited km",
   "Comprehensive insurance",
   "Roadside assistance"
  ],
  "excludes": [
   "Fuel",
   "Park fees",
   "Driver"
  ],
  "tags": [
   "4x4",
   "self-drive",
   "adventure"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "sedan-toyota-corolla",
  "title": "Sedan Toyota Corolla",
  "category": "car",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "nationwide",
  "city": "Various",
  "region": "Nationwide",
  "price": 45,
  "rating": 4.7,
  "reviewCount": 156,
  "savedCount": 98,
  "popularity": "popular",
  "duration": "per day",
  "image": "/WhatsApp Image 2026-06-01 at 12.57.40 (1).jpeg",
  "description": "Comfortable sedan for city driving and paved roads. Great fuel economy.",
  "longDescription": "Ideal for city driving and trips on paved roads. This Toyota Corolla offers excellent fuel economy and comfort for business or leisure travel.",
  "includes": [
   "300 km/day included",
   "Basic insurance",
   "Roadside assistance"
  ],
  "excludes": [
   "Extra km fees",
   "Fuel"
  ],
  "tags": [
   "sedan",
   "economy",
   "city"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "vic-falls-airport-transfer",
  "title": "Victoria Falls Airport Transfer",
  "category": "transfer",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 15,
  "rating": 4.9,
  "reviewCount": 1234,
  "savedCount": 890,
  "popularity": "essential",
  "duration": "30 minutes",
  "image": "/488259325_1102040208631578_6954282699859656960_n.jpg",
  "description": "Private transfer from VFA airport to any hotel in Victoria Falls (Zimbabwe side).",
  "longDescription": "Hassle-free airport transfer with meet-and-greet service. Your driver will meet you at arrivals and take you directly to your hotel.",
  "includes": [
   "Meet and greet",
   "Private vehicle",
   "Driver",
   "Bottled water"
  ],
  "excludes": [
   "Tips",
   "Extra luggage fees"
  ],
  "tags": [
   "transfer",
   "airport",
   "private",
   "reliable"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "harare-vic-falls-bus",
  "title": "Harare to Vic Falls Intercity Bus",
  "category": "transfer",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "intercity",
  "city": "Harare/Vic Falls",
  "region": "Nationwide",
  "price": 18,
  "rating": 4.2,
  "reviewCount": 456,
  "savedCount": 234,
  "popularity": "popular",
  "duration": "12-14 hours",
  "image": "/WhatsApp Image 2026-06-01 at 13.03.17.jpeg",
  "description": "Overnight bus between Harare and Victoria Falls. Reclining seats, air conditioning, safe travel.",
  "longDescription": "The most economical way to travel between Harare and Victoria Falls. Choose from reputable bus companies with comfortable seating.",
  "includes": [
   "Bus ticket",
   "Standard luggage (20kg)",
   "Air conditioning"
  ],
  "excludes": [
   "Meals",
   "Extra luggage",
   "Travel insurance"
  ],
  "tags": [
   "bus",
   "budget",
   "overnight",
   "local-transport"
  ],
  "personaAvailability": [
   "local",
   "diaspora",
   "school"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-boma",
  "title": "Victoria Falls Boma Place of Eating",
  "category": "event",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 45,
  "rating": 4.9,
  "reviewCount": 567,
  "savedCount": 345,
  "popularity": "essential",
  "duration": "3-4 hours",
  "image": "/boma place.jpeg",
  "description": "Traditional African dining experience. Live entertainment, buffet, cultural show.",
  "longDescription": "The Boma Place of Eating offers an authentic African dining experience with traditional buffet, live cultural performances, and interactive entertainment.",
  "includes": [
   "Buffet dinner",
   "Cultural show",
   "Traditional performances",
   "Welcome drink"
  ],
  "excludes": [
   "Additional drinks",
   "Tips",
   "Hotel transfers"
  ],
  "recurrence": "Daily",
  "dayOfWeek": "Friday",
  "time": "20:00",
  "tags": [
   "music",
   "nightlife",
   "culture",
   "weekly"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "business"
  ],
  "bookable": false
 },
 {
  "id": "harare-craft-market",
  "title": "Harare Gardens Craft Market",
  "category": "event",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "harare",
  "city": "Harare",
  "region": "Harare",
  "price": 0,
  "rating": 4.7,
  "reviewCount": 267,
  "savedCount": 189,
  "popularity": "popular",
  "duration": "3-4 hours",
  "image": "/victoria-falls-market.jpg",
  "description": "Weekend market with local artisans. Stone carvings, baskets, paintings, jewelry.",
  "longDescription": "Browse authentic Zimbabwean crafts at Harare Gardens. Support local artisans and find unique souvenirs directly from the makers.",
  "includes": [
   "Entry",
   "Parking"
  ],
  "excludes": [
   "Purchases",
   "Food"
  ],
  "recurrence": "Weekly",
  "dayOfWeek": "Saturday, Sunday",
  "time": "09:00-16:00",
  "tags": [
   "market",
   "shopping",
   "weekend",
   "free"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "business"
  ],
  "bookable": false
 },
 {
  "id": "vic-falls-carnival",
  "title": "Victoria Falls Carnival",
  "category": "event",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 150,
  "rating": 4.9,
  "reviewCount": 567,
  "savedCount": 345,
  "popularity": "essential",
  "duration": "3 days",
  "image": "/victoria-tour-final.jpg",
  "description": "New Year's Eve music festival at Victoria Falls. International and local artists.",
  "longDescription": "Southern Africa's premier New Year's Eve festival. Three days of music, culture, and celebration at one of the world's most iconic destinations.",
  "includes": [
   "3-day festival pass",
   "Access to all stages",
   "Camping area"
  ],
  "excludes": [
   "Food",
   "Drinks",
   "Accommodation"
  ],
  "recurrence": "Annual",
  "dates": "December 29-31",
  "tags": [
   "festival",
   "music",
   "NYE",
   "annual"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "livingstone-vic-falls",
  "title": "Victoria Falls (Zambia Side)",
  "category": "safari",
  "country": "zambia",
  "countryCode": "ZM",
  "destination": "livingstone",
  "city": "Livingstone",
  "region": "South",
  "price": 20,
  "rating": 4.85,
  "reviewCount": 890,
  "savedCount": 456,
  "popularity": "essential",
  "duration": "3-4 hours",
  "image": "/victoria-falls-zambia-new.jpg",
  "description": "Entry to the Zambia side of Victoria Falls. Devil's Pool (seasonal) available.",
  "longDescription": "Experience Victoria Falls from the Zambian side with access to Devil's Pool (seasonal). Different perspectives and fewer crowds than the Zimbabwe side.",
  "includes": [
   "Park entry",
   "Access to Devil's Pool (seasonal)"
  ],
  "excludes": [
   "Devil's Pool guide fee",
   "Tips"
  ],
  "bestMonths": [
   "Devil's Pool: Sep-Dec",
   "Full falls: Apr-Jun"
  ],
  "tags": [
   "victoria-falls",
   "adventure",
   "devils-pool",
   "UNESCO"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "lower-zambezi-canoe",
  "title": "Lower Zambezi Canoe Safari",
  "category": "safari",
  "country": "zambia",
  "countryCode": "ZM",
  "destination": "lower-zambezi",
  "city": "Lower Zambezi",
  "region": "Central",
  "price": 95,
  "rating": 4.92,
  "reviewCount": 234,
  "savedCount": 156,
  "popularity": "premium",
  "duration": "Full day",
  "image": "/lowe zambezi.jpeg",
  "description": "Paddle the Zambezi River. See hippos, crocodiles, elephants from the water.",
  "longDescription": "Get up close to wildlife on a canoe safari down the Lower Zambezi. Experience the river from a unique perspective with expert guides.",
  "includes": [
   "Canoe",
   "Guide",
   "Life jacket",
   "Picnic lunch"
  ],
  "excludes": [
   "Alcoholic drinks",
   "Tips"
  ],
  "bestMonths": [
   "May-October"
  ],
  "tags": [
   "canoe",
   "water-safari",
   "adventure"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "south-luangwa-safari",
  "title": "South Luangwa Walking Safari",
  "category": "safari",
  "country": "zambia",
  "countryCode": "ZM",
  "destination": "south-luangwa",
  "city": "South Luangwa",
  "region": "East",
  "price": 130,
  "rating": 4.95,
  "reviewCount": 345,
  "savedCount": 234,
  "popularity": "premium",
  "duration": "Full day",
  "image": "/mana pool walking safari.jpeg",
  "description": "Walking safari in the park that invented it. Excellent for leopards and lions.",
  "longDescription": "South Luangwa is the birthplace of the walking safari. Track wildlife on foot in this pristine wilderness known for exceptional leopard sightings.",
  "includes": [
   "Armed guide",
   "Park fees",
   "Bottled water"
  ],
  "excludes": [
   "Meals",
   "Tips"
  ],
  "bestMonths": [
   "May-October"
  ],
  "tags": [
   "walking-safari",
   "wildlife",
   "premium"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "zambezi-rafting",
  "title": "Zambezi River Rafting",
  "category": "safari",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 120,
  "rating": 4.9,
  "reviewCount": 456,
  "savedCount": 234,
  "popularity": "premium",
  "duration": "Full day",
  "image": "/rafiting.jpeg",
  "description": "World-class rafting on the Zambezi River. Grade 5 rapids, adrenaline rush.",
  "longDescription": "Experience some of the world's best white-water rafting on the Zambezi River below Victoria Falls. Grade 5 rapids and breathtaking scenery.",
  "includes": [
   "Rafting equipment",
   "Professional guide",
   "Safety briefing",
   "Lunch",
   "Transfers"
  ],
  "excludes": [
   "Park fees",
   "Tips",
   "Personal insurance"
  ],
  "bestMonths": [
   "August-December",
   "March-May"
  ],
  "tags": [
   "rafting",
   "adventure",
   "adrenaline",
   "water-sports"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "school",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "gorge-swing",
  "title": "Victoria Falls Gorge Swing",
  "category": "safari",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 85,
  "rating": 4.85,
  "reviewCount": 234,
  "savedCount": 156,
  "popularity": "popular",
  "duration": "2-3 hours",
  "image": "/gorge swing.jpeg",
  "description": "70-meter free fall gorge swing. Ultimate adrenaline rush over the Zambezi.",
  "longDescription": "Leap into the Zambezi Gorge for a 70-meter free fall swing. One of the world's most thrilling adventure activities with spectacular views.",
  "includes": [
   "All equipment",
   "Professional instructors",
   "Safety briefing",
   "Photos"
  ],
  "excludes": [
   "Park fees",
   "Tips",
   "Videos"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "adventure",
   "adrenaline",
   "swing",
   "thrill"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "school",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "mana-pool-walking-safari",
  "title": "Mana Pools Walking Safari",
  "category": "safari",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "mana-pools",
  "city": "Mana Pools",
  "region": "North",
  "price": 140,
  "rating": 4.98,
  "reviewCount": 89,
  "savedCount": 67,
  "popularity": "premium",
  "duration": "Full day",
  "image": "/mana pool walking safari.jpeg",
  "description": "Walking safari in Mana Pools UNESCO site. Track elephants, lions on foot.",
  "longDescription": "Experience Africa's premier walking safari in Mana Pools National Park. Track wildlife on foot with armed guides in this pristine wilderness.",
  "includes": [
   "Armed guide",
   "Park fees",
   "Walking stick",
   "Picnic lunch",
   "Bottled water"
  ],
  "excludes": [
   "Tips",
   "Alcoholic drinks",
   "Transfers"
  ],
  "bestMonths": [
   "May-October"
  ],
  "tags": [
   "walking-safari",
   "UNESCO",
   "wilderness",
   "premium"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "school",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "shearwater-explorers-village",
  "title": "Shearwater Explorers Village",
  "category": "accommodation",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 45,
  "rating": 4.7,
  "reviewCount": 234,
  "savedCount": 189,
  "popularity": "popular",
  "duration": "per night",
  "image": "/shearwater-explorers-village.jpeg",
  "description": "Budget accommodation near Victoria Falls. Pool, restaurant, adventure hub.",
  "longDescription": "Shearwater Explorers Village offers comfortable budget accommodation with excellent facilities. Perfect base for adventure activities in Victoria Falls.",
  "includes": [
   "Accommodation",
   "Pool access",
   "WiFi",
   "Security"
  ],
  "excludes": [
   "Meals",
   "Activities",
   "Transfers"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "budget",
   "accommodation",
   "adventure-hub",
   "backpacker"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school"
  ],
  "bookable": true
 },
 {
  "id": "victoria-village-tour",
  "title": "Victoria Village Tour",
  "category": "village",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 65,
  "rating": 4.8,
  "reviewCount": 156,
  "savedCount": 98,
  "popularity": "popular",
  "duration": "3 hours",
  "image": "/test-image.jpg",
  "description": "Guided tour of Victoria Falls town. Local culture, markets, viewpoints.",
  "longDescription": "Explore Victoria Falls town with a local guide. Visit markets, viewpoints, and learn about the town's history and culture.",
  "includes": [
   "Local guide",
   "Entrance fees",
   "Transport",
   "Bottled water"
  ],
  "excludes": [
   "Tips",
   "Shopping",
   "Meals"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "cultural",
   "town-tour",
   "local-life",
   "markets"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "zambezi-helicopter",
  "title": "Zambezi Helicopter Flight",
  "category": "safari",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 150,
  "rating": 4.95,
  "reviewCount": 567,
  "savedCount": 345,
  "popularity": "premium",
  "duration": "15 minutes",
  "image": "/zambezi helicopter.jpeg",
  "description": "Helicopter flight over Victoria Falls. $150 per person plus $25 national park fee.",
  "longDescription": "See Victoria Falls from the air on this spectacular helicopter flight. The 'Flight of Angels' offers breathtaking views of the falls and Zambezi River.",
  "includes": [
   "15-minute flight",
   "Hotel transfers",
   "Safety briefing"
  ],
  "excludes": [
   "National Park fees ($25)",
   "Photos",
   "Videos"
  ],
  "bestMonths": [
   "All year",
   "April-May for full falls"
  ],
  "tags": [
   "helicopter",
   "aerial-view",
   "luxury",
   "photography"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "standard-dinner-cruise-zambezi",
  "title": "Standard Dinner Cruise (Zambezi Breeze)",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 90,
  "rating": 4.7,
  "reviewCount": 312,
  "savedCount": 198,
  "popularity": "popular",
  "duration": "3 hours",
  "image": "/487154729_1096793552489577_1254491835122269614_n.jpg",
  "description": "Standard multi-course dinner cruise. $90-$110 per person plus $12 national parks fee.",
  "longDescription": "Enjoy a classic dinner cruise on the Zambezi Breeze with multi-course meals and river views. Great value dining experience on the water.",
  "includes": [
   "Multi-course dinner",
   "Standard drinks",
   "Park fees ($12)"
  ],
  "excludes": [
   "Premium drinks",
   "Tips",
   "Hotel transfer"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "dinner",
   "standard",
   "value",
   "multi-course"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school"
  ],
  "bookable": true
 },
 {
  "id": "shearwater-riversong-cruise",
  "title": "Shearwater Riversong Luxury River Cruise",
  "category": "cruise",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 100,
  "rating": 4.92,
  "reviewCount": 178,
  "savedCount": 123,
  "popularity": "premium",
  "duration": "2.5 hours",
  "image": "/sherwater-riversong-cruise.jpeg",
  "description": "Luxury sunrise, lunch, or sunset cruise. $100 per person plus $12 National Parks fee.",
  "longDescription": "Shearwater's premium Riversong cruise offers luxury morning, lunch, or sunset experiences with exceptional service and wildlife viewing.",
  "includes": [
   "Premium drinks",
   "Gourmet snacks",
   "Expert guide",
   "Hotel pickup/dropoff"
  ],
  "excludes": [
   "National Park fees ($12)",
   "Tips"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "luxury",
   "sunrise",
   "lunch",
   "sunset",
   "premium"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "okavango-delta-day-trip",
  "title": "Okavango Delta Safari Day Trip",
  "category": "safari",
  "country": "botswana",
  "countryCode": "BW",
  "destination": "okavango",
  "city": "Maun",
  "region": "Northwest",
  "price": 395,
  "rating": 4.95,
  "reviewCount": 234,
  "savedCount": 156,
  "popularity": "premium",
  "duration": "Full day",
  "image": "/okavango delta.jpeg",
  "description": "Day trip to Okavango Delta. $395 per person with mokoro safari and wildlife viewing.",
  "longDescription": "Experience the magic of the Okavango Delta on a day trip. Glide through pristine waterways in traditional mokoros and witness incredible wildlife.",
  "includes": [
   "Mokoro safari",
   "Wildlife viewing",
   "Picnic lunch",
   "Transfers from Maun",
   "Park fees"
  ],
  "excludes": [
   "Alcoholic drinks",
   "Tips",
   "Travel to Maun"
  ],
  "bestMonths": [
   "June-October"
  ],
  "tags": [
   "delta",
   "day-trip",
   "mokoro",
   "wildlife",
   "premium"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-guide",
  "title": "Victoria Falls Guide",
  "category": "village",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 85,
  "rating": 4.8,
  "reviewCount": 345,
  "savedCount": 234,
  "popularity": "popular",
  "duration": "Full day",
  "image": "/victoria-falls-market.jpg",
  "description": "Professional guide for Victoria Falls. $85 per person with market tour and cultural insights.",
  "longDescription": "Explore Victoria Falls with an expert local guide. Visit colorful markets, learn about local culture, and discover hidden gems around the falls.",
  "includes": [
   "Professional guide",
   "Market tour",
   "Cultural insights",
   "Entrance fees",
   "Transport"
  ],
  "excludes": [
   "Meals",
   "Shopping",
   "Tips"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "guide",
   "cultural",
   "markets",
   "local-insights"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "victoria-falls-airport-transfer",
  "title": "Victoria Falls Airport Transfer",
  "category": "transfer",
  "country": "zimbabwe",
  "countryCode": "ZW",
  "destination": "victoria-falls",
  "city": "Victoria Falls",
  "region": "Northwest",
  "price": 25,
  "rating": 4.9,
  "reviewCount": 567,
  "savedCount": 345,
  "popularity": "essential",
  "duration": "30 minutes",
  "image": "/airport transfer.jpeg",
  "description": "Private airport transfer from VFA to hotels. Reliable service with meet and greet.",
  "longDescription": "Hassle-free airport transfer with professional drivers. Meet and greet service at Victoria Falls Airport with comfortable vehicles.",
  "includes": [
   "Meet and greet",
   "Private vehicle",
   "Driver",
   "Bottled water",
   "Luggage assistance"
  ],
  "excludes": [
   "Tips",
   "Extra luggage fees"
  ],
  "bestMonths": [
   "All year"
  ],
  "tags": [
   "transfer",
   "airport",
   "private",
   "reliable"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora",
   "school",
   "wedding",
   "business"
  ],
  "bookable": true
 },
 {
  "id": "chobe-river-cruise",
  "title": "Chobe River Safari Cruise",
  "category": "cruise",
  "country": "botswana",
  "countryCode": "BW",
  "destination": "chobe",
  "city": "Kasane",
  "region": "North",
  "price": 75,
  "rating": 4.95,
  "reviewCount": 567,
  "savedCount": 345,
  "popularity": "essential",
  "duration": "3 hours",
  "image": "/487872563_1101286155373650_6172650321091080853_n.jpg",
  "description": "Iconic Chobe River cruise. See elephants swimming, massive crocodiles, and incredible birdlife.",
  "longDescription": "The ultimate Chobe River experience. Watch elephants swim across the river, spot massive crocodiles, and enjoy exceptional bird watching.",
  "includes": [
   "Boat",
   "Guide",
   "Bottled water",
   "Life jacket"
  ],
  "excludes": [
   "Park fees",
   "Tips"
  ],
  "bestMonths": [
   "April-October"
  ],
  "tags": [
   "elephants",
   "birding",
   "wildlife",
   "family-friendly"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "okavango-mokoro",
  "title": "Okavango Delta Mokoro Trip",
  "category": "safari",
  "country": "botswana",
  "countryCode": "BW",
  "destination": "okavango",
  "city": "Maun",
  "region": "Northwest",
  "price": 120,
  "rating": 4.98,
  "reviewCount": 678,
  "savedCount": 456,
  "popularity": "premium",
  "duration": "Full day",
  "image": "/okavango delta.jpeg",
  "description": "Glide through the Okavango Delta in a traditional mokoro (dugout canoe).",
  "longDescription": "Experience the Okavango Delta the traditional way. Glide silently through pristine waterways in a mokoro, getting incredibly close to wildlife.",
  "includes": [
   "Mokoro",
   "Polar guide",
   "Bottled water",
   "Picnic lunch"
  ],
  "excludes": [
   "Alcoholic drinks",
   "Tips"
  ],
  "bestMonths": [
   "June-October"
  ],
  "tags": [
   "delta",
   "water-safari",
   "UNESCO",
   "premium"
  ],
  "personaAvailability": [
   "tourist",
   "diaspora",
   "wedding"
  ],
  "bookable": true
 },
 {
  "id": "etosha-self-drive",
  "title": "Etosha Self-Drive Safari",
  "category": "safari",
  "country": "namibia",
  "countryCode": "NA",
  "destination": "etosha",
  "city": "Etosha",
  "region": "Northwest",
  "price": 60,
  "rating": 4.85,
  "reviewCount": 567,
  "savedCount": 345,
  "popularity": "popular",
  "duration": "per day",
  "image": "/etosha self .jpeg",
  "description": "Self-drive and guided safari in Etosha. $195 per day with expert guides.",
  "longDescription": "Explore Etosha National Park with expert guides or self-drive. Exceptional wildlife viewing at floodlit waterholes and diverse ecosystems.",
  "includes": [
   "Park entry (24 hours)",
   "Map",
   "Access to floodlit waterholes"
  ],
  "excludes": [
   "Vehicle",
   "Fuel",
   "Accommodation"
  ],
  "bestMonths": [
   "June-October"
  ],
  "tags": [
   "self-drive",
   "waterholes",
   "value"
  ],
  "personaAvailability": [
   "tourist",
   "local",
   "diaspora"
  ],
  "bookable": true
 },
 {
  "id": "sossusvlei-dunes",
  "title": "Sossusvlei Dunes Tour",
  "category": "safari",
  "country": "namibia",
  "countryCode": "NA",
  "destination": "sossusvlei",
  "city": "Sossusvlei",
  "region": "Central",
  "price": 85,
  "rating": 4.92,
  "reviewCount": 456,
  "savedCount": 289,
  "popularity": "premium",
  "duration": "Full day",
  "image": "/mana pool walking safari.jpeg",
  "description": "Visit the tallest sand dunes in the world. Sunrise climb, Dead Vlei, stunning photography.",
  "longDescription": "Climb the world's tallest sand dunes at sunrise and explore the surreal landscape of Dead Vlei. A photographer's paradise and unforgettable experience.",
  "includes": [
   "Park entry",
   "Guide",
   "Bottled water"
  ],
  "excludes": [
   "Meals",
   "Tips",
   "Photography fees"
  ],
  "bestMonths": [
   "May-September"
  ],
  "tags": [
   "dunes",
   "photography",
   "landscape",
   "UNESCO"
  ],
   "personaAvailability": [
    "tourist",
    "diaspora"
   ],
   "bookable": true
  },
  {
   "id": "three-country-safari",
   "kind": "package",
   "title": "7-Day Zimbabwe, Zambia & Botswana Safari Adventure",
   "category": "safari",
   "country": "zimbabwe",
   "countryCode": "ZW",
   "countries": [
    "zimbabwe",
    "zambia",
    "botswana"
   ],
   "destination": "multi-country",
   "city": "Victoria Falls",
   "region": "Multi-Country",
   "price": 4300,
   "rating": 5,
   "reviewCount": 12,
   "savedCount": 34,
   "popularity": "premium",
   "duration": "7 Days / 6 Nights",
   "image": "/victoria-falls-zambia-new.jpg",
   "description": "Victoria Falls • Wildlife • Rhino Tracking • Chobe Safari • Boat Cruises • Culture • Adventure — 3 countries, 7 unforgettable days.",
   "longDescription": "Experience the very best of Southern Africa on an unforgettable seven-day journey through Zimbabwe, Zambia and Botswana. From the breathtaking majesty of Victoria Falls and the mighty Zambezi River to close encounters with wildlife in Mosi-oa-Tunya National Park and the elephant-rich wilderness of Chobe National Park, this adventure combines nature, wildlife, culture and luxury into one extraordinary safari.",
   "includes": [
    "Airport pickup & private transfers",
    "Accommodation for 6 nights (lodges/hotels)",
    "Daily meals as listed in the itinerary",
    "Victoria Falls National Park guided tour",
    "Zambezi Sunset Boat Cruise",
    "Lion & Cheetah Interaction",
    "Helicopter flight over Victoria Falls",
    "Boma Dinner & Drum Show",
    "Mosi-oa-Tunya National Park game drive & rhino tracking",
    "Zambian side of Victoria Falls guided tour",
    "Chobe National Park game drives",
    "Chobe River Boat Cruise",
    "Park fees & permits",
    "Professional safari guides"
   ],
   "excludes": [
    "International flights",
    "Visas & border fees",
    "Travel insurance",
    "Tips & gratuities",
    "Personal expenses & souvenirs",
    "Optional activities (Victoria Falls Bridge Tour, additional cruises)"
   ],
   "bestMonths": [
    "May",
    "June",
    "July",
    "August",
    "September",
    "October"
   ],
   "tags": [
    "multi-country",
    "7-day package",
    "victoria falls",
    "chobe",
    "rhino tracking",
    "all-inclusive",
    "luxury"
   ],
   "personaAvailability": [
    "tourist",
    "diaspora",
    "wedding",
    "business"
   ],
   "bookable": true,
   "priceRange": {
    "per": "person sharing"
   },
   "itinerary": [
    {
     "day": "Day 1",
     "title": "Arrival in Victoria Falls, Zimbabwe",
     "countryCode": "ZW",
     "location": "Victoria Falls",
     "image": "/Sunset Cruise Victoria Falls.jpg",
     "summary": "Your African adventure begins with your arrival at Victoria Falls Airport.",
     "items": [
      "Airport pickup and private transfer",
      "Check-in at Victoria Falls Safari Lodge",
      "Time to relax and settle in",
      "Afternoon/evening Zambezi Sunset Boat Cruise",
      "Wildlife viewing along the Zambezi River",
      "Sunset drinks and scenic views"
     ],
     "meals": "Dinner",
     "accommodation": "Victoria Falls Safari Lodge"
    },
    {
     "day": "Day 2",
     "title": "Victoria Falls & Boma Cultural Experience",
     "countryCode": "ZW",
     "location": "Victoria Falls",
     "image": "/victoria-falls-zambia-new.jpg",
     "summary": "Begin the day by experiencing one of the world's greatest natural wonders.",
     "items": [
      "Breakfast at the lodge",
      "Visit Victoria Falls National Park",
      "Guided tour of the Zimbabwean side of the Falls",
      "Explore the rainforest and spectacular viewpoints",
      "Learn about the history, geology and significance of the Falls",
      "Leisure time in Victoria Falls",
      "Evening: The Boma — Dinner & Drum Show",
      "Traditional Zimbabwean cuisine, drumming, dancing and cultural performances"
     ],
     "meals": "Breakfast, Lunch & Dinner",
     "accommodation": "Victoria Falls Safari Lodge"
    },
    {
     "day": "Day 3",
     "title": "Wildlife, Helicopter Flight & Lookout Café",
     "countryCode": "ZW",
     "location": "Victoria Falls",
     "image": "/Helicopter Ride in Victoria Falls.jpg",
     "summary": "Early morning predator encounters, then take to the skies for a helicopter flight over the Falls.",
     "items": [
      "Breakfast",
      "Lion & Cheetah Interaction — get closer to Africa's most iconic predators under professional supervision",
      "Leisure time or optional Victoria Falls activities",
      "Helicopter flight over Victoria Falls",
      "Spectacular aerial views of the Falls, Zambezi River, Batoka Gorge and surrounding wilderness",
      "Dinner at Lookout Café, famous for its views over the Batoka Gorge"
     ],
     "meals": "Breakfast & Lunch",
     "accommodation": "Victoria Falls Safari Lodge"
    },
    {
     "day": "Day 4",
     "title": "Zambia: Mosi-oa-Tunya National Park",
     "countryCode": "ZM",
     "location": "Livingstone",
     "image": "/Zambezi River cruise (almost) to Victoria Falls.jpg",
     "summary": "Cross into Zambia and discover the incredible wildlife and natural beauty of Livingstone.",
     "items": [
      "Transfer from Victoria Falls to Livingstone",
      "Visit Mosi-oa-Tunya National Park",
      "Guided safari game drive",
      "Rhino tracking",
      "Wildlife viewing and photography — elephants, giraffes, buffalo, rhinos and more",
      "Guided tour of the Zambian side of Victoria Falls",
      "Experience the Falls from a different perspective",
      "Optional Zambezi sunset boat cruise"
     ],
     "meals": "Breakfast, Lunch & Dinner",
     "accommodation": "Lodge in Livingstone"
    },
    {
     "day": "Day 5",
     "title": "Zambia to Botswana: Chobe National Park",
     "countryCode": "BW",
     "location": "Kasane / Chobe",
     "image": "/Chobe National Park.jpg",
     "summary": "Your adventure continues into Botswana.",
     "items": [
      "Transfer from Livingstone to Kasane",
      "Cross the Zambia–Botswana border",
      "Guided game drive in Chobe National Park in search of elephants, buffalo, lions, giraffes, zebras, antelope and numerous bird species",
      "Chobe River Boat Cruise",
      "Watch wildlife gathering along the riverbanks, including large herds of elephants and pods of hippos",
      "Photography and birdwatching opportunities"
     ],
     "meals": "Breakfast, Lunch & Dinner",
     "accommodation": "Lodge in Kasane"
    },
    {
     "day": "Day 6",
     "title": "Full-Day Chobe Safari",
     "countryCode": "BW",
     "location": "Chobe National Park",
     "image": "/Chobe National Park Game Drive, Botswana.jpg",
     "summary": "Spend a full day immersed in the spectacular wilderness of Botswana.",
     "items": [
      "Sunrise game drive in Chobe National Park",
      "Extended wildlife safari — large herds of elephants, buffalo, lions, leopards, giraffes, zebras, antelope, hippos and a wide variety of birdlife",
      "Expert safari guide sharing the hidden stories of the African bush",
      "Excellent opportunities for wildlife photography",
      "Return to your lodge and enjoy your final evening in Botswana"
     ],
     "meals": "Breakfast, Lunch & Dinner",
     "accommodation": "Lodge in Kasane"
    },
    {
     "day": "Day 7",
     "title": "Botswana to Victoria Falls",
     "countryCode": "BW",
     "location": "Victoria Falls",
     "image": "/victoria-falls-market.jpg",
     "summary": "Your final day brings the journey full circle.",
     "items": [
      "Breakfast at the lodge",
      "Check out",
      "Transfer from Kasane back to Victoria Falls",
      "Free time for photographs and souvenirs",
      "Optional Victoria Falls Bridge Tour",
      "Relax before your departure",
      "Transfer to Victoria Falls Airport for your onward flight"
     ],
     "meals": "Breakfast & Lunch",
     "accommodation": "Departure day"
    }
   ],
   "countryHighlights": [
    {
     "code": "ZW",
     "name": "Zimbabwe",
     "image": "/victoria-falls-zambia-new.jpg",
     "items": [
      "Victoria Falls",
      "Zambezi Sunset Cruise",
      "Lion & Cheetah Experience",
      "Helicopter Flight",
      "Boma Dinner"
     ]
    },
    {
     "code": "ZM",
     "name": "Zambia",
     "image": "/lowe zambezi.jpeg",
     "items": [
      "Mosi-oa-Tunya National Park",
      "Rhino Tracking",
      "Wildlife Safari",
      "Zambian Side of Victoria Falls"
     ]
    },
    {
     "code": "BW",
     "name": "Botswana",
     "image": "/Chobe National Park Game Drive, Botswana.jpg",
     "items": [
      "Chobe National Park",
      "Game Drives",
      "Chobe River Boat Cruise",
      "Elephant Encounters",
      "Wildlife Photography"
     ]
    }
   ],
   "highlights": [
    {
     "title": "Zambezi Sunset Cruise",
     "text": "Drift along the mighty Zambezi on a sunset cruise with wildlife viewing, drinks and views over the river."
    },
    {
     "title": "Flight of the Angels",
     "text": "Soar over Victoria Falls and the Batoka Gorge by helicopter for the aerial view of a lifetime."
    },
    {
     "title": "Rhino Tracking, Zambia",
     "text": "Follow white rhinos on foot through Mosi-oa-Tunya National Park with expert armed rangers."
    },
    {
     "title": "Chobe's Elephant Kingdom",
     "text": "Discover the world's largest elephant herds on game drives and river cruises in Botswana."
    }
   ],
   "faqs": [
    {
     "q": "Is this a private or shared safari?",
     "a": "It can be either. The package is booked on a private basis for your party with a dedicated vehicle and guide, so you set the pace. Larger groups are welcome and can be quoted separately."
    },
    {
     "q": "Do I need visas for Zambia and Botswana?",
     "a": "Most nationalities receive visas on arrival or entry at both borders for tourism. We recommend confirming requirements for your passport with your local embassy, and we are happy to advise before you travel."
    },
    {
     "q": "When is the best time to take this safari?",
     "a": "May to October is ideal — the dry season brings clear skies, cooler mornings and outstanding wildlife viewing, especially around Chobe's water sources."
    },
    {
     "q": "Can I customise the itinerary?",
     "a": "Absolutely. Add a gorge swing, white-water rafting, a microlight flight or an extra night anywhere on the route. We will tailor the journey to your interests and budget."
    },
    {
     "q": "What should I pack?",
     "a": "Light neutral clothing for game drives, a warm layer for early mornings, sunscreen, insect repellent, a hat, binoculars, a camera and comfortable walking shoes. A full checklist is provided at booking."
    }
   ],
   "groupSize": "Private & small groups"
  }
];

export const gallery: GalleryItem[] = [
 {
  "id": "g1",
  "type": "video",
  "src": "https://www.youtube.com/embed/-1ikXOSEFjc?autoplay=1&mute=1&loop=1&playlist=-1ikXOSEFjc",
  "title": "Wild Africa Experience",
  "description": "Raw, unfiltered encounters with Africa's most magnificent wildlife",
  "clientName": "Safari Adventurers",
  "location": "Victoria Falls, Zimbabwe",
  "experience": "Wildlife Safari",
  "rating": 5,
  "date": "2026-05-01",
  "likes": 423,
  "tags": [
   "wildlife",
   "safari",
   "adventure"
  ]
 },
 {
  "id": "g2",
  "type": "image",
  "src": "/victoria-falls-zambia-new.jpg",
  "title": "Victoria Falls Majesty",
  "description": "Guests experiencing the spray of the world's largest waterfall up close",
  "clientName": "Sarah & Michael",
  "location": "Victoria Falls, Zimbabwe",
  "experience": "Guided Tour",
  "rating": 5,
  "date": "2026-04-28",
  "likes": 89,
  "tags": [
   "waterfall",
   "tour",
   "couple"
  ]
 },
 {
  "id": "g3",
  "type": "image",
  "src": "/Chobe National Park Game Drive, Botswana.jpg",
  "title": "Elephant Encounter in Chobe",
  "description": "Up-close wildlife viewing on a sunset game drive",
  "clientName": "The Johnson Family",
  "location": "Chobe, Botswana",
  "experience": "Game Drive",
  "rating": 5,
  "date": "2026-04-25",
  "likes": 134,
  "tags": [
   "safari",
   "wildlife",
   "family"
  ]
 },
 {
  "id": "g4",
  "type": "image",
  "src": "/shearwater-explorers-village.jpeg",
  "title": "Village Cultural Experience",
  "description": "Immersive cultural tour with local community interactions",
  "clientName": "Emma & Team",
  "location": "Victoria Falls, Zimbabwe",
  "experience": "Cultural Tour",
  "rating": 5,
  "date": "2026-04-22",
  "likes": 67,
  "tags": [
   "culture",
   "village",
   "community"
  ]
 },
 {
  "id": "g5",
  "type": "image",
  "src": "/Sunset Cruise Victoria Falls.jpg",
  "title": "Zambezi Sunset Cruise",
  "description": "Breathtaking sunset views with champagne on the Zambezi River",
  "clientName": "David & Lisa",
  "location": "Zambezi River, Zimbabwe",
  "experience": "Sunset Cruise",
  "rating": 5,
  "date": "2026-04-20",
  "likes": 156,
  "tags": [
   "cruise",
   "sunset",
   "romantic"
  ]
 },
 {
  "id": "g6",
  "type": "image",
  "src": "/Mana Pools Walking Safari_ Zimbabwe.jpg",
  "title": "Walking Safari in Mana Pools",
  "description": "Guided walking safari through pristine wilderness",
  "clientName": "Adventure Group",
  "location": "Mana Pools, Zimbabwe",
  "experience": "Walking Safari",
  "rating": 5,
  "date": "2026-04-18",
  "likes": 201,
  "tags": [
   "safari",
   "walking",
   "adventure"
  ]
 },
 {
  "id": "g7",
  "type": "image",
  "src": "/Helicopter Ride in Victoria Falls.jpg",
  "title": "Helicopter Over the Falls",
  "description": "Aerial view of Victoria Falls — a bucket-list moment",
  "clientName": "The Martins",
  "location": "Victoria Falls, Zimbabwe",
  "experience": "Helicopter Tour",
  "rating": 5,
  "date": "2026-04-15",
  "likes": 245,
  "tags": [
   "helicopter",
   "aerial",
   "premium"
  ]
 },
 {
  "id": "g8",
  "type": "image",
  "src": "/okavango delta.jpeg",
  "title": "Okavango Delta Safari",
  "description": "Mokoro canoe ride through the delta's pristine waterways",
  "clientName": "Nature Lovers",
  "location": "Okavango Delta, Botswana",
  "experience": "Delta Safari",
  "rating": 5,
  "date": "2026-04-12",
  "likes": 178,
  "tags": [
   "safari",
   "delta",
   "botswana"
  ]
 },
 {
  "id": "g9",
  "type": "image",
  "src": "/rafiting.jpeg",
  "title": "White Water Rafting Thrills",
  "description": "Conquering the legendary Zambezi rapids — Grade 5 adventure",
  "clientName": "Thrill Seekers",
  "location": "Zambezi River, Zimbabwe",
  "experience": "White Water Rafting",
  "rating": 5,
  "date": "2026-04-10",
  "likes": 312,
  "tags": [
   "rafting",
   "adventure",
   "thrills"
  ]
 },
 {
  "id": "g10",
  "type": "image",
  "src": "/Little Vumbura _ Botswana _ Safari Lifestyles.jpg",
  "title": "Luxury Lodge Stay",
  "description": "Unwinding at a premium safari lodge in Botswana",
  "clientName": "Honeymoon Couple",
  "location": "Okavango Delta, Botswana",
  "experience": "Luxury Accommodation",
  "rating": 5,
  "date": "2026-04-08",
  "likes": 198,
  "tags": [
   "luxury",
   "lodge",
   "romantic"
  ]
 },
 {
  "id": "g11",
  "type": "image",
  "src": "/gorge swing.jpeg",
  "title": "Gorge Swing Adrenaline",
  "description": "The ultimate leap of faith at Victoria Falls Gorge",
  "clientName": "Solo Adventurer",
  "location": "Victoria Falls, Zimbabwe",
  "experience": "Gorge Swing",
  "rating": 5,
  "date": "2026-04-05",
  "likes": 267,
  "tags": [
   "adventure",
   "thrills",
   "bungee"
  ]
 },
 {
  "id": "g12",
  "type": "image",
  "src": "/canoe.jpeg",
  "title": "Canoe Safari on Zambezi",
  "description": "Paddling alongside hippos and elephants on the upper Zambezi",
  "clientName": "Outdoor Enthusiasts",
  "location": "Upper Zambezi, Zambia",
  "experience": "Canoe Safari",
  "rating": 5,
  "date": "2026-04-02",
  "likes": 145,
  "tags": [
   "canoe",
   "wildlife",
   "zambia"
  ]
 },
 {
  "id": "g13",
  "type": "image",
  "src": "/boma place.jpeg",
  "title": "Traditional Dinner & Dance",
  "description": "Cultural feast with traditional music and dance under the stars",
  "clientName": "Group of 12",
  "location": "Victoria Falls, Zimbabwe",
  "experience": "Boma Dinner",
  "rating": 5,
  "date": "2026-03-30",
  "likes": 112,
  "tags": [
   "culture",
   "food",
   "entertainment"
  ]
 },
 {
  "id": "g14",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.26.56 - Copy.jpeg",
  "title": "African Adventure Moment",
  "description": "Experience the thrill of African wilderness",
  "location": "Southern Africa",
  "experience": "Adventure",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 100,
  "tags": [
   "adventure",
   "wildlife"
  ]
 },
 {
  "id": "g15",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.27.05 - Copy.jpeg",
  "title": "Safari Wilderness",
  "description": "Untamed beauty of African safari",
  "location": "Southern Africa",
  "experience": "Safari",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 110,
  "tags": [
   "safari",
   "wildlife"
  ]
 },
 {
  "id": "g16",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.27.12 - Copy.jpeg",
  "title": "Cultural Experience",
  "description": "Local community interaction",
  "location": "Southern Africa",
  "experience": "Culture",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 95,
  "tags": [
   "culture",
   "community"
  ]
 },
 {
  "id": "g17",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.27.23 - Copy.jpeg",
  "title": "Wildlife Encounter",
  "description": "Close-up with African wildlife",
  "location": "Southern Africa",
  "experience": "Wildlife",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 120,
  "tags": [
   "wildlife",
   "safari"
  ]
 },
 {
  "id": "g18",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.27.25 - Copy.jpeg",
  "title": "River Adventure",
  "description": "Zambezi river experience",
  "location": "Southern Africa",
  "experience": "River",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 85,
  "tags": [
   "river",
   "adventure"
  ]
 },
 {
  "id": "g19",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.27.28 - Copy.jpeg",
  "title": "Sunset Safari",
  "description": "African sunset over the savanna",
  "location": "Southern Africa",
  "experience": "Sunset",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 130,
  "tags": [
   "sunset",
   "safari"
  ]
 },
 {
  "id": "g20",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.28.08.jpeg",
  "title": "Adventure Awaits",
  "description": "Thrilling African adventure",
  "location": "Southern Africa",
  "experience": "Adventure",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 90,
  "tags": [
   "adventure",
   "thrills"
  ]
 },
 {
  "id": "g21",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.28.37.jpeg",
  "title": "Nature Walk",
  "description": "Guided nature walk experience",
  "location": "Southern Africa",
  "experience": "Walking Safari",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 75,
  "tags": [
   "walking",
   "safari"
  ]
 },
 {
  "id": "g22",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.28.48.jpeg",
  "title": "Cultural Dance",
  "description": "Traditional dance performance",
  "location": "Southern Africa",
  "experience": "Culture",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 88,
  "tags": [
   "culture",
   "dance"
  ]
 },
 {
  "id": "g23",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.28.52.jpeg",
  "title": "Camp Experience",
  "description": "Wilderness camping under stars",
  "location": "Southern Africa",
  "experience": "Camping",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 105,
  "tags": [
   "camping",
   "adventure"
  ]
 },
 {
  "id": "g24",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.28.58.jpeg",
  "title": "Safari Moments",
  "description": "Capturing safari memories",
  "location": "Southern Africa",
  "experience": "Safari",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 115,
  "tags": [
   "safari",
   "wildlife"
  ]
 },
 {
  "id": "g25",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.29.00 (1).jpeg",
  "title": "Adventure Team",
  "description": "Group adventure in Africa",
  "location": "Southern Africa",
  "experience": "Group Tour",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 92,
  "tags": [
   "group",
   "adventure"
  ]
 },
 {
  "id": "g26",
  "type": "image",
  "src": "/WhatsApp Image 2026-06-01 at 07.29.00.jpeg",
  "title": "Final Adventure",
  "description": "Memorable African journey",
  "location": "Southern Africa",
  "experience": "Adventure",
  "rating": 5,
  "date": "2026-06-01",
  "likes": 98,
  "tags": [
   "adventure",
   "memories"
  ]
 }
];

export const itineraries: Itinerary[] = [
 {
  "id": "classic-zimbabwe",
  "title": "Classic Zimbabwe Overland",
  "days": "7-10 days",
  "route": "Harare → Great Zimbabwe → Matobo → Hwange → Victoria Falls",
  "highlights": [
   "UNESCO Great Zimbabwe ruins",
   "Rhino tracking in Matobo Hills",
   "Elephant herds in Hwange",
   "Victoria Falls sunset cruise"
  ],
  "bestFor": [
   "First-time visitors",
   "Couples",
   "Solo travellers"
  ],
  "image": "/488481430_1101286498706949_7527251434183609019_n.jpg"
 },
 {
  "id": "zim-botswana",
  "title": "Zimbabwe & Botswana Safari",
  "days": "8-10 days",
  "route": "Victoria Falls → Chobe → Okavango Delta → Hwange",
  "highlights": [
   "Chobe river cruise with elephants",
   "Okavango mokoro trip",
   "Walking safari in Hwange",
   "Victoria Falls helicopter flight"
  ],
  "bestFor": [
   "Wildlife enthusiasts",
   "Photographers",
   "Couples"
  ],
  "image": "/488512680_1101272238708375_6070584183889228496_n.jpg"
 },
 {
  "id": "family-adventure",
  "title": "Family Zimbabwe Adventure",
  "days": "10-14 days",
  "route": "Harare → Eastern Highlands → Matobo → Hwange → Victoria Falls",
  "highlights": [
   "Slow pace, shorter driving days",
   "Kid-friendly lodges with pools",
   "School visit with Book & Pen",
   "Easy game drives suitable for children"
  ],
  "bestFor": [
   "Families with kids 6-16",
   "Multi-generation trips"
  ],
  "image": "/488567598_1101286568706942_1921237828069121279_n.jpg"
 }
];

export const countryCards: CountryCard[] = [
 {
  "name": "Zimbabwe",
  "code": "ZW",
  "capital": "Harare",
  "currency": "USD (primary), ZWL",
  "bestMonths": "May-October",
  "visa": "Visa on arrival ($30)",
  "language": "English, Shona, Ndebele",
  "popularDestinations": [
   "Victoria Falls",
   "Hwange",
   "Great Zimbabwe",
   "Matobo Hills",
   "Mana Pools",
   "Eastern Highlands"
  ]
 },
 {
  "name": "Zambia",
  "code": "ZM",
  "capital": "Lusaka",
  "currency": "ZMW, USD",
  "bestMonths": "May-October",
  "visa": "Visa on arrival or KAZA Univisa",
  "language": "English, Bemba, Nyanja",
  "popularDestinations": [
   "Livingstone",
   "Victoria Falls (Zambia side)",
   "Lower Zambezi",
   "South Luangwa",
   "Kafue"
  ]
 },
 {
  "name": "Botswana",
  "code": "BW",
  "capital": "Gaborone",
  "currency": "BWP, USD",
  "bestMonths": "June-October",
  "visa": "Visa-free for many nationalities",
  "language": "English, Setswana",
  "popularDestinations": [
   "Chobe",
   "Okavango Delta",
   "Moremi",
   "Central Kalahari",
   "Makgadikgadi Pans"
  ]
 },
 {
  "name": "Namibia",
  "code": "NA",
  "capital": "Windhoek",
  "currency": "NAD, ZAR, USD",
  "bestMonths": "May-September",
  "visa": "Visa-free for many nationalities",
  "language": "English, Afrikaans, German",
  "popularDestinations": [
   "Etosha",
   "Sossusvlei",
   "Skeleton Coast",
   "Caprivi Strip",
   "Fish River Canyon"
  ]
 }
];

export const travelInfo = {
 "visas": {
  "title": "Visas",
  "icon": "Travel Documents",
  "tips": [
   "Most nationalities get visa on arrival ($30 USD)",
   "KAZA Univisa ($50) covers Zimbabwe + Zambia",
   "Passport valid 6+ months required",
   "Check visa requirements for your nationality"
  ]
 },
 "currency": {
  "title": "Currency",
  "icon": "Payment Methods",
  "tips": [
   "USD accepted everywhere in Zimbabwe",
   "Bring small bills ($1, $5, $10)",
   "Credit cards accepted at hotels/lodges",
   "Ecocash mobile money popular locally"
  ]
 },
 "health": {
  "title": "Health",
  "icon": "Medical Precautions",
  "tips": [
   "Yellow fever certificate required from endemic countries",
   "Malaria prophylaxis recommended (especially Nov-May)",
   "Travel insurance recommended",
   "Bring basic medications & first aid"
  ]
 },
 "bestTime": {
  "title": "Best Time to Visit",
  "icon": "Climate and Weather",
  "tips": [
   "May-October: Dry season (best wildlife viewing)",
   "November-March: Green season (lower prices, birding)",
   "Victoria Falls: Full flow Feb-May, low flow Oct-Dec",
   "Pack layers - temperature varies by region"
  ]
 }
};

export const countries = [
 {
  "id": "zimbabwe",
  "name": "Zimbabwe",
  "code": "ZW",
  "flag": "ZW"
 },
 {
  "id": "zambia",
  "name": "Zambia",
  "code": "ZM",
  "flag": "ZM"
 },
 {
  "id": "botswana",
  "name": "Botswana",
  "code": "BW",
  "flag": "BW"
 },
 {
  "id": "namibia",
  "name": "Namibia",
  "code": "NA",
  "flag": "NA"
 }
];

export const activities = [
 {
  "id": "safari",
  "name": "Safari",
  "icon": "Safari"
 },
 {
  "id": "cruise",
  "name": "Cruise",
  "icon": "Cruise"
 },
 {
  "id": "village",
  "name": "Village Tour",
  "icon": "Village"
 },
 {
  "id": "accommodation",
  "name": "Accommodation",
  "icon": "Hotel"
 },
 {
  "id": "car",
  "name": "Car Rental",
  "icon": "Car"
 },
 {
  "id": "transfer",
  "name": "Transfer",
  "icon": "Transfer"
 },
 {
  "id": "event",
  "name": "Event",
  "icon": "Event"
 }
];

export const stats = [
 {
  "value": "2023",
  "label": "Founded",
  "sub": "Victoria Falls"
 },
 {
  "value": "15,000+",
  "label": "Travelers",
  "sub": "Worldwide"
 },
 {
  "value": "4.9/5",
  "label": "Rating",
  "sub": "From 2,400+ reviews"
 },
 {
  "value": "2,450+",
  "label": "Children Supported",
  "sub": "Through Book & Pen"
 }
];

export const personas: { id: PersonaId; label: string; description: string; accent: string }[] = [
  { id: "tourist", label: "International", description: "Exploring Africa", accent: "bg-slate-900" },
  { id: "local", label: "Local (Zim)", description: "SADC/Residents", accent: "bg-slate-800" },
  { id: "diaspora", label: "Diaspora", description: "Visiting Home", accent: "bg-slate-700" },
  { id: "school", label: "Educational", description: "School Groups", accent: "bg-slate-600" },
  { id: "wedding", label: "Wedding", description: "Events/Honeymoon", accent: "bg-slate-500" },
  { id: "business", label: "Business", description: "Corporate Travel", accent: "bg-slate-400" },
];

export function img(src?: string) {
  if (!src) return "";
  if (/^(https?:|data:)/.test(src)) return src;
  return "/" + decodeURIComponent(src.replace(/^\//, "").replace(/^images\//, ""));
}
