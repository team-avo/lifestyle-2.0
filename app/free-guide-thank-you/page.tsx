import "@/styles/pages/free-guide-thank-you.css";
import Link from "next/link";
import { seo } from "@/lib/seo";

export const metadata = seo("/free-guide-thank-you/");

export default function FreeGuideThankYouPage() {
  return (
    <main id="main" className="site pg-free-thanks">
      <section>
        <div>
          <h1>Check Your Inbox.</h1>
          <p className="ft-lead">
            Your guide is on its way. Look for an email from <strong>Chris Howard at Lifestyle Interventions</strong>.
            It should arrive within a few minutes. If you do not see it, check your spam or promotions folder.
          </p>
        </div>
      </section>
      <section className="ft-next">
        <div>
          <h2>While You Are Here</h2>
          <p className="ft-label">Read this next</p>
          <p className="ft-link">
            <Link href="/how-to-help-a-loved-one-who-refuses-treatment-a-family-guide/">
              How to Help a Loved One Who Refuses Treatment
            </Link>
          </p>
          <hr />
          <p className="ft-label">If you need help now</p>
          <p className="ft-copy">
            Our team is available for a free, confidential consultation. No pressure. Just a conversation with someone
            who has been through this with hundreds of families.
          </p>
          <a className="ft-call" href="tel:8668260985">
            Call (866) 826-0985
          </a>
        </div>
      </section>
    </main>
  );
}
