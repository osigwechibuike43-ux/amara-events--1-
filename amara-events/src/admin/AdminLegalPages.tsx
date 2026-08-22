import { useEffect, useState } from "react";
import { fetchList, supabase } from "../lib/supabaseClient";
import { LegalPageRow } from "../types";

export function AdminLegalPages() {
  const [pages, setPages] = useState<LegalPageRow[]>([]);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchList<LegalPageRow>("amara_legal_pages", { orderBy: "slug" }).then(
      (rows) => {
        setPages(rows);
        if (rows[0]) {
          setActiveSlug(rows[0].slug);
          setContent(rows[0].content);
        }
        setLoading(false);
      }
    );
  }, []);

  const active = pages.find((p) => p.slug === activeSlug);

  function selectPage(slug: string) {
    const page = pages.find((p) => p.slug === slug);
    setActiveSlug(slug);
    setContent(page?.content ?? "");
    setSaved(false);
  }

  async function handleSave() {
    if (!active) return;
    setSaving(true);
    const { data } = await supabase
      .from("amara_legal_pages")
      .update({ content })
      .eq("id", active.id)
      .select()
      .single();
    if (data) {
      setPages((prev) =>
        prev.map((p) => (p.id === active.id ? (data as LegalPageRow) : p))
      );
    }
    setSaving(false);
    setSaved(true);
  }

  if (loading) {
    return <p className="font-sans text-sm text-charcoal/50">Loading…</p>;
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-light text-charcoal sm:text-3xl">
        Legal Pages
      </h1>
      <p className="mt-2 font-sans text-sm text-charcoal/60">
        Edits here update the public Privacy Policy and Terms of Service
        pages immediately, including their "Last Updated" date.
      </p>

      <div className="mt-6 flex gap-2">
        {pages.map((page) => (
          <button
            key={page.slug}
            onClick={() => selectPage(page.slug)}
            className={`px-4 py-2 font-sans text-xs font-semibold uppercase tracking-widest2 ${
              activeSlug === page.slug
                ? "bg-charcoal text-ivory"
                : "bg-charcoal/5 text-charcoal/60 hover:bg-charcoal/10"
            }`}
          >
            {page.title}
          </button>
        ))}
      </div>

      {active && (
        <div className="mt-6 max-w-3xl">
          <p className="font-sans text-xs text-charcoal/40">
            Last updated:{" "}
            {new Date(active.updated_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          <textarea
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              setSaved(false);
            }}
            rows={20}
            className="mt-3 w-full border border-charcoal/15 p-4 font-sans text-sm leading-relaxed text-charcoal focus:border-gold focus:outline-none"
          />
          <div className="mt-4 flex items-center gap-4">
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-fill disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save & Update Date"}
            </button>
            {saved && (
              <span className="font-sans text-sm text-green-700">Saved.</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
