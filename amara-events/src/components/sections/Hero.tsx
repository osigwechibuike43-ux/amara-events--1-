import { motion } from "framer-motion";
import { HERO_VIDEO_SRC } from "../../data/media";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex h-[100svh] min-h-[640px] w-full items-center overflow-hidden bg-black"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO_SRC}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />

      <div className="container-editorial relative z-10 pt-24">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="eyebrow-on-dark"
        >
          Lagos · Abuja · Port Harcourt · Worldwide
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl font-display text-5xl font-light leading-[1.05] text-ivory sm:text-6xl lg:text-7xl"
        >
          Unforgettable Events.
          <br />
          Beautifully Orchestrated.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-8 max-w-xl font-sans text-base leading-relaxed text-ivory/75 sm:text-lg"
        >
          From intimate celebrations to spectacular Nigerian weddings and
          corporate experiences, we create events that are thoughtfully
          planned, beautifully designed and unforgettable.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-11 flex flex-wrap items-center gap-5"
        >
          <a href="#celebrations" className="btn-fill">
            Explore Our Events
          </a>
          <a href="#contact" className="btn-ghost">
            Plan Your Event
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-3 text-ivory/70"
      >
        <span className="font-sans text-[10px] uppercase tracking-widest2">
          Scroll
        </span>
        <span className="h-10 w-px animate-pulse bg-ivory/40" />
      </motion.div>
    </section>
  );
}
