import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { fetchBySlug } from "../lib/supabaseClient";
import { LegalPageRow } from "../types";
import { Footer } from "../components/layout/Footer";
import { Navbar } from "../components/layout/Navbar";

interface LegalPageProps {
  slug: string;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function LegalPage({ slug }: LegalPageProps) {
  const [page, setPage] = useState<LegalPageRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchBySlug<LegalPageRow>("amara_legal_pages", slug)
      .then((row) => {
        if (cancelled) return;
        if (row) setPage(row);
        else setNotFound(true);
      })
      .catch(() => !cancelled && setNotFound(true))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const paragraphs = page?.content.split(/\n\s*\n/).filter(Boolean) ?? [];

  return (
    <div className="min-h-screen bg-ivory">
      <Navbar />
      <main className="container-editorial pb-28 pt-36 sm:pt-40">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-widest2 text-gold-dim transition-colors hover:text-charcoal"
        >
          <ArrowLeft size={14} strokeWidth={2} />
          Back to Home
        </Link>

        {loading ? (
          <div className="mt-10 max-w-2xl space-y-4">
            <div className="h-10 w-2/3 animate-pulse bg-charcoal/10" />
            <div className="h-4 w-1/3 animate-pulse bg-charcoal/10" />
          </div>
        ) : notFound || !page ? (
          <p className="mt-10 font-sans text-charcoal/70">
            This page couldn't be found.
          </p>
        ) : (
          <div className="mt-10 max-w-2xl">
            <h1 className="font-display text-4xl font-light text-charcoal sm:text-5xl">
              {page.title}
            </h1>
            <p className="mt-4 font-sans text-xs uppercase tracking-widest2 text-stone">
              Last Updated: {formatDate(page.updated_at)}
            </p>

            <div className="mt-10 space-y-6">
              {paragraphs.map((paragraph, i) => {
                const isHeading =
                  paragraph.length < 60 && !paragraph.endsWith(".");
                return isHeading ? (
                  <h2
                    key={i}
                    className="!mt-12 font-display text-xl font-light text-charcoal sm:text-2xl"
                  >
                    {paragraph}
                  </h2>
                ) : (
                  <p
                    key={i}
                    className="font-sans text-base leading-relaxed text-charcoal/75"
                  >
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
