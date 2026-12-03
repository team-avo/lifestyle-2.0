import { stripTags } from "@/lib/wp";

export type TocItem = { id: string; text: string; children: { id: string; text: string }[] };

/**
 * Gives every h2 and h3 in a post an id and returns the matching table of
 * contents, with h3s nested under the h2 before them.
 */
export function withToc(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();

  const out = html.replace(/<(h[23])\b([^>]*)>([\s\S]*?)<\/\1>/gi, (whole, tag: string, attrs: string, inner: string) => {
    const text = stripTags(inner);
    if (!text) return whole;
    const base = text.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
    const own = /\bid="([^"]+)"/i.exec(attrs)?.[1];
    let id = own ?? base;
    for (let n = 2; !own && used.has(id); n++) id = `${base}-${n}`;
    used.add(id);

    const parent = toc[toc.length - 1];
    if (tag.toLowerCase() === "h3" && parent) parent.children.push({ id, text });
    else toc.push({ id, text, children: [] });
    return own ? whole : `<${tag}${attrs} id="${id}">${inner}</${tag}>`;
  });

  return { html: out, toc };
}
