import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "motion/react";
import { MessageCircle, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { NAV, LOGO, WA_LINK } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`bg-white/98 backdrop-blur-sm border-b border-gray-100 sticky top-0 z-50 transition-all duration-200 ${scrolled ? "shadow-sm" : ""}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg overflow-hidden group-hover:scale-105 transition-transform">
                <img src={LOGO} alt="Travel Africa Agency" className="w-full h-full object-cover" />
              </div>
              <div className="text-left">
                <span className="text-xl font-display font-bold text-dark block leading-none">
                  TRAVEL AFRICA
                </span>
              </div>
            </Link>
          </motion.div>

          <div className="hidden lg:flex items-center space-x-1 flex-1 justify-center">
            {NAV.map((item, index) => {
              const active = pathname === item.to;
              return (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    to={item.to}
                    className={`group relative px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                      active ? "bg-blue-600 text-white shadow-lg shadow-blue-500/25" : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    <span className="relative z-10">{item.name}</span>
                    {active && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute inset-0 bg-white/20 rounded-xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <motion.a
            href={WA_LINK}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden lg:flex relative items-center gap-3 bg-whatsapp text-white px-6 py-3 rounded-full text-sm font-semibold shadow-lg hover:opacity-90 transition-all duration-300"
          >
            <MessageCircle size={18} className="animate-pulse" />
            <span className="relative z-10">WhatsApp Quote</span>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
          </motion.a>

          <div className="lg:hidden flex items-center gap-3">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setOpen(!open)}
              className="p-3 text-gray-600 hover:text-gray-900 transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl"
            >
              <div className="p-6 border-b border-gray-200 bg-white">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">Menu</h3>
                  <button
                    onClick={() => setOpen(false)}
                    className="p-2 text-gray-900 hover:text-gray-700 transition-colors"
                    aria-label="Close menu"
                  >
                    <X size={24} />
                  </button>
                </div>
              </div>
              <div className="p-6 space-y-2 bg-white">
                {NAV.map((item, index) => {
                  const active = pathname === item.to;
                  return (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className={`flex items-center gap-3 p-4 rounded-xl text-lg font-medium transition-all ${
                          active ? "bg-blue-600 text-white" : "text-gray-900 hover:bg-gray-100"
                        }`}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  );
                })}
                <motion.a
                  href={WA_LINK}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center justify-center gap-3 bg-whatsapp text-white p-4 rounded-xl font-semibold shadow-lg"
                >
                  <MessageCircle size={20} />
                  WhatsApp Quote
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
