import "@/styles/pages/audience.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/JsonLd";
import jsonLd from "@/data/jsonld/recovery-mentor-vs-sober-companion.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/recovery-mentor-vs-sober-companion/");

export default function RecoveryMentorVsSoberCompanionPage() {
  return (
    <main id="main" className="site pg-audience">
      <JsonLd data={jsonLd} />
      <PageHero
        titleAs="p"
        title="Recovery Mentor or Sober Companion"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/10/couple-having-conversation-moment-scaled.jpg.webp"
        focus="55% 50%"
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
            <p className="tw-eyebrow">POST-TREATMENT SUPPORT</p>
            <h1 className="tw-title">Recovery Mentor or Sober Companion?</h1>
          </div>
          <div className="tw-right">
            <p className="tw-body">
              Families are given several labels: recovery mentor, sober companion, sponsor, therapist. They mean
              different things. This page describes what each one actually is, when each fits, and the questions
              that decide between them.
            </p>
            <a className="tw-cta" href="/contact-us/">Contact Us <span className="arr">→</span></a>
          </div>
        </div>
      </section>
      <section className="li-what-we-do">
        <div className="wwd-grid">
          <div className="wwd-content">
            <p className="wwd-eyebrow">Four roles families confuse</p>
            <h2>The four roles families get confused between</h2>
            <div className="wwd-def">
              <p className="wwd-def-label">Definitions</p>
              <p className="wwd-def-body">
                <strong>Therapist:</strong> a licensed clinician delivering treatment to someone who has agreed to
                attend. <strong>Sponsor:</strong> a peer in a mutual support fellowship, unpaid, working within that
                fellowship’s framework. <strong>Recovery mentor:</strong> structured practical support after
                treatment ends, when the scaffolding of a programme disappears and ordinary life
                resumes. <strong>Sober companion:</strong> closer presence, often for a defined and higher-risk
                window, such as a return home, a trip, or a specific event.
              </p>
            </div>
            <p className="wwd-context">
              A comparison table setting out the specific differences on cadence, cost, credentials and use case
              is being finalised for publication and will appear on this page once verified. Until then, the
              useful test is not the label but the question of risk and structure.
            </p>
          </div>
          <div className="wwd-image">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/medium-shot-people-sitting-together-scaled.jpg.webp"
              alt="Someone considering post-treatment support"
              loading="eager"
            />
          </div>
        </div>
      </section>
      <section className="li-who-we-serve">
        <div className="wws-wrap">
          <p className="wws-eyebrow">How to choose</p>
          <h2>How to work out which fits</h2>
          <p className="wws-body">
            The useful questions are about risk and structure, not about labels. How high is the risk in the
            next few weeks specifically? Is the problem knowing what to do, or doing it when nobody is watching?
            Is there a defined window, such as a return home, or is this ongoing? What clinical care is already
            in place, and what is this meant to sit alongside?
          </p>
          <p className="wws-body">
            A first call will get you a clear recommendation based on those questions. Sometimes the answer is a
            mentor, sometimes a companion, sometimes both in sequence, sometimes neither.
          </p>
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
      <section className="li-two-cols">
        <div className="tc-grid">
          <div className="tc-text">
            <p className="tc-eyebrow">What neither of them is</p>
            <h2>What neither one replaces</h2>
            <p className="tc-body">
              Neither replaces clinical treatment. Neither guarantees an outcome. If anyone tells you otherwise,
              ask a great many questions.
            </p>
            <p className="tc-body">
              Both are meant to sit alongside clinical care and family support, not in place of them. The right
              answer for your family often includes more than one of these, in sequence.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/rehab-patients-telling-their-stories-scaled.jpg.webp"
              alt="A conversation about what fits"
              width="2560"
              height="1673"
            />
          </div>
        </div>
      </section>
      <section className="li-expect">
        <div className="lx-wrap">
          <p className="lx-eyebrow">Practical next step</p>
          <h2>How to decide, in one call</h2>
          <p>
            The first call is a confidential conversation about what is happening at home and what
            post-treatment support would actually help. By the end of that call you will have a clear sense of
            whether a mentor, a companion, or something else is the right fit, and what setting it up would look
            like.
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
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/three-friends-learning-from-books-notebook-study-session-scaled.jpg.webp"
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
                <summary>Is a recovery mentor the same as a sponsor?</summary>
                <div className="faq-answer">
                  <p>
                    No. A sponsor is a peer within a fellowship and is unpaid. A mentor is a paid, structured role.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Do I need one if they have a therapist?</summary>
                <div className="faq-answer">
                  <p>
                    Possibly. They do different things. A therapist works in sessions; a mentor works in the gaps
                    between them.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>How long does support usually last?</summary>
                <div className="faq-answer">
                  <p>
                    That varies with the situation. I would rather describe it correctly on a call than approximate it
                    here.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Can you arrange this after treatment elsewhere?</summary>
                <div className="faq-answer">
                  <p>Yes. Mentoring often begins after a programme run by someone else.</p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Which one fits our situation?</summary>
                <div className="faq-answer">
                  <p>
                    That depends on risk, structure and what is already in place. A first call is the fastest way to
                    work it out.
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
