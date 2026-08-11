import { AnimatePresence, motion } from "motion/react";
import { ChevronRight, Clock, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";

import { WA_LINK } from "@/lib/site";

const STATUS_TEXT = "Typically replies within 5 minutes";

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const [showTip, setShowTip] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setShowTip(false), 8000);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (open) setShowTip(false);
  }, [open]);

  const startChat = () => {
    window.open(WA_LINK, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-10 right-6 z-[9999] flex flex-col items-end gap-3">
      <AnimatePresence>
        {showTip && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="hidden md:flex items-center gap-2 bg-white px-4 py-2.5 rounded-2xl shadow-2xl border border-gray-100"
          >
            <div className="w-2 h-2 rounded-full bg-whatsapp animate-pulse" />
            <span className="text-sm font-medium text-gray-700 whitespace-nowrap">{STATUS_TEXT}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-80 overflow-hidden"
          >
            <div className="bg-whatsapp p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Travel Africa</h3>
                  <p className="text-white/80 text-xs">We usually reply instantly</p>
                </div>
              </div>
            </div>
            <div className="p-4">
              <div className="bg-gray-50 rounded-xl p-3 mb-4">
                <div className="flex items-start gap-2">
                  <div className="w-6 h-6 rounded-full bg-whatsapp flex items-center justify-center flex-shrink-0 mt-0.5">
                    <MessageCircle size={12} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-700">
                      Hi! How can we help you plan your African adventure?
                    </p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                      <Clock size={10} />
                      <span>Just now</span>
                    </div>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400 mb-3">
                Start a conversation on WhatsApp. No pressure, just helpful advice.
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={startChat}
                className="w-full flex items-center justify-between bg-whatsapp hover:opacity-90 text-white px-4 py-3 rounded-xl font-semibold text-sm transition-all"
              >
                <span className="flex items-center gap-2">
                  <MessageCircle size={16} />
                  Start Chat
                </span>
                <ChevronRight size={16} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative">
        <motion.div
          className="absolute inset-0 rounded-full bg-whatsapp"
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          className="relative w-16 h-16 bg-whatsapp rounded-full shadow-2xl hover:opacity-90 flex items-center justify-center text-white transition-all cursor-pointer"
          aria-label="WhatsApp chat"
        >
          {open ? <X size={28} /> : <MessageCircle size={28} />}
          <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white text-[11px] font-bold">1</span>
          </div>
        </motion.button>
      </div>
    </div>
  );
}
