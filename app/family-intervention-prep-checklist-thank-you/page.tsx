import "@/styles/pages/family-intervention-prep-checklist-thank-you.css";
import { Gap } from "@/components/primitives/Gap";
import { seo } from "@/lib/seo";

export const metadata = seo("/family-intervention-prep-checklist-thank-you/");

export default function FamilyInterventionPrepChecklistThankYouPage() {
  return (
    <main id="main" className="site pg-family-intervention-prep-checklist-thank-you">
      <div className="site-main" id="content">
        <div className="page-header">
          <h1 className="entry-title">Your Free Checklist Is on the Way</h1>
        </div>
        <div className="page-content">
          <div className="tg-wrap">
            <section className="tg-hero">
              <div className="tg-hero-inner">
                <div className="tg-success" aria-hidden="true" />
                <p className="eb">Thank You</p>
                <h1>Your checklist is on its way</h1>
                <p className="sub">
                  Your free checklist is ready. You can download it right here, or save this page to read later.
                </p>
                <p>
                  <a
                    className="tg-cta-primary"
                    href="https://lifestyleinterventions.com/wp-content/uploads/2026/07/Lifestyle-Interventions-Family-Intervention-Prep-Checklist.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    download=""
                  >
                    Download the checklist (PDF) ↓
                  </a>
                </p>
              </div>
            </section>
            <section className="tg-divider">
              <div className="tg-div-inner">
                <h2>Ready to talk it through?</h2>
                <p>
                  When you’re ready, reach out to talk with our team about your situation and your options.
                </p>
                <div className="tg-btn-row">
                  <a className="cta-sage" href="/about/">Schedule a Consultation →</a>
                  <br />
                  <a className="cta-outline" href="tel:8668260985">Call (866) 826-0985</a>
                </div>
                <Gap />
              </div>
            </section>
            <section className="tg-res">
              <div className="head">
                <p className="eb">While You’re Here</p>
                <h2>More resources for families</h2>
              </div>
              <div className="tg-grid">
                <a className="tg-card" href="/crisis-interventions/">
                  <Gap />
                  <div className="pico">C</div>
                  <h3>Crisis Interventions</h3>
                  <p>How our team supports families navigating urgent situations.</p>
                  <div className="arrow">Learn more →</div>
                </a>
                <a className="tg-card" href="/family-support-services/">
                  <div className="pico">F</div>
                  <h3>Family Support Services</h3>
                  <p>Ongoing guidance for families through every stage of recovery.</p>
                  <div className="arrow">Learn more →</div>
                </a>
                <a className="tg-card" href="/signature-support-services/">
                  <div className="pico">M</div>
                  <h3>Mentoring &amp; Recovery Support</h3>
                  <p>Long term mentoring for individuals building a stronger foundation.</p>
                  <div className="arrow">Learn more →</div>
                </a>
                <a className="tg-card" href="/how-a-family-intervention-works/">
                  <div className="pico">G</div>
                  <h3>How a Family Intervention Works</h3>
                  <p>A related guide that walks through the steps and what to expect.</p>
                  <div className="arrow">Read the guide →</div>
                </a>
              </div>
            </section>
            <section className="tg-safety">
              <div className="crisis-box">
                <p>
                  <strong>If someone is in immediate danger, call 911.</strong> For free, confidential, 24/7 crisis
                  support, call or text <strong>988</strong> (the Suicide &amp; Crisis Lifeline), or chat
                  at <a href="https://988lifeline.org/" target="_blank" rel="noopener noreferrer">988lifeline.org</a>.
                </p>
              </div>
            </section>
            <Gap />
          </div>
        </div>
      </div>
    </main>
  );
}
