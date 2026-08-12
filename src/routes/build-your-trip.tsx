import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowUp,
  BadgeCheck,
  Briefcase,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  Flag,
  Globe,
  GraduationCap,
  Heart,
  MapPin,
  MessageCircle,
  Minus,
  Plane,
  Plus,
  Search,
  ShieldCheck,
  Star,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { SmartImage } from "@/components/site/SmartImage";
import { activities, countries, experiences, img, personas, type PersonaId } from "@/data/site";
import { buildTripLink, useTrip } from "@/lib/trip";
import { useCurrency } from "@/lib/currency";
import { WHATSAPP_NUMBER } from "@/lib/site";

export const Route = createFileRoute("/build-your-trip")({
  head: () => ({
    meta: [
      { title: "Build Your Own Journey | Travel Africa Agency" },
      {
        name: "description",
        content:
          "Design your own Southern Africa safari. Choose your travel style, mix and match experiences across Zimbabwe, Zambia and Botswana, then send your itinerary for a custom quote.",
      },
      { name: "robots", content: "index, follow" },
    ],
  }),
  component: BuildYourTrip,
});

const PERSONA_ICONS: Record<PersonaId, typeof Globe> = {
  tourist: Globe,
  local: MapPin,
  diaspora: Plane,
  school: GraduationCap,
  wedding: Heart,
  business: Briefcase,
};

const STEPS = [
  { label: "Travel Style", icon: Compass },
  { label: "Add Experiences", icon: MapPin },
  { label: "Details & Quote", icon: CalendarDays },
] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

function ProgressSteps({
  step,
  canVisit,
  onVisit,
}: {
  step: number;
  canVisit: (n: number) => boolean;
  onVisit: (n: number) => void;
}) {
  return (
    <>
      <div className="lg:hidden">
        <div className="flex items-center justify-between text-xs font-semibold">
          <span className="text-slate-500">
            Step {step} of {STEPS.length}
          </span>
          <span className="text-blue-deep">{STEPS[step - 1]?.label}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
          <motion.div
            className="h-full rounded-full bg-blue-deep"
            initial={false}
            animate={{ width: `${(step / STEPS.length) * 100}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
        <div className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1">
          {STEPS.map((s, i) => {
            const n = i + 1;
            const state = n === step ? "active" : canVisit(n) ? "done" : "todo";
            return (
              <button
                key={s.label}
                type="button"
                onClick={() => onVisit(n)}
                disabled={!canVisit(n)}
                aria-current={n === step ? "step" : undefined}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                  state === "active"
                    ? "bg-blue-deep text-white"
                    : state === "done"
                      ? "bg-blue-bg text-blue-deep"
                      : "bg-slate-100 text-slate-400"
                }`}
              >
                {state === "done" ? <Check size={11} /> : <span>{n}</span>}
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="hidden lg:block">
        <ol className="flex items-center gap-3">
          {STEPS.map((s, i) => {
            const n = i + 1;
            const done = canVisit(n);
            const active = step === n;
            return (
              <li key={s.label} className="flex flex-1 items-center gap-3">
                <button
                  type="button"
                  onClick={() => onVisit(n)}
                  disabled={!done}
                  aria-current={active ? "step" : undefined}
                  className={`flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 transition-colors duration-200 ${
                    active ? "bg-blue-bg ring-1 ring-blue-deep/20" : done ? "hover:bg-slate-100" : ""
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                      active
                        ? "bg-blue-deep text-white"
                        : done
                          ? "bg-emerald-500 text-white"
                          : "bg-slate-100 text-slate-400"
                    }`}
                  >
                    {done ? <Check size={14} /> : n}
                  </span>
                  <span
                    className={`text-sm font-semibold ${
                      active ? "text-blue-deep" : done ? "text-slate-700" : "text-slate-400"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>
                {n < STEPS.length && (
                  <span className={`h-px flex-1 ${done ? "bg-emerald-300" : "bg-slate-200"}`} />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </>
  );
}

function ActionBar({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/80 bg-white/95 shadow-[0_-8px_24px_rgba(15,23,42,0.06)] backdrop-blur-md">
      <div className="section flex items-center justify-between gap-3 py-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))]">
        {children}
      </div>
    </div>
  );
}

function ItineraryItems() {
  const { tripItems, removeFromTrip, reorderTrip } = useTrip();
  const { formatPrice } = useCurrency();

  if (tripItems.length === 0) {
    return (
      <div className="py-10 text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-bg text-blue-deep">
          <Compass size={20} />
        </span>
        <p className="mt-4 text-sm text-slate-500">
          Your itinerary is empty. Add experiences from the list to start building.
        </p>
      </div>
    );
  }

  return (
    <ol className="space-y-2.5">
      <AnimatePresence initial={false}>
        {tripItems.map((item, index) => (
          <motion.li
            key={item.id}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 24 }}
            className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-2.5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-deep font-display text-xs font-bold text-white">
              {index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <h4 className="truncate text-xs font-semibold text-slate-900">{item.title}</h4>
              <div className="mt-0.5 text-xs font-semibold text-blue-deep">{formatPrice(item.price)}</div>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                onClick={() => reorderTrip(index, index - 1)}
                disabled={index === 0}
                className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white hover:text-blue-deep disabled:cursor-not-allowed disabled:opacity-30"
                aria-label={`Move ${item.title} up`}
              >
                <ArrowUp size={14} />
              </button>
              <button
                onClick={() => reorderTrip(index, index + 1)}
                disabled={index === tripItems.length - 1}
                className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-white hover:text-blue-deep disabled:cursor-not-allowed disabled:opacity-30"
                aria-label={`Move ${item.title} down`}
              >
                <ArrowDown size={14} />
              </button>
              <button
                onClick={() => removeFromTrip(item.id)}
                className="flex h-8 w-8 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
                aria-label={`Remove ${item.title}`}
              >
                <X size={15} />
              </button>
            </div>
          </motion.li>
        ))}
      </AnimatePresence>
    </ol>
  );
}

function BuildYourTrip() {
  const {
    tripItems,
    addToTrip,
    removeFromTrip,
    clearTrip,
    persona,
    setPersona,
    travelers,
    setTravelers,
    travelDate,
    setTravelDate,
    notes,
    setNotes,
    totalPrice,
  } = useTrip();
  const { formatPrice } = useCurrency();

  const [step, setStep] = useState(1);
  const [query, setQuery] = useState("");
  const [activity, setActivity] = useState("all");
  const [country, setCountry] = useState("all");
  const [addedId, setAddedId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const today = new Date().toISOString().split("T")[0];
  const personaLabel = personas.find((p) => p.id === persona)?.label ?? "General";
  const personaDescription = personas.find((p) => p.id === persona)?.description ?? "";

  const inTrip = (id: string) => tripItems.some((t) => t.id === id);
  const canVisit = (n: number) => n < step;
  const goTo = (n: number) => canVisit(n) && setStep(n);
  const canContinue = tripItems.length > 0;

  useEffect(() => {
    document.body.style.overflow = sheetOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sheetOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSheetOpen(false);
        setConfirmClear(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const quickAdd = (item: (typeof experiences)[number]) => {
    addToTrip(item, { openDrawer: false });
    setAddedId(item.id);
    window.setTimeout(() => setAddedId(null), 1200);
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = experiences.filter((e) => {
      const countryOk =
        country === "all" || e.country === country || (e.countries?.includes(country) ?? false);
      const activityOk = activity === "all" || e.category === activity;
      const textOk =
        q === "" ||
        e.title.toLowerCase().includes(q) ||
        (e.tags ?? []).some((t) => t.toLowerCase().includes(q)) ||
        (e.destination ?? "").toLowerCase().includes(q) ||
        (e.city ?? "").toLowerCase().includes(q);
      return countryOk && activityOk && textOk;
    });
    return [...filtered].sort((a, b) => {
      const aRec = persona ? a.personaAvailability.includes(persona) : false;
      const bRec = persona ? b.personaAvailability.includes(persona) : false;
      if (aRec !== bRec) return Number(bRec) - Number(aRec);
      if (a.kind === "package" && b.kind !== "package") return -1;
      if (b.kind === "package" && a.kind !== "package") return 1;
      return b.rating - a.rating;
    });
  }, [query, activity, country, persona]);

  const buildMessage = () => {
    const lines: string[] = [];
    lines.push("Hello Travel Africa Agency! I'd like a quote for a custom itinerary.");
    lines.push("");
    lines.push(`Travel style: ${personaLabel}${personaDescription ? ` (${personaDescription})` : ""}`);
    lines.push(`Travelers: ${travelers}`);
    lines.push(`Preferred travel date: ${travelDate || "Flexible"}`);
    lines.push(`Activities selected: ${tripItems.length}`);
    lines.push("");
    lines.push("My itinerary:");
    tripItems.forEach((item, i) => {
      const label = item.countries?.length
        ? item.countries.map((c) => countries.find((x) => x.id === c)?.code ?? c.toUpperCase()).join(", ")
        : `${item.city}, ${item.countryCode}`;
      lines.push(`${i + 1}. ${item.title} - ${label} - ${formatPrice(item.price)}`);
    });
    lines.push("");
    lines.push(`Estimated total: ${formatPrice(totalPrice)}`);
    if (notes.trim()) {
      lines.push("");
      lines.push("Additional notes:");
      lines.push(notes.trim());
    }
    lines.push("");
    lines.push("Please confirm availability and send me a final quote.");
    return lines.join("\n");
  };

  const sendWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`, "_blank");
  };

  const handleClear = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      window.setTimeout(() => setConfirmClear(false), 3000);
      return;
    }
    clearTrip();
    setConfirmClear(false);
  };

  const copyTripLink = async () => {
    const url = buildTripLink({ items: tripItems, persona, travelers, travelDate, notes });
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      toast("Trip link copied", {
        description: "Share it and your itinerary loads instantly for anyone who opens it.",
        duration: 3500,
      });
    } catch {
      window.prompt("Copy your trip link:", url);
    }
  };

  const onStepTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onStepTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 56) return;
    if (dx < 0 && step < STEPS.length) {
      if (step === 2 && !canContinue) return;
      setStep(step + 1);
    } else if (dx > 0 && step > 1) {
      setStep(step - 1);
    }
  };

  const StepHeader = ({ title, lead }: { title: string; lead: string }) => (
    <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ duration: 0.5 }}>
      <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">{lead}</p>
    </motion.div>
  );

  return (
    <div className="min-h-[80vh] bg-slate-50">
      <section className="border-b border-slate-200/80 bg-white">
        <div className="section pt-8 pb-10 md:pt-12 md:pb-14">
          <Link
            to="/explorer"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-all duration-300 hover:border-blue-deep/30 hover:text-blue-deep"
          >
            <ChevronLeft size={16} className="transition-transform group-hover:-translate-x-0.5" />
            Back to Explorer
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="eyebrow text-blue-deep">Trip Builder</span>
              <h1 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
                Build Your Own Journey
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base md:text-lg">
                A guided, three-step way to design your Southern Africa adventure. Your work is saved
                automatically, so you can finish anytime.
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm">
                <li className="flex items-center gap-2">
                  <BadgeCheck size={15} className="shrink-0 text-emerald-500" />
                  Saved automatically
                </li>
                <li className="flex items-center gap-2">
                  <ShieldCheck size={15} className="shrink-0 text-blue-deep" />
                  Reviewed by local experts
                </li>
                <li className="flex items-center gap-2">
                  <Users size={15} className="shrink-0 text-blue-deep" />
                  No obligation to book
                </li>
              </ul>
            </div>
            <div className="relative lg:col-span-5">
              <div className="overflow-hidden rounded-3xl shadow-lg shadow-slate-900/5 ring-1 ring-slate-200/60">
                <SmartImage
                  src={img("/Sunset Cruise Victoria Falls.jpg")}
                  alt="A sunset cruise on the Zambezi River"
                  className="h-52 w-full sm:h-64 lg:h-80"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="absolute -bottom-3 left-5 rounded-full bg-white px-4 py-2 shadow-lg ring-1 ring-slate-100">
                <p className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <MapPin size={13} className="text-blue-deep" />
                  3 countries, one journey
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="section pb-40 pt-6 lg:pb-36">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
          <ProgressSteps step={step} canVisit={canVisit} onVisit={goTo} />
        </div>

        <div onTouchStart={onStepTouchStart} onTouchEnd={onStepTouchEnd}>
          <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.section
              key="step-1"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="mt-8">
                <StepHeader
                  title="How are you traveling?"
                  lead="We tailor recommendations and resident pricing to your traveler type. You can change this at any time."
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {personas.map((p, i) => {
                  const Icon = PERSONA_ICONS[p.id];
                  const selected = persona === p.id;
                  return (
                    <motion.button
                      key={p.id}
                      initial="hidden"
                      animate="show"
                      variants={fadeUp}
                      transition={{ delay: i * 0.05, duration: 0.4 }}
                      onClick={() => setPersona(p.id)}
                      aria-pressed={selected}
                      className={`group relative flex flex-col items-start rounded-2xl border p-5 text-left transition-all duration-300 sm:p-6 ${
                        selected
                          ? "border-blue-deep bg-white shadow-xl shadow-blue-deep/10 ring-2 ring-blue-deep"
                          : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-blue-deep/40 hover:shadow-lg"
                      }`}
                    >
                      <span
                        className={`flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300 ${
                          selected ? "bg-blue-deep text-white" : "bg-blue-bg text-blue-deep group-hover:bg-blue-deep/10"
                        }`}
                      >
                        <Icon size={22} />
                      </span>
                      <span className="mt-4 font-display text-base font-bold text-slate-900">{p.label}</span>
                      <span className="mt-1 text-sm text-slate-500">{p.description}</span>
                      {selected && (
                        <motion.span
                          layoutId="persona-check"
                          className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-blue-deep text-white"
                        >
                          <Check size={13} />
                        </motion.span>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center gap-2 rounded-2xl border border-blue-deep/15 bg-blue-bg px-4 py-3 text-xs leading-relaxed text-slate-600">
                <ShieldCheck size={15} className="shrink-0 text-blue-deep" />
                Resident pricing is applied automatically for Zimbabwean and regional travelers.
              </div>

              <ActionBar>
                <Link
                  to="/explorer"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
                >
                  <ChevronLeft size={16} />
                  Browse instead
                </Link>
                <button onClick={() => setStep(2)} className="btn-primary">
                  Continue to Experiences
                  <ChevronRight size={16} />
                </button>
              </ActionBar>
            </motion.section>
          )}

          {step === 2 && (
            <motion.section
              key="step-2"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="mt-8">
                <StepHeader
                  title="Add experiences to your itinerary"
                  lead={`We prioritized picks recommended for ${personaLabel} travelers. Add as many as you like, then reorder them into your ideal day-by-day flow.`}
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="relative">
                      <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search destinations, activities, or tags..."
                        className="field !pl-11"
                        aria-label="Search experiences"
                      />
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Country</span>
                      <button
                        onClick={() => setCountry("all")}
                        className={`chip ${country === "all" ? "bg-blue-deep text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                      >
                        All
                      </button>
                      {countries.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => setCountry(country === c.id ? "all" : c.id)}
                          className={`chip ${country === c.id ? "bg-blue-deep text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                        >
                          {c.name}
                        </button>
                      ))}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">Activity</span>
                      <button
                        onClick={() => setActivity("all")}
                        className={`chip ${activity === "all" ? "bg-blue-deep text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                      >
                        All
                      </button>
                      {activities.map((a) => (
                        <button
                          key={a.id}
                          onClick={() => setActivity(activity === a.id ? "all" : a.id)}
                          className={`chip ${activity === a.id ? "bg-blue-deep text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
                        >
                          {a.name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {results.length === 0 ? (
                    <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                      <Search size={28} className="mx-auto text-slate-300" />
                      <h3 className="mt-4 font-display text-lg font-bold text-slate-900">No experiences found</h3>
                      <p className="mt-1 text-sm text-slate-500">Try a different search or clear your filters.</p>
                    </div>
                  ) : (
                    <ul className="mt-6 space-y-3">
                      <AnimatePresence initial={false}>
                        {results.map((item, i) => {
                          const added = inTrip(item.id);
                          const recommended = persona ? item.personaAvailability.includes(persona) : false;
                          const codes = item.countries?.length
                            ? item.countries.map((c) => countries.find((x) => x.id === c)?.code ?? c.toUpperCase()).join(" · ")
                            : null;
                          return (
                            <motion.li
                              key={item.id}
                              layout
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ delay: Math.min(i * 0.02, 0.2), duration: 0.3 }}
                              className={`flex gap-3 rounded-2xl border bg-white p-3 shadow-sm transition-all duration-300 ${
                                added ? "border-emerald-300 ring-1 ring-emerald-200" : "border-slate-200 hover:border-blue-deep/30 hover:shadow-md"
                              }`}
                            >
                              <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                                <img
                                  src={item.image}
                                  alt=""
                                  loading="lazy"
                                  className="h-full w-full object-cover"
                                />
                                {item.kind === "package" && (
                                  <span className="absolute left-1.5 top-1.5 rounded-full bg-blue-deep/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                                    Package
                                  </span>
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <h3 className="min-w-0 flex-1 truncate font-display text-sm font-bold text-slate-900">
                                    {item.title}
                                  </h3>
                                  {recommended && persona && (
                                    <span className="chip bg-blue-bg text-blue-deep">
                                      <Star size={10} className="fill-amber-400 text-amber-400" />
                                      Recommended
                                    </span>
                                  )}
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                                  <span className="flex items-center gap-1">
                                    <MapPin size={11} />
                                    {codes ?? `${item.city}, ${item.countryCode}`}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Clock size={11} />
                                    {item.duration}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Star size={11} className="fill-amber-400 text-amber-400" />
                                    {item.rating}
                                  </span>
                                </div>
                                <div className="mt-1.5 text-sm font-semibold text-blue-deep">{formatPrice(item.price)}</div>
                              </div>
                              <button
                                onClick={() => (added ? removeFromTrip(item.id) : quickAdd(item))}
                                className={`mt-auto inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                                  addedId === item.id
                                    ? "bg-emerald-500 text-white"
                                    : added
                                      ? "bg-slate-100 text-slate-500 hover:bg-red-50 hover:text-red-500"
                                      : "bg-blue-deep text-white shadow-md hover:bg-blue-ocean"
                                }`}
                                aria-label={added ? `Remove ${item.title}` : `Add ${item.title}`}
                              >
                                {addedId === item.id ? <Check size={16} /> : added ? <X size={16} /> : <Plus size={16} />}
                              </button>
                            </motion.li>
                          );
                        })}
                      </AnimatePresence>
                    </ul>
                  )}
                </div>

                <aside className="hidden lg:col-span-4 lg:block">
                  <div className="lg:sticky lg:top-24">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
                      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                        <div>
                          <h3 className="font-display text-base font-bold text-slate-900">Your Itinerary</h3>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {tripItems.length} of unlimited activities
                          </p>
                        </div>
                        {tripItems.length > 0 && (
                          <button
                            onClick={handleClear}
                            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                              confirmClear
                                ? "bg-red-500 text-white"
                                : "text-slate-500 hover:bg-red-50 hover:text-red-500"
                            }`}
                          >
                            <Trash2 size={13} />
                            {confirmClear ? "Confirm clear" : "Clear all"}
                          </button>
                        )}
                      </div>
                      <div className="max-h-[380px] overflow-y-auto p-4">
                        <ItineraryItems />
                      </div>
                      <div className="border-t border-slate-100 px-5 py-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-500">Estimated total</span>
                          <span className="font-display text-xl font-extrabold tracking-tight text-slate-900">
                            {formatPrice(totalPrice)}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                          Per-person pricing, subject to final confirmation and group size.
                        </p>
                        <button
                          onClick={() => setStep(3)}
                          disabled={!canContinue}
                          className={`btn-primary mt-3 w-full ${!canContinue ? "cursor-not-allowed opacity-40" : ""}`}
                        >
                          Review &amp; Get Quote
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>

              <ActionBar>
                <button
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
                >
                  <ChevronLeft size={16} />
                  Back
                </button>
                <div className="ml-auto flex items-center gap-3">
                  <div className="hidden text-right lg:block">
                    <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">In itinerary</p>
                    <p className="text-sm font-bold text-slate-900">
                      {tripItems.length} {tripItems.length === 1 ? "activity" : "activities"} ·{" "}
                      {formatPrice(totalPrice)}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setConfirmClear(false);
                      setSheetOpen(true);
                    }}
                    className="btn-secondary lg:hidden"
                    aria-label="Open your itinerary"
                  >
                    <MapPin size={15} />
                    Itinerary
                    {tripItems.length > 0 && (
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-deep px-1.5 text-[10px] font-bold text-white">
                        {tripItems.length}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!canContinue}
                    className={`btn-primary hidden lg:inline-flex ${!canContinue ? "cursor-not-allowed opacity-40" : ""}`}
                  >
                    Review &amp; Get Quote
                    <ChevronRight size={16} />
                  </button>
                </div>
              </ActionBar>
            </motion.section>
          )}

          {step === 3 && (
            <motion.section
              key="step-3"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <div className="mt-8">
                <StepHeader
                  title="Add details & request your quote"
                  lead="Tell us about your party and preferences. This goes straight to our team on WhatsApp for a fast, tailored quote."
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="space-y-6 lg:col-span-7">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <h3 className="font-display text-base font-bold text-slate-900">Travel details</h3>

                    <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="travelers" className="mb-2 block text-sm font-medium text-slate-700">
                          Number of travelers
                        </label>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setTravelers(travelers - 1)}
                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-blue-deep hover:text-blue-deep"
                            aria-label="Decrease travelers"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-10 text-center font-display text-xl font-extrabold text-slate-900">
                            {travelers}
                          </span>
                          <button
                            onClick={() => setTravelers(travelers + 1)}
                            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition-colors hover:border-blue-deep hover:text-blue-deep"
                            aria-label="Increase travelers"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="travel-date" className="mb-2 block text-sm font-medium text-slate-700">
                          Preferred travel date
                        </label>
                        <input
                          id="travel-date"
                          type="date"
                          min={today}
                          value={travelDate}
                          onChange={(e) => setTravelDate(e.target.value)}
                          className="field"
                        />
                        <p className="mt-1.5 text-xs text-slate-500">Leave empty if your dates are flexible.</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <h3 className="font-display text-base font-bold text-slate-900">Additional notes</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Accommodation style, dietary needs, special occasions, or anything we should know.
                    </p>
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      rows={5}
                      placeholder="e.g. Two nights in Hwange, vegetarian meals, celebrating an anniversary..."
                      className="field mt-4 resize-none"
                    />
                  </div>

                  <div className="rounded-2xl border border-blue-deep/20 bg-blue-bg p-5">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-deep text-white">
                        <ShieldCheck size={16} />
                      </span>
                      <div className="text-sm leading-relaxed text-slate-700">
                        <p className="font-semibold text-slate-900">Why send your itinerary?</p>
                        <p className="mt-1">
                          Our local team reviews every request personally and replies on WhatsApp with
                          availability, group discounts and a firm quote. No payment is taken until you
                          confirm.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <aside className="lg:col-span-5">
                  <div className="lg:sticky lg:top-24">
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-900/5">
                      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                        <h3 className="font-display text-base font-bold text-slate-900">Itinerary summary</h3>
                        <span className="rounded-full bg-blue-bg px-2.5 py-1 text-xs font-semibold text-blue-deep">
                          {tripItems.length} {tripItems.length === 1 ? "stop" : "stops"}
                        </span>
                      </div>
                      <ul className="max-h-[300px] space-y-3 overflow-y-auto px-5 py-4">
                        {tripItems.map((item, i) => {
                          const label = item.countries?.length
                            ? item.countries.map((c) => countries.find((x) => x.id === c)?.code ?? c.toUpperCase()).join(" · ")
                            : `${item.city}, ${item.countryCode}`;
                          return (
                            <li key={item.id} className="flex items-center gap-3">
                              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-bg text-xs font-bold text-blue-deep">
                                {i + 1}
                              </span>
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-semibold text-slate-900">{item.title}</p>
                                <p className="flex items-center gap-1 text-xs text-slate-500">
                                  <Flag size={10} />
                                  {label}
                                </p>
                              </div>
                              <span className="text-sm font-semibold text-slate-700">{formatPrice(item.price)}</span>
                            </li>
                          );
                        })}
                      </ul>
                      <div className="border-t border-slate-100 bg-slate-50 px-5 py-4">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-500">Per-person total</span>
                          <span className="font-display text-xl font-extrabold text-slate-900">
                            {formatPrice(totalPrice)}
                          </span>
                        </div>
                        <div className="mt-2 space-y-1 text-xs text-slate-500">
                          <p className="flex items-center justify-between">
                            <span>Est. for {travelers} {travelers === 1 ? "traveler" : "travelers"}</span>
                            <span className="font-semibold text-blue-deep">{formatPrice(totalPrice * travelers)}</span>
                          </p>
                          <p className="flex items-center justify-between">
                            <span>Travel style</span>
                            <span className="font-semibold text-slate-700">{personaLabel}</span>
                          </p>
                          <p className="flex items-center justify-between">
                            <span>Travel date</span>
                            <span className="font-semibold text-slate-700">{travelDate || "Flexible"}</span>
                          </p>
                        </div>
                        <p className="mt-2 text-[10px] leading-relaxed text-slate-400">
                          Per-person estimate. Your final quote is confirmed by our team based on availability and group size.
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-500">
                      <BadgeCheck size={15} className="shrink-0 text-emerald-500" />
                      Saved automatically · No payment until you confirm.
                    </div>

                    <button onClick={copyTripLink} className="btn-secondary mt-3 w-full !py-3 text-xs">
                      <Copy size={14} />
                      Copy trip link
                    </button>
                  </div>
                </aside>
              </div>

              <ActionBar>
                <button
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
                >
                  <ChevronLeft size={16} />
                  <span className="hidden sm:inline">Back</span>
                </button>
                <div className="ml-auto flex items-center gap-2.5">
                  <button
                    onClick={() => setStep(2)}
                    className="btn-secondary hidden sm:inline-flex"
                  >
                    Edit itinerary
                  </button>
                  <button onClick={sendWhatsApp} className="btn-whatsapp">
                    <MessageCircle size={16} />
                    <span className="hidden sm:inline">Send Itinerary on WhatsApp</span>
                    <span className="sm:hidden">Send on WhatsApp</span>
                  </button>
                </div>
              </ActionBar>
            </motion.section>
          )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {sheetOpen && (
          <>
            <motion.div
              key="sheet-backdrop"
              className="fixed inset-0 z-50 bg-slate-950/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSheetOpen(false);
                setConfirmClear(false);
              }}
            />
            <motion.div
              key="sheet-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Your itinerary"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85vh] flex-col rounded-t-3xl bg-white shadow-2xl"
            >
              <div className="mx-auto mt-3 h-1 w-10 shrink-0 rounded-full bg-slate-200" />
              <div className="flex shrink-0 items-center justify-between px-5 pb-2 pt-3">
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">Your Itinerary</h3>
                  <p className="text-xs text-slate-500">
                    {tripItems.length} {tripItems.length === 1 ? "activity" : "activities"} selected
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {tripItems.length > 0 && (
                    <button
                      onClick={handleClear}
                      className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                        confirmClear
                          ? "bg-red-500 text-white"
                          : "text-slate-500 hover:bg-red-50 hover:text-red-500"
                      }`}
                    >
                      <Trash2 size={13} />
                      {confirmClear ? "Confirm clear" : "Clear all"}
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setSheetOpen(false);
                      setConfirmClear(false);
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                    aria-label="Close itinerary"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto px-5 py-3">
                <ItineraryItems />
              </div>
              <div className="shrink-0 border-t border-slate-100 px-5 py-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Estimated total</span>
                  <span className="font-display text-xl font-extrabold text-slate-900">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  Per-person pricing, subject to final confirmation and group size.
                </p>
                <button
                  onClick={() => {
                    setSheetOpen(false);
                    setStep(3);
                  }}
                  disabled={!canContinue}
                  className={`btn-primary mt-3 w-full !py-3.5 ${!canContinue ? "cursor-not-allowed opacity-40" : ""}`}
                >
                  Review &amp; Get Quote
                  <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
