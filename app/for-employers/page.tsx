import "@/styles/pages/audience.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/JsonLd";
import jsonLd from "@/data/jsonld/for-employers.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/for-employers/");

export default function ForEmployersPage() {
  return (
    <main id="main" className="site pg-audience">
      <JsonLd data={jsonLd} />
      <PageHero
        titleAs="p"
        title="For Employers and HR"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/10/medium-shot-people-learning-together-office-scaled.jpg.webp"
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
            <p className="tw-eyebrow">FOR EMPLOYERS &amp; HR</p>
            <h1 className="tw-title">For Employers and HR</h1>
          </div>
          <div className="tw-right">
            <p className="tw-body">
              I work with employers, and where appropriate the family, to plan a structured conversation with a
              senior employee whose substance use is affecting the business. I coordinate treatment placement so
              there is a next step ready. This sits alongside your own HR and legal process rather than replacing
              it.
            </p>
            <a className="tw-cta" href="/contact-us/">Contact Us <span className="arr">→</span></a>
          </div>
        </div>
      </section>
      <section className="li-what-we-do">
        <div className="wwd-grid">
          <div className="wwd-content">
            <p className="wwd-eyebrow">The position employers face</p>
            <h2>The position employers usually find themselves in</h2>
            <div className="wwd-def">
              <p className="wwd-def-label">Definition</p>
              <p className="wwd-def-body">
                A workplace intervention is a planned, prepared conversation with a person whose substance use is
                affecting their work, and a coordinated route into treatment so a yes can be acted on the same day.
              </p>
            </div>
            <p className="wwd-context">
              Performance has slipped in a way that is noticeable but hard to document. Colleagues have started
              covering. Nobody wants to be the person who raises it. By the time HR is formally involved, the
              options have usually narrowed to process. That is late, and it is expensive in every sense.
            </p>
          </div>
          <div className="wwd-image">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/cheerful-positive-mature-female-boss-stylish-eyewear-holding-engineering-blueprints-talented-skilled-young-architect-smiling-happily-praising-him-excellent-work-job-career-success-scaled.jpg.webp"
              alt="An executive facing a difficult conversation"
              loading="eager"
            />
          </div>
        </div>
      </section>
      <section className="li-two-cols">
        <div className="tc-grid">
          <div className="tc-text">
            <p className="tc-eyebrow">Discretion</p>
            <h2>Discretion, which is usually the first question</h2>
            <p className="tc-body">
              Senior people have professional exposure, and that concern is legitimate rather than something to
              talk them out of. Arrangements can be made so that only the people who genuinely need to be involved
              are involved.
            </p>
            <p className="tc-body">
              Every conversation with me is confidential. What happens inside your organisation is governed by
              your own policies. I coordinate around them.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/medium-shot-people-learning-together-office-scaled.jpg.webp"
              alt="A quiet, confidential meeting"
              width="2560"
              height="1709"
            />
          </div>
        </div>
      </section>
      <section className="li-two-cols li-two-cols-alt">
        <div className="tc-grid tc-grid-reverse">
          <div className="tc-text">
            <p className="tc-eyebrow">What this is not</p>
            <h2>What this is, and what this is not</h2>
            <p className="tc-body">
              This is not a disciplinary process, a fitness for duty evaluation, or a legal assessment. It sits
              alongside those and should not replace advice from your own employment counsel.
            </p>
            <p className="tc-body">
              I do not diagnose, and I do not deliver clinical treatment. Employment law, ADA, FMLA and fitness
              for duty are the domain of your own counsel. I coordinate placement and preparation, and I stay in
              my lane on the rest.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/corporate-workers-brainstorming-together-1-scaled.jpg.webp"
              alt="Discussing a planned intervention"
              width="2560"
              height="1673"
            />
          </div>
        </div>
      </section>
      <section className="li-why-us">
        <div className="wu-wrap">
          <p className="wu-eyebrow">Why Us</p>
          <h2>Why families and clinicians choose to work with me</h2>
          <div className="wu-cards">
            <div className="wu-card">
              <p className="wu-label">CADC-III</p>
              <p className="wu-sub">Credentialed</p>
              <p className="wu-body">
                I hold the Certified Alcohol and Drug Counselor III credential (Sober College), one of the
                highest-level counseling credentials in California.
              </p>
            </div>
            <div className="wu-card">
              <p className="wu-label">CCMI-M</p>
              <p className="wu-sub">Intervention-specific</p>
              <p className="wu-body">
                I also hold the Certified Case Manager Interventionist credential (Breining Institute), the
                dedicated intervention-methodology credential. The strongest practitioners hold both.
              </p>
            </div>
            <div className="wu-card">
              <p className="wu-label">2 Models</p>
              <p className="wu-sub">Matched to your family</p>
              <p className="wu-body">
                I work in both the Johnson Model and the Invitational Model, and recommend the one that actually
                fits your family’s situation.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="li-expect">
        <div className="lx-wrap">
          <p className="lx-eyebrow">The first call</p>
          <h2>What to expect when you call</h2>
          <p>
            The first call is a confidential conversation about what is happening at work and what your options
            look like, before you decide anything. I will ask about the person, the role, the pattern, and what
            has already been tried inside the organisation.
          </p>
          <p>
            By the end of that call you will have a clear sense of whether an intervention fits, what that would
            look like practically, and what to line up with your own counsel before proceeding.
          </p>
          <div className="lx-danger">
            <p>
              If someone you love is in immediate danger, call 911. If they are talking about not wanting to be
              here, call or text 988. Los Angeles County residents can reach the Department of Mental Health
              ACCESS line on 800-854-7771.
            </p>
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
      <section className="li-faq">
        <div className="faq-grid">
          <div className="faq-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/psychological-difficulties-nice-smart-man-explaining-problem-his-patients-while-working-as-professional-psychologist-scaled.jpg.webp"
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
                <summary>Can an employer require treatment?</summary>
                <div className="faq-answer">
                  <p>
                    That is a legal question for your own counsel, and the answer depends on your jurisdiction, your
                    policies and the role. I can tell you what an intervention can practically do, and how it fits
                    alongside your own process.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Does the family have to be involved?</summary>
                <div className="faq-answer">
                  <p>
                    Not always. Sometimes the most effective room includes colleagues rather than relatives. We decide
                    that during planning.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>What if they refuse?</summary>
                <div className="faq-answer">
                  <p>
                    Refusal is common and rarely final. What matters most is what the organisation does consistently
                    afterwards.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Is this confidential?</summary>
                <div className="faq-answer">
                  <p>
                    Conversations with me are confidential. What happens inside your organisation is governed by your
                    own policies.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Do you work with companies outside Los Angeles?</summary>
                <div className="faq-answer">
                  <p>
                    Yes, travelling where that is the right approach and coordinating remotely where it is not.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
