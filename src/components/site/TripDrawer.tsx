import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, MapPin, MessageCircle, Plus, Sparkles, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { toast } from "sonner";

import { useTrip, buildTripLink } from "@/lib/trip";
import { useCurrency } from "@/lib/currency";
import { WHATSAPP_NUMBER } from "@/lib/site";
import { experiences } from "@/data/site";

export function TripDrawer() {
  const {
    tripItems,
    addToTrip,
    removeFromTrip,
    isTripOpen,
    setIsTripOpen,
    totalPrice,
    persona,
    travelers,
    travelDate,
    notes,
  } = useTrip();
  const { currency, setCurrency, formatPrice } = useCurrency();
  const [addedId, setAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (isTripOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isTripOpen]);

  const openWhatsApp = () => {
    const message = `Hello Travel Africa! I've built a custom trip on your website:\n\n${tripItems
      .map((item) => `• ${item.title} (${item.country}) - ${formatPrice(item.price)}`)
      .join("\n")}\n\nTotal: ${formatPrice(totalPrice)}\n\nPersona: ${persona?.toUpperCase() || "GENERAL"}\n\nPlease provide a final quote!`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  const quickAdd = (item: (typeof experiences)[number]) => {
    addToTrip(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 2000);
  };

  const copyTripLink = async () => {
    const url = buildTripLink({ items: tripItems, persona, travelers, travelDate, notes });
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      toast("Trip link copied", {
        description: "Anyone who opens it gets this exact itinerary.",
        duration: 3500,
      });
    } catch {
      window.prompt("Copy your trip link:", url);
    }
  };

  const recommendations = experiences
    .filter((item) => !tripItems.some((t) => t.id === item.id))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <AnimatePresence>
      {isTripOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsTripOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[80]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 36, stiffness: 380, mass: 1 }}
            role="dialog"
            aria-label="Your trip"
            className="fixed right-0 top-0 z-[90] flex h-screen w-full max-w-xl flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
              <div>
                <h3 className="font-display text-xl font-bold tracking-tight text-slate-900">Your Trip</h3>
                <p className="mt-0.5 text-sm text-slate-500">
                  {tripItems.length === 0
                    ? "No experiences added yet"
                    : `${tripItems.length} experience${tripItems.length === 1 ? "" : "s"} · ${persona ? `Traveling as ${persona}` : "General travel"}`}
                </p>
              </div>
              <button
                onClick={() => setIsTripOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-900 hover:text-white"
                aria-label="Close trip drawer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="p-6">
                {tripItems.length === 0 ? (
                  <div className="py-20 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-bg text-blue-deep">
                      <Sparkles size={28} />
                    </div>
                    <h4 className="mt-5 font-display text-lg font-bold text-slate-900">
                      Build your African adventure
                    </h4>
                    <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-slate-500">
                      Use our guided trip builder to pick your travel style, choose experiences and
                      get a personalized quote. Or browse the explorer and add favorites directly.
                    </p>
                    <div className="mt-6 flex flex-col items-center gap-2.5">
                      <Link to="/build-your-trip" onClick={() => setIsTripOpen(false)} className="btn-primary w-full max-w-xs">
                        <Plus size={16} />
                        Start Building
                      </Link>
                      <button
                        onClick={() => setIsTripOpen(false)}
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
                      >
                        Browse Experiences
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                      {tripItems.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          className="flex items-center gap-4 rounded-xl border border-slate-100 bg-white p-3 shadow-sm"
                        >
                          <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-100">
                            <img
                              src={item.image}
                              className="h-full w-full object-cover"
                              alt=""
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <Link
                              to="/item/$slug"
                              params={{ slug: item.id }}
                              onClick={() => setIsTripOpen(false)}
                              className="block"
                            >
                              <h4 className="truncate font-display text-sm font-semibold text-slate-900 transition-colors hover:text-blue-deep">
                                {item.title}
                              </h4>
                            </Link>
                            <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                              <MapPin size={11} />
                              {item.city}, {item.country}
                            </div>
                            <div className="mt-1.5 font-semibold text-blue-deep">
                              {formatPrice(item.price)}
                            </div>
                          </div>
                          <button
                            onClick={() => removeFromTrip(item.id)}
                            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
                            aria-label={`Remove ${item.title}`}
                          >
                            <Trash2 size={15} />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {tripItems.length > 0 && (
                <div className="px-6 pb-6">
                  <div className="mb-3 flex items-center gap-2">
                    <h4 className="font-display text-sm font-bold text-slate-900">You might also like</h4>
                    <div className="h-px flex-1 bg-slate-100" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {recommendations.map((item) => (
                      <div
                        key={item.id}
                        className="group relative overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-md"
                      >
                        <div className="relative aspect-[16/10]">
                          <img
                            src={item.image}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            alt=""
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent" />
                          <button
                            onClick={() => quickAdd(item)}
                            className={`absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full shadow-lg transition-all ${
                              addedId === item.id
                                ? "bg-emerald-500 text-white"
                                : "bg-white/90 text-slate-900 hover:bg-blue-deep hover:text-white"
                            }`}
                            aria-label={`Add ${item.title} to trip`}
                          >
                            {addedId === item.id ? <Check size={15} /> : <Plus size={15} />}
                          </button>
                          <div className="absolute inset-x-0 bottom-0 p-3">
                            <h5 className="truncate font-display text-xs font-semibold text-white">
                              {item.title}
                            </h5>
                            <div className="mt-0.5 text-xs text-white/80">{formatPrice(item.price)}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {tripItems.length > 0 && (
              <div className="border-t border-slate-100 bg-slate-50 px-6 py-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-slate-500">Per-person total</div>
                    <div className="font-display text-2xl font-bold tracking-tight text-slate-900">
                      {formatPrice(totalPrice)}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      Est. for {travelers} {travelers === 1 ? "traveler" : "travelers"}:{" "}
                      <span className="font-semibold text-blue-deep">{formatPrice(totalPrice * travelers)}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={copyTripLink}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-blue-deep hover:text-blue-deep"
                    >
                      <Copy size={13} />
                      Copy link
                    </button>
                    <button onClick={openWhatsApp} className="btn-whatsapp !px-5 !py-2.5">
                      <MessageCircle size={16} />
                      Get Final Quote
                    </button>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3">
                  <p className="text-[11px] leading-relaxed text-slate-400">
                    No payment until you confirm.
                  </p>
                  <div
                    className="flex shrink-0 items-center rounded-full border border-slate-200 bg-white p-0.5"
                    role="group"
                    aria-label="Choose currency"
                  >
                    {(["USD", "ZWL"] as const).map((code) => (
                      <button
                        key={code}
                        onClick={() => setCurrency(code)}
                        aria-pressed={currency === code}
                        className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200 ${
                          currency === code
                            ? "bg-blue-deep text-white shadow-sm"
                            : "text-slate-500 hover:text-slate-900"
                        }`}
                      >
                        {code === "USD" ? "$" : "ZW$"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
