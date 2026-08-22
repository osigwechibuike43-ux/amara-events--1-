import { EventRow } from "../../types";
import { OverlayShell } from "./OverlayShell";

interface EventOverlayProps {
  event: EventRow | null;
  onClose: () => void;
}

export function EventOverlay({ event, onClose }: EventOverlayProps) {
  return (
    <OverlayShell isOpen={Boolean(event)} onClose={onClose}>
      {event && (
        <>
          <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9]">
            <img
              src={event.image_url ?? undefined}
              alt={event.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="px-6 py-10 sm:px-12 sm:py-14">
            <span className="eyebrow">
              {event.category} · {event.location} · {event.event_year}
            </span>
            <h3 className="mt-4 font-display text-3xl font-light leading-tight text-charcoal sm:text-4xl">
              {event.title}
            </h3>
            <p className="mt-6 max-w-xl font-sans text-base leading-relaxed text-charcoal/80">
              {event.summary}
            </p>

            <div className="mt-10 border-t border-charcoal/10 pt-8">
              <span className="eyebrow">The Details</span>
              <ul className="mt-5 space-y-4">
                {event.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex gap-4 font-sans text-sm leading-relaxed text-charcoal/80 sm:text-base"
                  >
                    <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-gold" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <a href="#contact" onClick={onClose} className="btn-fill mt-12">
              Plan Something Similar
            </a>
          </div>
        </>
      )}
    </OverlayShell>
  );
}
