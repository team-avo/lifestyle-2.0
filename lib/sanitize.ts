// Reduce WordPress/Elementor HTML to plain semantic markup: keeps headings,
// paragraphs, lists, links and emphasis; drops scripts, styles, wrappers,
// classes and inline styles. The text itself is untouched, which matters for
// the legal pages.

const KEEP = "h1|h2|h3|h4|h5|h6|p|ul|ol|li|a|strong|b|em|i|br";

export function toSemanticHtml(html: string): string {
  const out = html
    .replace(/<(script|style|noscript|iframe)\b[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    // remove every tag that is not in KEEP
    .replace(new RegExp(`<(?!\\/?(?:${KEEP})\\b)[^>]*>`, "gi"), "")
    // strip attributes from kept tags, except href on <a>
    .replace(new RegExp(`<(${KEEP})\\b[^>]*>`, "gi"), (tag, name: string) => {
      if (name.toLowerCase() !== "a") return `<${name.toLowerCase()}>`;
      const href = /href="([^"]*)"/i.exec(tag)?.[1] ?? "";
      const safe = /^(https?:|mailto:|tel:|\/|#)/i.test(href) ? href : "";
      return safe ? `<a href="${safe}">` : "<a>";
    });

  // WordPress repeats the page title twice: once in the photo banner (which the
  // page draws itself) and once above the text. Drop the first, and make the
  // second a heading 2 so the page has a single heading 1.
  return out
    .replace(/<h1>[\s\S]*?<\/h1>/i, "")
    .replace(/<(\/?)h1>/gi, "<$1h2>")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
}
