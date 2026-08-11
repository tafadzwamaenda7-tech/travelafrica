export const WHATSAPP_NUMBER = "263771135905";

export const WA_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;

export function waLink(text: string) {
  return `${WA_LINK}?text=${encodeURIComponent(text)}`;
}

export const CONTACT = {
  phone: "+263 771 135 905",
  email: "travelafricazw@gmail.com",
  city: "Victoria Falls, Zimbabwe",
  street: "124 Phiri Street",
};

export const NAV = [
  { name: "Home", to: "/" },
  { name: "Explorer", to: "/explorer" },
  { name: "Travel Guide", to: "/destinations" },
  { name: "Gallery", to: "/gallery" },
  { name: "Book & Pen", to: "/book-and-pen" },
  { name: "About", to: "/about" },
] as const;

export const LOGO = "/logo.jpg";

export const SOCIAL = {
  instagram: "https://www.instagram.com/travelafricazw",
  facebook: "https://www.facebook.com/travelafricazw",
};
