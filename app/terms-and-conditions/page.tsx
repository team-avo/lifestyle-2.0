import { LegalPage } from "@/components/sections/LegalPage";
import { seo } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = seo("/terms-and-conditions/");

export default function TermsPage() {
  return <LegalPage title="Terms & Service" path="/terms-and-conditions/" className="pg-terms" />;
}
