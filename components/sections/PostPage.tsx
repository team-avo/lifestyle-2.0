import "@/styles/pages/post.css";
import { PageHero } from "@/components/sections/PageHero";
import { TableOfContents } from "@/components/sections/TableOfContents";
import { WpBody } from "@/components/sections/WpBody";
import { site } from "@/data/site";
import { withToc } from "@/lib/toc";
import type { WpDoc } from "@/lib/wp";

/** Blog post: photo hero, breadcrumb, body from WordPress, contents sidebar. */
export function PostPage({ post }: { post: WpDoc }) {
  const { html, toc } = withToc(post.content);

  return (
    <main id="main" className="site pg-post">
      <PageHero variant="post" title={post.title} image={post.seo.image} />
      <div className="po">
        <article className="po-main">
          <nav className="po-crumbs" aria-label="Breadcrumb">
            <a href="/">Home</a> » <a href="/blog/">Blog</a> » {post.title}
          </nav>
          <WpBody html={html} className="po-body" />
        </article>
        <aside className="po-side">
          {toc.length > 0 && <TableOfContents items={toc} />}
          <div className="po-cta">
            <div className="po-cta-photo" />
            <div className="po-cta-text">
              <h4>Ready to be Mentored?</h4>
              <p>Contact us for more information today.</p>
              <a href={site.phoneHref}>Call Now</a>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
