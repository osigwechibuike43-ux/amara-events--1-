import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ReactNode, useEffect, useState } from "react";
import { HERO_VIDEO_SRC } from "../../data/media";

const AUTO_DISMISS_MS = 6800;
const EXIT_DURATION_S = 1.1;
const SESSION_KEY = "amara-intro-seen";

interface CurtainPanelProps {
  side: "left" | "right";
  dismissing: boolean;
  children: ReactNode;
}

/**
 * Renders one half of the intro's text/scrim layer. Both panels contain an
 * identical, full-viewport-width copy of the content, each clipped to its
 * own 50% window — at rest they reconstruct one seamless composition, and
 * on dismiss each half slides fully clear of its window, like a curtain.
 */
function CurtainPanel({ side, dismissing, children }: CurtainPanelProps) {
  return (
    <div
      className={`absolute inset-y-0 ${
        side === "left" ? "left-0" : "right-0"
      } h-full w-1/2 overflow-hidden`}
    >
      <motion.div
        className={`absolute inset-y-0 ${
          side === "left" ? "left-0" : "right-0"
        } flex h-full w-screen items-center justify-center`}
        initial={false}
        animate={{ x: dismissing ? (side === "left" ? "-100%" : "100%") : "0%" }}
        transition={{ duration: EXIT_DURATION_S, ease: [0.76, 0, 0.24, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function IntroExperience() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [dismissing, setDismissing] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (sessionStorage.getItem(SESSION_KEY)) return;
    setVisible(true);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!visible || dismissing) return;
    const timer = setTimeout(handleDismiss, AUTO_DISMISS_MS);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  function handleDismiss() {
    setDismissing(true);
    sessionStorage.setItem(SESSION_KEY, "1");
    window.setTimeout(() => setVisible(false), EXIT_DURATION_S * 1000 + 250);
  }

  const content = (
    <div className="flex w-screen flex-col items-center px-6 text-center">
      <span className="eyebrow-on-dark">Amara Events</span>
      <h1 className="mt-6 font-display text-4xl font-light leading-[1.08] tracking-tight text-ivory sm:text-6xl lg:text-7xl">
        We Create Moments
        <br />
        That Last a Lifetime
      </h1>
      <motion.span
        className="mt-8 h-px bg-gold"
        initial={{ width: 0 }}
        animate={{ width: dismissing ? 0 : 96 }}
        transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] overflow-hidden bg-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-90"
            src={HERO_VIDEO_SRC}
          />
          <div className="absolute inset-0 bg-black/55" />

          <CurtainPanel side="left" dismissing={dismissing}>
            {content}
          </CurtainPanel>
          <CurtainPanel side="right" dismissing={dismissing}>
            {content}
          </CurtainPanel>

          <motion.div
            className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-4 sm:bottom-10"
            animate={{ opacity: dismissing ? 0 : 1 }}
            transition={{ duration: 0.4 }}
          >
            <button
              onClick={handleDismiss}
              className="btn-line btn-line-underline text-ivory/85 hover:text-gold-soft"
            >
              Skip Intro
            </button>
            <div className="h-px w-40 overflow-hidden bg-ivory/20">
              <motion.div
                className="h-full bg-gold"
                initial={{ width: "0%" }}
                animate={{ width: dismissing ? "100%" : "100%" }}
                transition={{ duration: AUTO_DISMISS_MS / 1000, ease: "linear" }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
