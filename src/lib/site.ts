export const WHATSAPP_NUMBER = "263771135905";

export function waLink(text: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const CONTACT = {
  phone: "+263 771 135 905",
  email: "travelafricazw@gmail.com",
  city: "Victoria Falls, Zimbabwe",
  street: "124 Phiri Street",
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/explorer", label: "Explorer" },
  { to: "/destinations", label: "Travel Guide" },
  { to: "/gallery", label: "Gallery" },
  { to: "/book-and-pen", label: "Book & Pen" },
  { to: "/about", label: "About" },
] as const;

export const LOGO = "/logo.jpg";
