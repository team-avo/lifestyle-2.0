import "@/styles/pages/free-treatment-center-guide.css";
import "@/styles/components/guide-banner.css";
import { JsonLd } from "@/components/JsonLd";
import jsonLd from "@/data/jsonld/free-treatment-center-guide.json";
import { GuideForm } from "@/components/sections/GuideForm";
import { seo } from "@/lib/seo";

export const metadata = seo("/free-treatment-center-guide/");

export default function FreeTreatmentCenterGuidePage() {
  return (
    <main id="main" className="site pg-free-treatment-center-guide">
      <JsonLd data={jsonLd} />
      <div className="site-main" id="content">
        <div className="page-header">
          <h1 className="entry-title">
            7 Questions Every Family Should Ask Before Choosing a Treatment Center
          </h1>
        </div>
        <div className="page-content">
          <div className="ltc-wrap">
            <section className="hero">
              <div className="hero-inner">
                <p className="hero-eb">Free Guide</p>
                <h1 className="hero-title">
                  7 Questions Every Family Should Ask Before Choosing a Treatment Center
                </h1>
                <p className="hero-sub">
                  A free, no-pressure guide to help you make a confident, informed decision for someone you love.
                </p>
                <a className="hero-cta" href="#lead-form">Get the Free Guide ↓</a>
              </div>
            </section>
            <section className="sec alt">
              <div className="container">
                <div className="head">
                  <p className="eb">Your Free Guide</p>
                  <h2 className="t" style={{ fontSize: "42px" }}>
                    A clearer way to compare treatment centers
                  </h2>
                </div>
                <div className="article" style={{ maxWidth: "880px", textAlign: "center" }}>
                  <p style={{ fontSize: "19px", lineHeight: "1.75" }}>
                    This free guide gives families seven clear questions to ask before choosing a mental health or
                    addiction treatment center. It helps you compare providers on quality, safety, and fit, not
                    marketing. You'll also get a simple checklist to bring to every call. It's free, and your
                    information stays private.
                  </p>
                </div>
              </div>
            </section>
            <section className="benefit flip">
              <div className="b-img">
                <img
                  src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/full-shot-real-estate-agent-showing-house-scaled.jpg.webp"
                  alt="A family weighing options for a loved one"
                  loading="lazy"
                />
              </div>
              <div style={{ padding: "0 64px 0 0" }}>
                <p className="eb">You're Not Alone</p>
                <h2 className="t" style={{ fontSize: "40px" }}>When the search feels overwhelming</h2>
                <div className="article" style={{ maxWidth: "none", margin: "0" }}>
                  <p>
                    When someone you love is struggling, finding the right treatment center can feel impossible. Every
                    website sounds the same. Every program promises the world. And you're trying to decide under stress,
                    often quickly, with a lot riding on the outcome.
                  </p>
                  <p>
                    At <a href="/" style={{ color: "var(--sage-deep)", fontWeight: "600" }}>Lifestyle
                    Interventions</a> in Los Angeles, we talk with families in exactly this position regularly. The good
                    news is that a handful of focused questions can cut through the noise. The right questions help
                    families compare providers on quality and safety rather than marketing claims.
                  </p>
                  <p>This guide gives you those questions in plain language, with no obligation.</p>
                </div>
              </div>
            </section>
            <section className="sec sage">
              <div className="container">
                <div className="head">
                  <p className="eb">Inside the Guide</p>
                  <h2 className="t">Seven questions that cut through the noise</h2>
                  <p className="b" style={{ marginTop: "8px" }}>
                    Choosing a treatment center is one of the most important decisions a family makes during a crisis.
                    Inside, we walk you through seven questions and explain why each one matters.
                  </p>
                </div>
                <div className="grid-3">
                  <div className="card num">
                    <span className="cnum">01</span>
                    <div className="pico">L</div>
                    <h4>Licensing &amp; Level of Care</h4>
                    <p>Is the center licensed, and for what kind of treatment?</p>
                  </div>
                  <div className="card num">
                    <span className="cnum">02</span>
                    <div className="pico">S</div>
                    <h4>Staff Qualifications</h4>
                    <p>Who provides the clinical and medical care, and what are their credentials?</p>
                  </div>
                  <div className="card num">
                    <span className="cnum">03</span>
                    <div className="pico">C</div>
                    <h4>Co-Occurring Conditions</h4>
                    <p>Does the program treat mental health and substance use together?</p>
                  </div>
                  <div className="card num">
                    <span className="cnum">04</span>
                    <div className="pico">$</div>
                    <h4>True Cost</h4>
                    <p>What does the price include, and how do insurance and payment work?</p>
                  </div>
                  <div className="card num">
                    <span className="cnum">05</span>
                    <div className="pico">F</div>
                    <h4>Family Involvement</h4>
                    <p>How are you included in the treatment process?</p>
                  </div>
                  <div className="card num">
                    <span className="cnum">06</span>
                    <div className="pico">A</div>
                    <h4>Aftercare</h4>
                    <p>What does continuing support look like after the program ends?</p>
                  </div>
                  <div className="card num">
                    <span className="cnum">07</span>
                    <div className="pico">✓</div>
                    <h4>Fit &amp; Safety</h4>
                    <p>What happens in a crisis, or if the program isn't the right match?</p>
                  </div>
                </div>
                <p className="pq">
                  <strong>Why it matters:</strong> Continuing care is a critical part of recovery that many families
                  forget to ask about. A good provider should clearly explain its approach, staff, and what happens
                  after discharge.
                </p>
                <p style={{ textAlign: "center", marginTop: "18px", fontSize: "16px", color: "var(--ink-soft)" }}>
                  You'll also get a one-page checklist to keep beside you on every call.
                </p>
              </div>
            </section>
            <section className="sec alt">
              <div className="container">
                <div className="head">
                  <p className="eb">Who It's For</p>
                  <h2 className="t">Is this guide right for your situation?</h2>
                </div>
                <div className="pro-grid">
                  <div className="pc yes">
                    <div className="pc-head">
                      <div className="bd">✓</div>
                      <h4>This guide is for you if you're…</h4>
                    </div>
                    <ul>
                      <li>A parent or family member researching options for a loved one.</li>
                      <li>Comparing several centers and unsure how to tell them apart.</li>
                      <li>Feeling rushed to decide and want to slow down and ask the right things.</li>
                    </ul>
                  </div>
                  <div className="pc no">
                    <div className="pc-head">
                      <div className="bd">!</div>
                      <h4>Not the right step right now if…</h4>
                    </div>
                    <ul>
                      <li>Someone is in immediate danger.</li>
                      <li>There is a medical or psychiatric emergency unfolding.</li>
                    </ul>
                    <div className="crisis-line">
                      <strong>In a crisis:</strong> Please call <strong>911</strong>, or call or
                      text <strong>988</strong> (Suicide &amp; Crisis Lifeline) for immediate help. The guide can wait;
                      safety can't.
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec mint" style={{ padding: "0" }}>
              <div className="benefit">
                <div style={{ padding: "64px 0 64px 100px" }}>
                  <p className="eb">Why Us</p>
                  <h2 className="t" style={{ fontSize: "42px" }}>About Lifestyle Interventions</h2>
                  <p className="b">
                    Lifestyle Interventions is a Los Angeles-based team that supports families navigating mental health
                    and substance use crises. A treatment center's willingness to involve the family is often a sign of
                    a strong program and family involvement is at the center of how we work.
                  </p>
                  <p className="b">
                    Our services include <strong style={{ color: "var(--sage-deep)" }}>Crisis
                    Interventions</strong>, <strong style={{ color: "var(--sage-deep)" }}><a href="/family-support-services/" style={{ color: "inherit" }}>Family
                    Support Services</a></strong>, and <strong style={{ color: "var(--sage-deep)" }}><a href="/signature-support-services/" style={{ color: "inherit" }}>Mentoring
                    &amp; Recovery Support</a></strong>. Founded by Chris Howard, our team helps families understand
                    their options and decide on a next step together.
                  </p>
                  <p className="b" style={{ fontStyle: "italic", color: "var(--sage-deep)", marginTop: "24px" }}>
                    We created this guide because families deserve to make this decision with clarity, not pressure.
                  </p>
                </div>
                <div className="b-img">
                  <img
                    src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/hispanic-counselor-taking-notes-asking-questions-young-members-support-group-about-their-feelings-emotions-scaled.jpg.webp"
                    alt="A counselor taking notes during a supportive family conversation"
                    loading="lazy"
                  />
                </div>
              </div>
            </section>
            <section className="form-band" id="lead-form">
              <div className="container">
                <div className="head" style={{ marginBottom: "28px" }}>
                  <p className="eb">Get the Guide</p>
                  <h2 className="t" style={{ fontSize: "42px" }}>Send me the free guide</h2>
                  <p className="b">We'll send it to you shortly. No calls. No pressure.</p>
                </div>
                <div className="form-card">
                  <GuideForm formName="Treatment Center Guide" next="/treatment-guide-thank-you/">
                    <label>
                      First Name<input name="first_name" required type="text" autoComplete="given-name" />
                    </label>
                    {" "}
                    <label>Email Address<input name="email" required type="email" autoComplete="email" /></label>
                    {" "}
                    <label>
                      Phone <span className="opt">(optional)</span><input name="phone" type="tel" autoComplete="tel" />
                    </label>
                    {" "}
                    <button type="submit">Get My Free Guide</button>
                  </GuideForm>
                  <p className="micro">
                    We'll send your guide shortly. Your information stays private and is never shared. Please don't
                    include personal health details in this form. <a href="/privacy-policy/">Privacy Policy</a>
                  </p>
                </div>
              </div>
            </section>
            <section className="sec alt" style={{ padding: "0" }}>
              <div className="faq-sec">
                <div className="faq-img">
                  <img
                    src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/people-having-debate-while-looking-computer-scaled.jpg.webp"
                    alt="A family discussing options for treatment together"
                    loading="lazy"
                  />
                </div>
                <div style={{ padding: "64px 100px 64px 0" }}>
                  <p className="eb">Common Questions</p>
                  <h2 className="t" style={{ fontSize: "40px" }}>Frequently asked questions</h2>
                  <div style={{ marginTop: "24px" }}>
                    <details className="faq" open>
                      <summary className="qq">
                        <span>Is the guide really free?</span>
                        <span className="pi" />
                      </summary>
                      <div className="aa">
                        Yes. The guide is completely free, with no cost and no obligation. Enter your name and email, and
                        we'll send it to you right away.
                      </div>
                    </details>
                    <details className="faq">
                      <summary className="qq">
                        <span>What's inside the guide?</span>
                        <span className="pi" />
                      </summary>
                      <div className="aa">
                        Seven questions to ask any treatment center, why each one matters, and a one-page checklist you can
                        use on every call.
                      </div>
                    </details>
                    <details className="faq">
                      <summary className="qq">
                        <span>Will someone call me after I download it?</span>
                        <span className="pi" />
                      </summary>
                      <div className="aa">
                        No pressure here. We'll email the guide and a couple of helpful resources. You can reach out to us
                        whenever you're ready. The choice is yours.
                      </div>
                    </details>
                    <details className="faq">
                      <summary className="qq">
                        <span>Is my information kept private?</span>
                        <span className="pi" />
                      </summary>
                      <div className="aa">
                        Yes. We never share your information, and we keep the form simple on purpose. Please avoid entering
                        any personal health details.
                      </div>
                    </details>
                    <details className="faq">
                      <summary className="qq">
                        <span>Do you work with families outside Los Angeles?</span>
                        <span className="pi" />
                      </summary>
                      <div className="aa">
                        We are based in Los Angeles and most of our work is across Greater LA. We also support families
                        across Southern California and have worked with families nationally.
                      </div>
                    </details>
                    <details className="faq">
                      <summary className="qq">
                        <span>How quickly will I get the guide?</span>
                        <span className="pi" />
                      </summary>
                      <div className="aa">
                        You'll receive it by email within a few minutes of signing up. If it doesn't arrive, check your spam
                        folder or contact our team.
                      </div>
                    </details>
                  </div>
                </div>
              </div>
            </section>
            <section className="divider">
              <div className="divider-content">
                <p className="lbl">Ready to talk?</p>
                <h2>Choosing the right care is a big step. You don't have to take it alone.</h2>
                <p>Download the free guide, and when you're ready to talk, our team is here.</p>
                <span className="phone">
                  <a href="tel:8668260985">(866) 826-0985</a>
                </span>
                {" "}
                <a className="cta sage" href="/contact-us/">Request a Confidential Consultation →</a>
              </div>
            </section>
            <section className="resources">
              <div className="container">
                <div className="head" style={{ textAlign: "left", maxWidth: "none", marginBottom: "8px" }}>
                  <p className="eb">Helpful Resources</p>
                  <h2 className="t" style={{ fontSize: "34px" }}>Authoritative places to learn more</h2>
                  <p className="b" style={{ marginTop: "8px" }}>
                    For more information on the topics in this guide, we recommend these national, government-backed
                    sources:
                  </p>
                </div>
                <ul>
                  <li>
                    <a href="https://www.samhsa.gov/find-help/national-helpline" target="_blank" rel="noopener noreferrer">
                      SAMHSA National Helpline (1-800-662-HELP)
                    </a>
                    <span className="meta">Free, confidential treatment referral and information</span>
                  </li>
                  <li>
                    <a href="https://988lifeline.org/" target="_blank" rel="noopener noreferrer">
                      988 Suicide &amp; Crisis Lifeline
                    </a>
                    <span className="meta">Call or text 988 for immediate mental-health crisis support</span>
                  </li>
                  <li>
                    <a href="https://www.nimh.nih.gov/health/find-help" target="_blank" rel="noopener noreferrer">
                      National Institute of Mental Health: Find Help
                    </a>
                    <span className="meta">Government guide to finding mental-health treatment</span>
                  </li>
                  <li>
                    <a href="https://nida.nih.gov/research-topics/treatment" target="_blank" rel="noopener noreferrer">
                      National Institute on Drug Abuse: Treatment
                    </a>
                    <span className="meta">Evidence-based research on addiction treatment</span>
                  </li>
                  <li>
                    <a href="https://findtreatment.gov/" target="_blank" rel="noopener noreferrer">
                      FindTreatment.gov
                    </a>
                    <span className="meta">Federal directory of licensed treatment facilities</span>
                  </li>
                  <li>
                    <a href="https://www.dhcs.ca.gov/services/Pages/ProviderSearch.aspx" target="_blank" rel="noopener noreferrer">
                      California DHCS Provider Search
                    </a>
                    <span className="meta">California Dept. of Health Care Services licensed providers</span>
                  </li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
