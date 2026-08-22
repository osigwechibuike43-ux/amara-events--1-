import { useState } from "react";
import { useContentList } from "../../hooks/useContentList";
import { CultureEntryRow } from "../../types";
import { RevealOnScroll } from "../ui/RevealOnScroll";
import { SectionHeading } from "../ui/SectionHeading";

export function CultureSection() {
  const { data: cultureEntries, loading } = useContentList<CultureEntryRow>(
    "amara_culture_entries"
  );
  const [activeId, setActiveId] = useState<string | null>(null);
  const active = cultureEntries.find((c) => c.id === activeId) ?? cultureEntries[0];

  return (
    <section
      id="culture"
      className="relative overflow-hidden bg-black py-24 sm:py-32"
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="amara-motif"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(15)"
          >
            <path
              d="M32 4 L60 32 L32 60 L4 32 Z"
              fill="none"
              stroke="#B8925A"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#amara-motif)" />
      </svg>

      <div className="container-editorial relative">
        <SectionHeading
          eyebrow="Nigerian Culture"
          title={
            <>
              Rooted in Culture.
              <br />
              Designed for Today.
            </>
          }
          dark
        />

        <p className="mt-8 max-w-2xl font-sans text-base leading-relaxed text-ivory/70">
          Aso-ebi, traditional attire, family protocol, food and music are
          never an afterthought in our planning — they are the foundation
          the rest of the celebration is designed around.
        </p>

        {!loading && active && (
          <div className="mt-14 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <RevealOnScroll>
              <div className="flex flex-col gap-2">
                {cultureEntries.map((entry) => (
                  <button
                    key={entry.id}
                    onClick={() => setActiveId(entry.id)}
                    className={`border-l-2 px-6 py-4 text-left font-display text-2xl font-light transition-colors duration-300 sm:text-3xl ${
                      active.id === entry.id
                        ? "border-gold text-ivory"
                        : "border-ivory/15 text-ivory/40 hover:text-ivory/70"
                    }`}
                  >
                    {entry.name}
                  </button>
                ))}
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.1} key={active.id}>
              <div className="border border-ivory/10 p-8 sm:p-12">
                <span className="eyebrow-on-dark">{active.heading}</span>
                <p className="mt-6 max-w-xl font-sans text-lg leading-relaxed text-ivory/80">
                  {active.description}
                </p>
              </div>
            </RevealOnScroll>
          </div>
        )}
      </div>
    </section>
  );
}
