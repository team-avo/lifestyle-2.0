import "@/styles/pages/family-intervention-prep-checklist.css";
import "@/styles/components/guide-banner.css";
import { JsonLd } from "@/components/JsonLd";
import { Gap } from "@/components/primitives/Gap";
import jsonLd from "@/data/jsonld/family-intervention-prep-checklist.json";
import { GuideForm } from "@/components/sections/GuideForm";
import { seo } from "@/lib/seo";

export const metadata = seo("/family-intervention-prep-checklist/");

export default function FamilyInterventionPrepChecklistPage() {
  return (
    <main id="main" className="site pg-family-intervention-prep-checklist">
      <JsonLd data={jsonLd} />
      <div className="site-main" id="content">
        <div className="page-header">
          <h1 className="entry-title">8 Things Every Family Should Prepare Before an Intervention</h1>
        </div>
        <div className="page-content">
          <div className="lm1-page">
            <section className="lm-hero">
              <div className="lm-eyebrow">FREE CHECKLIST</div>
              <h1>8 Things Every Family Should Prepare Before an Intervention</h1>
              <p className="sub">
                A free, practical checklist to help you walk into the conversation prepared instead of hoping it
                goes well.
              </p>
              <p>
                <a className="lm-hero-btn" href="#lm-form">Get the Free Checklist ↓</a>
                <br />
              </p>
            </section>
            <section className="lm-intro-section">
              <div className="lm-eyebrow eyebrow-teal">YOUR FREE CHECKLIST</div>
              <h2>A calmer way to walk into the conversation</h2>
              <p>
                This free checklist covers the eight things I tell families to sort out before an intervention. It’s
                the practical stuff that decides how the day actually goes: who’s in the room, what each person
                says, and what happens the moment your loved one says yes. It’s free, and your information stays
                private.
              </p>
            </section>
            <section className="lm-split-section">
              <div className="lm-split-img">
                <img
                  src="https://lifestyleinterventions.com/wp-content/uploads/2026/07/man-woman-are-sitting-couch-with-papers-book-that-says-word-scaled.jpg.webp"
                  alt="An interventionist talking with a family during a consultation"
                  loading="eager"
                  style={{ width: "100%", height: "auto", borderRadius: "10px", display: "block" }}
                />
              </div>
              <div className="lm-split-content">
                <div className="lm-eyebrow eyebrow-teal">YOU’RE NOT ALONE</div>
                <h2>When you’ve already run out of ideas</h2>
                <p>
                  Most families don’t plan an intervention after one bad night. They plan one after years of trying
                  everything they could think of, and watching none of it hold.
                </p>
                <p>
                  By the time you’re reading a page like this, you’re probably exhausted. You’ve had the conversation
                  before, maybe a dozen times, and it went nowhere.
                </p>
                <p>
                  Here’s what I’d tell you if you called me. Most of those conversations weren’t wrong. They just
                  weren’t prepared, and they happened one person at a time.
                </p>
                <p>
                  A loved one can wave off one worried parent on a Tuesday night. It’s much harder to wave off a
                  family that’s calm, together, and holding a real option.
                </p>
              </div>
            </section>
            <section className="lm-checklist-section">
              <div className="lm-checklist-inner">
                <div className="lm-eyebrow eyebrow-teal">INSIDE THE CHECKLIST</div>
                <h2>Eight things to sort out before the day</h2>
                <p>
                  Every family is different, so there’s no script that fits everyone. But these eight questions come
                  up in almost every intervention I’ve been part of, and the families who answer them first tend to
                  have a very different day.
                </p>
                <div className="lm-card-grid">
                  <div className="lm-card">
                    <div className="lm-card-num">01</div>
                    <div className="lm-card-icon">W</div>
                    <h3>Who’s in the room</h3>
                    <p>Who your loved one actually trusts, and who’s too close to help right now.</p>
                  </div>
                  <div className="lm-card">
                    <div className="lm-card-num">02</div>
                    <div className="lm-card-icon">M</div>
                    <h3>What each person says</h3>
                    <p>The one thing each person will say, agreed on before anyone sits down.</p>
                  </div>
                  <div className="lm-card">
                    <div className="lm-card-num">03</div>
                    <div className="lm-card-icon">O</div>
                    <h3>The option on the table</h3>
                    <p>
                      A real next step arranged in advance, so a yes doesn’t become a week of phone calls.
                    </p>
                  </div>
                  <div className="lm-card">
                    <div className="lm-card-num">04</div>
                    <div className="lm-card-icon">T</div>
                    <h3>Timing and place</h3>
                    <p>When they’re most likely to hear you, and where nobody feels cornered.</p>
                  </div>
                  <div className="lm-card">
                    <div className="lm-card-num">05</div>
                    <div className="lm-card-icon">R</div>
                    <h3>If they say no</h3>
                    <p>
                      What you’ll do, calmly, if the answer is no. Deciding this early keeps the day from unraveling.
                    </p>
                  </div>
                  <div className="lm-card">
                    <div className="lm-card-num">06</div>
                    <div className="lm-card-icon">B</div>
                    <h3>What changes either way</h3>
                    <p>The boundaries your family is ready to hold, whichever way it goes.</p>
                  </div>
                  <div className="lm-card">
                    <div className="lm-card-num">07</div>
                    <div className="lm-card-icon">A</div>
                    <h3>The day after</h3>
                    <p>
                      Who’s handling what once the conversation ends, because that’s where families get lost.
                    </p>
                  </div>
                  <div className="lm-card">
                    <div className="lm-card-num">08</div>
                    <div className="lm-card-icon">S</div>
                    <h3>If things escalate</h3>
                    <p>The safety plan, and the numbers to call if anyone is in danger.</p>
                  </div>
                </div>
                <div className="lm-callout">
                  <strong>Why it matters:</strong> in my experience the intervention itself is only one part of this.
                  The preparation matters just as much, and it’s the part families skip when they’re frightened.
                </div>
                <p>You’ll also get a one-page version you can keep beside you while you plan.</p>
              </div>
            </section>
            <section className="lm-whofor-section">
              <div className="lm-eyebrow eyebrow-teal">WHO IT’S FOR</div>
              <h2>Is this checklist right for your situation?</h2>
              <div className="lm-2col">
                <div className="lm-check-block">
                  <div className="lm-block-head">
                    <span className="lm-circle-yes">✓</span>
                    <Gap />
                    <h3>This checklist is for you if you’re…</h3>
                  </div>
                  <ul>
                    <li>A parent, spouse, or sibling thinking seriously about an intervention.</li>
                    <li>
                      Sure something needs to change, but unsure how to start without making it worse.
                    </li>
                    <li>
                      Trying to get your family on the same page before anyone talks to your loved one.
                    </li>
                  </ul>
                </div>
                <div className="lm-warn-block">
                  <div className="lm-block-head">
                    <span className="lm-circle-no">!</span>
                    <Gap />
                    <h3>Not the right step right now if…</h3>
                  </div>
                  <ul>
                    <li>Someone is in immediate danger.</li>
                    <li>There’s a medical or psychiatric emergency happening right now.</li>
                  </ul>
                  <div className="lm-crisis-inner">
                    <strong>In a crisis:</strong> please call 911, or call or text 988 for the Suicide and Crisis
                    Lifeline. The checklist can wait. Safety can’t.
                  </div>
                </div>
              </div>
            </section>
            <section id="lm-about">
              <div className="about-wrap">
                <div className="about-copy">
                  <div className="lm-eyebrow eyebrow-teal">WHY US</div>
                  <h2>About Lifestyle Interventions</h2>
                  <p>
                    Lifestyle Interventions is a Los Angeles intervention and recovery advisory service founded by Chris
                    Howard. I help families plan the conversation, prepare for resistance, and arrange the next step
                    before the intervention happens.
                  </p>
                  <p>
                    I’m not a therapist and I’m not a treatment provider. My job is to bring structure and calm to a
                    conversation that’s been going badly, and to make sure something real is waiting on the other side
                    of it.
                  </p>
                  <p>
                    I put this checklist together because families deserve to walk in prepared, not hoping. Related
                    pages: <a href="/crisis-interventions/">Crisis
                    Interventions</a>, <a href="/family-support-services/">Family Support Services</a>,
                    and <a href="/los-angeles/recovery-mentoring/">Recovery Mentoring</a>.
                  </p>
                </div>
                <div className="about-imgwrap">
                  <img
                    className="about-img"
                    src="https://lifestyleinterventions.com/wp-content/uploads/2026/07/content-coworkers-applauding-while-posing-office-scaled.jpg.webp"
                    alt="The Lifestyle Interventions team"
                    loading="eager"
                  />
                </div>
              </div>
            </section>
            <section id="lm-form">
              <div className="fb-intro">
                <div className="fb-eyebrow">Get the Checklist</div>
                <h2>Send me the free checklist</h2>
                <p className="fb-sub">I’ll send it to you shortly. No calls. No pressure.</p>
              </div>
              <div className="form-card">
                <GuideForm
                  formName="Family Intervention Prep Checklist"
                  next="/family-intervention-prep-checklist-thank-you/"
                >
                  <Gap />
                  <div
                    className="lm-hp"
                    aria-hidden="true"
                    style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}
                  >
                    <label>
                      Leave this field empty<input type="text" name="lsi_hp" tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>
                  <div className="fb-field">
                    <label htmlFor="lm-fn">First Name</label>
                    <input id="lm-fn" name="first_name" type="text" autoComplete="given-name" required />
                  </div>
                  <div className="fb-field">
                    <label htmlFor="lm-em">Email Address</label>
                    <input id="lm-em" name="email" type="email" autoComplete="email" required />
                  </div>
                  <div className="fb-field">
                    <label htmlFor="lm-ph">Phone <span className="opt">(optional)</span></label>
                    <input id="lm-ph" name="phone" type="tel" autoComplete="tel" />
                  </div>
                  <p>
                    <br />
                    <button className="fb-submit" type="submit">Get My Free Checklist</button>
                    <br />
                  </p>
                </GuideForm>
                <p className="fb-foot">
                  I’ll send your checklist shortly. Your information stays private and is never shared. Please don’t
                  include personal health details in this form. <a href="/privacy-policy/">Privacy Policy</a>
                </p>
              </div>
              <p>
                <br />
              </p>
            </section>
            <section id="lm-faq">
              <div className="faq-wrap">
                <img
                  className="faq-img"
                  src="https://lifestyleinterventions.com/wp-content/uploads/2026/07/people-library-reading-learning-from-books-scaled.jpg.webp"
                  alt="A family talking with an interventionist"
                  loading="eager"
                />
                <div className="faq-col">
                  <div className="faq-eyebrow">Common Questions</div>
                  <h2>Frequently asked questions</h2>
                  <details>
                    <summary>
                      <span className="faq-q">Is the checklist really free?</span>
                      <span className="faq-ic" aria-hidden="true">+</span>
                    </summary>
                    <div className="faq-a">
                      Yes. Enter your name and email and I’ll send it right over. There’s no cost for the checklist.
                    </div>
                  </details>
                  <details>
                    <summary>
                      <span className="faq-q">What’s inside it?</span>
                      <span className="faq-ic" aria-hidden="true">+</span>
                    </summary>
                    <div className="faq-a">
                      Eight things to prepare before an intervention, why each one matters, and a one-page version you can
                      keep beside you while you plan.
                    </div>
                  </details>
                  <details>
                    <summary>
                      <span className="faq-q">Will someone call me after I download it?</span>
                      <span className="faq-ic" aria-hidden="true">+</span>
                    </summary>
                    <div className="faq-a">
                      No. I’ll email the checklist and a couple of resources that families find useful. When you want to
                      talk, you reach out.
                    </div>
                  </details>
                  <details>
                    <summary>
                      <span className="faq-q">Do we need a professional to do an intervention?</span>
                      <span className="faq-ic" aria-hidden="true">+</span>
                    </summary>
                    <div className="faq-a">
                      Not always. Some families manage it themselves. Others want someone in the room who’s done this
                      before and isn’t inside the family’s history.
                    </div>
                  </details>
                  <details>
                    <summary>
                      <span className="faq-q">What if our family can’t agree on whether it’s time?</span>
                      <span className="faq-ic" aria-hidden="true">+</span>
                    </summary>
                    <div className="faq-a">
                      That’s one of the most common places families get stuck. You don’t have to agree on how bad it is to
                      agree that what you’re doing now isn’t working.
                    </div>
                  </details>
                  <details>
                    <summary>
                      <span className="faq-q">Do you work with families outside Los Angeles?</span>
                      <span className="faq-ic" aria-hidden="true">+</span>
                    </summary>
                    <div className="faq-a">
                      I’m based in Los Angeles and most of my work is across Greater LA and California. I also work with
                      families nationally.
                    </div>
                  </details>
                  <details>
                    <summary>
                      <span className="faq-q">Is my information kept private?</span>
                      <span className="faq-ic" aria-hidden="true">+</span>
                    </summary>
                    <div className="faq-a">Yes. I never share it, and the form is deliberately short.</div>
                  </details>
                </div>
              </div>
            </section>
            <section id="lm-cta">
              <div className="cta-in">
                <div className="cta-eyebrow">Ready to talk?</div>
                <h2>Preparing well changes the conversation. You don’t have to prepare alone.</h2>
                <p className="cta-sub">
                  Download the checklist. When your family is ready to talk it through, a confidential conversation is
                  a quiet first step.
                </p>
                <div>
                  <a className="cta-phone" href="tel:8668260985">866-826-0985</a>
                </div>
                <div>
                  <a className="cta-btn" href="/contact-us/">
                    Request a Confidential Consultation <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </section>
            <section id="lm-res">
              <div className="res-wrap">
                <div className="res-eyebrow">Helpful Resources</div>
                <h2>Authoritative places to learn more</h2>
                <p className="res-intro">
                  For more information on the topics in this checklist, I recommend these national, government-backed
                  sources:
                </p>
                <div className="res-grid">
                  <div className="res-item">
                    <a
                      className="res-name"
                      href="https://www.samhsa.gov/find-help/national-helpline"
                      target="_blank"
                      rel="noopener nofollow"
                    >
                      SAMHSA National Helpline (1-800-662-HELP)
                    </a>
                    <Gap />
                    <div className="res-desc">Free, confidential treatment referral and information.</div>
                  </div>
                  <div className="res-item">
                    <a className="res-name" href="https://988lifeline.org/" target="_blank" rel="noopener nofollow">
                      988 Suicide &amp; Crisis Lifeline
                    </a>
                    <Gap />
                    <div className="res-desc">
                      Call or text 988 for immediate mental-health crisis support.
                    </div>
                  </div>
                  <div className="res-item">
                    <a className="res-name" href="https://www.nimh.nih.gov/health/find-help" target="_blank" rel="noopener nofollow">
                      National Institute of Mental Health, Find Help
                    </a>
                    <Gap />
                    <div className="res-desc">Government guide to finding mental-health treatment.</div>
                  </div>
                  <div className="res-item">
                    <a
                      className="res-name"
                      href="https://nida.nih.gov/research-topics/treatment"
                      target="_blank"
                      rel="noopener nofollow"
                    >
                      National Institute on Drug Abuse, Treatment
                    </a>
                    <Gap />
                    <div className="res-desc">Evidence-based research on addiction treatment.</div>
                  </div>
                  <div className="res-item">
                    <a className="res-name" href="https://findtreatment.gov/" target="_blank" rel="noopener nofollow">
                      FindTreatment.gov
                    </a>
                    <Gap />
                    <div className="res-desc">Federal directory of licensed treatment facilities.</div>
                  </div>
                  <div className="res-item">
                    <a
                      className="res-name"
                      href="https://www.dhcs.ca.gov/services/Pages/ProviderSearch.aspx"
                      target="_blank"
                      rel="noopener nofollow"
                    >
                      California DHCS Provider Search
                    </a>
                    <Gap />
                    <div className="res-desc">
                      California Dept. of Health Care Services licensed providers.
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
