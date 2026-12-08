import "@/styles/pages/audience.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { seo } from "@/lib/seo";

export const metadata = seo("/who-we-help/");

export default function WhoWeHelpPage() {
  return (
    <main id="main" className="site pg-audience">
      <PageHero
        titleAs="p"
        title="Who I Help"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/06/young-family-psychologist-counseling-meeting-psychotherapy-session-scaled.jpg.webp"
        focus="40% 50%"
      >
        <div className="ph-actions">
          <PillButton href="/contact-us/" tone="lime" size="lg">
            Contact Us Today
          </PillButton>
        </div>
      </PageHero>
      <section className="tw-sec">
        <div className="tw-grid">
          <div className="tw-left">
            <p className="tw-eyebrow">WHO I HELP</p>
            <h1 className="tw-title">Who I help</h1>
          </div>
          <div className="tw-right">
            <p className="tw-body">
              Most of the families I work with are spouses, parents of adult children, or siblings. The pages
              below describe what I hear most often from each of those groups, what tends to help, and when a
              structured family intervention becomes the sensible next step.
            </p>
            <a className="tw-cta" href="/contact-us/">Contact Us <span className="arr">→</span></a>
          </div>
        </div>
      </section>
      <section className="li-why-us">
        <div className="wu-wrap">
          <p className="wu-eyebrow">Audiences</p>
          <h2>Choose the page that fits your situation</h2>
          <div className="wu-cards">
            <div className="wu-card">
              <p className="wu-label">Spouses &amp; Partners</p>
              <p className="wu-sub">Husband or wife</p>
              <p className="wu-body">
                Practical support for husbands and wives living with a partner’s drinking or drug use. What helps,
                what makes it worse, and when to bring someone in. <a href="/who-we-help/spouses/">Read more</a>.
              </p>
            </div>
            <div className="wu-card">
              <p className="wu-label">Parents of Adult Children</p>
              <p className="wu-sub">Adult son or daughter</p>
              <p className="wu-body">
                What parents can actually do once they no longer have legal authority. Boundaries, conversations,
                and when to bring someone in. <a href="/who-we-help/parents-adult-children/">Read more</a>.
              </p>
            </div>
            <div className="wu-card">
              <p className="wu-label">Siblings</p>
              <p className="wu-sub">Brother or sister</p>
              <p className="wu-body">
                Brothers and sisters carry the effects of a sibling’s addiction without being treated as affected.
                What siblings can do, and what they should not take on. <a href="/who-we-help/siblings/">Read
                more</a>.
              </p>
            </div>
            <div className="wu-card">
              <p className="wu-label">Therapists &amp; Referral Partners</p>
              <p className="wu-sub">For clinicians</p>
              <p className="wu-body">
                Information for clinicians considering an intervention referral. When to refer, what happens, how
                the family is prepared, and how I report back. <a href="/for-professionals/">Read more</a>.
              </p>
            </div>
            <div className="wu-card">
              <p className="wu-label">Employers &amp; HR</p>
              <p className="wu-sub">Workplace</p>
              <p className="wu-body">
                Guidance for employers and HR when a senior employee’s substance use is affecting the business.
                Discreet, coordinated, and outside the disciplinary process. <a href="/for-employers/">Read
                more</a>.
              </p>
            </div>
            <div className="wu-card">
              <p className="wu-label">Recovery Mentor vs Sober Companion</p>
              <p className="wu-sub">Post-treatment support</p>
              <p className="wu-body">
                The difference between a recovery mentor, a sober companion, a sponsor and a therapist, and how to
                work out which type of support actually fits. <a href="/recovery-mentor-vs-sober-companion/">Read
                more</a>.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="li-faq">
        <div className="faq-grid">
          <div className="faq-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/family-therapy-psychologist-office-2-scaled.jpg.webp"
              alt="A calm conversation with an interventionist"
              width="2560"
              height="1707"
            />
          </div>
          <div className="faq-content">
            <p className="faq-eyebrow">Frequently Asked</p>
            <h2>Frequently asked questions</h2>
            <div className="faq-list">
              <details className="faq-item">
                <summary>How do I know which page fits my situation?</summary>
                <div className="faq-answer">
                  <p>
                    Pick the page that describes who you are to the person struggling: their partner, their parent,
                    their sibling, their clinician, or their employer. Each page describes what tends to help in that
                    specific role, and when a structured family intervention becomes the sensible next step.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Which support fits my situation?</summary>
                <div className="faq-answer">
                  <p>
                    That depends on who the person struggling is to you, what has already been tried, and what kind of
                    help you need. A short call will usually make the right fit clear in ten minutes.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>How quickly can we talk?</summary>
                <div className="faq-answer">
                  <p>
                    Depends on urgency and availability. Say on the first call if it is time sensitive and I will do my
                    best to make space for you quickly.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Is this confidential?</summary>
                <div className="faq-answer">
                  <p>
                    Yes. Every conversation with me is confidential, and the people involved on your side are decided
                    with you, not assumed.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
      <section className="li-talk">
        <div className="talk-card">
          <p className="talk-eyebrow">Talk With Me</p>
          <h2>Talk with me in confidence</h2>
          <p className="talk-body">
            Call 866-826-0985 or email info@lifestyleinterventions.com to start a confidential conversation.
          </p>
          <div className="talk-btns">
            <a className="talk-btn talk-btn-primary" href="tel:8668260985">Call 866-826-0985</a>
            <a className="talk-btn talk-btn-secondary" href="mailto:info@lifestyleinterventions.com">
              Email me
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
