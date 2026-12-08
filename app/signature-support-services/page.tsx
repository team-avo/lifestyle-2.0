import "@/styles/pages/signature-support-services.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { seo } from "@/lib/seo";

export const metadata = seo("/signature-support-services/");

export default function SignatureSupportServicesPage() {
  return (
    <main id="main" className="site pg-signature-support-services">
      <PageHero
        title="Signature Support Services"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/10/people-sharing-feelings-emotions-group-therapy-session-1-scaled.jpg.webp"
        focus="45% 50%"
      >
        <div className="ph-actions">
          <PillButton href="/contact-us/" tone="lime" size="lg">
            Contact Us Today
          </PillButton>
        </div>
      </PageHero>
      <div className="site-main" id="content">
        <div className="page-content">
          <div className="sss-wrap">
            <section className="sec">
              <div className="container">
                <div className="sss-intro">
                  <div>
                    <p className="eb">Services</p>
                    <h2 className="t" style={{ fontSize: "52px" }}>Clear Path Services</h2>
                  </div>
                  <div>
                    <p className="b" style={{ fontSize: "19px" }}>
                      Signature Support Services is our concierge-level model for families and professionals who need
                      sustained, coordinated oversight. It brings together four service tiers: Tailored Wellness,
                      Integrative Psychiatry, Crisis Intervention, and Treatment Referral Coordination. Each tier is
                      matched to the situation, giving families one trusted point of contact and a clear, accountable
                      plan.
                    </p>
                    <a className="cta" href="/contact-us/">Contact Us →</a>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec alt">
              <div className="container">
                <div className="grid-2">
                  <div className="card num">
                    <span className="cnum">01</span>
                    <div className="pico">↺</div>
                    <h4>Ongoing Monitoring</h4>
                    <ul className="card-list">
                      <li>
                        Random Drug Testing:{"\u00a0"} Discreet, in-home testing designed for teens and young adults to
                        ensure accountability and support.
                      </li>
                      <li>
                        Structured Approach:{"\u00a0"}Helps families build trust while keeping loved ones on track in their
                        recovery journey.
                      </li>
                    </ul>
                  </div>
                  <div className="card num">
                    <span className="cnum">02</span>
                    <div className="pico">→</div>
                    <h4>Referral Coordination</h4>
                    <ul className="card-list">
                      <li>
                        Comprehensive Guidance: Assistance in selecting the right treatment center or clinical care tailored
                        to your loved one’s needs.
                      </li>
                      <li>
                        Basic Coordination: we provide this service at no cost to ensure families have access to essential
                        support.
                      </li>
                    </ul>
                  </div>
                </div>
                {" > "}
              </div>
            </section>
            <section className="benefit flip">
              <div style={{ textAlign: "center" }}>
                <p className="eb">Coaching</p>
                <h2 className="t">Personalized Recovery Coaching and Mentoring</h2>
                <p className="b">
                  At Lifestyle Interventions, we provide recovery coaching and mentoring tailored to each
                  participant’s unique needs. Our mentors emphasize accountability, practical guidance, and actionable
                  strategies to help participants achieve independence and stability.
                </p>
                <a className="cta" href="/contact-us/">Contact Us →</a>
              </div>
              <div className="b-img">
                <img src="https://lifestyleinterventions.com/wp-content/uploads/2026/05/2147727658.jpg.webp" alt="" />
              </div>
            </section>
            <section className="sec">
              <div className="container">
                <div className="head">
                  <p className="eb">Our Coaching</p>
                  <h2 className="t">Our Coaching and Mentoring Services Include:</h2>
                  <p className="b">
                    Each service is customized to make recovery accessible, practical, and impactful, empowering
                    participants to thrive in their daily lives.
                  </p>
                </div>
                <div className="grid-3">
                  <div className="card num">
                    <span className="cnum">01</span>
                    <div className="pico">P</div>
                    <h4>Parent Mentoring:</h4>
                    <p>
                      Offering practical support and guidance for parents navigating the recovery process with their loved
                      ones.
                    </p>
                  </div>
                  <div className="card num">
                    <span className="cnum">02</span>
                    <div className="pico">T</div>
                    <h4>Teen &amp; Young Adult Mentoring:</h4>
                    <p>Focused on building life skills and self-reliance for younger clients.</p>
                  </div>
                  <div className="card num">
                    <span className="cnum">03</span>
                    <div className="pico">A</div>
                    <h4>Adventure Mentoring:</h4>
                    <p>
                      Engaging, outdoor, and adventure-based mentoring designed to foster resilience and personal growth.
                    </p>
                  </div>
                </div>
                <div style={{ textAlign: "center", marginTop: "48px" }}>
                  <a className="cta" href="/contact-us/">Contact Us →</a>
                </div>
              </div>
            </section>
            <section className="benefit" style={{ background: "var(--sage-tint)" }}>
              <div className="b-img">
                <img src="https://lifestyleinterventions.com/wp-content/uploads/2026/05/2149273742.jpg.webp" alt="" />
              </div>
              <div>
                <p className="eb">Lifestyle</p>
                <h2 className="t">Why Choose Lifestyle Interventions?</h2>
                <p className="b">
                  Lifestyle Interventions provides concierge-level support that’s designed to fit each client’s unique
                  needs. Through our Tailored Wellness Program and Integrative Psychiatry Support, clients experience
                  a balanced, accessible approach to recovery. With flexible options and seamless coordination,
                  Lifestyle Interventions helps clients make meaningful progress in their journey toward lasting
                  recovery.
                </p>
                <a className="cta" href="/contact-us/">Contact Us →</a>
              </div>
            </section>
            <section className="divider">
              <div className="divider-content">
                <p className="lbl">In-depth Services</p>
                <h2>Recovery Mentoring &amp; Accountability Support Services in Los Angeles</h2>
                <p>
                  Personalized recovery coaching, teen mentoring, parent support, adventure therapy, and discreet
                  accountability monitoring — designed to sustain lasting recovery beyond treatment.
                </p>
              </div>
            </section>
            <section className="sec">
              <div className="container">
                <div className="head">
                  <p className="eb">Recovery Mentoring</p>
                  <h2 className="t">What Is Recovery Mentoring?</h2>
                </div>
                <div className="article">
                  <p>
                    Recovery mentoring is a structured support service that pairs individuals with trained mentors who
                    provide ongoing accountability, practical life skills development, and real-world guidance
                    throughout the recovery process. Unlike clinical therapy, recovery mentoring focuses on daily living
                    — helping participants build routines, manage triggers, navigate relationships, and develop the
                    independence needed for sustained recovery.
                  </p>
                  <div className="pq">
                    Recovery mentoring focuses on daily accountability and real-world life skills rather than clinical
                    diagnosis and treatment.
                  </div>
                </div>
              </div>
            </section>
            <section className="sec alt">
              <div className="container">
                <div className="head">
                  <p className="eb">After Treatment</p>
                  <h2 className="t">Why Ongoing Support Matters After Treatment</h2>
                </div>
                <div className="article">
                  <p>
                    Completing a treatment program is a significant achievement. But for many individuals, the most
                    vulnerable period begins after discharge. The transition from a structured treatment environment
                    back to daily life introduces stressors that can threaten recovery.
                  </p>
                  <p>
                    Common challenges during this period include returning to environments with familiar triggers,
                    reintegrating into the workforce, rebuilding relationships damaged during the crisis, managing daily
                    responsibilities without a clinical support structure, navigating social situations where substances
                    may be present, and maintaining the coping strategies learned in treatment without regular
                    reinforcement.
                  </p>
                  <p>
                    Recovery mentoring bridges this gap. It provides the day-to-day accountability and practical
                    guidance that clinical therapy alone does not cover. Participants have a trusted person to call, a
                    structured check-in process, and an experienced guide who understands the realities of early
                    recovery.
                  </p>
                  <p>
                    The most vulnerable period in recovery often begins after treatment ends, when daily triggers return
                    without clinical structure.
                  </p>
                </div>
              </div>
            </section>
            <section className="sec" style={{ padding: "80px 0 40px" }}>
              <div className="container">
                <div className="head" style={{ marginBottom: "0" }}>
                  <p className="eb">Our Services</p>
                  <h2 className="t">Our Signature Support Services</h2>
                  <p className="b">
                    At Lifestyle Interventions, we provide a comprehensive suite of recovery mentoring and
                    accountability services tailored to each participant’s unique needs. Every service is customized
                    based on the individual’s recovery stage, personal goals, family dynamics, and daily circumstances.
                  </p>
                </div>
              </div>
            </section>
            <section className="benefit">
              <div className="b-img">
                <img src="https://lifestyleinterventions.com/wp-content/uploads/2026/05/2149285456.jpg" alt="" />
              </div>
              <div>
                <p className="b-num">01 / 04</p>
                <p className="eb">Recovery Coaching</p>
                <h2 className="t">One-on-One Recovery Coaching</h2>
                <p className="b">
                  Our core recovery coaching program pairs each participant with a dedicated mentor who provides
                  structured support across every dimension of daily recovery. Sessions take place in real-world
                  settings — at home, in the community, at work, or through structured activities — not in a clinical
                  office.
                </p>
                <p className="b">
                  Recovery coaching includes regular accountability check-ins with consistent scheduling, personal
                  goal setting with measurable milestones, trigger identification and management strategies, daily
                  routine building and time management support, life skills development including budgeting, cooking,
                  and self-care, sober socialization guidance and healthy relationship building, relapse prevention
                  planning and early warning recognition, and coordination with therapists and treatment providers for
                  continuity of care.
                </p>
                <p className="b">
                  Our mentors are not clinicians. They are experienced recovery support professionals who meet
                  participants where they are and provide the practical scaffolding that clinical therapy does not
                  typically address. For families needing a clinical pathway, see our tailored wellness program.
                </p>
                <p className="b">
                  Recovery coaches provide practical scaffolding for daily living that clinical therapy does not
                  typically address.
                </p>
              </div>
            </section>
            <section className="benefit flip" style={{ background: "#fff" }}>
              <div>
                <p className="b-num">02 / 04</p>
                <p className="eb">Parent Mentoring</p>
                <h2 className="t">Parent Mentoring</h2>
                <p className="b">
                  Parents of children in crisis or recovery face unique challenges that few people in their social
                  circle understand. Our parent mentoring program provides one-on-one guidance from an experienced
                  specialist who helps parents navigate the emotional and practical demands of supporting a loved one
                  in recovery. We also offer dedicated family support and communication coaching.
                </p>
                <p className="b">
                  Parent mentoring covers effective communication techniques that reduce conflict, boundary setting
                  without damaging the relationship, recognizing the difference between supporting and enabling,
                  managing guilt, anger, and grief that arise during the recovery process, protecting the well-being
                  of other family members, understanding treatment terminology and levels of care, and preparing for
                  transitions such as discharge from treatment or return to school.
                </p>
                <p className="b">
                  Sessions are flexible and confidential. Many parents work with their mentor weekly, adjusting
                  frequency as the situation stabilizes.
                </p>
                <p className="b">
                  Parent mentoring helps caregivers distinguish between supporting a loved one’s recovery and
                  unintentionally enabling harmful behavior.
                </p>
              </div>
              <div className="b-img">
                <img src="https://lifestyleinterventions.com/wp-content/uploads/2026/05/2147727658.jpg.webp" alt="" />
              </div>
            </section>
            <section className="benefit">
              <div className="b-img">
                <img src="https://lifestyleinterventions.com/wp-content/uploads/2026/05/2150161983.jpg.webp" alt="" />
              </div>
              <div>
                <p className="b-num">03 / 04</p>
                <p className="eb">Teen &amp; Young Adult</p>
                <h2 className="t">Teen &amp; Young Adult Mentoring</h2>
                <p className="b">
                  Adolescents and young adults face recovery challenges that differ significantly from those of older
                  adults. Their brains are still developing. Their social environments revolve around peer pressure
                  and identity formation. Traditional clinical settings often feel intimidating or irrelevant to them.
                </p>
                <p className="b">
                  Our teen and young adult mentoring program meets younger participants on their terms. Mentors build
                  relationships through shared activities, real conversations, and consistent presence — not clinical
                  detachment. The program addresses life skills development including time management, hygiene, and
                  financial basics, healthy peer relationship building, academic or vocational goal setting, emotional
                  regulation without substances, social media and digital wellness, and accountability structures that
                  feel supportive rather than punitive.
                </p>
                <p className="b">
                  Teens and young adults who resist formal therapy often engage meaningfully with mentoring because it
                  happens in natural environments, focuses on real-life challenges, and is led by someone they trust.
                </p>
                <p className="b">
                  Teens who resist formal therapy often engage with recovery mentoring because it happens in natural,
                  relational settings.
                </p>
              </div>
            </section>
            <section className="sec alt">
              <div className="container">
                <div style={{ maxWidth: "880px", margin: "0 auto 40px", textAlign: "center" }}>
                  <p className="b-num">04 / 04</p>
                  <p className="eb">Adventure Mentoring</p>
                  <h2 className="t">Adventure Mentoring</h2>
                </div>
                <div className="article" style={{ maxWidth: "880px" }}>
                  <p className="b">
                    Adventure mentoring uses guided outdoor activities — such as hiking, surfing, rock climbing, and
                    team challenges — to build resilience, improve self-awareness, and support emotional growth in a
                    structured context. It is especially effective for teens and young adults dealing with anxiety, low
                    motivation, or difficulty engaging in traditional therapeutic settings.
                  </p>
                  <p className="b">
                    Adventure mentoring is not recreational therapy. Every activity is intentionally designed with
                    therapeutic objectives. Post-activity reflection sessions help participants connect outdoor
                    experiences to their recovery goals, emotional patterns, and personal growth.
                  </p>
                  <p className="b">
                    Activities are tailored to each participant’s fitness level, interests, and comfort zone. The goal
                    is progressive challenge — safely expanding what the participant believes they are capable of, both
                    physically and emotionally.
                  </p>
                </div>
                <div className="activity-grid">
                  <div className="activity">
                    <div className="aic">⛰</div>
                    <div className="al">Hiking</div>
                  </div>
                  <div className="activity">
                    <div className="aic">~</div>
                    <div className="al">Surfing</div>
                  </div>
                  <div className="activity">
                    <div className="aic">▲</div>
                    <div className="al">Rock Climbing</div>
                  </div>
                  <div className="activity">
                    <div className="aic">⚐</div>
                    <div className="al">Team Challenges</div>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec" style={{ padding: "80px 0 40px" }}>
              <div className="container">
                <div className="head" style={{ marginBottom: "0" }}>
                  <p className="eb">Clear Path</p>
                  <h2 className="t">Clear Path Services</h2>
                  <p className="b">
                    In addition to our mentoring programs, Lifestyle Interventions offers Clear Path Services —
                    practical tools that provide structure, accountability, and expert guidance for families in the
                    recovery process.
                  </p>
                </div>
              </div>
            </section>
            <section className="sec" style={{ paddingTop: "40px" }}>
              <div className="container">
                <div className="grid-2">
                  <div className="card num">
                    <span className="cnum">01</span>
                    <div className="pico">⊕</div>
                    <h4>Discreet Drug Testing for Teens and Young Adults</h4>
                    <p className="b">
                      Our in-home random drug testing program provides families with a structured accountability tool for
                      teens and young adults in recovery. Testing is conducted discreetly in the home environment,
                      removing the clinical stigma and creating a framework that builds trust while maintaining clear
                      recovery expectations.
                    </p>
                    <p className="b">
                      Random testing works because it creates consistent accountability without the emotional charge of
                      confrontation. When the expectation is established in advance as part of a family agreement, testing
                      becomes a neutral checkpoint rather than an accusation.
                    </p>
                    <p className="b">
                      The program is designed to complement — not replace — mentoring and clinical treatment. Families
                      receive guidance on how to discuss results constructively and what steps to take if a test raises
                      concerns.
                    </p>
                  </div>
                  <div className="card num">
                    <span className="cnum">02</span>
                    <div className="pico">✶</div>
                    <h4>Treatment Referral Coordination</h4>
                    <p className="b">
                      Choosing the right treatment center, therapist, or level of care is one of the most consequential
                      decisions a family makes during a crisis. The behavioral health landscape is complex, and families
                      rarely have the experience to evaluate options effectively on their own.
                    </p>
                    <p className="b">
                      Our referral coordination service helps families understand the differences between residential,
                      PHP, IOP, and outpatient levels of care, evaluate treatment centers based on licensing,
                      accreditation, clinical approach, and staff qualifications, navigate insurance coverage and
                      out-of-pocket costs, coordinate admission logistics and timing, and ensure continuity of care
                      between treatment and ongoing recovery support.
                    </p>
                    <p className="b">
                      For simple referrals, we provide this coordination at no cost. For complex placement situations, we
                      offer comprehensive guidance to ensure the best possible fit for the individual’s needs.
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec alt">
              <div className="container">
                <div className="head">
                  <p className="eb">Comparison</p>
                  <h2 className="t">Recovery Mentoring vs. Traditional Therapy</h2>
                  <p className="b">
                    Many families ask how recovery mentoring compares to traditional therapy. Both play essential roles
                    in recovery, and the most effective plans often combine both. Read more about understanding the
                    difference between mentoring and therapy.
                  </p>
                </div>
                <div className="compare">
                  <div className="cc feat">
                    <div className="tag">Lifestyle Interventions</div>
                    <h4>Recovery Mentoring</h4>
                    <dl>
                      <dt>Provider</dt>
                      <dd>Trained recovery mentor / coach</dd>
                      <dt>Focus</dt>
                      <dd>Daily living, accountability, life skills, trigger management</dd>
                      <dt>Setting</dt>
                      <dd>Home, community, outdoors, virtual — flexible</dd>
                      <dt>Approach</dt>
                      <dd>Relational, experiential, goal-oriented coaching</dd>
                      <dt>Frequency</dt>
                      <dd>Flexible: daily to weekly, adjusted as needed</dd>
                      <dt>Best For</dt>
                      <dd>
                        Post-treatment transitions, daily accountability, teens resisting clinical settings
                      </dd>
                      <dt>Insurance</dt>
                      <dd>Typically private pay</dd>
                      <dt>Outcome Goal</dt>
                      <dd>Build independence, sustain recovery habits, prevent relapse</dd>
                    </dl>
                  </div>
                  <div className="cc">
                    <div className="tag">Licensed Clinician</div>
                    <h4>Traditional Therapy</h4>
                    <dl>
                      <dt>Provider</dt>
                      <dd>Licensed psychologist, LMFT, LCSW, or psychiatrist</dd>
                      <dt>Focus</dt>
                      <dd>Diagnosis, clinical treatment, trauma processing, emotional regulation</dd>
                      <dt>Setting</dt>
                      <dd>Clinical office, typically 50-minute scheduled sessions</dd>
                      <dt>Approach</dt>
                      <dd>Evidence-based modalities (CBT, DBT, EMDR, motivational interviewing)</dd>
                      <dt>Frequency</dt>
                      <dd>Typically weekly or biweekly fixed schedule</dd>
                      <dt>Best For</dt>
                      <dd>Diagnosed mental health conditions, trauma, co-occurring disorders</dd>
                      <dt>Insurance</dt>
                      <dd>Often covered by health insurance</dd>
                      <dt>Outcome Goal</dt>
                      <dd>Resolve underlying psychological conditions and behavioral patterns</dd>
                    </dl>
                  </div>
                </div>
              </div>
            </section>
            <section className="sec">
              <div className="container">
                <div className="head">
                  <p className="eb">Getting Started</p>
                  <h2 className="t">What to Expect When You Reach Out</h2>
                  <p className="b">
                    When you contact Lifestyle Interventions, a team member listens to your situation, assesses your
                    needs, and recommends a personalized support plan. Initial consultations are confidential and carry
                    no obligation. Most families begin services within 24 to 48 hours.
                  </p>
                </div>
                <div className="timeline">
                  <section className="step active">
                    <div className="n">01</div>
                    <div className="step-body">
                      <h4>Step 1: Consultation</h4>
                      <p>
                        Call 866-826-0985 or submit a form through our contact page to schedule a consultation. A member of
                        our team will discuss your situation, answer questions, and help you understand which services are
                        the best fit. There is no pressure and no commitment required.
                      </p>
                    </div>
                  </section>
                  <section className="step">
                    <div className="n">02</div>
                    <div className="step-body">
                      <h4>Step 2: Personalized Assessment</h4>
                      <p>
                        Based on the consultation, we assess the individual’s recovery stage, the family’s dynamics, and the
                        specific challenges at hand. We then recommend a tailored combination of mentoring, monitoring, and
                        support services.
                      </p>
                    </div>
                  </section>
                  <section className="step">
                    <div className="n">03</div>
                    <div className="step-body">
                      <h4>Step 3: Mentor Matching</h4>
                      <p>
                        We match the participant with a mentor whose experience, personality, and approach align with their
                        needs. The right mentor-participant relationship is foundational to successful outcomes.
                      </p>
                    </div>
                  </section>
                  <section className="step">
                    <div className="n">04</div>
                    <div className="step-body">
                      <h4>Step 4: Active Support Begins</h4>
                      <p>
                        Sessions begin according to the agreed schedule. Frequency, location, and focus areas adapt as the
                        participant progresses. We coordinate with any existing therapists or treatment providers to ensure
                        continuity.
                      </p>
                    </div>
                  </section>
                  <section className="step">
                    <div className="n">05</div>
                    <div className="step-body">
                      <h4>Step 5: Ongoing Review and Adjustment</h4>
                      <p>
                        Recovery is not linear. We conduct regular progress reviews and adjust the support plan as
                        circumstances change. Families receive updates and are included in the process at a level they are
                        comfortable with.
                      </p>
                    </div>
                  </section>
                </div>
              </div>
            </section>
            <section className="faq-sec">
              <div className="faq-img">
                <img src="https://lifestyleinterventions.com/wp-content/uploads/2026/05/2148389009.jpg" alt="" />
              </div>
              <div>
                <h2 className="t">Frequently Asked Questions</h2>
                <details className="faq" open>
                  <summary className="qq">What is recovery mentoring?<span className="pi" /></summary>
                  <div className="aa">
                    Recovery mentoring is a support service that pairs individuals with trained mentors who provide
                    ongoing accountability, life skills coaching, and practical guidance during the recovery process. It
                    focuses on real-world application rather than clinical treatment.
                  </div>
                </details>
                <details className="faq">
                  <summary className="qq">
                    How is recovery mentoring different from therapy?<span className="pi" />
                  </summary>
                  <div className="aa">
                    Therapy is clinical work led by a licensed therapist, focused on diagnosis and emotional treatment
                    in a clinical setting. Recovery mentoring is real-world support — accountability, life-skills
                    coaching, and in-the-moment guidance from a mentor with lived recovery experience. The two are
                    complementary; many clients benefit from working with both.
                  </div>
                </details>
                <details className="faq">
                  <summary className="qq">What is adventure mentoring?<span className="pi" /></summary>
                  <div className="aa">
                    Adventure mentoring uses outdoor activities — hiking, surfing, rock climbing, and team challenges —
                    as the setting for recovery work. It builds confidence, breaks isolation, and creates real moments
                    of growth that translate back into everyday life.
                  </div>
                </details>
                <details className="faq">
                  <summary className="qq">Do you offer drug testing for teens?<span className="pi" /></summary>
                  <div className="aa">
                    Yes. We provide discreet, in-home drug testing for teens and young adults as part of our Clear Path
                    Services. Testing is designed to support accountability rather than punish, and results are shared
                    confidentially with the family.
                  </div>
                </details>
                <details className="faq">
                  <summary className="qq">Can you help us find a treatment center?<span className="pi" /></summary>
                  <div className="aa">
                    Yes. Our Treatment Referral Coordination is a service that helps families navigate the treatment
                    landscape — inpatient, outpatient, dual-diagnosis, sober living — and matches you with vetted
                    programs that fit your situation, insurance, and goals.
                  </div>
                </details>
                <details className="faq">
                  <summary className="qq">
                    How long does recovery mentoring typically last?<span className="pi" />
                  </summary>
                  <div className="aa">
                    Most clients work with a mentor for 3 to 12 months, depending on their needs and stage of recovery.
                    Some families maintain longer-term check-ins. Our approach is flexible — we adjust intensity and
                    duration as you progress.
                  </div>
                </details>
                <details className="faq">
                  <summary className="qq">Do you work with teens and young adults?<span className="pi" /></summary>
                  <div className="aa">
                    Yes. We have dedicated Teen &amp; Young Adult Mentoring programs designed specifically for
                    adolescents and young adults navigating recovery, school pressures, family dynamics, and the
                    transition to independence.
                  </div>
                </details>
                <details className="faq">
                  <summary className="qq">How much do your services cost?<span className="pi" /></summary>
                  <div className="aa">
                    Pricing depends on the service tier and length of engagement. Recovery, parent, and adventure
                    mentoring are billed based on session frequency and program intensity. Call 866-826-0985 for a
                    consultation and a personalized quote.
                  </div>
                </details>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
