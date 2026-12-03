import "@/styles/pages/wp-page.css";
import { WpBody } from "@/components/sections/WpBody";
import type { WpDoc } from "@/lib/wp";

/**
 * Pages served from WordPress as they are: the state and city pages, Malibu and
 * a few one-offs. Each one brings its own hero, sections and styles.
 */
export function WpPage({ page }: { page: WpDoc }) {
  const body = <WpBody html={page.content} />;

  return (
    <main id="main" className="site pg-wp">
      {page.template === "elementor_header_footer" ? (
        body
      ) : (
        <div className="site-main">
          <div className="page-content">{body}</div>
        </div>
      )}
    </main>
  );
}
