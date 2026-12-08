import "@/styles/pages/audience.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/JsonLd";
import jsonLd from "@/data/jsonld/who-we-help-spouses.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/who-we-help/spouses/");

export default function WhoWeHelpSpousesPage() {
  return (
    <main id="main" className="site pg-audience">
      <JsonLd data={jsonLd} />
      <PageHero
        titleAs="p"
        title="For Spouses and Partners"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/10/full-shot-couple-undergoing-therapy-scaled.jpg.webp"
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
            <p className="tw-eyebrow">SUPPORT FOR PARTNERS</p>
            <h1 className="tw-title">For Spouses and Partners</h1>
          </div>
          <div className="tw-right">
            <p className="tw-body">
              I work with husbands and wives of people who are drinking or using drugs. Below is what I hear most
              from partners, what tends to help, what tends to make it worse, and how to know when a structured
              family intervention is the sensible next step.
            </p>
            <a className="tw-cta" href="/contact-us/">Contact Us <span className="arr">→</span></a>
          </div>
        </div>
      </section>
      <section className="li-what-we-do">
        <div className="wwd-grid">
          <div className="wwd-content">
            <p className="wwd-eyebrow">Why partners wait longer</p>
            <h2>Why partners wait longer than anyone else</h2>
            <div className="wwd-def">
              <p className="wwd-def-label">Definition</p>
              <p className="wwd-def-body">
                A high functioning alcoholic is someone whose drinking is causing real harm at home while their work
                life and outward presentation look fine. The damage is inside the marriage before it is visible
                outside it.
              </p>
            </div>
            <p className="wwd-context">
              Parents talk about a struggling child. Partners often feel the problem reflects on the marriage
              itself, so they say nothing. If you are waiting for a visible collapse before you are allowed to
              act, you may be waiting a very long time.
            </p>
          </div>
          <div className="wwd-image">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/angry-boyfriend-couple-therapy-while-girlfriend-is-crying-relationship-difficulties-scaled.jpg.webp"
              alt="A partner sitting with a difficult decision"
              loading="eager"
            />
          </div>
        </div>
      </section>
      <section className="li-who-we-serve">
        <div className="wws-wrap">
          <p className="wws-eyebrow">What partners tell me</p>
          <h2>What I hear most often from husbands and wives</h2>
          <p className="wws-body">
            You have become the person who manages impressions for two people. You watch the level in the bottle
            and say nothing about it. You have stopped inviting people over. You are the only one who knows how
            bad it actually is. You have started wondering whether you are the problem.
          </p>
          <p className="wws-body">
            None of that means the marriage is over. It does mean the situation is being held up by one person,
            and that is not sustainable.
          </p>
        </div>
      </section>
      <section className="li-two-cols">
        <div className="tc-grid">
          <div className="tc-text">
            <p className="tc-eyebrow">What tends to make it worse</p>
            <h2>Habits that keep the situation stable</h2>
            <p className="tc-body">
              Pouring it away moves the drinking somewhere less visible rather than reducing it. Ultimatums you
              will not enforce teach that your limits can be waited out. Arguing during intoxication rarely lands,
              because very little said to someone who has been drinking heavily is remembered or acted on.
            </p>
            <p className="tc-body">
              Covering, the call to their employer, the excuse to family, removes a consequence that might
              otherwise have registered. Counting drinks turns you into a supervisor, and marriages rarely survive
              that role.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/full-shot-couple-undergoing-therapy-scaled.jpg.webp"
              alt="Reflection on a difficult marriage"
              width="2560"
              height="1709"
            />
          </div>
        </div>
      </section>
      <section className="li-two-cols li-two-cols-alt">
        <div className="tc-grid tc-grid-reverse">
          <div className="tc-text">
            <p className="tc-eyebrow">What tends to help</p>
            <h2>Small choices that change the pressure</h2>
            <p className="tc-body">
              Choose a sober morning rather than an evening. Describe what you saw rather than applying a label.
              Ask for something specific, such as an assessment with a named person on a named day, rather than
              “get help”.
            </p>
            <p className="tc-body">
              If there are children, their safety comes before any strategy. Drink driving with a child in the car
              is not a marital problem to manage. If there is violence or a threat of it, that changes everything.
              Leave and get help. Get your own support, whether that is Al-Anon, a therapist or one friend who
              knows the truth. Carrying this alone is what wears partners down fastest.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/front-view-patient-psychologist-scaled.jpg.webp"
              alt="Speaking with someone who understands"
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
          <p className="lx-eyebrow">The safety point nobody mentions</p>
          <h2>Do not let a heavy drinker stop suddenly and alone</h2>
          <p>
            Alcohol withdrawal can be medically dangerous and in some cases life threatening. Detox from alcohol
            should be medically supervised. If you are worried about how someone will come off drinking, talk to
            a doctor or a treatment centre before they try to stop.
          </p>
          <p>
            Most spouses reach a point where they have said everything they know how to say. That is usually
            when a structured family intervention becomes the sensible next step: a planned meeting where the
            people closest to someone present a united request that they accept help. A spouse alone is easy to
            dismiss. A prepared group is much harder to dismiss.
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
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/team-working-together-project-1-scaled.jpg.webp"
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
                <summary>Can I make my husband or wife stop drinking?</summary>
                <div className="faq-answer">
                  <p>
                    No. You cannot control another adult’s drinking. You can change what surrounds it, which often
                    changes the pressure they feel to address it.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Should I threaten to leave?</summary>
                <div className="faq-answer">
                  <p>
                    Only if you mean it. An ultimatum you will not act on teaches that your limits can be waited out.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>They are functioning fine at work. Is it still a problem?</summary>
                <div className="faq-answer">
                  <p>
                    It can be. Functioning describes their output, not their relationship with alcohol.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Is it enabling to pay the bills?</summary>
                <div className="faq-answer">
                  <p>
                    It depends what the payment protects. Keeping a household running is not the same as covering the
                    specific consequences of drinking.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Should I stage an intervention myself?</summary>
                <div className="faq-answer">
                  <p>
                    I would not advise it without guidance. A spouse has the most to lose if it goes badly.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>What if they refuse?</summary>
                <div className="faq-answer">
                  <p>
                    Refusal is common at first and rarely final. What matters is whether you stay consistent afterwards.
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
