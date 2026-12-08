import "@/styles/pages/tailored-wellness-program.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { Gap } from "@/components/primitives/Gap";
import jsonLd from "@/data/jsonld/tailored-wellness-program.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/tailored-wellness-program/");

export default function TailoredWellnessProgramPage() {
  return (
    <main id="main" className="site pg-tailored-wellness-program">
      <JsonLd data={jsonLd} />
      <PageHero
        title="Tailored Wellness Program"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/10/person-sharing-feelings-emotions-therapy-session-scaled.jpg.webp"
        focus="30% 50%"
      >
        <div className="ph-actions">
          <PillButton href="/contact-us/" tone="lime" size="lg">
            Contact Us Today
          </PillButton>
        </div>
      </PageHero>
      <div className="sss-wrap">
        <section className="sec">
          <div className="container">
            <div className="sss-intro">
              <div>
                <p className="eb">Personalized Wellness</p>
                <h2 className="t" style={{ fontSize: "52px" }}>What Is the Tailored Wellness Program</h2>
              </div>
              <div>
                <p className="b" style={{ fontSize: "19px" }}>
                  The Tailored Wellness Program is a private, individually structured wellness service built around
                  the person in front of us. Schedule, focus areas, location, intensity, and the team are shaped to
                  fit your life. Every part of the program is one-on-one.
                </p>
                <p>
                  <a className="cta" href="/contact-us/">Contact Us →</a>
                </p>
              </div>
              <Gap />
            </div>
            <Gap />
          </div>
        </section>
        <section className="sec twp-howworks-sec">
          <div className="container" style={{ textAlign: "center" }}>
            <h2 className="t" style={{ textAlign: "center" }}>How the Tailored Wellness Program Works</h2>
            <p className="b" style={{ maxWidth: "820px", margin: "24px auto 24px", textAlign: "center" }}>
              TWP works as a coordination and mentoring layer around your recovery. It is not itself a clinical
              treatment program. When clinical care is needed, we match you with licensed providers and keep
              everyone working from one plan.
            </p>
            <p
              className="b"
              style={{ maxWidth: "820px", margin: "0 auto 40px", textAlign: "center", fontStyle: "italic", color: "rgb(125,147,133)" }}
            >
              TWP is a coordination and mentoring service, not a clinical treatment program, and works alongside
              licensed providers.
            </p>
            <div className="grid-3" style={{ textAlign: "left" }}>
              <div className="card num">
                <span className="cnum">01</span>
                <Gap />
                <div className="pico">✎</div>
                <h4>Lifestyle Mentoring</h4>
                <ul className="card-list">
                  <li>Focuses on daily routines, accountability, and practical life skills.</li>
                  <li>Real-world guidance you can apply day to day.</li>
                </ul>
              </div>
              <div className="card num">
                <span className="cnum">02</span>
                <Gap />
                <div className="pico">✓</div>
                <h4>Clinical Provider Matching</h4>
                <ul className="card-list">
                  <li>Connects you with licensed professionals suited to your needs.</li>
                  <li>Best-fit clinicians, introduced when clinical care is part of the plan.</li>
                </ul>
              </div>
              <div className="card num">
                <span className="cnum">03</span>
                <Gap />
                <div className="pico">✂</div>
                <h4>Case Coordination</h4>
                <ul className="card-list">
                  <li>Mentors, providers, and family aligned around one plan.</li>
                  <li>A single trusted point of contact so nothing falls through the gaps.</li>
                </ul>
              </div>
              <Gap />
            </div>
            <p className="b" style={{ maxWidth: "820px", margin: "48px auto 16px", textAlign: "center" }}>
              This structure means you have one trusted point of contact instead of juggling separate,
              disconnected services. For families managing recovery from a distance, that single line of
              communication matters.
            </p>
            <p
              className="b"
              style={{ maxWidth: "820px", margin: "0 auto", textAlign: "center", fontStyle: "italic", color: "rgb(125,147,133)" }}
            >
              Case coordination keeps mentors, clinical providers, and families aligned around one consistent
              recovery plan.
            </p>
          </div>
        </section>
        <section className="sec twp-2card-preview">
          <div className="container">
            <div className="grid-2">
              <div className="card num">
                <span className="cnum">01</span>
                <Gap />
                <div className="pico">✓</div>
                <h4>A Written Plan</h4>
                <ul className="card-list">
                  <li>
                    Your program in writing so structure is clear to you and to anyone you choose to share it with.
                  </li>
                  <li>
                    Focus areas, frequency of contact, scope of coordination, and the team supporting you.
                  </li>
                </ul>
              </div>
              <div className="card num">
                <span className="cnum">02</span>
                <Gap />
                <div className="pico">→</div>
                <h4>A Dedicated Mentor</h4>
                <ul className="card-list">
                  <li>One person who knows your situation and is reachable on a predictable schedule.</li>
                  <li>
                    In-person, phone, video, or a mix. The cadence is set in advance and adjusts as needed.
                  </li>
                </ul>
              </div>
              <Gap />
            </div>
            <p>{" > "}</p>
          </div>
        </section>
        <section className="benefit flip twp-navy-bg">
          <div style={{ textAlign: "center" }}>
            <p className="eb">The Approach</p>
            <h2 className="t">A New Standard in Personalized Recovery</h2>
            <p className="b">
              Lifestyle Interventions provides a comprehensive suite of service coordination and mentoring
              tailored to support mental health and addiction recovery in Los Angeles. Our approach combines a
              high level of individualized care, helping clients navigate their recovery journey with personalized
              support designed for sustainable progress.
            </p>
            <p>
              <a className="cta" href="/contact-us/">Contact Us →</a>
            </p>
          </div>
          <div className="b-img">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/business-people-modern-office-scaled.jpg.webp"
              alt="A team meeting with personalized care planning"
              width="1000"
              height="667"
            />
          </div>
        </section>
        <section className="sec twp-levels-section">
          <div className="container twp-levels-container">
            <p className="eb" style={{ textAlign: "center" }}>A New Standard in Personalized Recovery</p>
            <h2 className="t" style={{ textAlign: "center", marginTop: "0.5rem" }}>
              Tailored Wellness Program (TWP)
            </h2>
            <p className="b" style={{ textAlign: "center", maxWidth: "820px", margin: "1.5rem auto 3rem" }}>
              Lifestyle Interventions offers the Tailored Wellness Program (TWP), a client-centered alternative to
              traditional recovery models (e.g., PHP, IOP, and OP). TWP meets clients’ unique needs through three
              support levels.
            </p>
            <div className="twp-levels-grid">
              <div className="twp-level-card">
                <div className="twp-level-icon">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7d9385"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2 8.5 5.5l-3.5-1 1 3.5L2 12l3 3-1 3.5 3.5-1L12 22l3.5-3.5 3.5 1-1-3.5L22 12l-3-3 1-3.5-3.5 1Z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <h3 className="twp-level-title">Comprehensive Wellness Support (CWS)</h3>
                <p className="twp-level-desc">
                  For those needing a more immersive experience, CWS offers a higher-frequency mentoring cadence,
                  tailored clinical provider matching, and ongoing case coordination. This level of support is
                  designed to provide comprehensive structure, fostering consistent progress in a client-centered
                  environment.
                </p>
                <Gap />
              </div>
              <div className="twp-level-card twp-level-card-featured">
                <div className="twp-level-icon twp-level-icon-featured">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                    <path d="M9 12h6M12 9v6" />
                  </svg>
                </div>
                <h3 className="twp-level-title">Intensive Wellness Support (IWS)</h3>
                <p className="twp-level-desc">
                  This level of assistance offers a moderate, flexible mentoring cadence, tailored clinical provider
                  matching, and ongoing case coordination. Ideal for those who need focused, flexible care, IWS helps
                  clients balance recovery with daily responsibilities while building a foundation for sustainable
                  progress and recovery.
                </p>
                <Gap />
              </div>
              <div className="twp-level-card">
                <div className="twp-level-icon">
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#7d9385"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2C10 6 7 8 4 9c2 1 4 3 4 6 1-2 3-3 4-3s3 1 4 3c0-3 2-5 4-6-3-1-6-3-8-7Z" />
                    <path d="M12 13v8" />
                  </svg>
                </div>
                <h3 className="twp-level-title">Integrative Longevity Support (ILS)</h3>
                <p className="twp-level-desc">
                  A fully customizable model of care, ILS is designed in collaboration with each family to accommodate
                  the specific needs of the client. This option provides a tailored approach to long-term wellness,
                  creating a foundation for sustainable progress that evolves with each client’s life.
                </p>
                <Gap />
              </div>
              <Gap />
            </div>
            <div style={{ textAlign: "center", marginTop: "3rem" }}>
              <a className="cta" href="/contact-us/">Contact Us →</a>
            </div>
            <Gap />
          </div>
        </section>
        <section className="benefit twp-tailor-bleed" style={{ background: "var(--sage-tint)" }}>
          <div className="b-img">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/family-counselling-session-parenting-scaled.jpg.webp"
              alt="A counsellor and family in a tailored support session"
              width="667"
              height="1000"
            />
          </div>
          <div>
            <p className="eb">How We Tailor</p>
            <h2 className="t">How We Tailor Your Program</h2>
            <p className="b">
              We use a three-step rhythm. First, we Assess: sleep, schedule, environment, current supports,
              communication patterns, areas of friction. Second, we Plan: focus areas, methods of contact,
              milestones, the team, escalation paths. You see the plan before anything begins.
            </p>
            <p>
              <a className="cta" href="/contact-us/">Contact Us →</a>
            </p>
          </div>
        </section>
        <section className="sec twp-services-spaced">
          <div className="container" style={{ textAlign: "center", maxWidth: "900px", margin: "0 auto", padding: "0 2rem" }}>
            <p className="eb" style={{ textAlign: "center" }}>Our Services</p>
            <h2 className="t" style={{ textAlign: "center", marginTop: "0.5rem" }}>
              Our Tailored Wellness Services
            </h2>
            <p className="b" style={{ textAlign: "center", marginTop: "1.5rem" }}>
              At Lifestyle Interventions, we provide a comprehensive suite of one-on-one wellness, accountability,
              and coordination services tailored to each client’s unique needs. Every program is customized based
              on the client’s level of engagement, personal goals, family situation, and daily circumstances.
            </p>
          </div>
        </section>
        <section className="benefit benefit-rounded">
          <div className="b-img">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/corporate-workers-brainstorming-together-scaled.jpg.webp"
              alt="Wellness team in collaborative session"
              width="667"
              height="1000"
            />
          </div>
          <div>
            <p className="b-num">01 / 02</p>
            <p className="eb">What Every Program Includes</p>
            <h2 className="t">What Every Program Includes</h2>
            <ul className="card-list twp-includes-list" style={{ margin: "24px 0px 0px", padding: "0px", listStyle: "none" }}>
              <li
                style={{ padding: "8px 0px 8px 36px", borderBottomWidth: "medium", borderBottomStyle: "none", borderBottomColor: "currentcolor", position: "relative", fontFamily: "var(--font-open-sans), sans-serif", fontSize: "17px", lineHeight: "28px" }}
              >
                <strong>Lifestyle mentoring:</strong> Practical, real-world guidance on routines, accountability,
                and daily life skills.
              </li>
              <li
                style={{ padding: "8px 0px 8px 36px", borderBottomWidth: "medium", borderBottomStyle: "none", borderBottomColor: "currentcolor", position: "relative", fontFamily: "var(--font-open-sans), sans-serif", fontSize: "17px", lineHeight: "28px" }}
              >
                <strong>Clinical provider matching:</strong> Introductions to licensed clinicians when clinical care
                is part of the plan.
              </li>
              <li
                style={{ padding: "8px 0px 8px 36px", borderBottomWidth: "medium", borderBottomStyle: "none", borderBottomColor: "currentcolor", position: "relative", fontFamily: "var(--font-open-sans), sans-serif", fontSize: "17px", lineHeight: "28px" }}
              >
                <strong>Case coordination:</strong> A single point of contact who keeps everyone aligned and
                informed.
              </li>
              <li
                style={{ padding: "8px 0px 8px 36px", borderBottomWidth: "medium", borderBottomStyle: "none", borderBottomColor: "currentcolor", position: "relative", fontFamily: "var(--font-open-sans), sans-serif", fontSize: "17px", lineHeight: "28px" }}
              >
                <strong>Family communication:</strong> Updates and involvement at a level each family is comfortable
                with.
              </li>
              <li
                style={{ padding: "8px 0px 8px 36px", borderBottomWidth: "medium", borderBottomStyle: "none", borderBottomColor: "currentcolor", position: "relative", fontFamily: "var(--font-open-sans), sans-serif", fontSize: "17px", lineHeight: "28px" }}
              >
                <strong>Progress reviews:</strong> Regular check-ins to review how things are going and adjust the
                plan.
              </li>
            </ul>
          </div>
        </section>
        <section className="benefit flip benefit-rounded" style={{ background: "#fff" }}>
          <div>
            <p className="b-num">02 / 02</p>
            <p className="eb">Sample Week</p>
            <h2 className="t">What a Week Can Look Like</h2>
            <p
              className="b twp-week-illust"
              style={{ fontStyle: "italic", color: "rgb(125, 147, 133)", margin: "0px 0px 16px", fontSize: "15px" }}
            >
              An example only, your week may look different.
            </p>
            <p className="b">
              Two to five scheduled touchpoints across the week, in person or remote, focused on the parts of the
              plan that need attention this week.
            </p>
            <p className="b">
              If you work with a clinician, doctor, or specialist, those appointments stay in your week. We
              support rather than replace them.
            </p>
            <p className="b">
              Brief check-ins on routine, accountability, and follow-through on the goals you have set.
            </p>
            <p className="b">
              Coordination touchpoints with the people whose involvement matters to your plan, including family if
              you choose to include them.
            </p>
          </div>
          <div className="b-img">
            <img
              loading="lazy"
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/business-team-working-new-strategy-scaled.jpg.webp"
              alt="Mentoring session reviewing a weekly plan"
              width="1000"
              height="667"
            />
          </div>
        </section>
        <section className="sec twp-fornotfor-sec">
          <div className="container" style={{ textAlign: "center" }}>
            <p className="eb" style={{ textAlign: "center" }}>Fit Check</p>
            <h2 className="t" style={{ textAlign: "center" }}>Who the Tailored Wellness Program Is For</h2>
            <p className="b" style={{ maxWidth: "820px", margin: "24px auto 40px", textAlign: "center" }}>
              TWP is a strong fit for many situations and the wrong fit for others. We would rather be clear about
              that from the start.
            </p>
            <div className="grid-2" style={{ textAlign: "left" }}>
              <div className="card num">
                <span className="cnum" style={{ color: "rgb(155,174,160)" }}>✓</span>
                <Gap />
                <div className="pico">+</div>
                <h4>A Good Fit When</h4>
                <ul className="card-list">
                  <li>
                    <strong>You want flexibility.</strong> A fixed-schedule program does not fit your work, school, or
                    family life.
                  </li>
                  <li>
                    <strong>You need coordination.</strong> Multiple providers or services are involved and need to work
                    together.
                  </li>
                  <li>
                    <strong>You are transitioning.</strong> You are stepping down from higher levels of care and want
                    continued structure.
                  </li>
                  <li>
                    <strong>Family is involved.</strong> A family wants a clear, single point of contact and steady
                    communication.
                  </li>
                </ul>
              </div>
              <div className="card num">
                <span className="cnum" style={{ color: "rgb(200,150,150)" }}>✕</span>
                <Gap />
                <div className="pico" style={{ background: "rgb(247,232,232)", color: "rgb(180,100,100)" }}>
                  !
                </div>
                <h4>Not the Right Starting Point When</h4>
                <ul className="card-list">
                  <li>
                    <strong>There is an active emergency.</strong> Someone is in immediate danger. In that case, call
                    911 or a local emergency line first.
                  </li>
                  <li>
                    <strong>A person will not engage.</strong> A loved one refuses support, and the family needs help
                    getting started. Our Crisis Interventions service is the best first step.
                  </li>
                  <li>
                    <strong>Only clinical treatment is needed.</strong> Standalone clinical treatment, with no
                    coordination or mentoring layer, may be more appropriate.
                  </li>
                </ul>
              </div>
              <Gap />
            </div>
            <p className="b" style={{ maxWidth: "820px", margin: "40px auto 0", textAlign: "center" }}>
              If you are unsure where your situation fits, a consultation will help you decide.
            </p>
            <Gap />
          </div>
        </section>
        <section className="sec" style={{ padding: "80px 0 40px" }}>
          <div className="container">
            <div className="head" style={{ marginBottom: "0" }}>
              <p className="eb">Comparison</p>
              <h2 className="t">Tailored Wellness vs. Standard Outpatient</h2>
              <p className="b">
                Both happen outside a residential setting, so the two are often confused. They are not the same.
              </p>
            </div>
          </div>
        </section>
        <section className="sec twp-compare-sec">
          <div className="container">
            <div className="twp-compare-grid">
              <div className="twp-compare-card twp-compare-highlight">
                <p className="eb" style={{ margin: "0 0 16px 0" }}>Tailored Wellness</p>
                <p>
                  <span
                    className="twp-pending-label"
                    style={{ display: "block", fontSize: "11px", fontWeight: "600", color: "rgb(125, 147, 133)", marginTop: "4px", letterSpacing: "1px" }}
                  >
                    PENDING FACT-CHECK
                  </span>
                </p>
                <h3 className="twp-compare-title">Tailored Wellness Program</h3>
                <dl className="twp-compare-dl">
                  <dt>Provider</dt>
                  <dd>A dedicated lifestyle mentor and a small, carefully chosen team.</dd>
                  <dt>Focus</dt>
                  <dd>Daily living, accountability, lifestyle structure, provider coordination.</dd>
                  <dt>Setting</dt>
                  <dd>Home, community, in-person, video, or a mix.</dd>
                  <dt>Approach</dt>
                  <dd>Personalized, plan-based, relationship-driven.</dd>
                  <dt>Frequency</dt>
                  <dd>Flexible: daily to weekly, adjusted as needed.</dd>
                  <dt>Best For</dt>
                  <dd>
                    Post-treatment transitions, sustained daily accountability, lifestyle restructuring.
                  </dd>
                  <dt>Insurance</dt>
                  <dd>Typically private pay.</dd>
                  <dt>Outcome Goal</dt>
                  <dd>Build a stable, sustainable wellness rhythm that holds across daily life.</dd>
                </dl>
              </div>
              <div className="twp-compare-card">
                <p className="eb" style={{ margin: "0 0 16px 0" }}>Standard Outpatient</p>
                <h3 className="twp-compare-title">Outpatient Treatment</h3>
                <dl className="twp-compare-dl">
                  <dt>Provider</dt>
                  <dd>Licensed psychologist, LMFT, LCSW, or psychiatrist.</dd>
                  <dt>Focus</dt>
                  <dd>Diagnosis, clinical treatment, trauma processing, emotional regulation.</dd>
                  <dt>Setting</dt>
                  <dd>Clinical office, typically 50-minute scheduled sessions.</dd>
                  <dt>Approach</dt>
                  <dd>Evidence-based modalities (CBT, DBT, EMDR, motivational interviewing).</dd>
                  <dt>Frequency</dt>
                  <dd>Typically weekly or biweekly fixed schedule.</dd>
                  <dt>Best For</dt>
                  <dd>Diagnosed mental health conditions, trauma, co-occurring disorders.</dd>
                  <dt>Insurance</dt>
                  <dd>Often covered by health insurance.</dd>
                  <dt>Outcome Goal</dt>
                  <dd>Resolve underlying psychological conditions and behavioral patterns.</dd>
                </dl>
              </div>
              <Gap />
            </div>
            <Gap />
          </div>
        </section>
        <section className="sec twp-expect-centered">
          <div className="container">
            <div className="head">
              <p className="eb">Getting Started</p>
              <h2 className="t">What to Expect When You Reach Out</h2>
              <p
                className="b twp-variability-note"
                style={{ textAlign: "center", maxWidth: "820px", margin: "0px auto 24px", fontStyle: "italic", color: "rgb(125, 147, 133)" }}
              >
                These steps are a typical path and vary from one situation to the next.
              </p>
              <p className="b">
                When you contact Lifestyle Interventions, a team member listens to your situation, assesses your
                needs, and recommends a personalized Tailored Wellness Program. Initial consultations are
                confidential and carry no obligation. We respond quickly, often within a day or two.
              </p>
            </div>
            <div className="timeline">
              <section className="step active">
                <div className="n">01</div>
                <div className="step-body">
                  <h4>Step 1: Consultation</h4>
                  <p>
                    Call 866-826-0985 or submit a request through our contact page. A team member will listen and help
                    you understand whether TWP is the right fit.
                  </p>
                </div>
              </section>
              <section className="step">
                <div className="n">02</div>
                <div className="step-body">
                  <h4>Step 2: Personalized Assessment</h4>
                  <p>
                    We review your goals, your daily circumstances, and the level of clinical care involved, then
                    recommend a starting support level.
                  </p>
                </div>
              </section>
              <section className="step">
                <div className="n">03</div>
                <div className="step-body">
                  <h4>Step 3: Provider Matching and Plan Design</h4>
                  <p>
                    We match you with appropriate licensed providers where needed and build your plan, including
                    mentoring frequency and coordination.
                  </p>
                </div>
              </section>
              <section className="step">
                <div className="n">04</div>
                <div className="step-body">
                  <h4>Step 4: Active Support Begins</h4>
                  <p>
                    Mentoring and coordination start on the agreed schedule. We keep your providers and family aligned
                    around one plan.
                  </p>
                </div>
              </section>
              <section className="step">
                <div className="n">05</div>
                <div className="step-body">
                  <h4>Step 5: Ongoing Review and Adjustment</h4>
                  <p>
                    We review progress regularly and adjust your level and focus as your needs change.
                  </p>
                </div>
              </section>
            </div>
          </div>
        </section>
        <section className="faq-sec">
          <div className="faq-img">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/people-sharing-feelings-emotions-group-therapy-session-scaled.jpg.webp"
              alt="People in a Tailored Wellness consultation"
            />
          </div>
          <div>
            <h2 className="t">Frequently Asked Questions</h2>
            <details className="faq" open>
              <summary className="qq">What is the Tailored Wellness Program?</summary>
              <div className="aa">
                The Tailored Wellness Program is a personalized recovery support model from Lifestyle Interventions
                in Los Angeles. It combines lifestyle mentoring, clinical provider matching, and case coordination
                across three levels of support, adjusted to each client’s needs.
              </div>
            </details>
            <details className="faq">
              <summary className="qq">Is the Tailored Wellness Program a clinical treatment program?</summary>
              <div className="aa">
                No. TWP is a coordination and mentoring service, not a clinical treatment program. When clinical
                care is needed, we match you with licensed providers and coordinate the plan so everyone works
                together.
              </div>
            </details>
            <details className="faq">
              <summary className="qq">How is TWP different from PHP, IOP, or outpatient programs?</summary>
              <div className="aa">
                Traditional programs follow fixed schedules and deliver clinical hours within the program. TWP is
                personalized and flexible, focusing on mentoring and coordination, with clinical care provided by
                matched licensed professionals.
              </div>
            </details>
            <details className="faq">
              <summary className="qq">What are the three levels of support?</summary>
              <div className="aa">
                The levels are Comprehensive Wellness Support, Intensive Wellness Support, and Integrative Longevity
                Support. They differ mainly in mentoring frequency and how customized the plan is, so support can
                match where you are.
              </div>
            </details>
            <details className="faq">
              <summary className="qq">What is lifestyle mentoring?</summary>
              <div className="aa">
                Lifestyle mentoring is practical, real-world guidance focused on daily routines, accountability, and
                life skills. It supports the day-to-day side of recovery rather than providing clinical diagnosis or
                therapy.
              </div>
            </details>
            <details className="faq">
              <summary className="qq">Can you coordinate with my existing therapist or doctor?</summary>
              <div className="aa">
                Yes. Case coordination is a core part of the program. We keep your existing providers, mentors, and
                family aligned around one consistent plan so nothing falls through the gaps.
              </div>
            </details>
            <details className="faq">
              <summary className="qq">Do you serve clients outside Los Angeles?</summary>
              <div className="aa">
                Our base is Los Angeles, and many program elements can be coordinated flexibly. Reach out, and we
                will discuss what is possible for your situation.
              </div>
            </details>
            <details className="faq">
              <summary className="qq">How do we get started?</summary>
              <div className="aa">
                Call 866-826-0985 or submit a request through our contact page. We will discuss your needs,
                recommend a starting level, and explain the next steps clearly.
              </div>
            </details>
          </div>
        </section>
      </div>
      <p>
        <br />
        <br />
      </p>
      <div
        className="lp-la-contextual-link"
        style={{ margin: "32px 0", padding: "18px 24px", background: "rgb(240,247,249)", borderLeft: "4px solid rgb(10,113,135)", borderRadius: "0 8px 8px 0", fontFamily: "var(--font-lora),Georgia,serif" }}
      >
        <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "rgb(31,55,66)" }}>
          <strong>Based in Los Angeles? See our dedicated local page
          for</strong> <a href="/los-angeles/recovery-mentoring/" style={{ color: "rgb(10,113,135)", textDecoration: "underline" }}>Recovery
          Mentoring in Los Angeles</a>.
        </p>
      </div>
    </main>
  );
}
