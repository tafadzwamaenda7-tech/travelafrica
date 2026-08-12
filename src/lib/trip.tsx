import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { experiences, personas, type Experience, type PersonaId } from "@/data/site";

export type TripItem = Experience & { addedAt: number };

type PersistedTrip = {
  items: TripItem[];
  persona: PersonaId | null;
  travelers: number;
  travelDate: string;
  notes: string;
};

type TripLinkInput = Pick<PersistedTrip, "items" | "persona" | "travelers" | "travelDate" | "notes">;

type UndoEntry =
  | { kind: "remove"; item: TripItem; index: number }
  | { kind: "clear"; items: TripItem[] };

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
const TRIP_PARAM = "trip";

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

function toBase64Url(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): string {
  const raw = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = raw + "=".repeat((4 - (raw.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function parseTripParam(value: string): Partial<PersistedTrip> | null {
  try {
    const data = JSON.parse(fromBase64Url(value)) as {
      v?: number;
      i?: string[];
      p?: PersonaId | null;
      t?: number;
      d?: string;
      n?: string;
    };
    if (!data || data.v !== 1 || !Array.isArray(data.i)) return null;
    const items = data.i
      .map((id) => experiences.find((e) => e.id === id))
      .filter((e): e is Experience => Boolean(e))
      .map((e, i) => ({ ...e, addedAt: i }));
    const persona = data.p && personas.some((pp) => pp.id === data.p) ? data.p : null;
    return {
      items,
      persona,
      travelers: typeof data.t === "number" && data.t >= 1 ? Math.min(24, Math.round(data.t)) : 2,
      travelDate: typeof data.d === "string" ? data.d : "",
      notes: typeof data.n === "string" ? data.n : "",
    };
  } catch {
    return null;
  }
}

export function buildTripLink(data: TripLinkInput): string {
  if (typeof window === "undefined" || data.items.length === 0) return "";
  const payload = { v: 1, i: data.items.map((x) => x.id), p: data.persona, t: data.travelers, d: data.travelDate, n: data.notes };
  return `${window.location.origin}/build-your-trip?${TRIP_PARAM}=${toBase64Url(JSON.stringify(payload))}`;
}

function readTripParam(): string | null {
  if (typeof window === "undefined") return null;
  return new URLSearchParams(window.location.search).get(TRIP_PARAM);
}

const INITIAL_TRIP_PARAM = readTripParam();

export function TripProvider({ children }: { children: ReactNode }) {
  const [tripItems, setTripItems] = useState<TripItem[]>([]);
  const [persona, setPersona] = useState<PersonaId | null>(DEFAULT_PERSONA);
  const [travelers, setTravelers] = useState(2);
  const [travelDate, setTravelDate] = useState("");
  const [notes, setNotes] = useState("");
  const [isTripOpen, setIsTripOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const undoStack = useRef<UndoEntry[]>([]);
  const undoToastId = useRef<string | number | null>(null);

  useEffect(() => {
    const stored = parseStored(window.localStorage.getItem(STORAGE_KEY));
    let items = stored.items;
    let p = stored.persona;
    let t = stored.travelers;
    let d = stored.travelDate;
    let n = stored.notes;
    if (INITIAL_TRIP_PARAM) {
      const fromLink = parseTripParam(INITIAL_TRIP_PARAM);
      if (fromLink) {
        items = fromLink.items ?? items;
        p = fromLink.persona ?? p;
        t = fromLink.travelers ?? t;
        d = fromLink.travelDate ?? d;
        n = fromLink.notes ?? n;
      }
    }
    setTripItems(items);
    setPersona(p);
    setTravelers(t);
    setTravelDate(d);
    setNotes(n);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (new URLSearchParams(window.location.search).has(TRIP_PARAM)) {
      window.history.replaceState(null, "", window.location.pathname);
    }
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

  const undoLast = useCallback(() => {
    const entry = undoStack.current.pop();
    if (!entry) return;
    setTripItems((prev) => {
      if (entry.kind === "remove") {
        const next = [...prev];
        next.splice(Math.min(entry.index, next.length), 0, entry.item);
        return next;
      }
      return entry.items;
    });
    if (undoToastId.current !== null) {
      toast.dismiss(undoToastId.current);
      undoToastId.current = null;
    }
  }, []);

  const pushUndo = useCallback(
    (entry: UndoEntry, message: string) => {
      undoStack.current = [...undoStack.current.slice(-7), entry];
      if (undoToastId.current !== null) toast.dismiss(undoToastId.current);
      undoToastId.current = toast(message, {
        action: { label: "Undo", onClick: () => undoLast() },
        duration: 6000,
      });
    },
    [undoLast],
  );

  const addToTrip = useCallback(
    (item: Experience, options?: { openDrawer?: boolean }) => {
      const exists = tripItems.some((w) => w.id === item.id);
      if (!exists) {
        setTripItems((prev) => [...prev, { ...item, addedAt: Date.now() }]);
      }
      if (options?.openDrawer === false) {
        if (!exists) toast(`Added ${item.title} to your trip`, { duration: 3000 });
      } else {
        setIsTripOpen(true);
      }
    },
    [tripItems],
  );

  const removeFromTrip = useCallback(
    (id: string) => {
      const index = tripItems.findIndex((w) => w.id === id);
      const item = index >= 0 ? tripItems[index] : undefined;
      if (item) {
        pushUndo({ kind: "remove", item, index }, `Removed ${item.title}`);
      }
      setTripItems((prev) => prev.filter((w) => w.id !== id));
    },
    [tripItems, pushUndo],
  );

  const clearTrip = useCallback(() => {
    if (tripItems.length === 0) return;
    pushUndo({ kind: "clear", items: tripItems }, "Trip cleared");
    setTripItems([]);
  }, [tripItems, pushUndo]);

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
