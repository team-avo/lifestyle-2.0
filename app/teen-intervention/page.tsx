import "@/styles/pages/audience.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/JsonLd";
import jsonLd from "@/data/jsonld/teen-intervention.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/teen-intervention/");

export default function TeenInterventionPage() {
  return (
    <main id="main" className="site pg-audience">
      <JsonLd data={jsonLd} />
      <PageHero
        titleAs="p"
        title="Teen and Young Adult Intervention"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/09/social-worker-psychologist-talking-father-daughter-teenage-parenting-conflicts-kids-crisis-scaled.jpg.webp"
        focus="62% 50%"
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
            <p className="tw-eyebrow">TEEN &amp; YOUNG ADULT</p>
            <h1 className="tw-title">Teen and Young Adult Intervention</h1>
          </div>
          <div className="tw-right">
            <p className="tw-body">
              Help for parents of a teenager or young adult who is using substances or in crisis. What changes
              when they are under 18, and what to do when they are over.
            </p>
            <a className="tw-cta" href="/contact-us/">Contact Us <span className="arr">→</span></a>
          </div>
        </div>
      </section>
      <section className="li-what-we-do">
        <div className="wwd-grid">
          <div className="wwd-content">
            <p className="wwd-eyebrow">If your child is under eighteen</p>
            <h2>You have legal authority, and that is the main practical difference</h2>
            <div className="wwd-def">
              <p className="wwd-def-label">What that means</p>
              <p className="wwd-def-body">
                You can arrange an assessment. You can consent to treatment. You do not need their agreement in the
                way you will in two years. California also has section 5585, a specific provision covering
                involuntary psychiatric holds for minors, with criteria similar to the adult 5150 provision.
              </p>
            </div>
            <p className="wwd-context">
              That legal authority is worth acting on rather than waiting out. Parents often tell me they decided
              to wait and see, and the waiting took them past the point where they could decide anything. What has
              not changed is that a child who feels ambushed, shamed or managed will dig in. Authority gets you
              the appointment. It does not get you their cooperation, and cooperation is what makes treatment
              hold.
            </p>
          </div>
          <div className="wwd-image">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/family-therapy-psychologist-office-3-scaled.jpg.webp"
              alt="A parent weighing when to act"
              loading="eager"
            />
          </div>
        </div>
      </section>
      <section className="li-who-we-serve">
        <div className="wws-wrap">
          <p className="wws-eyebrow">If your child is over eighteen</p>
          <h2>The legal picture reverses</h2>
          <p className="wws-body">
            You cannot consent to their treatment, access their records, or usually compel them to do anything.
          </p>
          <p className="wws-body">
            What you keep is substantial, though it rarely feels like it: money, housing, access, relationship,
            and the family’s collective position. Those are the levers, and most families use them
            inconsistently without noticing. The <a href="/who-we-help/parents-adult-children/">For Parents of
            Adult Children</a> page describes this in more detail.
          </p>
        </div>
      </section>
      <section className="li-two-cols">
        <div className="tc-grid">
          <div className="tc-text">
            <p className="tc-eyebrow">The specific problem with young adults</p>
            <h2>Legally independent, still financially dependent</h2>
            <p className="tc-body">
              The years between eighteen and about twenty five are where families lose their grip most often, for
              a reason worth naming.
            </p>
            <p className="tc-body">
              The young person usually still depends on you financially while being legally independent of you. So
              the family keeps paying while having no say, which is the worst of both arrangements. That gap is
              usually where the useful work is. Not in trying to regain authority you no longer have, but in
              deciding what you fund and under what conditions.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/full-shot-young-girl-talking-therapist-scaled.jpg.webp"
              alt="A parent thinking about financial boundaries"
              width="2560"
              height="1709"
            />
          </div>
        </div>
      </section>
      <section className="li-two-cols li-two-cols-alt">
        <div className="tc-grid tc-grid-reverse">
          <div className="tc-text">
            <p className="tc-eyebrow">What I would not do</p>
            <h2>Three things to avoid</h2>
            <p className="tc-body">
              Do not send a teenager somewhere you have not thoroughly checked. Programmes marketed to desperate
              parents vary enormously in quality and oversight. Ask about licensing, accreditation, staff
              credentials and crisis procedure.
            </p>
            <p className="tc-body">
              Do not involve the whole extended family. Teenagers experience a large gathering as humiliation, and
              humiliation produces secrecy. Do not make it about school performance. It is usually the first thing
              parents raise and the least persuasive thing to the young person.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/close-up-couple-therapy-scaled.jpg.webp"
              alt="A parent talking with a teenager"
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
          <p className="lx-eyebrow">What tends to work</p>
          <h2>Fewer people, specific observations, concrete asks</h2>
          <p>
            Fewer people in the room. A sober, unhurried moment. Describing specific things you have seen rather
            than labelling them. Asking for something concrete, such as one appointment, rather than a
            commitment to change.
          </p>
          <p>
            Then being quiet, and letting the answer come. The small ask is almost always more effective than
            the sweeping one, and it is what builds the next step rather than closing the door.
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
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/couple-doing-family-therapy-scaled.jpg.webp"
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
                <summary>Can I force my teenager into treatment?</summary>
                <div className="faq-answer">
                  <p>
                    If they are under eighteen you can generally consent to treatment on their behalf. The practical
                    question is different from the legal one, because cooperation and outcome are closely linked and a
                    child who feels ambushed will dig in.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>What changes when they turn eighteen?</summary>
                <div className="faq-answer">
                  <p>
                    Almost everything legally. You can no longer consent to treatment or access records. What you keep
                    is substantial, though it rarely feels like it: money, housing, access, relationship, and the
                    family’s collective position.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Should the whole family be in the room?</summary>
                <div className="faq-answer">
                  <p>
                    Usually not for a teenager. Fewer people works better. Teenagers experience a large gathering as
                    humiliation, and humiliation produces secrecy.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>What is a 5585 hold?</summary>
                <div className="faq-answer">
                  <p>
                    The California provision covering involuntary psychiatric holds for minors. The criteria are similar
                    to the adult 5150 provision.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>My child is nineteen and still lives at home. What are my options?</summary>
                <div className="faq-answer">
                  <p>
                    You have no legal authority, but you have housing and money. That is usually where the conversation
                    starts. The <a href="/who-we-help/parents-adult-children/">For Parents of Adult Children</a> page
                    describes this in more detail.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>How do I choose a programme for a teenager?</summary>
                <div className="faq-answer">
                  <p>
                    Ask about licensing, accreditation, staff credentials and crisis procedure. Be cautious of anyone
                    marketing heavily to worried parents.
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
