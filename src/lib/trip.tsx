import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Experience, PersonaId } from "@/data/site";

export type TripItem = Experience & { addedAt: number };

type TripContextValue = {
  tripItems: TripItem[];
  addToTrip: (item: Experience) => void;
  removeFromTrip: (id: string) => void;
  clearTrip: () => void;
  persona: PersonaId | null;
  setPersona: (p: PersonaId | null) => void;
  isTripOpen: boolean;
  setIsTripOpen: (open: boolean) => void;
  totalPrice: number;
};

const TripContext = createContext<TripContextValue | null>(null);
const STORAGE_KEY = "ta_trip_builder";

export function TripProvider({ children }: { children: ReactNode }) {
  const [tripItems, setTripItems] = useState<TripItem[]>([]);
  const [persona, setPersona] = useState<PersonaId | null>("tourist");
  const [isTripOpen, setIsTripOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setTripItems(JSON.parse(raw) as TripItem[]);
    } catch (error) {
      console.error("Failed to load trip builder data", error);
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tripItems));
    } catch {
      /* ignore */
    }
  }, [tripItems]);

  const addToTrip = useCallback((item: Experience) => {
    setTripItems((prev) => {
      if (prev.find((w) => w.id === item.id)) {
        return prev;
      }
      return [...prev, { ...item, addedAt: Date.now() }];
    });
    setIsTripOpen(true);
  }, []);

  const removeFromTrip = useCallback((id: string) => {
    setTripItems((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const clearTrip = useCallback(() => setTripItems([]), []);

  const totalPrice = useMemo(() => tripItems.reduce((sum, w) => sum + w.price, 0), [tripItems]);

  const value = useMemo(
    () => ({
      tripItems,
      addToTrip,
      removeFromTrip,
      clearTrip,
      persona,
      setPersona,
      isTripOpen,
      setIsTripOpen,
      totalPrice,
    }),
    [tripItems, addToTrip, removeFromTrip, clearTrip, persona, isTripOpen, totalPrice],
  );

  return <TripContext.Provider value={value}>{children}</TripContext.Provider>;
}

export function useTrip() {
  const ctx = useContext(TripContext);
  if (!ctx) throw new Error("useTrip must be used within TripProvider");
  return ctx;
}
