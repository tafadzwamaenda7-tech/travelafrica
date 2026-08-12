import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const RATES = { USD: 1, ZWL: 13500 } as const;
const SYMBOLS = { USD: "$", ZWL: "ZW$" } as const;
const STORAGE_KEY = "ta_currency";

export type CurrencyCode = keyof typeof RATES;

type CurrencyContextValue = {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  convertPrice: (usd: number) => { amount: number; symbol: string; code: CurrencyCode };
  formatPrice: (usd: number) => string;
};

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<CurrencyCode>(() => {
    if (typeof window === "undefined") return "USD";
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "ZWL" || saved === "USD" ? saved : "USD";
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, currency);
  }, [currency]);

  const convertPrice = (usd: number) => {
    const amount = Math.round(usd * RATES[currency]);
    return { amount, symbol: SYMBOLS[currency], code: currency };
  };

  const formatPrice = (usd: number) => {
    const { amount, symbol } = convertPrice(usd);
    if (currency === "ZWL" && amount >= 1_000_000) {
      return `${symbol}${(amount / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
    }
    if (currency === "ZWL" && amount >= 1_000) {
      return `${symbol}${Math.round(amount / 1_000)}K`;
    }
    return `${symbol}${amount.toLocaleString()}`;
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, convertPrice, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within a CurrencyProvider");
  return ctx;
}