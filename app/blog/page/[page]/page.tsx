import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogList, POSTS_PER_PAGE } from "@/components/sections/BlogList";
import { seo } from "@/lib/seo";
import { getAllPosts } from "@/lib/wp";

// /blog/page/2/ and up, at the same URLs as the live site.
export const revalidate = 3600;

type Props = { params: Promise<{ page: string }> };

export async function generateStaticParams() {
  const pages = Math.ceil((await getAllPosts()).length / POSTS_PER_PAGE);
  return Array.from({ length: Math.max(pages - 1, 0) }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return { ...seo("/blog/"), alternates: { canonical: `/blog/page/${page}/` } };
}

export default async function BlogArchivePage({ params }: Props) {
  const n = Number((await params).page);
  const pages = Math.ceil((await getAllPosts()).length / POSTS_PER_PAGE);
  if (!Number.isInteger(n) || n < 2 || n > pages) notFound();
  return <BlogList page={n} />;
}
