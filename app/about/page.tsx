import "@/styles/pages/about.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { FeaturedIn } from "@/components/sections/FeaturedIn";
import { seo } from "@/lib/seo";

export const metadata = seo("/about/");

export default function AboutPage() {
  return (
    <main id="main" className="site pg-about">
      <RevealOnScroll selector=".pg-about [data-rp-card], .pg-about [data-cmp]" />
      <PageHero
        title="About Lifestyle Interventions"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/06/3455.jpg.webp"
      >
        <p className="ph-lede">
          Helping families navigating substance abuse crises, mental health emergencies, and behavioral health challenges
          find a path forward.
        </p>
        <div className="ph-actions">
          <PillButton href="tel:8668260985" tone="lime" size="lg">
            Contact Us Today
          </PillButton>
        </div>
      </PageHero>
      <div className="about-wrap">
        <FeaturedIn variant="roomy" />
        <section className="benefit">
          <div className="b-img">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/05/2150557407.jpg.webp"
              alt="Community of people celebrating hope and recovery at sunset"
              loading="lazy"
              style={{ objectPosition: "center" }}
            />
          </div>
          <div>
            <p className="eb">Mission</p>
            <h2 className="t">Our Mission</h2>
            <p className="b">
              Lifestyle Interventions is a Los Angeles intervention and recovery support service, not a treatment
              facility. I'm Chris Howard, CADC-III, CCMI-M, and I lead a team that guides families through crisis
              intervention, recovery mentoring, and treatment coordination. I work alongside treatment providers
              to help families find clarity and a steady path forward.
            </p>
            <p className="b">
              I work with families who are navigating substance abuse crises, mental health emergencies, and
              behavioral health challenges. Many of the families who call us have already tried everything they
              can think of on their own. They have had the conversations. They have set the boundaries. They have
              spent sleepless nights wondering what to do next.
            </p>
            <p className="b">
              My role is to meet them right there, in that moment of uncertainty, and help them see a path they
              might not know exists. Sometimes that means guiding a family through a professional crisis
              intervention. Sometimes it means connecting someone with the right treatment program. And sometimes
              it means providing ongoing recovery mentoring, week after week, as someone builds a new life one day
              at a time.
            </p>
            <p className="b">
              I am based in Los Angeles and serve families across the country. I am available because crises have
              a way of happening at the worst possible times. And I stay involved for as long as a family needs
              me, because meaningful recovery takes more than a single conversation.
            </p>
          </div>
        </section>
        <section className="benefit flip founder-sticky" style={{ background: "var(--sage-tint)" }}>
          <div>
            <p className="eb">Founder</p>
            <h2 className="t">Meet Chris Howard, CADC‑III, CCMI-M</h2>
            <p className="b">
              Chris Howard is the founder of Lifestyle Interventions. He is a Certified Alcohol and Drug Counselor
              (CADC-III, Sober College) and Certified Case Manager/Interventionist (CCMI-M, Breining Institute),
              and he holds a B.A. in Psychology from the University of California, Los Angeles. With 16+ years of
              experience in behavioral health, Chris has dedicated his career to helping individuals and families
              navigate some of their most difficult moments.
            </p>
            <p className="b">
              Chris founded Lifestyle Interventions because he understood firsthand that families dealing with
              addiction and mental health crises often do not know where to start. They are overwhelmed,
              exhausted, and frequently told that they cannot help their loved one until that person chooses to
              help themselves. Chris built this practice around a different belief: that a well-prepared,
              professionally guided intervention can change the trajectory of someone’s life.
            </p>
            <p className="b">
              As a CADC-III, Chris holds one of the highest levels of certification available in alcohol and drug
              counseling. As a CCMI-M, he is trained specifically in the clinical and logistical demands of crisis
              intervention, from preparing families for a structured conversation to coordinating immediate
              treatment placement when someone is ready to accept help.
            </p>
            <p className="b">
              Over the past 16 years, Chris has guided hundreds of families through crisis interventions,
              developed personalized recovery mentoring plans, and helped clients navigate the complex landscape
              of treatment options. He works with a wide range of clients, from individuals dealing with substance
              abuse to families managing mental health emergencies, always with the same standard of discretion
              and care.
            </p>
            <p className="b">
              Chris is based in Los Angeles and works with families throughout Southern California and across the
              United States. He is available , because he knows that crises do not follow business hours.
            </p>
          </div>
          <div className="b-img founder-sticky__media">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/05/Chris-Howard-Image.jpg.webp"
              alt="Chris Howard, founder of Lifestyle Interventions"
              loading="lazy"
              style={{ objectPosition: "center" }}
            />
          </div>
        </section>
        <section className="sec">
          <div className="container">
            <div className="head">
              <p className="eb">Our Story</p>
              <h2 className="t">This Work Is Personal</h2>
            </div>
            <div className="story-body" style={{ maxWidth: "760px", margin: "0 auto" }}>
              <p className="b">
                Chris’s understanding of crisis and recovery did not start in a classroom. It started with his own.
                He has been in recovery since 2009, and the community he entered then became the place where he
                first learned how lasting change actually takes hold.
              </p>
              <p className="b">
                What began as his own recovery grew into a calling. Working alongside mentors and clinicians, he
                found he could reach families in crisis, and that the same honest, accountable approach that had
                helped him could help them too. That experience became the foundation of Lifestyle Interventions.
              </p>
              <p className="b">
                It is also why the work here is built around long-term change rather than quick fixes. Chris has
                spoken openly about this path, including in a
                long-form <a href="https://medium.com/authority-magazine/chris-howard-of-lifestyle-interventions-ethos-recovery-second-chapters-how-i-reinvented-myself-66009ffb31c3" target="_blank" rel="noopener">interview
                with Authority Magazine</a>.
              </p>
            </div>
          </div>
        </section>
        <section className="li-related-practice" aria-labelledby="li-rp-h">
          <div className="inner">
            <h2 className="h" id="li-rp-h">A Related Practice</h2>
            <div className="card" data-rp-card="">
              <div>
                <p className="word">Ethos Recovery</p>
                <p className="sub">Structured sober living for men, Los Angeles</p>
              </div>
              <div>
                <p className="body">
                  I also founded Ethos Recovery, a separate sober-living community for men in Los Angeles. Lifestyle
                  Interventions is my crisis intervention and family-support practice — a distinct service from Ethos.
                  The two practices serve different stages of the recovery journey, with Ethos providing the long-term
                  living environment and Lifestyle Interventions providing the family-facing intervention and
                  coordination work.
                </p>
                <a
                  className="lnk"
                  href="https://www.ethosrecovery.com/team/chris-howard/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Learn about Ethos Recovery<svg viewBox="0 0 14 14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M2 7h10M8 3l4 4-4 4" /></svg>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="lsi-new-sec" data-section="who-we-serve">
          <div className="container">
            <h6 className="eyebrow">Who I Serve</h6>
            <h2 className="section-title">Who I Serve</h2>
            <p className="intro">
              I work with families and individuals at different stages of crisis and recovery.
            </p>
            <div className="lsi-cards-2x2">
              <div className="lsi-card">
                <h3>Families in crisis</h3>
                <p>
                  Parents, partners, and siblings who are watching someone they love struggle with addiction or mental
                  health. Many have already tried everything they can think of and are not sure what to do next.
                </p>
              </div>
              <div className="lsi-card">
                <h3>Young adults who are not launching</h3>
                <p>
                  Young adults who have left school, are not working, or are stuck in patterns that are stopping them
                  from building an independent life. Often these situations involve substance use, anxiety, or
                  untreated mental health.
                </p>
              </div>
              <div className="lsi-card">
                <h3>Professionals and high-profile individuals</h3>
                <p>
                  Executives, public figures, and high-net-worth clients who need discretion alongside professional
                  support. I work quietly and confidentially.
                </p>
              </div>
              <div className="lsi-card">
                <h3>Clinicians referring out</h3>
                <p>
                  Therapists and counselors who need an intervention specialist for a client who is not engaging with
                  treatment, or who need a steady hand for a family they cannot reach.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="container">
            <div className="head">
              <p className="eb">Our Approach</p>
              <h2 className="t">How I Work</h2>
            </div>
            <div className="principles">
              <div className="principle">
                <div className="pn">1</div>
                <div>
                  <h4>I respond.</h4>
                  <p>
                    When a family calls me, I answer. I do not route calls to an answering service. I pick up. And when
                    the moment calls for it, I get in a car and go to where I am needed. This is a personal service, and
                    I take that seriously.
                  </p>
                </div>
              </div>
              <div className="principle">
                <div className="pn">2</div>
                <div>
                  <h4>I stay involved.</h4>
                  <p>
                    I do not hand families off to a treatment center and disappear. We follow up. We check in. We stay
                    connected through the transition from crisis to treatment to ongoing recovery, because we know that
                    the most vulnerable moments are not always the first ones.
                  </p>
                </div>
              </div>
              <div className="principle">
                <div className="pn">3</div>
                <div>
                  <h4>I am honest.</h4>
                  <p>
                    I will not tell a family what they want to hear. If a situation calls for immediate intervention, I
                    say so. If a different approach would serve someone better, I recommend it. My goal is not to sell a
                    service. My goal is to help.
                  </p>
                </div>
              </div>
              <div className="principle">
                <div className="pn">4</div>
                <div>
                  <h4>I come from experience.</h4>
                  <p>
                    I have not just studied these situations; I have lived them. That experience shapes the way I work
                    with families, the way I listen, and the way I show up in moments that require more than clinical
                    knowledge.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="li-philosophy" aria-labelledby="li-ph-h">
          <div className="in">
            <header className="hdr">
              <span className="eb">Our Philosophy</span>
              <h2 className="h" id="li-ph-h">Recovery is not measured in 30-day blocks.</h2>
              <p className="sub">
                Real change takes a long arc, and we stay close for as long as a family needs us.
              </p>
            </header>
            <div className="cmp">
              <div className="col l" data-cmp="">
                <h3 className="ch">The acute-care model</h3>
                <ul>
                  <li>30-day inpatient programs</li>
                  <li>Short, structured episodes of care</li>
                  <li>Discharge when the program ends</li>
                  <li>A clear place in the system, but not the whole picture</li>
                </ul>
              </div>
              <div className="col r" data-cmp="">
                <h3 className="ch">How we work</h3>
                <ul>
                  <li>Long-arc engagement with families</li>
                  <li>Mentoring that holds people accountable for weeks and months</li>
                  <li>Steady, honest contact that rebuilds trust</li>
                  <li>Family conversations that lead to acceptance of treatment</li>
                </ul>
              </div>
            </div>
            <div className="man">
              <hr className="rl" />
              <blockquote className="q">Accountability is at the center of how we work.</blockquote>
              <p>
                Not as pressure, and not as punishment, but as the structure that lets meaningful change actually
                take hold. People do not get better in isolation. They get better when someone steady is willing to
                stay close, ask the difficult questions, and tell the truth.
              </p>
              <hr className="rl" />
            </div>
          </div>
        </section>
        <section className="sec sage">
          <div className="container">
            <div className="head">
              <p className="eb">Our Beliefs</p>
              <h2 className="t">What We Believe</h2>
            </div>
            <div className="principles">
              <div className="principle">
                <div className="pn">★</div>
                <div>
                  <h4>Recovery is possible.</h4>
                  <p>
                    We have seen it happen for people in situations that looked completely hopeless. We hold that belief
                    on behalf of every family we work with until they are ready to hold it themselves.
                  </p>
                </div>
              </div>
              <div className="principle">
                <div className="pn">♥</div>
                <div>
                  <h4>Families deserve support too.</h4>
                  <p>
                    When someone in a family is struggling, the whole family is affected. The fear, the confusion, the
                    grief of watching someone you love suffer: these are real, and they deserve attention. We work with
                    the whole family, not just the individual.
                  </p>
                </div>
              </div>
              <div className="principle">
                <div className="pn">★</div>
                <div>
                  <h4>Confidentiality is non-negotiable.</h4>
                  <p>
                    Every family that comes to us deserves complete discretion. We do not discuss cases. We do not share
                    names. Our clients’ privacy is protected at every stage.
                  </p>
                </div>
              </div>
              <div className="principle">
                <div className="pn">✓</div>
                <div>
                  <h4>The right help matters.</h4>
                  <p>
                    Not every program, counselor, or approach is right for every person. Finding the right fit makes a
                    significant difference in outcomes. We take the time to understand each individual before making any
                    recommendation.
                  </p>
                </div>
              </div>
              <div className="principle" style={{ gridColumn: "1 / -1", maxWidth: "760px", margin: "0 auto" }}>
                <div className="pn">↺</div>
                <div>
                  <h4>One conversation can change everything.</h4>
                  <p>
                    The call is often the hardest step. We work to make that first conversation as easy as possible:
                    without judgment, at a pace the family can actually handle, and focused entirely on what would
                    actually help.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="lsi-new-sec" data-section="media-press">
          <div className="container">
            <h6 className="eyebrow">Media and Press</h6>
            <h2 className="section-title">Media and Press</h2>
            <p className="intro">
              Chris and the team have been featured in national publications and on industry podcasts covering
              crisis intervention, family-systems recovery, and long-term behavioral change.
            </p>
            <div className="lsi-press-grid">
              <div className="lsi-press-col">
                <h3>Articles</h3>
                <div className="lsi-press-item">
                  <h4>Authority Magazine: Second Chapters: How I Reinvented Myself</h4>
                  <p>
                    Long-form interview on accountability, why Lifestyle Interventions does not operate as a treatment
                    center, and the long-term recovery approach.
                  </p>
                  <a
                    href="https://medium.com/authority-magazine/chris-howard-of-lifestyle-interventions-ethos-recovery-second-chapters-how-i-reinvented-myself-66009ffb31c3"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read on Authority Magazine →
                  </a>
                </div>
                <div className="lsi-press-item">
                  <h4>Psychology Today: Verified Professional Profile</h4>
                  <p>Listed as a behavioral health professional based in Los Angeles.</p>
                  <a
                    href="https://www.psychologytoday.com/us/therapists/chris-howard-los-angeles-ca/793753"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View profile →
                  </a>
                </div>
                <div className="lsi-press-item">
                  <h4>VoyageLA: Meet Chris Howard of Los Angeles</h4>
                  <p>
                    Local feature on the family-system model and the audiences Lifestyle Interventions serves.
                  </p>
                  <a
                    href="https://voyagela.com/interview/meet-chris-howard-of-los-angeles/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read on VoyageLA →
                  </a>
                </div>
                <div className="lsi-press-item">
                  <h4>VoyageLA: Hidden Gems: Meet Chris Howard of Ethos Recovery</h4>
                  <p>Profile on the community-driven approach to long-term recovery.</p>
                  <a
                    href="https://voyagela.com/interview/hidden-gems-meet-chris-howard-of-ethos-recovery/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read on VoyageLA →
                  </a>
                </div>
                <div className="lsi-press-item">
                  <h4>The Addicted Mind: Healing as a Family: The Road to Addiction Recovery</h4>
                  <p>Written companion to Episode 163, on healing the whole family during recovery.</p>
                  <a
                    href="https://theaddictedmind.com/healing-as-a-family-the-road-to-addiction-recovery/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read on The Addicted Mind →
                  </a>
                </div>
                <div className="lsi-press-item">
                  <h4>The Circle with Jeffrey Saad: He Saved Our Son's Life</h4>
                  <p>Parent testimonial on a young-adult intervention guided by Chris.</p>
                  <a
                    href="https://jeffreysaad.com/the-amazing-chris-howard-he-saved-our-sons-life/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read the story →
                  </a>
                </div>
              </div>
              <div className="lsi-press-col">
                <h3>Podcasts</h3>
                <div className="lsi-press-item">
                  <h4>The Addicted Mind Podcast: Episode 163: Healing as a Family with Chris Howard</h4>
                  <p>Chris on the family-systems approach and his own path to this work.</p>
                  <a
                    href="https://theaddictedmind.com/163-healing-as-a-family-with-chris-howard/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Listen on The Addicted Mind →
                  </a>
                </div>
                <div className="lsi-press-item">
                  <h4>Against All Odds Podcast: From Adversity to Reinvention</h4>
                  <p>Conversation on overcoming adversity and rebuilding.</p>
                  <a href="https://www.youtube.com/watch?v=Mk8oug0au0Q" target="_blank" rel="noopener noreferrer">
                    Watch on YouTube →
                  </a>
                </div>
                <div className="lsi-press-item">
                  <h4>The Circle with Jeffrey Saad: He Saved Our Son's Life (video)</h4>
                  <p>Video version of the parent testimonial interview.</p>
                  <a href="https://www.youtube.com/watch?v=gDr6IttKPnM" target="_blank" rel="noopener noreferrer">
                    Watch on YouTube →
                  </a>
                </div>
                <div className="lsi-press-item">
                  <h4>Recovery Refined Podcast: Long-term Recovery and Accountability</h4>
                  <p>Conversation on what real recovery work looks like beyond the 30-day window.</p>
                  <a href="https://www.youtube.com/watch?v=DnsnMNPts68" target="_blank" rel="noopener noreferrer">
                    Watch on YouTube →
                  </a>
                </div>
                <div className="lsi-press-item">
                  <h4>Success is Subjective Podcast: Redefining Success in Recovery and Beyond</h4>
                  <p>Conversation on how a person's definition of success shifts through recovery.</p>
                  <a
                    href="https://music.amazon.com/podcasts/2a383c6c-0c14-4970-9a3f-b4c944123c63/episodes/a60277b8-61f8-404b-bf24-dad0e19dd9a8"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Listen on Amazon Music →
                  </a>
                </div>
                <div className="lsi-press-item">
                  <h4>The Unbroken with Sam Dav: Family Support Meeting Special</h4>
                  <p>Supporting a loved one through a family support meeting.</p>
                  <a
                    href="https://www.iheart.com/podcast/1333-the-unbroken-with-sam-dav-280803192/episode/83-family-support-meeting-special-308208195/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Listen on iHeartRadio →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="faq-sec">
          <div className="faq-img">
            <img
              src="https://lifestyleinterventions.com/wp-content/uploads/2026/05/full-shot-young-woman-undergoing-therapy-scaled.jpg.webp"
              alt="A young woman in a professional therapy session"
              loading="lazy"
              style={{ objectPosition: "center top" }}
            />
          </div>
          <div className="faq-list">
            <p className="eb" style={{ marginTop: "0" }}>Frequently Asked</p>
            <h2 className="t">Questions About Lifestyle Interventions</h2>
            <details className="faq" open>
              <summary className="qq">Who founded Lifestyle Interventions?<span className="pi" /></summary>
              <div className="aa">
                Lifestyle Interventions was founded by Chris Howard, a Certified Alcohol and Drug Counselor
                (CADC-III) and Certified Case Manager/Interventionist (CCMI-M). Chris has spent 16+ years working
                with families and individuals navigating addiction, mental health crises, and recovery.
              </div>
            </details>
            <details className="faq">
              <summary className="qq">Is Lifestyle Interventions a treatment center?<span className="pi" /></summary>
              <div className="aa">
                No. We are not a treatment facility and we do not provide clinical treatment. We are an intervention
                and recovery support service. We help families plan and execute crisis interventions, provide
                recovery mentoring, and coordinate placement at the right treatment programs. I work alongside
                treatment providers; we do not replace them.
              </div>
            </details>
            <details className="faq">
              <summary className="qq">What credentials does your team hold?<span className="pi" /></summary>
              <div className="aa">
                Our team holds a variety of certifications and specialities. Our founder, Chris Howard, holds a
                CADC-III (Certified Alcohol and Drug Counselor, Level III) and CCMI-M (Certified Case
                Manager/Interventionist) certification. These are among the highest-level credentials available in
                the intervention and recovery support field.
              </div>
            </details>
            <details className="faq">
              <summary className="qq">What areas do you serve?<span className="pi" /></summary>
              <div className="aa">
                We are based in West Los Angeles and primarily serve families throughout Los Angeles County and
                Southern California. We also work with families across the United States when the situation requires
                it. Crisis does not have geography; we go where we are needed.
              </div>
            </details>
            <details className="faq">
              <summary className="qq">
                How long has Lifestyle Interventions been operating?<span className="pi" />
              </summary>
              <div className="aa">
                Lifestyle Interventions has been serving families in Los Angeles and across the United States for
                over a decade. Our team brings years of combined experience in crisis intervention, behavioral
                health, and recovery support.
              </div>
            </details>
            <details className="faq">
              <summary className="qq">What is the first step?<span className="pi" /></summary>
              <div className="aa">
                The first step is a phone call. Call us at 866-826-0985, any time, day or night. The first
                conversation is confidential. We'll talk through what's happening in your family and what your
                options look like, including cost, before you decide anything. We will listen to your situation and
                help you understand your options. If we can help, we will tell you how. If a different resource
                would serve you better, we will point you in that direction.
              </div>
            </details>
          </div>
        </section>
      </div>
    </main>
  );
}
