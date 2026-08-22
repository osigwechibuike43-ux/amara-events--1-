import { motion } from "framer-motion";
import { Mail, Phone, CheckCircle2, MapPin } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { fetchSingleton, submitEventInquiry } from "../../lib/supabaseClient";
import { useContentList } from "../../hooks/useContentList";
import { ServiceRow, SettingsRow, VenueRow } from "../../types";
import { RevealOnScroll } from "../ui/RevealOnScroll";
import { SectionHeading } from "../ui/SectionHeading";

const initialForm = {
  full_name: "",
  email: "",
  phone: "",
  event_type: "",
  event_date: "",
  event_location: "",
  preferred_venue: "",
  guest_count: "",
  budget: "",
  message: "",
};

type Status = "idle" | "submitting" | "success" | "error";

export function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<Status>("idle");
  const { data: services } = useContentList<ServiceRow>("amara_services");
  const { data: venues } = useContentList<VenueRow>("amara_venues");
  const [settings, setSettings] = useState<SettingsRow | null>(null);

  useEffect(() => {
    fetchSingleton<SettingsRow>("amara_settings")
      .then(setSettings)
      .catch(() => setSettings(null));
  }, []);

  function update<K extends keyof typeof initialForm>(key: K, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    try {
      await submitEventInquiry({
        full_name: form.full_name,
        email: form.email,
        phone: form.phone || undefined,
        event_type: form.event_type,
        event_date: form.event_date || undefined,
        event_location: form.event_location || undefined,
        preferred_venue: form.preferred_venue || undefined,
        guest_count: form.guest_count || undefined,
        budget: form.budget || undefined,
        message: form.message || undefined,
      });
      setStatus("success");
      setForm(initialForm);
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  const email = settings?.contact_email ?? "hello@amaraevents.ng";
  const phone = settings?.contact_phone ?? "+234 800 000 0000";

  return (
    <section id="contact" className="bg-charcoal py-24 sm:py-32">
      <div className="container-editorial grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Get In Touch"
            title={
              <>
                Let's Create Something
                <br />
                Extraordinary.
              </>
            }
            dark
          />
          <p className="mt-8 max-w-sm font-sans text-base leading-relaxed text-ivory/70">
            Tell us a little about what you're planning and a member of our
            team will be in touch to begin the conversation.
          </p>

          <div className="mt-10 flex flex-col gap-4">
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-3 font-sans text-sm text-ivory/80 transition-colors hover:text-ivory"
            >
              <Mail size={16} strokeWidth={1.5} className="text-gold-soft" />
              {email}
            </a>
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-3 font-sans text-sm text-ivory/80 transition-colors hover:text-ivory"
            >
              <Phone size={16} strokeWidth={1.5} className="text-gold-soft" />
              {phone}
            </a>
          </div>

          {venues.length > 0 && (
            <div className="mt-12 border-t border-ivory/10 pt-10">
              <p className="eyebrow-on-dark">Where We Host</p>
              <ul className="mt-5 space-y-4">
                {venues.map((venue) => (
                  <li key={venue.id} className="flex gap-3">
                    <MapPin
                      size={16}
                      strokeWidth={1.5}
                      className="mt-0.5 flex-none text-gold-soft"
                    />
                    <div>
                      <p className="font-sans text-sm font-medium text-ivory/90">
                        {venue.name}
                      </p>
                      <p className="font-sans text-xs text-ivory/50">
                        {venue.city}
                        {venue.capacity ? ` · ${venue.capacity}` : ""}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-10 font-sans text-xs uppercase tracking-widest2 text-ivory/40">
            Lagos · Abuja · Port Harcourt · Owerri · Worldwide
          </p>
        </div>

        <RevealOnScroll delay={0.1}>
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex min-h-[24rem] flex-col items-center justify-center border border-ivory/10 bg-black/30 px-8 py-16 text-center"
            >
              <CheckCircle2
                size={40}
                strokeWidth={1.2}
                className="text-gold-soft"
              />
              <h3 className="mt-6 font-display text-2xl font-light text-ivory sm:text-3xl">
                Thank You
              </h3>
              <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-ivory/70">
                Your enquiry has been received. A member of the Amara Events
                team will reach out within one to two business days.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="btn-ghost mt-9"
              >
                Send Another Enquiry
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
              <label className="flex flex-col gap-2 sm:col-span-1">
                <span className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
                  Full Name*
                </span>
                <input
                  required
                  value={form.full_name}
                  onChange={(e) => update("full_name", e.target.value)}
                  className="field-editorial border-ivory/25 text-ivory placeholder:text-ivory/30 focus:border-gold"
                  placeholder="Your full name"
                />
              </label>

              <label className="flex flex-col gap-2 sm:col-span-1">
                <span className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
                  Email*
                </span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className="field-editorial border-ivory/25 text-ivory placeholder:text-ivory/30 focus:border-gold"
                  placeholder="you@email.com"
                />
              </label>

              <label className="flex flex-col gap-2 sm:col-span-1">
                <span className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
                  Phone Number
                </span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className="field-editorial border-ivory/25 text-ivory placeholder:text-ivory/30 focus:border-gold"
                  placeholder="+234"
                />
              </label>

              <label className="flex flex-col gap-2 sm:col-span-1">
                <span className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
                  Event Type*
                </span>
                <select
                  required
                  value={form.event_type}
                  onChange={(e) => update("event_type", e.target.value)}
                  className="field-editorial border-ivory/25 text-ivory focus:border-gold [&>option]:text-charcoal"
                >
                  <option value="" disabled>
                    Select event type
                  </option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </label>

              <label className="flex flex-col gap-2 sm:col-span-1">
                <span className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
                  Event Date
                </span>
                <input
                  type="date"
                  value={form.event_date}
                  onChange={(e) => update("event_date", e.target.value)}
                  className="field-editorial border-ivory/25 text-ivory focus:border-gold [color-scheme:dark]"
                />
              </label>

              <label className="flex flex-col gap-2 sm:col-span-1">
                <span className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
                  Event Location
                </span>
                <input
                  value={form.event_location}
                  onChange={(e) => update("event_location", e.target.value)}
                  className="field-editorial border-ivory/25 text-ivory placeholder:text-ivory/30 focus:border-gold"
                  placeholder="City, venue"
                />
              </label>

              {venues.length > 0 && (
                <label className="flex flex-col gap-2 sm:col-span-1">
                  <span className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
                    Preferred Venue
                  </span>
                  <select
                    value={form.preferred_venue}
                    onChange={(e) => update("preferred_venue", e.target.value)}
                    className="field-editorial border-ivory/25 text-ivory focus:border-gold [&>option]:text-charcoal"
                  >
                    <option value="">No preference / not listed</option>
                    {venues.map((v) => (
                      <option key={v.id} value={`${v.name}, ${v.city}`}>
                        {v.name} — {v.city}
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <label className="flex flex-col gap-2 sm:col-span-1">
                <span className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
                  Estimated Guest Count
                </span>
                <input
                  value={form.guest_count}
                  onChange={(e) => update("guest_count", e.target.value)}
                  className="field-editorial border-ivory/25 text-ivory placeholder:text-ivory/30 focus:border-gold"
                  placeholder="e.g. 150–200"
                />
              </label>

              <label className="flex flex-col gap-2 sm:col-span-1">
                <span className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
                  Estimated Budget
                </span>
                <input
                  value={form.budget}
                  onChange={(e) => update("budget", e.target.value)}
                  className="field-editorial border-ivory/25 text-ivory placeholder:text-ivory/30 focus:border-gold"
                  placeholder="e.g. ₦10m – ₦20m"
                />
              </label>

              <label className="flex flex-col gap-2 sm:col-span-2">
                <span className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
                  Tell Us About Your Event
                </span>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  className="field-editorial resize-none border-ivory/25 text-ivory placeholder:text-ivory/30 focus:border-gold"
                  placeholder="Share your vision, key dates, and anything else we should know."
                />
              </label>

              {status === "error" && (
                <p className="font-sans text-sm text-red-300 sm:col-span-2">
                  Something went wrong sending your enquiry. Please try again,
                  or email us directly at {email}.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-fill mt-2 sm:col-span-2 sm:w-fit disabled:opacity-60"
              >
                {status === "submitting" ? "Sending…" : "Start Planning"}
              </button>
            </form>
          )}
        </RevealOnScroll>
      </div>
    </section>
  );
}
