import "@/styles/pages/audience.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/JsonLd";
import jsonLd from "@/data/jsonld/who-we-help-siblings.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/who-we-help/siblings/");

export default function WhoWeHelpSiblingsPage() {
  return (
    <main id="main" className="site pg-audience">
      <JsonLd data={jsonLd} />
      <PageHero
        titleAs="p"
        title="For Siblings"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/10/three-friends-learning-from-books-notebook-study-session-scaled.jpg.webp"
        focus="50% 62%"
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
            <p className="tw-eyebrow">SUPPORT FOR SIBLINGS</p>
            <h1 className="tw-title">For Siblings</h1>
          </div>
          <div className="tw-right">
            <p className="tw-body">
              Siblings often become the quietly functional ones while a family focuses on someone else. This page
              describes what siblings tend to carry, what you can reasonably do, and what you should not take on.
            </p>
            <a className="tw-cta" href="/contact-us/">Contact Us <span className="arr">→</span></a>
          </div>
        </div>
      </section>
      <section className="li-what-we-do">
        <div className="wwd-grid">
          <div className="wwd-content">
            <p className="wwd-eyebrow">The pattern I see</p>
            <h2>Nobody asks the brother how he is doing</h2>
            <div className="wwd-def">
              <p className="wwd-def-label">Definition</p>
              <p className="wwd-def-body">
                Parentification is when a child, or later an adult sibling, absorbs the parenting or
                emergency-handling role that the situation has left open. It is easy to slide into and hard to
                notice from the inside.
              </p>
            </div>
            <p className="wwd-context">
              Parents are in crisis, one child is the focus of everything, and the others become quietly
              functional and quietly unattended. That is the pattern I see repeatedly, and it is worth naming.
            </p>
          </div>
          <div className="wwd-image">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/team-friends-gathering-together-terrace-scaled.jpg.webp"
              alt="A sibling sitting with a difficult conversation"
              loading="eager"
            />
          </div>
        </div>
      </section>
      <section className="li-who-we-serve">
        <div className="wws-wrap">
          <p className="wws-eyebrow">What siblings carry</p>
          <h2>The attention gap, the roles that harden, the fear</h2>
          <p className="wws-body">
            Family resources go where the emergency is, and siblings learn early not to add to the load. One
            child becomes the achiever who causes no trouble. Another becomes invisible. Guilt runs in two
            directions: guilt for being all right, and guilt for being angry about someone who is unwell.
          </p>
          <p className="wws-body">
            Fear about themselves is common, particularly where there is family history. Grief for someone still
            alive is real, and rarely named.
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
      <section className="li-expect">
        <div className="lx-wrap">
          <p className="lx-eyebrow">The anger nobody permits</p>
          <h2>Anger, and what siblings can reasonably do</h2>
          <p>
            Siblings are often furious and feel they have no right to be. Anger at missed birthdays, ruined
            holidays, parents who could not be present, and at being expected to be endlessly understanding.
            That is not a character failing. You are allowed to love someone, want them well, and be angry with
            them at the same time.
          </p>
          <p>
            Take part in an intervention if you want to. Siblings are often the most credible voice in the room,
            because they are peers rather than authority figures. Say what you have actually experienced, not
            what a parent wishes you would say. Set your own limits, which may differ from your parents’ and
            that is legitimate. Refuse the middleman role: carrying messages between your parents and your
            sibling exhausts you and helps nobody.
          </p>
          <p>
            What siblings should not take on: responsibility for the outcome, becoming a second parent, or
            compensating by being the easy child. If you have children of your own, protecting your household is
            not disloyalty.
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
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/young-couple-pshycologist-cabinet-they-are-doing-test-filling-blanket-therapy-scaled.jpg.webp"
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
                <summary>Should I take part in my sibling’s intervention?</summary>
                <div className="faq-answer">
                  <p>
                    Worth considering, because siblings carry particular credibility. It should be your choice.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Is it normal to feel angry?</summary>
                <div className="faq-answer">
                  <p>Yes. Anger and love coexist routinely here.</p>
                </div>
              </details>
              <details className="faq-item">
                <summary>My parents expect me to manage my sibling. What do I do?</summary>
                <div className="faq-answer">
                  <p>Say clearly what you will and will not take on.</p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Am I more likely to develop an addiction?</summary>
                <div className="faq-answer">
                  <p>
                    Family history is one recognised risk factor among several. Speak to a qualified professional if you
                    are concerned.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Is there support for siblings?</summary>
                <div className="faq-answer">
                  <p>Al-Anon and Nar-Anon are open to siblings, which many people do not realise.</p>
                </div>
              </details>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
