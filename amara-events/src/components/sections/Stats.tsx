import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useContentList } from "../../hooks/useContentList";
import { StatRow } from "../../types";
import { RevealOnScroll } from "../ui/RevealOnScroll";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    if (shouldReduceMotion) {
      setCount(value);
      return;
    }

    let raf = 0;
    const duration = 1400;
    const start = performance.now();

    function tick(now: number) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, shouldReduceMotion]);

  return (
    <span
      ref={ref}
      className="font-display text-5xl font-light text-ivory sm:text-6xl lg:text-7xl"
    >
      {count}
      {suffix}
    </span>
  );
}

export function Stats() {
  const { data: stats, loading } = useContentList<StatRow>("amara_stats");

  if (loading) {
    return (
      <section className="bg-charcoal py-20 sm:py-24">
        <div className="container-editorial grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="border-l border-ivory/10 pl-6 sm:pl-8">
              <div className="h-12 w-24 animate-pulse bg-ivory/10" />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="bg-charcoal py-20 sm:py-24">
      <div className="container-editorial grid grid-cols-2 gap-y-12 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <RevealOnScroll key={stat.id} delay={i * 0.08}>
            <div className="border-l border-ivory/10 pl-6 sm:pl-8">
              <Counter value={stat.value} suffix={stat.suffix} />
              <p className="mt-2 font-sans text-xs uppercase tracking-widest2 text-ivory/60 sm:text-sm">
                {stat.label}
              </p>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
