import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllPages, getAllPosts, getPageByPath, getPost, pathOf } from "@/lib/wp";
import { isWpTopLevelPage } from "@/data/wp-routes";
import { PostPage } from "@/components/sections/PostPage";
import { WpPage } from "@/components/sections/WpPage";
import { wpSeo } from "@/lib/seo";

/*
  Root-level slugs from WordPress, at their exact live URLs:
  - all blog posts (they live at the root, e.g. /detaching-with-love/)
  - the 42 interventionist-{state|city} location pages, Malibu, and a few one-off pages
  Hand-built routes under app/ (e.g. /about/) take precedence over this one.
*/

export const dynamicParams = false;
export const revalidate = 3600;

export async function generateStaticParams() {
  const [posts, pages] = await Promise.all([getAllPosts(), getAllPages()]);
  const pageSlugs = pages.filter((p) => isWpTopLevelPage(pathOf(p.link))).map((p) => p.slug);
  return [...posts.map((p) => p.slug), ...pageSlugs].map((slug) => ({ slug }));
}

async function load(slug: string) {
  const post = await getPost(slug);
  if (post) return { kind: "post" as const, doc: post };
  const page = await getPageByPath(`/${slug}/`);
  if (page) return { kind: "page" as const, doc: page };
  return null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const found = await load(slug);
  return found ? wpSeo(`/${slug}/`, found.doc) : {};
}

export default async function SlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = await load(slug);
  if (!found) notFound();

  return found.kind === "post" ? <PostPage post={found.doc} /> : <WpPage page={found.doc} />;
}
