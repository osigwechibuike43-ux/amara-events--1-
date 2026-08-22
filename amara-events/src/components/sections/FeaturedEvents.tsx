import { useState } from "react";
import { useContentList } from "../../hooks/useContentList";
import { EventRow } from "../../types";
import { EventOverlay } from "../ui/EventOverlay";
import { RevealOnScroll } from "../ui/RevealOnScroll";
import { SectionHeading } from "../ui/SectionHeading";

const tallIndices = new Set([0, 4]);

export function FeaturedEvents() {
  const { data: events, loading } = useContentList<EventRow>("amara_events");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = events.find((e) => e.id === selectedId) ?? null;

  return (
    <section id="celebrations" className="bg-ivory py-24 sm:py-32">
      <div className="container-editorial">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Portfolio" title="Recent Celebrations" />
          <RevealOnScroll delay={0.15}>
            <p className="max-w-xs font-sans text-sm leading-relaxed text-charcoal/60">
              A glimpse at moments we've produced across Nigeria — click any
              celebration for the full story.
            </p>
          </RevealOnScroll>
        </div>

        {loading ? (
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 lg:[grid-auto-rows:19rem]">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className={`min-h-[19rem] animate-pulse bg-charcoal/10 ${
                  tallIndices.has(i) ? "lg:row-span-2" : ""
                }`}
              />
            ))}
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8 lg:[grid-auto-rows:19rem]">
            {events.map((event, i) => (
              <RevealOnScroll
                key={event.id}
                delay={(i % 3) * 0.08}
                className={tallIndices.has(i) ? "lg:row-span-2" : ""}
              >
                <button
                  onClick={() => setSelectedId(event.id)}
                  className="group relative block h-full w-full overflow-hidden bg-charcoal text-left"
                >
                  <img
                    src={event.image_url ?? undefined}
                    alt={event.title}
                    loading="lazy"
                    className="h-full w-full min-h-[19rem] object-cover transition-transform duration-[1.4s] ease-editorial group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:bg-black/60" />

                  <div className="absolute inset-x-0 bottom-0 translate-y-4 p-6 opacity-0 transition-all duration-500 ease-editorial group-hover:translate-y-0 group-hover:opacity-100 sm:p-7">
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-widest2 text-gold-soft">
                      {event.location}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-light text-ivory sm:text-2xl">
                      {event.title}
                    </h3>
                    <span className="mt-4 inline-block font-sans text-xs font-semibold uppercase tracking-widest2 text-ivory/85">
                      View Event →
                    </span>
                  </div>
                </button>
              </RevealOnScroll>
            ))}
          </div>
        )}
      </div>

      <EventOverlay event={selected} onClose={() => setSelectedId(null)} />
    </section>
  );
}
