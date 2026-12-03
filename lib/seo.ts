import type { Metadata } from "next";
import seoData from "@/data/seo.json";
import type { WpListItem } from "@/lib/wp";

type Entry = { title: string; description?: string; ogTitle?: string; ogDescription?: string; ogImage?: string };

/** Title, description and social tags, exactly as set in Yoast on the live site. */
export function seo(path: keyof typeof seoData): Metadata {
  return build(path, seoData[path]);
}

/** The same, for pages whose content (and Yoast settings) come from WordPress. */
export function wpSeo(path: string, doc: WpListItem): Metadata {
  return build(path, {
    title: doc.seo.title ?? `${doc.title} - Lifestyle Interventions`,
    description: doc.seo.description,
    ogImage: doc.seo.image,
  });
}

function build(path: string, e: Entry): Metadata {
  return {
    title: { absolute: e.title },
    description: e.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "Lifestyle Interventions",
      url: path,
      title: e.ogTitle ?? e.title,
      description: e.ogDescription ?? e.description,
      images: e.ogImage ? [e.ogImage] : undefined,
    },
    twitter: { card: "summary_large_image" },
  };
}
