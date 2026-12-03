import { BlogList } from "@/components/sections/BlogList";
import { seo } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = seo("/blog/");

export default function BlogPage() {
  return <BlogList page={1} />;
}
