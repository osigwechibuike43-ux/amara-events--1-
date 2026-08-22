import { ArrowUpRight } from "lucide-react";
import { useContentList } from "../../hooks/useContentList";
import { ServiceRow } from "../../types";
import { RevealOnScroll } from "../ui/RevealOnScroll";
import { SectionHeading } from "../ui/SectionHeading";

export function Services() {
  const { data: services, loading } = useContentList<ServiceRow>(
    "amara_services"
  );

  return (
    <section id="services" className="bg-cream py-24 sm:py-32">
      <div className="container-editorial">
        <SectionHeading eyebrow="What We Do" title="What We Do" />

        {loading ? (
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-[4/5] w-full animate-pulse bg-charcoal/10"
              />
            ))}
          </div>
        ) : (
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:gap-8">
            {services.map((service, i) => (
              <RevealOnScroll key={service.id} delay={(i % 2) * 0.08}>
                <a
                  href="#celebrations"
                  className="group relative block aspect-[4/5] w-full overflow-hidden bg-charcoal"
                >
                  <img
                    src={service.image_url ?? undefined}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-80 transition-transform duration-[1.4s] ease-editorial group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10 transition-opacity duration-500 group-hover:from-black/90" />

                  <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9">
                    <h3 className="font-display text-2xl font-light text-ivory sm:text-3xl">
                      {service.title}
                    </h3>

                    <div className="grid transition-all duration-500 ease-editorial grid-rows-[0fr] group-hover:grid-rows-[1fr] group-hover:mt-4">
                      <div className="overflow-hidden">
                        <p className="max-w-sm font-sans text-sm leading-relaxed text-ivory/75">
                          {service.description}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest2 text-gold-soft">
                          View Service
                          <ArrowUpRight size={14} strokeWidth={2} />
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
              </RevealOnScroll>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
