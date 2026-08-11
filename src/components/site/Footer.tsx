import { Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Facebook, Globe, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";

import { CONTACT, LOGO, SOCIAL, WA_LINK } from "@/lib/site";

const EXPLORE_LINKS = [
  { name: "Home", to: "/" },
  { name: "Explorer", to: "/explorer" },
  { name: "Travel Guide", to: "/destinations" },
  { name: "Gallery", to: "/gallery" },
  { name: "Book & Pen", to: "/book-and-pen" },
  { name: "About", to: "/about" },
];

const ACTIVITY_LINKS = [
  { name: "Game Drives", to: "/explorer?category=safari" },
  { name: "River Cruises", to: "/explorer?category=cruise" },
  { name: "Cultural Tours", to: "/explorer?category=village" },
  { name: "Lodges & Hotels", to: "/explorer?category=accommodation" },
];

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-50 to-white border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-xl overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow">
                <img src={LOGO} alt="Travel Africa Agency" className="w-full h-full object-cover" />
              </div>
              <div className="text-left">
                <span className="text-2xl font-display font-bold text-slate-900 block leading-tight">
                  TRAVEL AFRICA
                </span>
                <span className="text-xs text-slate-500 tracking-widest uppercase font-medium">
                  Victoria Falls, Zimbabwe
                </span>
              </div>
            </Link>
            <p className="text-slate-600 leading-relaxed font-medium max-w-sm">
              Your gateway to authentic African adventures. We craft unforgettable safari experiences while
              supporting local communities through our Book & Pen program.
            </p>
            <div className="flex gap-3">
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-3 bg-white rounded-xl text-slate-400 hover:bg-gradient-to-br hover:from-blue-deep hover:to-blue-ocean hover:text-white transition-all duration-200 shadow-sm hover:shadow-md border border-slate-200"
              >
                <Instagram size={20} />
              </a>
              <a
                href={SOCIAL.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-3 bg-white rounded-xl text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-200 shadow-sm hover:shadow-md border border-slate-200"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                <Globe size={16} className="text-blue-600" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Explore</h4>
            </div>
            <ul className="space-y-3">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-slate-600 hover:text-blue-600 font-medium transition-colors flex items-center gap-2 group"
                  >
                    {item.name}{" "}
                    <ArrowRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-light rounded-lg flex items-center justify-center">
                <Compass size={16} className="text-blue-ocean" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Activities</h4>
            </div>
            <ul className="space-y-3">
              {ACTIVITY_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-slate-600 hover:text-blue-ocean font-medium transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-light rounded-lg flex items-center justify-center">
                <MapPin size={16} className="text-blue-ocean" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Get in Touch</h4>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="bg-slate-100 p-2 rounded-lg text-slate-600 mt-0.5">
                  <MapPin size={16} />
                </div>
                <div className="text-sm">
                  <div className="font-medium text-slate-900">{CONTACT.city}</div>
                  <div className="text-slate-500">{CONTACT.street}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-slate-100 p-2 rounded-lg text-slate-600">
                  <Phone size={16} />
                </div>
                <a href="tel:+263771135905" className="text-sm font-medium text-slate-900 hover:text-blue-600 transition-colors">
                  {CONTACT.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-blue-light p-2 rounded-lg text-blue-ocean">
                  <MessageCircle size={16} />
                </div>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-sm font-medium text-slate-900 hover:text-blue-ocean transition-colors"
                >
                  {CONTACT.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-blue-light rounded-2xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h5 className="font-bold text-slate-900 mb-2">Travel Information</h5>
              <p className="text-sm text-slate-600">Everything you need for your African adventure</p>
            </div>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-end">
              <Link
                to="/destinations"
                hash="countries"
                className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
              >
                Destinations
              </Link>
              <Link
                to="/destinations"
                hash="travel-tips"
                className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
              >
                Travel Tips
              </Link>
              <Link
                to="/destinations"
                hash="itineraries"
                className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
              >
                Itineraries
              </Link>
              <Link
                to="/destinations"
                hash="faqs"
                className="px-4 py-2 bg-white rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm"
              >
                FAQs
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <span>© 2026 Travel Africa Agency</span>
              <span className="text-slate-300">•</span>
              <span>All rights reserved</span>
            </div>
            <div className="flex items-center gap-6">
              <a
                href={WA_LINK}
                className="inline-flex items-center gap-2 px-4 py-2 bg-whatsapp text-white rounded-lg text-sm font-medium hover:opacity-90 transition-all shadow-sm"
              >
                <Phone size={16} />
                WhatsApp Us
              </a>
              <Link to="/about" className="text-sm text-slate-500 hover:text-slate-700 transition-colors">
                About
              </Link>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span>Powered by SwutchTab</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
