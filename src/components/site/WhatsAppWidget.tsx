import { MessageCircle, X } from "lucide-react";
import { useState } from "react";

import { waLink } from "@/lib/site";

const quickMessages = [
  "I'd like a quote for a safari",
  "Help me plan a Victoria Falls trip",
  "Do you arrange airport transfers?",
  "Tell me about Book & Pen",
];

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[19rem] overflow-hidden rounded-2xl border border-border bg-card shadow-lift">
          <div className="bg-brand px-5 py-4 text-brand-foreground">
            <p className="font-display text-base font-bold">Chat with Travel Africa</p>
            <p className="mt-0.5 text-xs opacity-90">Typically replies within 5 minutes</p>
          </div>
          <div className="space-y-2 p-4">
            {quickMessages.map((msg) => (
              <a
                key={msg}
                href={waLink(msg)}
                target="_blank"
                rel="noreferrer"
                className="block rounded-xl bg-muted px-4 py-3 text-sm transition-colors hover:bg-surface-2"
              >
                {msg}
              </a>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-3">
        {!open && (
          <span className="hidden items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium shadow-card sm:inline-flex">
            <span className="h-2 w-2 rounded-full bg-brand" />
            Typically replies within 5 minutes
          </span>
        )}
        <button
          type="button"
          aria-label="Open WhatsApp chat options"
          onClick={() => setOpen((v) => !v)}
          className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-lift transition-transform hover:scale-105"
        >
          {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
          {!open && (
            <span className="absolute -right-0.5 -top-0.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-destructive text-xs font-bold text-destructive-foreground">
              1
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
