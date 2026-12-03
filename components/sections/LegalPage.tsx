import "@/styles/pages/legal.css";
import { toSemanticHtml } from "@/lib/sanitize";
import { getPageByPath } from "@/lib/wp";

/**
 * Legal pages show the WordPress text word for word (pulled at build, refreshed
 * hourly), so client edits carry over. If WordPress cannot be reached the build
 * fails rather than publishing something else.
 */
export async function LegalPage({ title, path, className }: { title: string; path: string; className?: string }) {
  const page = await getPageByPath(path);
  if (!page) throw new Error(`Legal page not found in WordPress: ${path}`);

  return (
    <main id="main" className={["site pg-legal", className].filter(Boolean).join(" ")}>
      <section className="lg-hero">
        <h1>{title}</h1>
      </section>
      <div className="lg-text" dangerouslySetInnerHTML={{ __html: toSemanticHtml(page.content) }} />
    </main>
  );
}
