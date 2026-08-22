import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "../../data/nav";
import { useActiveSection, useScrolled } from "../../hooks/useScrollSpy";
import { MobileMenu } from "./MobileMenu";

const sectionIds = Array.from(
  new Set(navItems.map((item) => item.href.replace("#", "")))
);

export function Navbar() {
  const scrolled = useScrolled(40);
  const active = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled || menuOpen
            ? "bg-ivory/95 shadow-[0_1px_0_0_rgba(42,36,32,0.08)] backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        <div className="container-editorial flex h-20 items-center justify-between sm:h-24">
          <a
            href="#top"
            className={`font-display text-xl tracking-[0.02em] transition-colors duration-500 sm:text-2xl ${
              scrolled || menuOpen ? "text-charcoal" : "text-ivory"
            }`}
          >
            AMARA
            <span
              className={`ml-2 align-middle font-sans text-[10px] font-semibold uppercase tracking-widest2 ${
                scrolled || menuOpen ? "text-gold-dim" : "text-gold-soft"
              }`}
            >
              Events
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navItems.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = active === id;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`relative font-sans text-[11px] font-semibold uppercase tracking-widest2 transition-colors duration-300 ${
                    scrolled ? "text-charcoal/80" : "text-ivory/85"
                  } hover:${scrolled ? "text-charcoal" : "text-ivory"}`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-px bg-gold transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className={`hidden font-sans text-[11px] font-semibold uppercase tracking-widest2 lg:inline-flex ${
                scrolled ? "btn-fill py-3" : "btn-ghost py-3"
              }`}
            >
              Plan Your Event
            </a>

            <button
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
              className={`flex h-11 w-11 items-center justify-center transition-colors lg:hidden ${
                scrolled || menuOpen ? "text-charcoal" : "text-ivory"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={menuOpen ? "close" : "open"}
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.2 }}
                >
                  {menuOpen ? (
                    <X size={22} strokeWidth={1.5} />
                  ) : (
                    <Menu size={22} strokeWidth={1.5} />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        active={active}
      />
    </>
  );
}
