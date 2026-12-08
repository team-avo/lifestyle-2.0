import "@/styles/pages/audience.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/JsonLd";
import jsonLd from "@/data/jsonld/for-professionals.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/for-professionals/");

export default function ForProfessionalsPage() {
  return (
    <main id="main" className="site pg-audience">
      <JsonLd data={jsonLd} />
      <PageHero
        titleAs="p"
        title="For Therapists and Referral Partners"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/10/mental-issues-group-people-having-psychotherapy-session-scaled.jpg.webp"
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
            <p className="tw-eyebrow">FOR CLINICIANS</p>
            <h1 className="tw-title">For Therapists and Referral Partners</h1>
          </div>
          <div className="tw-right">
            <p className="tw-body">
              I work with the family around a planned, prepared conversation with a person who is struggling, and
              coordinate treatment placement so a yes can be acted on immediately. Referrals from clinicians are
              welcome. I do not diagnose, do not deliver clinical treatment, and do not take referral fees.
            </p>
            <a className="tw-cta" href="/contact-us/">Contact Us <span className="arr">→</span></a>
          </div>
        </div>
      </section>
      <section className="li-what-we-do">
        <div className="wwd-grid">
          <div className="wwd-content">
            <p className="wwd-eyebrow">When a referral fits</p>
            <h2>When a referral tends to make sense</h2>
            <div className="wwd-def">
              <p className="wwd-def-label">Common referral signals</p>
              <p className="wwd-def-body">
                The client is not attending, or is attending without engaging. The family is destabilising the work
                faster than sessions can repair it. Someone needs a structured, prepared conversation that falls
                outside your scope. Placement is needed quickly and the family cannot navigate it alone. Or the
                family, rather than the client, is the group that needs the intervention.
              </p>
            </div>
            <p className="wwd-context">
              If any of those describe what you are seeing, an intervention referral may fit. Call and describe
              the situation, and I will tell you honestly whether it is the right approach or whether something
              else would serve better.
            </p>
          </div>
          <div className="wwd-image">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/colleagues-studying-library-while-using-laptop-notebooks-scaled.jpg.webp"
              alt="A clinician considering a referral"
              loading="eager"
            />
          </div>
        </div>
      </section>
      <section className="li-two-cols">
        <div className="tc-grid">
          <div className="tc-text">
            <p className="tc-eyebrow">What I actually do</p>
            <h2>What I do, and what I do not</h2>
            <p className="tc-body">
              I assess the situation with the family. I decide with them who should be in the room. I prepare and
              rehearse everyone beforehand. I lead the conversation. I coordinate admission with the treatment
              provider. The meeting is the shortest part. Preparation is where most of the work sits.
            </p>
            <p className="tc-body">
              I do not diagnose. I do not deliver clinical treatment. I do not operate a treatment facility, and I
              do not take referral fees from the centres I place people into. That last point matters for referral
              partners, because a financial relationship between an interventionist and a treatment centre can
              influence where a client is sent.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/mental-issues-group-people-having-psychotherapy-session-scaled.jpg.webp"
              alt="Preparing a family for a structured conversation"
              width="2560"
              height="1709"
            />
          </div>
        </div>
      </section>
      <section className="li-two-cols li-two-cols-alt">
        <div className="tc-grid tc-grid-reverse">
          <div className="tc-text">
            <p className="tc-eyebrow">The two models</p>
            <h2>The two models I work in</h2>
            <p className="tc-body">
              I use the Johnson Model and the Invitational Model. One is more direct. The other invites the person
              in from the start.
            </p>
            <p className="tc-body">
              Which one fits depends on the family and the person, not on a fixed preference. That is decided
              during planning, alongside the referring clinician where that is useful.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/people-sharing-feelings-emotions-group-therapy-session-1-scaled.jpg.webp"
              alt="A family meeting with an interventionist"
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
          <p className="lx-eyebrow">How I work with you</p>
          <h2>Working alongside your practice</h2>
          <p>
            The exact referral workflow, including what is shared back and with what consent, is being finalised
            for publication and I would rather describe it correctly on a call than approximate it here. In
            practice, I hold the boundary that you are the client’s clinician and I am a discrete engagement
            around a specific conversation and placement.
          </p>
          <p>
            Call me first to describe the situation. I will tell you whether an intervention is what the case
            needs, or whether something else fits better.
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
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/authentic-scene-young-person-undergoing-psychological-therapy-2-scaled.jpg.webp"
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
                <summary>Do you take referral fees?</summary>
                <div className="faq-answer">
                  <p>No. I do not operate a treatment facility and I do not take referral fees.</p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Will you take over my client?</summary>
                <div className="faq-answer">
                  <p>
                    No. My work is a discrete engagement around a specific conversation and placement.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>What if I am not sure an intervention is right?</summary>
                <div className="faq-answer">
                  <p>
                    Call me and describe the situation. I will tell you honestly if I think something else fits better.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Do you work outside Los Angeles?</summary>
                <div className="faq-answer">
                  <p>
                    Yes. I travel where that is the right approach and coordinate remotely where it is not.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>How quickly can you respond?</summary>
                <div className="faq-answer">
                  <p>
                    That depends on urgency and availability. Say on the first call if it is time sensitive.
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
