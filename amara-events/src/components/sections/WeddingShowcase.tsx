import { useContentList } from "../../hooks/useContentList";
import { WeddingStyleRow } from "../../types";
import { RevealOnScroll } from "../ui/RevealOnScroll";
import { SectionHeading } from "../ui/SectionHeading";

export function WeddingShowcase() {
  const { data: weddingTypes, loading } = useContentList<WeddingStyleRow>(
    "amara_wedding_styles"
  );

  return (
    <section id="weddings" className="bg-charcoal py-24 sm:py-32">
      <div className="container-editorial">
        <SectionHeading
          eyebrow="Weddings"
          title="Weddings That Feel Like You."
          dark
        />
      </div>

      <div className="mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 no-scrollbar sm:gap-6 sm:px-10 lg:px-16">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-[26rem] w-[19rem] flex-none animate-pulse bg-ivory/10 sm:h-[30rem] sm:w-[22rem]"
              />
            ))
          : weddingTypes.map((type, i) => (
              <RevealOnScroll
                key={type.id}
                delay={i * 0.06}
                className="snap-start"
              >
                <div className="group relative h-[26rem] w-[19rem] flex-none overflow-hidden sm:h-[30rem] sm:w-[22rem]">
                  <img
                    src={type.image_url ?? undefined}
                    alt={type.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-editorial group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <h3 className="absolute bottom-7 left-6 max-w-[85%] font-display text-2xl font-light text-ivory sm:text-3xl">
                    {type.title}
                  </h3>
                </div>
              </RevealOnScroll>
            ))}
        <div className="w-1 flex-none sm:w-4" aria-hidden="true" />
      </div>
    </section>
  );
}
