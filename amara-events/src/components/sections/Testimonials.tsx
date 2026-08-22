import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { useContentList } from "../../hooks/useContentList";
import { TestimonialRow } from "../../types";
import { SectionHeading } from "../ui/SectionHeading";

const AUTO_ADVANCE_MS = 7000;

export function Testimonials() {
  const { data: testimonials, loading } = useContentList<TestimonialRow>(
    "amara_testimonials"
  );
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || testimonials.length === 0) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % testimonials.length),
      AUTO_ADVANCE_MS
    );
    return () => clearInterval(timer);
  }, [paused, testimonials.length]);

  if (loading || testimonials.length === 0) {
    return (
      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-editorial">
          <SectionHeading
            eyebrow="Testimonials"
            title="Words From Our Clients"
            align="center"
            className="max-w-2xl"
          />
          <div className="mx-auto mt-16 h-40 max-w-3xl animate-pulse bg-charcoal/5" />
        </div>
      </section>
    );
  }

  const current = testimonials[index];

  function go(delta: number) {
    setIndex((i) => (i + delta + testimonials.length) % testimonials.length);
  }

  return (
    <section
      className="bg-ivory py-24 sm:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Testimonials"
          title="Words From Our Clients"
          align="center"
          className="max-w-2xl"
        />

        <div className="relative mx-auto mt-16 max-w-3xl text-center">
          <Quote
            size={36}
            strokeWidth={1}
            className="mx-auto text-gold-soft"
          />

          <div className="relative mt-6 min-h-[13rem] sm:min-h-[10rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="font-display text-2xl font-light leading-snug text-charcoal sm:text-3xl lg:text-4xl">
                  “{current.quote}”
                </p>
                <p className="mt-8 font-sans text-sm font-semibold uppercase tracking-widest2 text-charcoal/70">
                  {current.client_name}
                </p>
                <p className="mt-1 font-sans text-xs uppercase tracking-widest2 text-gold-dim">
                  {current.event_type} · {current.location}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-8">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="text-charcoal/50 transition-colors hover:text-charcoal"
            >
              <ChevronLeft size={22} strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-6 bg-gold" : "w-1.5 bg-charcoal/20"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="text-charcoal/50 transition-colors hover:text-charcoal"
            >
              <ChevronRight size={22} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
