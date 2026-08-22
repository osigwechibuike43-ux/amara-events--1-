import { JournalPostRow } from "../../types";
import { OverlayShell } from "./OverlayShell";

interface JournalOverlayProps {
  post: JournalPostRow | null;
  onClose: () => void;
}

export function JournalOverlay({ post, onClose }: JournalOverlayProps) {
  const paragraphs = post?.body.split(/\n\s*\n/).filter(Boolean) ?? [];

  return (
    <OverlayShell isOpen={Boolean(post)} onClose={onClose}>
      {post && (
        <>
          <div className="aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9]">
            <img
              src={post.image_url ?? undefined}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="px-6 py-10 sm:px-12 sm:py-14">
            <span className="eyebrow">
              {post.category} · {post.read_time}
            </span>
            <h3 className="mt-4 font-display text-3xl font-light leading-tight text-charcoal sm:text-4xl">
              {post.title}
            </h3>

            <div className="mt-8 max-w-2xl space-y-5">
              {paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="font-sans text-base leading-relaxed text-charcoal/80"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <a href="#contact" onClick={onClose} className="btn-fill mt-12">
              Start Planning Your Event
            </a>
          </div>
        </>
      )}
    </OverlayShell>
  );
}
