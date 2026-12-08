import "@/styles/components/featured-in.css";
import { featuredIn } from "@/data/shared";

/** Press logo strip. The list is rendered twice so the CSS loop has no seam. */
export function FeaturedIn({ variant }: { variant?: "roomy" | "compact" | "inline" }) {
  return (
    <section className={variant ? `fi fi-${variant}` : "fi"}>
      <h6 className="fi-eyebrow">As featured in</h6>
      <div className="fi-marquee" aria-label="Featured publications and podcasts">
        <div className="fi-track">
          {[false, true].flatMap((copy) =>
            featuredIn.map((f) => (
              <a
                key={`${f.name}-${copy}`}
                className={["fi-item", f.wordmark && "fi-word", f.invert && "fi-invert"].filter(Boolean).join(" ")}
                href={f.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={f.name}
                aria-hidden={copy || undefined}
                tabIndex={copy ? -1 : undefined}
              >
                {f.wordmark ?? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={f.logo} alt={copy ? "" : f.name} loading="eager" />
                )}
              </a>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
