import "@/styles/pages/audience.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/JsonLd";
import jsonLd from "@/data/jsonld/executive-interventions.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/executive-interventions/");

export default function ExecutiveInterventionsPage() {
  return (
    <main id="main" className="site pg-audience">
      <JsonLd data={jsonLd} />
      <PageHero
        titleAs="p"
        title="Interventions for Executives and Professionals"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/10/man-sitting-psychologist-s-office-talking-about-problems-scaled.jpg.webp"
        focus="45% 50%"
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
            <p className="tw-eyebrow">DISCRETION-FIRST</p>
            <h1 className="tw-title">Interventions for Executives and Professionals</h1>
          </div>
          <div className="tw-right">
            <p className="tw-body">
              Discreet intervention services for executives, professionals and high profile families. Planned
              around your privacy, your schedule and your professional exposure.
            </p>
            <a className="tw-cta" href="/contact-us/">Contact Us <span className="arr">→</span></a>
          </div>
        </div>
      </section>
      <section className="li-what-we-do">
        <div className="wwd-grid">
          <div className="wwd-content">
            <p className="wwd-eyebrow">The question executives ask first</p>
            <h2>Not what happens. Who finds out.</h2>
            <div className="wwd-def">
              <p className="wwd-def-label">The honest answer</p>
              <p className="wwd-def-body">
                For someone with a board seat, a licence to practise, a public profile or a business that depends on
                their judgement being trusted, visibility is itself a safety concern. That concern is legitimate,
                and I do not try to talk families out of it. It gets planned for, in the same way the conversation
                itself gets planned for.
              </p>
            </div>
            <p className="wwd-context">
              Not what happens, or whether it works. Who finds out. That is the first question I am asked in
              almost every executive family call.
            </p>
          </div>
          <div className="wwd-image">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/two-young-entrepreneurs-are-mission-generate-ideas-establish-business-project-scaled.jpg.webp"
              alt="An executive weighing a difficult decision"
              loading="eager"
            />
          </div>
        </div>
      </section>
      <section className="li-who-we-serve">
        <div className="wws-wrap">
          <p className="wws-eyebrow">What changes</p>
          <h2>What changes when the person is a professional</h2>
          <p className="wws-body">
            The window is narrower. Senior people have less unstructured time, and the sober windows are often
            early morning or during travel. The circle is wider than it looks. Assistants, drivers, colleagues
            and household staff may notice an absence before family does.
          </p>
          <p className="wws-body">
            There is more to lose from a clumsy attempt. A rumour started by an under-prepared conversation is
            very difficult to put back. Treatment location matters more. A programme in the person’s own city,
            where they may meet someone they know, is not always the right choice. Written records matter: what
            is documented, by whom, and where it goes.
          </p>
        </div>
      </section>
      <section className="li-two-cols">
        <div className="tc-grid">
          <div className="tc-text">
            <p className="tc-eyebrow">What stays the same</p>
            <h2>Discretion changes the logistics, not the work</h2>
            <p className="tc-body">
              The preparation. The family speaking with one voice. Treatment arranged in advance so a yes can be
              acted on the same day. A clear next step if the answer is no.
            </p>
            <p className="tc-body">
              Discretion changes the logistics. It does not change what makes an intervention work.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/man-sitting-psychologist-s-office-talking-about-problems-scaled.jpg.webp"
              alt="Preparing a confidential conversation"
              width="2560"
              height="1709"
            />
          </div>
        </div>
      </section>
      <section className="li-two-cols li-two-cols-alt">
        <div className="tc-grid tc-grid-reverse">
          <div className="tc-text">
            <p className="tc-eyebrow">High functioning is the usual pattern here</p>
            <h2>If you are waiting for a visible collapse, you may be waiting years</h2>
            <p className="tc-body">
              Most of the executives I am called about are performing. They close deals, chair meetings and appear
              entirely fine to everyone outside the household.
            </p>
            <p className="tc-body">
              That is the defining feature of high functioning substance use. The damage is real and it is
              concentrated where nobody else can see it, which is also why families wait so long.
            </p>
          </div>
          <div className="tc-image">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/man-woman-reading-books-scaled.jpg.webp"
              alt="A quiet, planned conversation"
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
          <p className="lx-eyebrow">How I plan around privacy</p>
          <h2>What can be contained, and what cannot</h2>
          <p>
            Every conversation with me is confidential. Beyond that, planning covers who genuinely needs to be
            involved, where and when the conversation happens, how travel is arranged, which treatment options
            sit outside the person’s usual professional circle, and what is written down.
          </p>
          <p>
            I will also tell you honestly what cannot be contained. A promise of total invisibility would be a
            promise I could not keep, and you should be wary of anyone who makes one.
          </p>
          <p>
            Sometimes the person raising the concern is a colleague or the business rather than the family. That
            is a different conversation, and it is covered on the <a href="/for-employers/">For Employers and
            HR</a> page.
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
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/09/gorgeous-couple-is-sitting-together-man-woman-are-looking-each-other-they-are-very-serious-sad-psychologist-is-sitting-front-them-looking-them-scaled.jpg.webp"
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
                <summary>Can this be arranged without colleagues knowing?</summary>
                <div className="faq-answer">
                  <p>
                    Usually a great deal can be contained with planning. I will be specific about what can and cannot,
                    rather than promising more than I can hold.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Can treatment be arranged outside Los Angeles?</summary>
                <div className="faq-answer">
                  <p>Yes, and for professional families that is often the better option.</p>
                </div>
              </details>
              <details className="faq-item">
                <summary>What about a professional licence?</summary>
                <div className="faq-answer">
                  <p>
                    Reporting obligations vary by profession and jurisdiction. That is a question for your own counsel
                    or licensing body, not for me. I can tell you what an intervention can practically do, and how it
                    fits around that.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Do you sign confidentiality agreements?</summary>
                <div className="faq-answer">
                  <p>
                    Written confidentiality arrangements are discussed on the first call. The specific policy wording is
                    being finalised; I would rather describe it correctly in conversation than approximate it here.
                  </p>
                </div>
              </details>
              <details className="faq-item">
                <summary>How quickly can this be arranged?</summary>
                <div className="faq-answer">
                  <p>Say on the first call if it is time sensitive. Availability varies.</p>
                </div>
              </details>
              <details className="faq-item">
                <summary>Is this different from a standard intervention?</summary>
                <div className="faq-answer">
                  <p>
                    The method is the same. The planning around privacy, timing and logistics is more involved, and that
                    is what the first call is for.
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
