import "@/styles/pages/audience.css";
import { JsonLd } from "@/components/JsonLd";
import jsonLd from "@/data/jsonld/mental-health-crisis.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/mental-health-crisis/");

export default function MentalHealthCrisisPage() {
  return (
    <main id="main" className="site pg-audience">
      <JsonLd data={jsonLd} />
      <section className="tw-banner">
        <div
          className="tw-bg"
          style={{ backgroundImage: "url('https://lifestyleinterventions.com/wp-content/uploads/2026/10/medium-shot-people-sitting-scaled.jpg.webp')" }}
        />
        <div className="tw-banner-inner">
          <div className="tw-banner-title">Mental Health Crisis Support for Families</div>
          <a className="tw-banner-cta" href="/contact-us/">
            Contact Us Today <span className="arr">→</span>
          </a>
        </div>
      </section>
      <section className="tw-sec">
        <div className="tw-grid">
          <div className="tw-left">
            <p className="tw-eyebrow">CRISIS SUPPORT</p>
            <h1 className="tw-title">Mental Health Crisis Support for Families</h1>
          </div>
          <div className="tw-right">
            <p className="tw-body">
              What to do when a family member is in a mental health crisis in Los Angeles. Who to call, what a
              5150 hold is, and when a structured intervention helps.
            </p>
            <a className="tw-cta" href="/contact-us/">Contact Us <span className="arr">→</span></a>
          </div>
        </div>
      </section>
      <section className="li-what-we-do">
        <div className="wwd-grid">
          <div className="wwd-content">
            <p className="wwd-eyebrow">If this is happening right now</p>
            <h2>Who to call, in order</h2>
            <div className="wwd-def">
              <p className="wwd-def-label">Emergency numbers</p>
              <p className="wwd-def-body">
                If there is immediate danger to life, call 911. Say clearly that this is a mental health crisis, and
                describe what you have seen rather than what you fear. For a mental health crisis that is not
                immediately life threatening, the 988 Suicide and Crisis Lifeline is confidential, available at any
                hour, and carries no cost to the caller. Los Angeles County residents can reach the Department of
                Mental Health ACCESS line on 800-854-7771.
              </p>
            </div>
            <p className="wwd-context">
              That ACCESS line can dispatch a mobile crisis team, which is often a better fit than a patrol
              response.
            </p>
          </div>
          <div className="wwd-image">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/woman-consulting-therapist-clinic-scaled.jpg.webp"
              alt="A family seeking crisis support"
              loading="eager"
            />
          </div>
        </div>
      </section>
      <section className="li-who-we-serve">
        <div className="wws-wrap">
          <p className="wws-eyebrow">What families get wrong about holds</p>
          <h2>Three things that surprise almost every family</h2>
          <p className="wws-body">
            A 5150 hold is a 72 hour involuntary psychiatric hold under California law. It allows certain
            trained professionals to detain someone for evaluation when a mental health disorder makes them a
            danger to themselves, a danger to others, or gravely disabled.
          </p>
          <p className="wws-body">
            You cannot place one yourself. Only peace officers, designated county mental health professionals
            and certain approved facility staff have that authority. Substance use alone usually does not
            qualify, because the criteria require a mental health disorder. And it is an evaluation, not a
            treatment plan. The 72 hours buys assessment time. Sometimes that is all it buys.
          </p>
          <p className="wws-body">
            There is a fuller explanation on the dedicated page
            about <a href="/what-is-a-5150-hold-california/">5150 holds</a>, including what a 5250 is and how
            the process works for minors.
          </p>
        </div>
      </section>
      <section className="li-two-cols">
        <div className="tc-grid">
          <div className="tc-text">
            <p className="tc-eyebrow">When it is both</p>
            <h2>Mental health and substance use together</h2>
            <p className="tc-body">
              Many of the families I work with are dealing with a mental health condition and substance use at the
              same time, which is often called dual diagnosis or co-occurring conditions.
            </p>
            <p className="tc-body">
              That combination is where families most often get bounced between services: too unwell for one
              programme, not the right fit for another. Treating one side alone frequently does not hold.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/mad-guy-is-sitting-with-his-wife-sofa-looking-her-he-is-pointing-his-head-meaning-she-is-crazy-girl-is-talking-therapist-scaled.jpg.webp"
              alt="A clinician considering a co-occurring case"
              width="2560"
              height="1709"
            />
          </div>
        </div>
      </section>
      <section className="li-two-cols li-two-cols-alt">
        <div className="tc-grid tc-grid-reverse">
          <div className="tc-text">
            <p className="tc-eyebrow">What a structured intervention does here</p>
            <h2>Interventions work on patterns, not on emergencies</h2>
            <p className="tc-body">
              An intervention is usually associated with addiction. It applies to mental health situations too,
              and the principle is the same: a planned, prepared conversation where the people closest to someone
              present a united request that they accept help.
            </p>
            <p className="tc-body">
              What changes is the detail. Who should be in the room looks different when psychosis, mania or
              severe depression is involved. The timing matters more. And in some situations a planned
              conversation is not the right tool at all. If someone is acutely psychotic, actively suicidal, or in
              a medical emergency, that is not the moment for a family meeting. That is the moment for 911, 988 or
              a mobile crisis team.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/couple-having-conversation-moment-scaled.jpg.webp"
              alt="A family planning next steps"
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
          <p className="lx-eyebrow">When a conversation is not the right tool</p>
          <h2>Interventions work on patterns, not on emergencies</h2>
          <p>
            I want to be direct about this, because a page like this could easily imply that an intervention is
            always the answer.
          </p>
          <p>
            If someone is acutely psychotic, actively suicidal, or in a medical emergency, that is not the
            moment for a family meeting. That is the moment for 911, 988 or a mobile crisis team. The planned
            conversation comes afterwards, if and when the pattern needs to change.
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
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/therapist-talking-couple-scaled.jpg.webp"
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
                <summary>What is a 5150 hold?</summary>
                <div className="faq-answer">
                  <p>
                    A 72 hour involuntary psychiatric hold under California law, for someone who is a danger to
                    themselves, a danger to others, or gravely disabled as a result of a mental health disorder.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Can I have my family member placed on a hold?</summary>
                <div className="faq-answer">
                  <p>
                    Not directly. You can request an evaluation and describe what you have observed. The decision
                    belongs to the responding professional.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Can a hold force someone into addiction treatment?</summary>
                <div className="faq-answer">
                  <p>
                    No. It is a psychiatric provision, and substance use alone rarely meets the criteria.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>What if they refuse help but are not in danger?</summary>
                <div className="faq-answer">
                  <p>
                    That is the most common situation and it is where a planned conversation usually fits. Legal options
                    in California are narrow.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Do you work with mental health crises, not just addiction?</summary>
                <div className="faq-answer">
                  <p>
                    Yes. I work with families facing substance use, alcohol concerns and mental health struggles.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>What is the ACCESS line?</summary>
                <div className="faq-answer">
                  <p>
                    The Los Angeles County Department of Mental Health line on 800-854-7771, which can dispatch a mobile
                    crisis team.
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
