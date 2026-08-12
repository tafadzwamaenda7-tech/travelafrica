import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Experience, PersonaId } from "@/data/site";

export type TripItem = Experience & { addedAt: number };

type PersistedTrip = {
  items: TripItem[];
  persona: PersonaId | null;
  travelers: number;
  travelDate: string;
  notes: string;
};

type TripContextValue = {
  tripItems: TripItem[];
  addToTrip: (item: Experience, options?: { openDrawer?: boolean }) => void;
  removeFromTrip: (id: string) => void;
  clearTrip: () => void;
  reorderTrip: (fromIndex: number, toIndex: number) => void;
  persona: PersonaId | null;
  setPersona: (p: PersonaId | null) => void;
  travelers: number;
  setTravelers: (n: number) => void;
  travelDate: string;
  setTravelDate: (d: string) => void;
  notes: string;
  setNotes: (n: string) => void;
  isTripOpen: boolean;
  setIsTripOpen: (open: boolean) => void;
  totalPrice: number;
};

const TripContext = createContext<TripContextValue | null>(null);
const STORAGE_KEY = "ta_trip_builder";

const DEFAULT_PERSONA: PersonaId | null = "tourist";

function parseStored(raw: string | null): Pick<PersistedTrip, "items" | "persona" | "travelers" | "travelDate" | "notes"> {
  if (!raw) return { items: [], persona: DEFAULT_PERSONA, travelers: 2, travelDate: "", notes: "" };
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return { items: parsed as TripItem[], persona: DEFAULT_PERSONA, travelers: 2, travelDate: "", notes: "" };
    }
    if (parsed && typeof parsed === "object" && Array.isArray((parsed as PersistedTrip).items)) {
      const t = parsed as PersistedTrip;
      return {
        items: t.items,
        persona: t.persona ?? DEFAULT_PERSONA,
        travelers: typeof t.travelers === "number" && t.travelers >= 1 ? t.travelers : 2,
        travelDate: typeof t.travelDate === "string" ? t.travelDate : "",
        notes: typeof t.notes === "string" ? t.notes : "",
      };
    }
  } catch (error) {
    console.error("Failed to load trip builder data", error);
  }
  return { items: [], persona: DEFAULT_PERSONA, travelers: 2, travelDate: "", notes: "" };
}

export function TripProvider({ children }: { children: ReactNode }) {
  const [tripItems, setTripItems] = useState<TripItem[]>([]);
  const [persona, setPersona] = useState<PersonaId | null>(DEFAULT_PERSONA);
  const [travelers, setTravelers] = useState(2);
  const [travelDate, setTravelDate] = useState("");
  const [notes, setNotes] = useState("");
  const [isTripOpen, setIsTripOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = parseStored(window.localStorage.getItem(STORAGE_KEY));
    setTripItems(stored.items);
    setPersona(stored.persona);
    setTravelers(stored.travelers);
    setTravelDate(stored.travelDate);
    setNotes(stored.notes);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const payload: PersistedTrip = { items: tripItems, persona, travelers, travelDate, notes };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      /* ignore */
    }
  }, [tripItems, persona, travelers, travelDate, notes, hydrated]);

  const addToTrip = useCallback((item: Experience, options?: { openDrawer?: boolean }) => {
    setTripItems((prev) => {
      if (prev.find((w) => w.id === item.id)) {
        return prev;
      }
      return [...prev, { ...item, addedAt: Date.now() }];
    });
    if (options?.openDrawer !== false) {
      setIsTripOpen(true);
    }
  }, []);

  const removeFromTrip = useCallback((id: string) => {
    setTripItems((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const clearTrip = useCallback(() => setTripItems([]), []);

  const reorderTrip = useCallback((fromIndex: number, toIndex: number) => {
    setTripItems((prev) => {
      if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= prev.length || toIndex >= prev.length) {
        return prev;
      }
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved as TripItem);
      return next;
    });
  }, []);

  const clampTravelers = useCallback((n: number) => {
    setTravelers(Math.min(24, Math.max(1, Math.round(n) || 1)));
  }, []);

  const totalPrice = useMemo(() => tripItems.reduce((sum, w) => sum + w.price, 0), [tripItems]);

  const value = useMemo(
    () => ({
      tripItems,
      addToTrip,
      removeFromTrip,
      clearTrip,
      reorderTrip,
      persona,
      setPersona,
      travelers,
      setTravelers: clampTravelers,
      travelDate,
      setTravelDate,
      notes,
      setNotes,
      isTripOpen,
      setIsTripOpen,
      totalPrice,
    }),
    [
      tripItems,
      addToTrip,
      removeFromTrip,
      clearTrip,
      reorderTrip,
      persona,
      travelers,
      clampTravelers,
      travelDate,
      notes,
      isTripOpen,
      totalPrice,
    ],
  );

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}

export function useTrip() {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error("useTrip must be used within TripProvider");
  return ctx;
}
