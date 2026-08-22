import { motion, useScroll } from "framer-motion";
import { useRef } from "react";
import { useContentList } from "../../hooks/useContentList";
import { ProcessStepRow } from "../../types";
import { RevealOnScroll } from "../ui/RevealOnScroll";
import { SectionHeading } from "../ui/SectionHeading";

export function Process() {
  const { data: processSteps, loading } = useContentList<ProcessStepRow>(
    "amara_process_steps"
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.4"],
  });

  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="container-editorial">
        <SectionHeading eyebrow="How We Work" title="From Idea to Unforgettable" />

        <div ref={containerRef} className="relative mt-16 max-w-2xl">
          {!loading && (
            <>
              <div className="absolute left-[1.35rem] top-2 bottom-2 w-px bg-charcoal/10 sm:left-[1.9rem]" />
              <motion.div
                className="absolute left-[1.35rem] top-2 w-px origin-top bg-gold sm:left-[1.9rem]"
                style={{ scaleY: scrollYProgress, bottom: "0.5rem" }}
              />
            </>
          )}

          <div className="flex flex-col">
            {processSteps.map((step, i) => (
              <RevealOnScroll key={step.id} delay={i * 0.05}>
                <div className="flex gap-6 py-7 sm:gap-9">
                  <span className="relative z-10 flex-none font-display text-2xl font-light text-gold-dim sm:text-3xl">
                    {step.step_number}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-light text-charcoal sm:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-charcoal/70 sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
