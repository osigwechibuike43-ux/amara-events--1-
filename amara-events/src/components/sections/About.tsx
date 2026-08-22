import { Check } from "lucide-react";
import { photos } from "../../data/media";
import { RevealOnScroll } from "../ui/RevealOnScroll";
import { SectionHeading } from "../ui/SectionHeading";

const focusAreas = [
  "Creativity",
  "Attention to detail",
  "Professional planning",
  "Luxury event design",
  "Personalised experiences",
  "Reliable execution",
  "Nigerian cultural expertise",
];

export function About() {
  return (
    <section id="about" className="bg-ivory py-24 sm:py-32">
      <div className="container-editorial grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <RevealOnScroll className="order-2 lg:order-1">
          <SectionHeading
            eyebrow="About Amara Events"
            title={
              <>
                We Turn Your Vision
                <br />
                Into an Experience.
              </>
            }
          />
          <p className="mt-8 max-w-lg font-sans text-base leading-relaxed text-charcoal/75">
            Amara Events is a Nigerian luxury event-planning and production
            company. We work across weddings, traditional ceremonies,
            corporate experiences and private celebrations — bringing the
            same creative rigour and calm precision to a 40-guest dinner as
            we do to a 600-guest wedding weekend.
          </p>
          <p className="mt-5 max-w-lg font-sans text-base leading-relaxed text-charcoal/75">
            Every event begins with your story, not our template. What
            follows is thoughtful design, dependable execution, and a team
            that understands both international luxury standards and the
            cultural detail that makes a Nigerian celebration feel true to
            the families hosting it.
          </p>

          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-4">
            {focusAreas.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 font-sans text-sm text-charcoal/80"
              >
                <Check size={15} strokeWidth={2} className="flex-none text-gold" />
                {item}
              </li>
            ))}
          </ul>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1} className="order-1 lg:order-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden lg:-mr-6 lg:aspect-[3/4] xl:-mr-16">
            <img
              src={photos.receptionHall}
              alt="An Amara Events reception space, styled with warm light and florals"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/5" />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
