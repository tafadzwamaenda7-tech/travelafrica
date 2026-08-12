import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Camera,
  ChevronRight,
  Compass,
  Facebook,
  Globe,
  Heart,
  Home,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { CONTACT, NAV, LOGO, SOCIAL } from "@/lib/site";
import { useTrip } from "@/lib/trip";
import { useCurrency } from "@/lib/currency";

const NAV_ICONS: Record<string, typeof Home> = {
  "/": Home,
  "/explorer": Compass,
  "/destinations": Globe,
  "/gallery": Camera,
  "/book-and-pen": Heart,
  "/about": ArrowRight,
};

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
} as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { tripItems, setIsTripOpen } = useTrip();
  const { formatPrice } = useCurrency();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const openTrip = () => {
    setOpen(false);
    setIsTripOpen(true);
  };

  return (
    <motion.nav
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-md"
          : "border-slate-100 bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="section">
        <div className="flex h-18 items-center justify-between gap-6">
          <Link to="/" className="group flex items-center gap-3" aria-label="Travel Africa Agency home">
            <div className="h-10 w-10 overflow-hidden rounded-lg shadow-sm transition-shadow duration-300 group-hover:shadow-md">
              <img src={LOGO} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="leading-none">
              <span className="block font-display text-lg font-extrabold tracking-tight text-slate-900">
                TRAVEL AFRICA
              </span>
              <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                Southern Africa Safaris
              </span>
            </div>
          </Link>

          <div className="hidden flex-1 items-center justify-center gap-1 lg:flex">
            {NAV.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    active ? "text-blue-deep" : "text-slate-600 hover:text-blue-deep"
                  }`}
                >
                  {item.name}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-blue-deep"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <Link to="/build-your-trip" className="btn-primary hidden lg:inline-flex">
              <Compass size={16} />
              Build a Trip
            </Link>
            <button
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-200 lg:hidden ${
                open ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-100"
              }`}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <div id="mobile-menu" className="lg:hidden">
            <AnimatePresence>
              {open && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-[55] bg-slate-900/50 backdrop-blur-sm"
                  />
                  <motion.div
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ type: "spring", stiffness: 300, damping: 32, mass: 0.9 }}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Site menu"
                    className="fixed inset-x-0 bottom-0 z-[60] flex max-h-[92vh] flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl"
                  >
                    <div className="flex justify-center pt-2">
                      <div className="h-1.5 w-12 rounded-full bg-slate-200" />
                    </div>

                    <div className="flex items-center justify-between px-6 pb-3 pt-2">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 overflow-hidden rounded-lg">
                          <img src={LOGO} alt="" className="h-full w-full object-cover" />
                        </div>
                        <div className="leading-none">
                          <span className="block font-display text-base font-extrabold tracking-tight text-slate-900">
                            TRAVEL AFRICA
                          </span>
                          <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                            Menu
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => setOpen(false)}
                        aria-label="Close menu"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-900"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    <motion.nav
                      variants={containerVariants}
                      initial="hidden"
                      animate="show"
                      className="flex-1 space-y-1 overflow-y-auto px-4 pb-4"
                    >
                      <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                        Navigate
                      </div>
                      {NAV.map((item) => {
                        const active = pathname === item.to;
                        const Icon = NAV_ICONS[item.to] ?? ArrowRight;
                        return (
                          <motion.div key={item.to} variants={itemVariants}>
                            <Link
                              to={item.to}
                              onClick={() => setOpen(false)}
                              className={`group flex items-center gap-3.5 rounded-2xl px-3.5 py-2.5 transition-colors duration-200 ${
                                active
                                  ? "bg-blue-bg text-blue-deep"
                                  : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                              }`}
                            >
                              <span
                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                                  active
                                    ? "bg-blue-deep text-white shadow-md shadow-blue-deep/20"
                                    : "bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-blue-deep"
                                }`}
                              >
                                <Icon size={18} />
                              </span>
                              <span className="flex-1 font-display text-[15px] font-semibold">
                                {item.name}
                              </span>
                              {active ? (
                                <span className="flex h-5 items-center rounded-full bg-blue-deep px-2 text-[10px] font-bold uppercase tracking-wide text-white">
                                  You're here
                                </span>
                              ) : (
                                <ChevronRight
                                  size={16}
                                  className="text-slate-300 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-slate-500"
                                />
                              )}
                            </Link>
                          </motion.div>
                        );
                      })}

                      <motion.div variants={itemVariants} className="px-2 pb-1 pt-4">
                        <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                          Your Trip
                        </div>
                      </motion.div>

                      <motion.div variants={itemVariants} className="px-1.5">
                        <button
                          onClick={openTrip}
                          className="flex w-full items-center gap-3.5 rounded-2xl border border-slate-100 bg-slate-50 p-3.5 text-left transition-colors duration-200 hover:border-blue-deep/30 hover:bg-blue-bg"
                        >
                          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-deep shadow-sm">
                            <Compass size={18} />
                            <AnimatePresence>
                              {tripItems.length > 0 && (
                                <motion.span
                                  key={tripItems.length}
                                  initial={{ scale: 1.5 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: "spring", stiffness: 500, damping: 18 }}
                                  className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-deep px-1 text-[10px] font-bold text-white"
                                >
                                  {tripItems.length}
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </span>
                          <span className="flex-1">
                            <span className="block font-display text-[15px] font-semibold text-slate-900">
                              View Your Trip
                            </span>
                            <span className="mt-0.5 block text-xs text-slate-500">
                              {tripItems.length === 0
                                ? "No experiences added yet"
                                : `${tripItems.length} experience${tripItems.length === 1 ? "" : "s"} · ${formatPrice(
                                    tripItems.reduce((sum, t) => sum + t.price, 0),
                                  )}`}
                            </span>
                          </span>
                          <ChevronRight size={16} className="text-slate-400" />
                        </button>
                      </motion.div>

                      <motion.div variants={itemVariants} className="px-1.5 pt-3">
                        <Link
                          to="/build-your-trip"
                          onClick={() => setOpen(false)}
                          className="flex w-full items-center gap-3.5 rounded-2xl border border-blue-deep/20 bg-blue-bg p-3.5 text-left transition-colors duration-200 hover:border-blue-deep/40 hover:bg-blue-bg"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-deep text-white shadow-md shadow-blue-deep/20">
                            <Compass size={18} />
                          </span>
                          <span className="flex-1">
                            <span className="block font-display text-[15px] font-semibold text-slate-900">
                              Build Your Own Journey
                            </span>
                            <span className="mt-0.5 block text-xs text-slate-500">
                              Guided 3-step trip builder
                            </span>
                          </span>
                          <ChevronRight size={16} className="text-slate-400" />
                        </Link>
                      </motion.div>
                    </motion.nav>

                    <div className="border-t border-slate-100 px-5 pb-3 pt-2">
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <a
                          href={`tel:${CONTACT.phone.replace(/[^+\d]/g, "")}`}
                          className="flex min-w-0 items-center gap-2 font-medium text-slate-700 transition-colors hover:text-blue-deep"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-bg text-blue-deep">
                            <Phone size={12} />
                          </span>
                          {CONTACT.phone}
                        </a>
                        <a
                          href={`mailto:${CONTACT.email}`}
                          className="flex min-w-0 items-center gap-2 text-slate-600 transition-colors hover:text-blue-deep"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-bg text-blue-deep">
                            <Mail size={12} />
                          </span>
                          <span className="truncate">{CONTACT.email}</span>
                        </a>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2 text-xs text-slate-500">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-blue-bg text-blue-deep">
                            <MapPin size={12} />
                          </span>
                          <span className="truncate">
                            {CONTACT.city} · {CONTACT.street}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          {[
                            { href: SOCIAL.instagram, label: "Instagram", icon: <Instagram size={14} /> },
                            { href: SOCIAL.facebook, label: "Facebook", icon: <Facebook size={14} /> },
                          ].map((s) => (
                            <a
                              key={s.label}
                              href={s.href}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={s.label}
                              className="flex h-7 w-7 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors duration-200 hover:border-blue-deep hover:text-blue-deep"
                            >
                              {s.icon}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>,
          document.body,
        )}
    </motion.nav>
  );
}
