import { Facebook, Instagram, Mail, Music2, Phone, Youtube } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "../../data/nav";
import { fetchSingleton } from "../../lib/supabaseClient";
import { useContentList } from "../../hooks/useContentList";
import { ServiceRow, SettingsRow } from "../../types";

const uniqueNav = Array.from(
  new Map(navItems.map((item) => [item.label, item])).values()
);

export function Footer() {
  const { data: services } = useContentList<ServiceRow>("amara_services");
  const [settings, setSettings] = useState<SettingsRow | null>(null);

  useEffect(() => {
    fetchSingleton<SettingsRow>("amara_settings")
      .then(setSettings)
      .catch(() => setSettings(null));
  }, []);

  const email = settings?.contact_email ?? "hello@amaraevents.ng";
  const phone = settings?.contact_phone ?? "+234 800 000 0000";

  const socials = [
    { label: "Instagram", icon: Instagram, href: settings?.instagram_url || "#" },
    { label: "TikTok", icon: Music2, href: settings?.tiktok_url || "#" },
    { label: "Facebook", icon: Facebook, href: settings?.facebook_url || "#" },
    { label: "YouTube", icon: Youtube, href: settings?.youtube_url || "#" },
  ];

  return (
    <footer className="bg-black text-ivory">
      <div className="container-editorial grid gap-14 py-20 sm:py-24 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
        <div>
          <p className="font-display text-2xl tracking-[0.02em]">
            AMARA
            <span className="ml-2 align-middle font-sans text-[10px] font-semibold uppercase tracking-widest2 text-gold-soft">
              Events
            </span>
          </p>
          <p className="mt-6 max-w-xs font-sans text-sm leading-relaxed text-ivory/60">
            A Nigerian luxury event-planning and production company. We create
            moments that last a lifetime.
          </p>
          <div className="mt-8 flex items-center gap-5">
            {socials.map(({ label, icon: Icon, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-ivory/60 transition-colors hover:text-gold-soft"
              >
                <Icon size={18} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="eyebrow-on-dark">Navigate</p>
          <ul className="mt-5 space-y-3">
            {uniqueNav.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="font-sans text-sm text-ivory/70 transition-colors hover:text-ivory"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow-on-dark">Services</p>
          <ul className="mt-5 space-y-3">
            {services.map((service) => (
              <li key={service.id}>
                <a
                  href="#services"
                  className="font-sans text-sm text-ivory/70 transition-colors hover:text-ivory"
                >
                  {service.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow-on-dark">Contact</p>
          <ul className="mt-5 space-y-4">
            <li>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 font-sans text-sm text-ivory/70 transition-colors hover:text-ivory"
              >
                <Mail size={16} strokeWidth={1.5} className="text-gold-soft" />
                {email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 font-sans text-sm text-ivory/70 transition-colors hover:text-ivory"
              >
                <Phone size={16} strokeWidth={1.5} className="text-gold-soft" />
                {phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-editorial flex flex-col items-center gap-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="font-sans text-xs uppercase tracking-widest2 text-ivory/50">
            Lagos · Abuja · Port Harcourt · Owerri · Worldwide
          </p>
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-6">
            <a
              href="/privacy-policy"
              className="font-sans text-xs text-ivory/50 transition-colors hover:text-ivory"
            >
              Privacy Policy
            </a>
            <a
              href="/terms-of-service"
              className="font-sans text-xs text-ivory/50 transition-colors hover:text-ivory"
            >
              Terms of Service
            </a>
            <p className="font-sans text-xs text-ivory/40">
              © {new Date().getFullYear()} Amara Events. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
