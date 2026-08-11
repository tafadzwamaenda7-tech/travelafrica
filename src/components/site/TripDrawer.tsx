import { AnimatePresence, motion } from "motion/react";
import { Calendar, Check, Clock, Compass, GraduationCap, MapPin, MessageCircle, Plus, Trash2, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { useTrip } from "@/lib/trip";
import { useCurrency } from "@/lib/currency";
import { WHATSAPP_NUMBER } from "@/lib/site";
import { experiences } from "@/data/site";

export function TripDrawer() {
  const { tripItems, addToTrip, removeFromTrip, isTripOpen, setIsTripOpen, totalPrice, persona } = useTrip();
  const { formatPrice } = useCurrency();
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

  const progress = Math.min((tripItems.length / 12) * 100, 100);
  const stage = useMemo(
    () => (progress === 0 ? "Planning" : progress < 30 ? "Drafting" : progress < 70 ? "Narrative" : progress < 100 ? "Logistics" : "Ready"),
    [progress],
  );
  const statusWord =
    stage === "Planning" ? "Conceptualizing" : stage === "Drafting" ? "Designing" : stage === "Narrative" ? "Refining" : stage === "Logistics" ? "Finalizing" : "Complete";

  const recommendations = useMemo(() => {
    const addedIds = new Set(tripItems.map((item) => item.id));
    return experiences
      .filter((item) => !addedIds.has(item.id))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 6);
  }, [tripItems]);

  return (
    <AnimatePresence>
      {isTripOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsTripOpen(false)}
            className="fixed inset-0 bg-dark/20 backdrop-blur-sm z-[80]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 40, stiffness: 400, mass: 1 }}
            className="fixed right-0 top-0 h-screen w-full max-w-2xl bg-white z-[90] shadow-[-20px_0_60px_-10px_rgba(0,0,0,0.1)] flex flex-col"
          >
            <div className="relative bg-gradient-to-br from-slate-50 to-white border-b border-slate-200/60">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-blue-ocean/5" />
              <div className="relative p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                        <div className="text-[7px] font-extrabold text-blue-600 uppercase tracking-[0.4em] opacity-80">
                          Experience Portfolio
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 tracking-tight leading-tight">
                        Curated Itinerary
                      </h3>
                    </div>
                    <div className="h-8 w-px bg-gradient-to-b from-slate-200 to-transparent" />
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-100">
                        <Calendar size={12} className="text-slate-500" />
                        <span className="text-sm font-semibold text-slate-700">{tripItems.length}</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-100">
                        <Clock size={12} className="text-slate-500" />
                        <span className="text-sm font-semibold text-slate-700">{tripItems.length * 3}d</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg border border-slate-100">
                        <GraduationCap size={12} className="text-slate-500" />
                        <span className="text-sm font-semibold text-slate-700">2p</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex flex-col items-end">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-2 h-2 bg-blue-sky rounded-full animate-pulse" />
                        <div className="text-[7px] font-extrabold text-slate-500 uppercase tracking-[0.3em]">
                          {statusWord}
                        </div>
                      </div>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-bold text-slate-900 tabular-nums">{Math.round(progress)}</span>
                        <span className="text-sm font-medium text-slate-500">%</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsTripOpen(false)}
                      className="group w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-200 shadow-sm"
                      aria-label="Close trip drawer"
                    >
                      <X size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="relative h-1 bg-slate-100">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600 shadow-[0_0_20px_rgba(37,99,235,0.3)] relative"
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-600 rounded-full shadow-lg" />
                </motion.div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              <div className="p-6 space-y-4">
                <AnimatePresence mode="popLayout">
                  {tripItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="group relative flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all duration-300"
                    >
                      <div className="w-16 h-20 rounded-lg overflow-hidden bg-gray-200 shrink-0">
                        <img
                          src={item.image}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          alt=""
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                          <div className="min-w-0">
                            <div className="text-[8px] font-black text-blue-600 uppercase tracking-[0.2em] mb-1">
                              {item.category}
                            </div>
                            <h4 className="text-sm font-display text-dark font-medium leading-tight truncate">
                              {item.title}
                            </h4>
                            <div className="text-[8px] text-gray-400 font-medium uppercase tracking-widest flex items-center gap-1 mt-1">
                              <MapPin size={8} className="text-gray-300" /> {item.city}
                            </div>
                          </div>
                          <button
                            onClick={() => removeFromTrip(item.id)}
                            className="p-1.5 text-gray-400 hover:text-gray-500 hover:bg-gray-100 rounded-lg transition-all flex-shrink-0"
                            aria-label={`Remove ${item.title}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-sm font-semibold text-dark">{formatPrice(item.price)}</div>
                          <div className="h-2 w-[1px] bg-gray-300" />
                          <div className="text-[8px] font-black text-blue-ocean uppercase tracking-widest bg-blue-light px-2 py-0.5 rounded">
                            Confirmed
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {tripItems.length === 0 && (
                  <div className="py-16 text-center space-y-6">
                    <div className="text-2xl font-display text-gray-200 italic px-8 leading-relaxed tracking-tighter">
                      Your premium African experience awaits curation.
                    </div>
                    <button
                      onClick={() => setIsTripOpen(false)}
                      className="inline-flex items-center gap-3 text-[10px] font-black text-blue-600 uppercase tracking-[0.4em] group"
                    >
                      Begin Curation{" "}
                      <Compass size={14} className="group-hover:rotate-90 transition-transform" />
                    </button>
                  </div>
                )}
              </div>

              {tripItems.length > 0 && recommendations.length > 0 && (
                <div className="border-t border-gray-100 bg-gray-50/50">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-blue-sky rounded-full animate-pulse" />
                        <div>
                          <h4 className="text-[10px] font-black text-blue-ocean uppercase tracking-[0.4em]">
                            Intelligent Recommendations
                          </h4>
                          <div className="text-[9px] text-gray-400 italic">
                            Algorithmically curated based on your preferences
                          </div>
                        </div>
                      </div>
                      <span className="text-[8px] font-bold text-gray-300 uppercase tracking-widest bg-white px-2 py-1 rounded-full border border-gray-200">
                        {recommendations.length} Optimized
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      {recommendations.slice(0, 4).map((item) => (
                        <motion.div
                          key={item.id}
                          whileHover={{ y: -4, scale: 1.02 }}
                          className="group relative bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                        >
                          <div className="aspect-[4/3] relative overflow-hidden">
                            <img
                              src={item.image}
                              className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-300 group-hover:scale-105"
                              alt=""
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            <div className="absolute top-2 right-2">
                              <AnimatePresence mode="wait">
                                {addedId === item.id ? (
                                  <motion.div
                                    key="check"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="w-8 h-8 rounded-full bg-blue-sky flex items-center justify-center text-white shadow-lg"
                                  >
                                    <Check size={16} />
                                  </motion.div>
                                ) : (
                                  <motion.button
                                    key="add"
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => quickAdd(item)}
                                    className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm border border-white flex items-center justify-center text-dark shadow-md hover:bg-blue-deep hover:text-white hover:border-blue-deep transition-all"
                                    aria-label={`Add ${item.title} to trip`}
                                  >
                                    <Plus size={16} />
                                  </motion.button>
                                )}
                              </AnimatePresence>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 p-3">
                              <div className="space-y-2">
                                <span className="text-[6px] font-black text-white uppercase tracking-widest bg-white/20 backdrop-blur-sm px-1.5 py-0.5 rounded-full inline-block">
                                  {item.category}
                                </span>
                                <h5 className="text-xs font-display text-white leading-tight font-medium">
                                  {item.title}
                                </h5>
                                <div className="flex items-center justify-between">
                                  <div className="text-[8px] text-white/80 font-medium uppercase tracking-widest flex items-center gap-1">
                                    <MapPin size={6} /> {item.city}
                                  </div>
                                  <div className="text-sm font-light text-white">{formatPrice(item.price)}</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="border-t border-gray-100 bg-white p-6">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div className="space-y-0">
                    <div className="text-[8px] font-black text-gray-300 uppercase tracking-widest leading-none">
                      Total Investment
                    </div>
                    <div className="text-2xl font-display text-dark tracking-tighter leading-none">
                      {formatPrice(totalPrice)}
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={tripItems.length === 0}
                    onClick={openWhatsApp}
                    className="flex-1 bg-whatsapp text-white py-3 px-4 rounded-xl font-black text-[9px] uppercase tracking-[0.3em] shadow-lg transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 flex items-center justify-center gap-2 group"
                  >
                    <MessageCircle size={14} strokeWidth={1.5} className="group-hover:rotate-12 transition-transform" />
                    WhatsApp Quote
                  </motion.button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-[7px] font-medium text-gray-300 italic max-w-[70%] leading-tight">
                    Pricing reflects seasonal logistics and verified availability.
                  </div>
                  <div className="text-[8px] font-black text-blue-600 uppercase tracking-widest px-2 py-0.5 bg-blue-50 rounded-full">
                    Verified
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
