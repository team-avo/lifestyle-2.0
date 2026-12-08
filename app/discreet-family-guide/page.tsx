import "@/styles/pages/discreet-family-guide.css";
import "@/styles/components/guide-banner.css";
import { JsonLd } from "@/components/JsonLd";
import { Gap } from "@/components/primitives/Gap";
import jsonLd from "@/data/jsonld/discreet-family-guide.json";
import { GuideForm } from "@/components/sections/GuideForm";
import { seo } from "@/lib/seo";

export const metadata = seo("/discreet-family-guide/");

export default function DiscreetFamilyGuidePage() {
  return (
    <main id="main" className="site pg-discreet-family-guide">
      <JsonLd data={jsonLd} />
      <div className="site-main" id="content">
        <div className="page-header">
          <h1 className="entry-title">The Discreet Family’s Guide to Getting Help Privately</h1>
        </div>
        <div className="page-content">
          <div className="dfg">
            <section className="hero">
              <div className="hero-inner">
                <p className="hero-eb">Private Guide</p>
                <h1 className="hero-title">The Discreet Family’s Guide to Getting Help Privately</h1>
                <p className="hero-sub">
                  A calm, confidential guide for families who need to protect privacy while they help someone they
                  love.
                </p>
                <p>
                  <a className="hero-cta" href="#form">Get the Guide ↓</a>
                </p>
                <p className="hero-byline">
                  By Chris Howard, founder of Lifestyle Interventions, Los Angeles. Last updated 2026-10-16.
                </p>
              </div>
            </section>
            <section className="sec">
              <div className="container">
                <p className="sec-eb">Your Guide</p>
                <h2 className="sec-h2" data-speakable="">What is a discreet intervention?</h2>
                <p className="lead drop" data-speakable="">
                  A discreet intervention is a professionally guided family conversation planned to keep the circle of
                  people who know as small as possible. It covers who needs to know, how to handle work and public
                  visibility, what to ask private treatment programs, and how records and consent work. Safety always
                  comes before privacy.
                </p>
              </div>
            </section>
            <section className="story flip bg-mint">
              <div className="story-body">
                <p className="eb">YOUR GUIDE</p>
                <h2>Getting help doesn’t have to become public</h2>
                <p>
                  This guide shows how families plan a discreet intervention and protect privacy at every step of a
                  crisis: the first conversation, the decision about private treatment, travel, records, and what to
                  tell people afterward. It’s written in plain language, and it works as a checklist you can keep
                  beside you.
                </p>
                <p>
                  Discretion is non-negotiable for every family I work with. This guide puts the same questions in
                  your hands.
                </p>
              </div>
              <div className="story-img">
                <img
                  src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/woman-counseling-young-adults-psychology-session-scaled.jpg.webp"
                  alt="A family consultation about private intervention options"
                  loading="lazy"
                />
              </div>
            </section>
            <section className="story">
              <div className="story-img">
                <img
                  src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/expecting-couple-home-counselling-meeting-couple-visiting-psychologist-relationship-counseling-scaled.jpg.webp"
                  alt="Private conversation between a family and a discreet interventionist"
                  loading="lazy"
                />
              </div>
              <div className="story-body">
                <p className="eb">YOU’RE NOT ALONE</p>
                <h2>When privacy is part of the decision</h2>
                <p className="drop">
                  Most families I talk to are frightened for their loved one first. Then a second worry shows up,
                  often quietly: who will find out?
                </p>
                <p>
                  For some families, that worry is about a job, a board seat, or a business. For others it’s a public
                  profile, a school community, or a small town where everyone talks. Some families run a household
                  with staff, assistants, and visitors, and every extra person is another person who might hear
                  something. Executive responsibilities and a high-profile name make a confidential intervention feel
                  even more urgent.
                </p>
                <p>
                  Whether you’re planning a private intervention for a family member or an executive intervention for
                  a business leader, the first decisions are the same, and a high-profile intervention needs them made
                  even earlier. That worry is reasonable. It also shouldn’t delay help.
                </p>
                <p>
                  The families who handle this best make a few decisions early, in a calm order, and write them down.
                  This guide walks you through those decisions. It doesn’t promise that nothing will ever get out. It
                  helps you keep the circle of people who need to know small, and choose private options on purpose.
                </p>
              </div>
            </section>
            <section className="sec alt">
              <div className="container">
                <div className="narrow" style={{ textAlign: "center" }}>
                  <p className="eb" style={{ textAlign: "center" }}>INSIDE THE GUIDE</p>
                  <h2 className="t center">Seven decisions that protect your family’s privacy</h2>
                  <p className="b">
                    A crisis moves fast. These seven decisions are easier to make before the situation is moving fast.
                  </p>
                </div>
                <div className="cards">
                  <div className="card">
                    <span className="letter">W</span>
                    <span className="corner">01</span>
                    <h3>Who Needs to Know</h3>
                    <p>Who is the smallest circle that has to be involved, and who can wait?</p>
                  </div>
                  <div className="card">
                    <span className="letter">W</span>
                    <span className="corner">02</span>
                    <h3>Work and Professional Life</h3>
                    <p>What do you tell an employer, partners, or a board, and when?</p>
                  </div>
                  <div className="card">
                    <span className="letter">P</span>
                    <span className="corner">03</span>
                    <h3>Public Visibility</h3>
                    <p>How do you handle social media, the press, and neighbors?</p>
                  </div>
                  <div className="card">
                    <span className="letter">P</span>
                    <span className="corner">04</span>
                    <h3>Private Treatment Options</h3>
                    <p>What does private actually mean at a program, and what should you ask?</p>
                  </div>
                  <div className="card">
                    <span className="letter">R</span>
                    <span className="corner">05</span>
                    <h3>Records and Consent</h3>
                    <p>Who is allowed to speak with whom, and what has been signed?</p>
                  </div>
                  <div className="card">
                    <span className="letter">T</span>
                    <span className="corner">06</span>
                    <h3>Travel and Logistics</h3>
                    <p>How does your loved one get to care quietly and safely?</p>
                  </div>
                  <div className="card">
                    <span className="letter">S</span>
                    <span className="corner">07</span>
                    <h3>Staff and Extended Family</h3>
                    <p>
                      How do you keep a household, assistants, and relatives informed without over-sharing?
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="container narrow">
                <p className="eb" style={{ textAlign: "center" }}>WHO IT’S FOR</p>
                <h2 className="t center">Is this guide right for your situation?</h2>
                <div className="who-grid">
                  <div className="who-card ok">
                    <div className="who-head">
                      <span className="who-badge" aria-hidden="true">✓</span>
                      <Gap />
                      <h3 className="t">This guide is for you if you’re…</h3>
                    </div>
                    <ul>
                      <li>A family member who needs to keep a crisis confidential.</li>
                      <li>An executive, owner, or professional whose role makes visibility a concern.</li>
                      <li>Looking for private treatment options and unsure what questions to ask.</li>
                    </ul>
                  </div>
                  <div className="who-card no">
                    <div className="who-head">
                      <span className="who-badge" aria-hidden="true">!</span>
                      <Gap />
                      <h3 className="t">Not the right step right now if…</h3>
                    </div>
                    <ul>
                      <li>Someone is in immediate danger.</li>
                      <li>There is a medical or psychiatric emergency unfolding.</li>
                    </ul>
                    <p className="who-crisis">
                      <strong>In a crisis:</strong> Please call <a href="tel:911">911</a>, or call or
                      text <a href="tel:988">988</a> (Suicide &amp; Crisis Lifeline) for immediate help. The guide can
                      wait; safety can’t.
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec alt">
              <div className="container">
                <div className="about-grid">
                  <div>
                    <p className="eb">WHY ME</p>
                    <h2 className="t">About Lifestyle Interventions</h2>
                    <p className="b">
                      I’m Chris Howard, founder of Lifestyle Interventions in Los Angeles. I’m a crisis intervention and
                      recovery support professional, not a treatment center. I work with families whose privacy has to be
                      protected for professional, legal, or personal reasons, and I don’t discuss clients or share names.
                      I serve families across Greater Los Angeles, including Beverly Hills, Brentwood, Pacific Palisades,
                      Bel Air, Hancock Park, Calabasas, Encino, San Marino, and Manhattan Beach, and I travel when a
                      situation calls for it.
                    </p>
                    <p className="b">
                      My services include <a href="/crisis-interventions/">crisis
                      interventions</a>, <a href="/family-support-services/">family support services</a>,
                      and <a href="/los-angeles/recovery-mentoring/">mentoring and recovery support</a>. I wrote this
                      guide because families deserve to protect their privacy without delaying help.
                    </p>
                  </div>
                  <div className="about-img" aria-label="Private conversation between a family and a discreet interventionist">
                    Family reviewing a confidential plan for a loved one’s addiction treatment in Los Angeles
                  </div>
                </div>
              </div>
            </section>
            <section className="sec" id="form">
              <div className="container narrow">
                <div style={{ textAlign: "center" }}>
                  <p className="eb" style={{ textAlign: "center" }}>GET THE GUIDE</p>
                  <h2 className="t center">Send me the guide</h2>
                </div>
                <div className="form-card">
                  <p className="mc">
                    I’ll email it to you shortly. Your information stays private and is never shared.
                  </p>
                  <GuideForm
                    formName="Discreet Family Guide"
                    success={<p className="mc">Thank you. Your request is in, and I’ll be in touch shortly.</p>}
                  >
                    <div className="field">
                      <label htmlFor="first_name">First name</label>
                      <input type="text" id="first_name" name="first_name" required autoComplete="given-name" />
                    </div>
                    <div className="field">
                      <label htmlFor="email">Email address</label>
                      <input type="email" id="email" name="email" required autoComplete="email" />
                    </div>
                    <div className="field">
                      <label htmlFor="phone">Phone (optional)</label>
                      <input type="tel" id="phone" name="phone" autoComplete="tel" />
                    </div>
                    <p>
                      <br />
                      <button
                        className="hero-cta"
                        type="submit"
                        style={{ marginTop: "6px", background: "var(--navy)", border: "0", cursor: "pointer" }}
                      >
                        Get My Guide
                      </button>
                    </p>
                    <p className="form-foot">
                      Please don’t include personal health details in this form. <a href="/privacy-policy/">Privacy
                      Policy</a>.
                    </p>
                  </GuideForm>
                </div>
              </div>
            </section>
            <section className="sec" id="faq">
              <div className="container">
                <div className="faq-row">
                  <div className="faq-media">
                    <img
                      src="https://lifestyleinterventions.com/wp-content/uploads/2026/10/expecting-couple-home-counselling-meeting-couple-visiting-psychologist-relationship-counseling-scaled.jpg.webp"
                      alt="A private family consultation about discreet intervention options"
                      loading="lazy"
                    />
                  </div>
                  <div className="faq-right">
                    <p className="eb">COMMON QUESTIONS</p>
                    <h2 className="t center">Frequently asked questions</h2>
                    <div className="faq-wrap">
                      <details className="faq">
                        <summary>What does discreet mean for an intervention?</summary>
                        <div className="fa-body">
                          <p>
                            It means planning the intervention so the fewest possible people need to know, choosing the setting
                            and timing with care, and agreeing in advance on what each person will say afterward. A discreet
                            intervention is never secrecy at the cost of safety.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>Can I keep an intervention confidential from my loved one’s employer?</summary>
                        <div className="fa-body">
                          <p>
                            Often, yes, but it depends on the situation. Treatment programs are generally bound by privacy laws,
                            and your loved one decides who receives information through signed releases. Questions about work
                            and leave are worth raising with HR or an employment attorney.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>Does rehab tell your employer?</summary>
                        <div className="fa-body">
                          <p>
                            Programs generally need written consent before sharing information with an employer or anyone else.
                            Ask each program how its release of information works before admission, and what family will be
                            told.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>What should I ask a private treatment program about privacy?</summary>
                        <div className="fa-body">
                          <p>
                            Ask how admissions are handled, who can visit, how phones and mail work, who can access records, and
                            what staff say to a caller who asks whether your loved one is a patient.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>Is private rehab for executives different from other treatment?</summary>
                        <div className="fa-body">
                          <p>
                            Private can mean many things, from a smaller setting to stricter visitor rules. Ask each program
                            what it means by private, then compare the answers on quality and licensing, not only on discretion.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>Do you work with high-profile or executive families?</summary>
                        <div className="fa-body">
                          <p>
                            I work with families whose privacy must be protected for professional, legal, or personal reasons. I
                            don’t discuss clients or share names.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>Do you travel for an intervention?</summary>
                        <div className="fa-body">
                          <p>
                            I’m based in Los Angeles and travel when a situation calls for in-person intervention work.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>Is this guide a substitute for professional advice?</summary>
                        <div className="fa-body">
                          <p>
                            No. It’s general information to help you ask better questions. For legal, medical, or employment
                            decisions, speak with the right licensed professional.
                          </p>
                        </div>
                      </details>
                    </div>
                    <h2 className="t center" style={{ marginTop: "48px" }}>
                      More questions families ask about private help
                    </h2>
                    <div className="faq-wrap">
                      <details className="faq">
                        <summary>
                          How can I get help for addiction privately, and discreet help for a family member with addiction?
                        </summary>
                        <div className="fa-body">
                          <p>
                            Start by deciding who needs to know and who can wait. Then ask programs how they handle admissions,
                            records, and visitors, and read every consent form before signing. A confidential family
                            intervention can be planned with the same care.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>How do I keep rehab private?</summary>
                        <div className="fa-body">
                          <p>
                            Ask the program what staff say when someone calls to ask whether your loved one is a patient, who
                            can see records, and what you are asked to sign. Share the plan with as few people as possible, and
                            agree on what each person will say.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>
                          Will my employer find out about rehab, and can I go to rehab without my boss knowing?
                        </summary>
                        <div className="fa-body">
                          <p>
                            Programs generally need written consent before sharing information with an employer. Time away from
                            work can still raise questions, so many people plan what to say, and when, with HR or an employment
                            attorney. Whether you can go without your boss knowing depends on the length of care and the leave
                            you need.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>What does privacy in addiction treatment cover?</summary>
                        <div className="fa-body">
                          <p>
                            Privacy in addiction treatment covers who knows your loved one is a patient, who can see records,
                            and what is shared with family. Programs are generally bound by privacy laws. HIPAA rehab
                            confidentiality rules apply broadly, and 42 CFR Part 2 rehab confidentiality rules apply to many
                            substance use programs. Ask a private rehab how its release of information works, and what family
                            will be told.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>Is confidential addiction treatment the same as private rehab?</summary>
                        <div className="fa-body">
                          <p>
                            Not always. Confidential addiction treatment and confidential rehab usually refer to how information
                            is protected. Discreet addiction treatment and private addiction treatment in Los Angeles often
                            refer to the setting. Ask each program what it means, and what you’d be told about visitors, phones,
                            and records.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>Is there confidential treatment for executives and professionals?</summary>
                        <div className="fa-body">
                          <p>
                            Many programs offer private rehab for executives, with smaller settings and stricter visitor rules.
                            They also market confidential addiction help for professionals. Compare them on licensing, clinical
                            quality, and fit, not only discretion. I can help you compare options privately.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>Can you plan an intervention for a high-functioning alcoholic or addict?</summary>
                        <div className="fa-body">
                          <p>
                            Yes. A person can look successful and still be struggling privately. A high-functioning addict
                            intervention or a high-functioning alcoholic intervention is planned with extra attention to work,
                            reputation, and denial. The goal is a calm, prepared conversation.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>Do you offer a private interventionist for executives or business owners?</summary>
                        <div className="fa-body">
                          <p>
                            I’m a Los Angeles interventionist who plans private interventions for executives, business owners,
                            and other families whose roles make privacy essential, with discretion at every step. An
                            intervention for a business owner gets the same preparation, with extra care around work.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>Is there a discreet interventionist near me?</summary>
                        <div className="fa-body">
                          <p>
                            If you’re in Los Angeles County, yes. I’m a discreet interventionist based in Los Angeles, and I
                            travel when a situation calls for in-person work. If you’re searching for a private interventionist
                            near me in another city, ask how they protect privacy and who will know your family’s name.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>What are concierge addiction services?</summary>
                        <div className="fa-body">
                          <p>
                            Concierge addiction services mean one point of contact who coordinates the parts of a crisis, such
                            as the intervention, treatment placement, travel, and follow-up, so the family isn’t managing it
                            alone. Lifestyle Interventions offers that kind of coordination.
                          </p>
                        </div>
                      </details>
                      <details className="faq">
                        <summary>How do I keep an intervention confidential?</summary>
                        <div className="fa-body">
                          <p>
                            Limit the invitation list, meet in a private setting, agree on one message, and ask everyone to keep
                            the plan to themselves. Prepare for the chance that someone talks anyway. A professional can help
                            you plan for it.
                          </p>
                        </div>
                      </details>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="ctaband">
              <div className="container narrow">
                <h2>Privacy shouldn’t keep you from getting help.</h2>
                <p>Download the guide, and when you’re ready to talk, I’m here.</p>
                <p>
                  <a className="phone" href="tel:8668260985">866-826-0985</a>
                  <br />
                  <a className="cta" href="/contact-us/">Request a Confidential Consultation</a>
                </p>
              </div>
            </section>
            <section className="sec">
              <div className="container narrow">
                <p className="eb" style={{ textAlign: "center" }}>HELPFUL RESOURCES</p>
                <h2 className="t center">Authoritative places to learn more</h2>
                <div className="res-grid">
                  <a className="res" href="https://www.samhsa.gov/find-help/national-helpline" target="_blank" rel="noopener">
                    <h4>SAMHSA National Helpline (1-800-662-HELP)</h4>
                    <p>Treatment referral and information</p>
                  </a>
                  <a className="res" href="https://988lifeline.org" target="_blank" rel="noopener">
                    <h4>988 Suicide and Crisis Lifeline</h4>
                    <p>Call or text 988 for immediate crisis support</p>
                  </a>
                  <a
                    className="res"
                    href="https://www.samhsa.gov/about-us/who-we-are/laws-regulations/confidentiality-regulations-faqs"
                    target="_blank"
                    rel="noopener"
                  >
                    <h4>SAMHSA: Confidentiality of Substance Use Disorder Patient Records</h4>
                    <p>How federal privacy rules apply to treatment records</p>
                  </a>
                  <a className="res" href="https://nida.nih.gov" target="_blank" rel="noopener">
                    <h4>National Institute on Drug Abuse: Treatment</h4>
                    <p>Evidence-based research on addiction treatment</p>
                  </a>
                  <a className="res" href="https://findtreatment.gov" target="_blank" rel="noopener">
                    <h4>FindTreatment.gov</h4>
                    <p>Federal directory of licensed treatment facilities</p>
                  </a>
                  <a className="res" href="https://www.dhcs.ca.gov" target="_blank" rel="noopener">
                    <h4>California DHCS Provider Search</h4>
                    <p>California Department of Health Care Services licensed providers</p>
                  </a>
                  <Gap />
                </div>
                <p className="disclaim">
                  This guide is general information. It doesn’t diagnose a medical or mental health condition, and it
                  isn’t a replacement for advice from a licensed professional.
                </p>
              </div>
            </section>
            <p>
              <br />
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
