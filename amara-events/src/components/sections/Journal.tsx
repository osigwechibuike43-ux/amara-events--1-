import { useState } from "react";
import { useContentList } from "../../hooks/useContentList";
import { JournalPostRow } from "../../types";
import { JournalOverlay } from "../ui/JournalOverlay";
import { RevealOnScroll } from "../ui/RevealOnScroll";
import { SectionHeading } from "../ui/SectionHeading";

export function Journal() {
  const { data: journalPosts, loading } = useContentList<JournalPostRow>(
    "amara_journal_posts"
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = journalPosts.find((p) => p.id === selectedId) ?? null;

  if (loading || journalPosts.length === 0) {
    return (
      <section id="journal" className="bg-cream py-24 sm:py-32">
        <div className="container-editorial">
          <SectionHeading eyebrow="Journal" title="From the Journal" />
          <div className="mt-16 aspect-[16/10] w-full animate-pulse bg-charcoal/10 lg:aspect-[21/9]" />
        </div>
      </section>
    );
  }

  const [featured, ...rest] = journalPosts;

  return (
    <section id="journal" className="bg-cream py-24 sm:py-32">
      <div className="container-editorial">
        <SectionHeading eyebrow="Journal" title="From the Journal" />

        <RevealOnScroll delay={0.1}>
          <button
            onClick={() => setSelectedId(featured.id)}
            className="group mt-16 grid gap-8 text-left lg:grid-cols-2 lg:gap-14"
          >
            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={featured.image_url ?? undefined}
                alt={featured.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-editorial group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="eyebrow">
                {featured.category} · {featured.read_time}
              </span>
              <h3 className="mt-4 font-display text-2xl font-light leading-tight text-charcoal sm:text-3xl lg:text-4xl">
                {featured.title}
              </h3>
              <p className="mt-5 max-w-md font-sans text-sm leading-relaxed text-charcoal/70 sm:text-base">
                {featured.excerpt}
              </p>
              <span className="mt-6 font-sans text-xs font-semibold uppercase tracking-widest2 text-gold-dim underline-offset-4 group-hover:underline">
                Read More
              </span>
            </div>
          </button>
        </RevealOnScroll>

        {rest.length > 0 && (
          <div className="mt-16 grid gap-8 border-t border-charcoal/10 pt-16 sm:grid-cols-3 sm:gap-8">
            {rest.map((post, i) => (
              <RevealOnScroll key={post.id} delay={i * 0.08}>
                <button
                  onClick={() => setSelectedId(post.id)}
                  className="group block text-left"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={post.image_url ?? undefined}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-editorial group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-5 block eyebrow">
                    {post.category} · {post.read_time}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-light leading-snug text-charcoal sm:text-xl">
                    {post.title}
                  </h3>
                  <span className="mt-4 inline-block font-sans text-xs font-semibold uppercase tracking-widest2 text-gold-dim underline-offset-4 group-hover:underline">
                    Read More
                  </span>
                </button>
              </RevealOnScroll>
            ))}
          </div>
        )}
      </div>

      <JournalOverlay post={selected} onClose={() => setSelectedId(null)} />
    </section>
  );
}
