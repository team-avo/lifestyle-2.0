import "@/styles/pages/audience.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/JsonLd";
import jsonLd from "@/data/jsonld/who-we-help-parents-adult-children.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/who-we-help/parents-adult-children/");

export default function WhoWeHelpParentsAdultChildrenPage() {
  return (
    <main id="main" className="site pg-audience">
      <JsonLd data={jsonLd} />
      <PageHero
        titleAs="p"
        title="For Parents of Adult Children"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/10/couple-doing-family-therapy-scaled.jpg.webp"
        focus="58% 50%"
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
            <p className="tw-eyebrow">SUPPORT FOR PARENTS</p>
            <h1 className="tw-title">For Parents of Adult Children</h1>
          </div>
          <div className="tw-right">
            <p className="tw-body">
              Parents of adult children keep considerable influence: money, housing, access, relationship, and the
              family’s collective position. The page describes what tends to help, what tends to enable, and when
              a structured intervention becomes the sensible next step.
            </p>
            <a className="tw-cta" href="/contact-us/">Contact Us <span className="arr">→</span></a>
          </div>
        </div>
      </section>
      <section className="li-what-we-do">
        <div className="wwd-grid">
          <div className="wwd-content">
            <p className="wwd-eyebrow">The gap nobody prepares you for</p>
            <h2>The gap nobody prepares you for</h2>
            <div className="wwd-def">
              <p className="wwd-def-label">Definition</p>
              <p className="wwd-def-body">
                Enabling means removing a consequence of substance use so no step toward change is required. Helping
                means supporting a step the person is taking themselves. The test: am I making it easier for them to
                get better, or easier for them to stay the same?
              </p>
            </div>
            <p className="wwd-context">
              You raised them. You have the same instincts you had when they were seven. They are thirty, and none
              of those instincts are legally available to you any more. You cannot consent to their treatment. You
              cannot access their records. You usually cannot compel them to do anything.
            </p>
          </div>
          <div className="wwd-image">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/close-up-family-therapy-session-scaled.jpg.webp"
              alt="A parent sitting with a difficult decision"
              loading="eager"
            />
          </div>
        </div>
      </section>
      <section className="li-who-we-serve">
        <div className="wws-wrap">
          <p className="wws-eyebrow">The question underneath</p>
          <h2>The question underneath the question</h2>
          <p className="wws-body">
            Parents ask me how to get their adult child into treatment. The more useful question is what their
            adult child currently has to do without.
          </p>
          <p className="wws-body">
            Often the answer is nothing. Housing is provided, bills are paid, legal fees are covered,
            consequences are absorbed by people who love them. That is not a criticism. It is the most natural
            response in the world, and it is usually what is keeping the situation stable.
          </p>
        </div>
      </section>
      <section className="li-two-cols">
        <div className="tc-grid">
          <div className="tc-text">
            <p className="tc-eyebrow">Helping against enabling</p>
            <h2>The line that decides most cases</h2>
            <p className="tc-body">
              Helping supports a step they are taking themselves. Paying for an assessment they booked. Driving
              them to it.
            </p>
            <p className="tc-body">
              Enabling removes a consequence so no step is required. Paying the fine. Making the excuse. Replacing
              what was sold. The test I ask parents to run each time: am I making it easier for them to get
              better, or easier for them to stay the same?
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/person-sharing-feelings-emotions-therapy-session-scaled.jpg.webp"
              alt="A parent thinking through what to do next"
              width="2560"
              height="1709"
            />
          </div>
        </div>
      </section>
      <section className="li-two-cols li-two-cols-alt">
        <div className="tc-grid tc-grid-reverse">
          <div className="tc-text">
            <p className="tc-eyebrow">Getting both parents aligned</p>
            <h2>Where most families come undone</h2>
            <p className="tc-body">
              If one parent holds a limit and the other quietly funds around it, the limit does not exist. It
              becomes a secret the family keeps from itself.
            </p>
            <p className="tc-body">
              Divorced or separated parents face this acutely, and so do parents who simply disagree about how
              serious it is. Agree between yourselves before you change anything with your child. If you cannot
              agree, get help agreeing before you get help intervening.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/09/social-worker-psychologist-talking-father-daughter-teenage-parenting-conflicts-kids-crisis-scaled.jpg.webp"
              alt="Parents talking through a plan together"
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
          <p className="lx-eyebrow">When conversations have run out</p>
          <h2>How to talk about it, and when to bring someone in</h2>
          <p>
            Choose sober, rested and unhurried. Describe rather than diagnose. Speak about yourself, what you
            saw, what you feel, what you will and will not do. Ask for something specific rather than “get
            help”. Then be quiet, and let the answer come.
          </p>
          <p>
            Most parents reach the end of what they can say alone. A structured family intervention is a
            planned, prepared meeting where the people closest to someone present a united request that they
            accept help, with treatment arranged in advance so the answer can be acted on the same day. A single
            parent is easy to dismiss. A prepared family is not.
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
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/portrait-woman-sitting-chair-holding-coffee-cup-looking-her-colleague-1-scaled.jpg.webp"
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
                <summary>Can I force my adult child into rehab?</summary>
                <div className="faq-answer">
                  <p>
                    Generally no. California has narrow provisions for involuntary psychiatric holds, and substance use
                    alone rarely meets the criteria.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Should I let them live at home?</summary>
                <div className="faq-answer">
                  <p>
                    There is no universal answer. What matters is whether the conditions are clear, agreed and actually
                    enforced.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Is giving money always enabling?</summary>
                <div className="faq-answer">
                  <p>
                    No. Paying a provider directly is different from cash. Pay the provider, not the person.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>What if my partner and I disagree?</summary>
                <div className="faq-answer">
                  <p>Resolve that first. Inconsistent parents produce no consequence at all.</p>
                </div>
              </details>
              <details className="faq-item">
                <summary>How long do I wait?</summary>
                <div className="faq-answer">
                  <p>
                    Waiting for rock bottom is one of the most damaging ideas families are given. Families usually have
                    more options earlier than they think.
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
