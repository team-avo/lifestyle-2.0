import Link from "next/link";
import "@/styles/pages/blog.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/data/site";
import { getAllPosts } from "@/lib/wp";

/** Same as the live blog. Changing it changes how many /blog/page/N/ URLs exist. */
export const POSTS_PER_PAGE = 6;

const U = "https://lifestyleinterventions.com/wp-content/uploads/2024/11";
const pageHref = (n: number) => (n === 1 ? "/blog/" : `/blog/page/${n}/`);

export async function BlogList({ page }: { page: number }) {
  const posts = await getAllPosts();
  const pages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const shown = posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  return (
    <main id="main" className="site pg-blog">
      <PageHero title="Blog" image={`${U}/matheus-ferrero-TkrRvwxjb_8-unsplash-scaled.jpg.webp`} />

      <section className="bl">
        <div className="bl-grid">
          {shown.map((p) => (
            <article key={p.slug} className="bl-card">
              <Link href={`/${p.slug}/`} className="bl-photo" tabIndex={-1} aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {p.seo.image && <img src={p.seo.image} alt="" loading="lazy" />}
              </Link>
              <h3>
                <Link href={`/${p.slug}/`}>{p.title}</Link>
              </h3>
              <p>{p.excerpt}</p>
              <Link href={`/${p.slug}/`} className="bl-more" aria-label={`Read more about ${p.title}`}>
                Read More
              </Link>
            </article>
          ))}
        </div>
        <Pagination page={page} pages={pages} />
      </section>

      <section className="bl-cta">
        <div>
          <h2>
            Ready for Change?
            <br /> Get Immediate Help Now.
          </h2>
          <PillButton href={site.phoneHref} size="lg">
            Get Help Now
          </PillButton>
        </div>
      </section>
    </main>
  );
}

/** First, last, and two either side of the current page, with dots in the gaps. */
function Pagination({ page, pages }: { page: number; pages: number }) {
  const items: (number | "…")[] = [];
  for (let n = 1; n <= pages; n++) {
    if (n === 1 || n === pages || Math.abs(n - page) <= 2) items.push(n);
    else if (items[items.length - 1] !== "…") items.push("…");
  }

  return (
    <nav className="bl-pages" aria-label="Pagination">
      {page > 1 ? <Link href={pageHref(page - 1)}>« Previous</Link> : <span>« Previous</span>}
      {items.map((n, i) =>
        n === "…" ? (
          <span key={`gap-${i}`}>…</span>
        ) : n === page ? (
          <span key={n} className="is-current" aria-current="page">
            {n}
          </span>
        ) : (
          <Link key={n} href={pageHref(n)} aria-label={`Page ${n}`}>
            {n}
          </Link>
        )
      )}
      {page < pages ? <Link href={pageHref(page + 1)}>Next »</Link> : <span>Next »</span>}
    </nav>
  );
}
