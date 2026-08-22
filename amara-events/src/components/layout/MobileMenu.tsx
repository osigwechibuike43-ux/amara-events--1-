import { AnimatePresence, motion } from "framer-motion";
import { Facebook, Instagram, Music2, Youtube } from "lucide-react";
import { navItems } from "../../data/nav";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  active: string;
}

const socials = [
  { label: "Instagram", icon: Instagram, href: "#" },
  { label: "TikTok", icon: Music2, href: "#" },
  { label: "Facebook", icon: Facebook, href: "#" },
  { label: "YouTube", icon: Youtube, href: "#" },
];

export function MobileMenu({ open, onClose, active }: MobileMenuProps) {
  useLockBodyScroll(open);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-40 flex flex-col justify-between bg-black px-8 pb-10 pt-28 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <nav className="flex flex-col gap-1">
            {navItems.map((item, i) => {
              const id = item.href.replace("#", "");
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.5 }}
                  className={`border-b border-ivory/10 py-4 font-display text-3xl font-light transition-colors ${
                    active === id ? "text-gold-soft" : "text-ivory"
                  }`}
                >
                  {item.label}
                </motion.a>
              );
            })}
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex flex-col gap-8"
          >
            <a href="#contact" onClick={onClose} className="btn-ghost w-full">
              Plan Your Event
            </a>
            <div className="flex items-center gap-6">
              {socials.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-ivory/70 transition-colors hover:text-gold-soft"
                >
                  <Icon size={20} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
