import { FormEvent, useEffect, useState } from "react";
import { fetchSingleton, supabase } from "../lib/supabaseClient";
import { SettingsRow } from "../types";

export function AdminSettings() {
  const [values, setValues] = useState<Partial<SettingsRow>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchSingleton<SettingsRow>("amara_settings").then((row) => {
      if (row) setValues(row);
      setLoading(false);
    });
  }, []);

  function update(key: keyof SettingsRow, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    setSaved(false);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    await supabase
      .from("amara_settings")
      .update({
        contact_email: values.contact_email,
        contact_phone: values.contact_phone,
        instagram_url: values.instagram_url,
        tiktok_url: values.tiktok_url,
        facebook_url: values.facebook_url,
        youtube_url: values.youtube_url,
      })
      .eq("id", 1);
    setSaving(false);
    setSaved(true);
  }

  if (loading) {
    return <p className="font-sans text-sm text-charcoal/50">Loading…</p>;
  }

  const fields: { key: keyof SettingsRow; label: string }[] = [
    { key: "contact_email", label: "Contact Email" },
    { key: "contact_phone", label: "Contact Phone" },
    { key: "instagram_url", label: "Instagram URL" },
    { key: "tiktok_url", label: "TikTok URL" },
    { key: "facebook_url", label: "Facebook URL" },
    { key: "youtube_url", label: "YouTube URL" },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-light text-charcoal sm:text-3xl">
        Settings
      </h1>
      <p className="mt-2 font-sans text-sm text-charcoal/60">
        Contact details and social links shown across the site.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid max-w-xl gap-5 border border-charcoal/10 bg-white p-6 sm:p-8"
      >
        {fields.map((field) => (
          <label key={field.key} className="flex flex-col gap-1.5">
            <span className="font-sans text-xs font-semibold uppercase tracking-widest2 text-charcoal/60">
              {field.label}
            </span>
            <input
              value={values[field.key] ?? ""}
              onChange={(e) => update(field.key, e.target.value)}
              className="border border-charcoal/15 px-3 py-2 font-sans text-sm text-charcoal focus:border-gold focus:outline-none"
            />
          </label>
        ))}

        <div className="flex items-center gap-4">
          <button
            type="submit"
            disabled={saving}
            className="btn-fill disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save Settings"}
          </button>
          {saved && (
            <span className="font-sans text-sm text-green-700">Saved.</span>
          )}
        </div>
      </form>
    </div>
  );
}
