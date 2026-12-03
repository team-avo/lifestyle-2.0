import { LegalPage } from "@/components/sections/LegalPage";
import { seo } from "@/lib/seo";

export const revalidate = 3600;
export const metadata = seo("/privacy-policy/");

export default function PrivacyPolicyPage() {
  return <LegalPage title="Privacy Policy" path="/privacy-policy/" />;
}
