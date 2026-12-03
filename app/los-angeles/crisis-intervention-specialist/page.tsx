import "@/styles/pages/los-angeles-crisis-intervention-specialist.css";
import { JsonLd } from "@/components/JsonLd";
import { Gap } from "@/components/primitives/Gap";
import { FaqToggle } from "@/components/FaqToggle";
import { FeaturedIn } from "@/components/sections/FeaturedIn";
import jsonLd from "@/data/jsonld/los-angeles-crisis-intervention-specialist.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/los-angeles/crisis-intervention-specialist/");

export default function LosAngelesCrisisInterventionSpecialistPage() {
  return (
    <main id="main" className="site pg-los-angeles-crisis-intervention-specialist">
      <FaqToggle root=".li-la-cis" />
      <JsonLd data={jsonLd} />
      <div className="site-main" id="content">
        <div className="page-header">
          <h1 className="entry-title">Crisis Intervention Specialist Los Angeles | Call 866-826-0985</h1>
        </div>
        <div className="page-content">
          <Gap />
          <div className="li-la-cis">
            <section className="hero">
              <div className="container">
                <span className="eyebrow" style={{ color: "rgba(255,255,255,0.7)" }}>
                  CRISIS INTERVENTION SPECIALIST · LOS ANGELES
                </span>
                <Gap />
                <h1>Crisis Intervention Specialist in Los Angeles</h1>
                <p>
                  Discreet, professional support when someone you love is in crisis. Available across Greater Los
                  Angeles and Southern California.
                </p>
                <div className="trust-strip">
                  <span>Founder: 16+ years of practice</span>
                  <br />
                  <span>CADC-III, CCMI-M</span>
                  <br />
                  <span>Confidential</span>
                </div>
                <div className="cta-row">
                  <a className="btn-primary" href="/contact-us/">Request a Confidential Consultation</a>
                  <br />
                  <a className="btn-secondary" href="tel:8668260985">Call 866-826-0985</a>
                </div>
                <Gap />
              </div>
            </section>
            <FeaturedIn />
            <section className="work-split">
              <div className="work-split-grid">
                <div className="work-split-text">
                  <span className="eyebrow">THE WORK</span>
                  <Gap />
                  <h2>What is a Crisis Intervention Specialist?</h2>
                  <div className="answer-block">
                    A crisis intervention specialist is a trained professional who plans and facilitates a structured
                    family meeting designed to help a loved one accept professional help. They coordinate the planning,
                    the conversation, and the immediate transition to treatment when the person agrees.
                  </div>
                  <p>
                    A crisis intervention specialist is a trained professional who guides families through a structured
                    meeting designed to help a loved one accept professional help. They coordinate the planning, the
                    conversation, and the immediate transition to treatment when the person is ready to say yes.
                  </p>
                  <p>
                    Lifestyle Interventions has supported Los Angeles families through crisis intervention for over a
                    decade. We work with families navigating substance use, mental health emergencies, and behavioral
                    health crises. We are not a treatment facility. We are the people who help families decide what to
                    do next.
                  </p>
                  <p>
                    Founder <a href="/about/">Chris Howard</a> is a Certified Alcohol and Drug Counselor (CADC-III,
                    Sober College) and a Certified Case Manager Interventionist (CCMI-M, Breining Institute). He has
                    guided hundreds of families through some of the most difficult moments of their lives.
                  </p>
                  <div className="inline-cta">
                    <a href="tel:8668260985">Call 866-826-0985</a> to speak with an intervention specialist today.
                  </div>
                  <div className="founder-card">
                    <div className="founder-avatar" aria-hidden="true">CH</div>
                    <div className="founder-meta">
                      <p className="founder-name">Chris Howard</p>
                      <p className="founder-creds">
                        <span className="credential-chip">CADC-III</span>
                        <span className="credential-chip">CCMI-M</span>
                        <span className="credential-chip">UCLA, B.A. Psychology</span>
                      </p>
                      <p className="founder-bio">
                        Founder of Lifestyle Interventions. 16+ years of practice in Los Angeles. Has guided hundreds of
                        families through crisis intervention.
                      </p>
                      <p>
                        <a className="founder-link" href="/about/">Meet your interventionist →</a>
                      </p>
                    </div>
                    <Gap />
                  </div>
                  <Gap />
                </div>
                <div className="work-split-image" aria-hidden="true">
                  <img
                    src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/authentic-scene-young-person-undergoing-psychological-therapy-1-scaled.jpg.webp"
                    alt="A young person in an authentic psychological therapy session"
                    loading="lazy"
                    style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
              </div>
            </section>
            <section className="section--sage">
              <div className="container container--wide">
                <span className="eyebrow">WHEN TO CALL</span>
                <Gap />
                <h2>When Los Angeles Families Call Us</h2>
                <p>
                  We work with families across Greater Los Angeles when standard approaches have stopped working.
                  Common situations include:
                </p>
                <div className="scenario-grid">
                  <div className="scenario-card">
                    <svg
                      className="scenario-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2" />
                    </svg>
                    <Gap />
                    <p className="scenario-text">
                      A loved one is using substances and refusing to address the problem
                    </p>
                  </div>
                  <div className="scenario-card">
                    <svg
                      className="scenario-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                    <Gap />
                    <p className="scenario-text">
                      A young adult is showing signs of mental health crisis and the family is unsure where to turn
                    </p>
                  </div>
                  <div className="scenario-card">
                    <svg
                      className="scenario-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 12a9 9 0 1 1-9-9" />
                      <path d="M21 3v6h-6" />
                    </svg>
                    <Gap />
                    <p className="scenario-text">
                      A family member has cycled through multiple treatment programs without lasting change
                    </p>
                  </div>
                  <div className="scenario-card">
                    <svg
                      className="scenario-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <Gap />
                    <p className="scenario-text">
                      A professional or high-profile individual needs intervention support with discretion preserved
                    </p>
                  </div>
                  <div className="scenario-card">
                    <svg
                      className="scenario-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2v6m0 8v6M2 12h6m8 0h6" />
                    </svg>
                    <Gap />
                    <p className="scenario-text">
                      A psychiatric emergency has escalated and the family needs a steady, experienced hand
                    </p>
                  </div>
                  <div className="scenario-card">
                    <svg
                      className="scenario-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 12l2 2 4-4" />
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                    <Gap />
                    <p className="scenario-text">
                      A clinician needs an intervention specialist for a patient who is not engaging with treatment
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section>
              <div className="container container--wide">
                <span className="eyebrow">THE PROCESS</span>
                <Gap />
                <h2>How a Crisis Intervention Works in Los Angeles</h2>
                <p>
                  A professional crisis intervention follows a structured process. The goal is to create the
                  conditions under which someone is ready to accept help, and to coordinate that help immediately when
                  they say yes.
                </p>
                <div className="process-timeline">
                  <div className="process-track" aria-hidden="true" />
                  <ol className="process-nodes">
                    <li className="process-node">
                      <div className="node-dot">1</div>
                      <p className="node-when">Day 0</p>
                      <h3 className="node-title">Initial confidential consultation.</h3>
                      <p className="node-body">
                        We listen first. You describe the situation, the family system, the history. We assess whether a
                        structured intervention is the right next step. Some families need something else, and we will tell
                        you so. The first conversation is at no cost and carries no obligation.
                      </p>
                    </li>
                    <li className="process-node">
                      <div className="node-dot">2</div>
                      <p className="node-when">Days 1 to 14</p>
                      <h3 className="node-title">Pre-intervention planning.</h3>
                      <p className="node-body">
                        We meet with the family in person across Greater Los Angeles, or by secure video for out-of-area
                        members. We coach the participants, develop the message, and identify the treatment options that fit
                        the person’s situation before the meeting takes place.
                      </p>
                    </li>
                    <li className="process-node">
                      <div className="node-dot">3</div>
                      <p className="node-when">The meeting</p>
                      <h3 className="node-title">The intervention.</h3>
                      <p className="node-body">
                        The structured meeting takes place at a location chosen with care: a family home, a private
                        location, or sometimes a third-party setting. We facilitate the conversation. The family speaks. The
                        goal is acceptance of treatment that day.
                      </p>
                    </li>
                    <li className="process-node">
                      <div className="node-dot">4</div>
                      <p className="node-when">Same day</p>
                      <h3 className="node-title">Immediate transition to care.</h3>
                      <p className="node-body">
                        When the person agrees to treatment, we coordinate immediate placement. We have working
                        relationships with treatment providers across Los Angeles and Southern California at every level of
                        care.
                      </p>
                    </li>
                    <li className="process-node">
                      <div className="node-dot">5</div>
                      <p className="node-when">Months ahead</p>
                      <h3 className="node-title">Family support and recovery mentoring.</h3>
                      <p className="node-body">
                        The intervention is the beginning, not the end. We stay involved with the family for weeks and
                        months after the meeting, providing ongoing <a href="/family-support-services/">family
                        support</a> and <a href="/signature-support-services/">recovery mentoring</a> as needed.
                      </p>
                    </li>
                  </ol>
                </div>
              </div>
            </section>
            <section className="section--sage">
              <div className="container">
                <span className="eyebrow">WHO WE SERVE</span>
                <Gap />
                <h2>Who We Work With in Los Angeles</h2>
                <div className="persona-grid">
                  <div className="persona-card">
                    <svg
                      className="persona-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M16 3a4 4 0 0 1 0 8" />
                      <path d="M21 21v-2a4 4 0 0 0-3-3.87" />
                    </svg>
                    <h3 className="persona-title">Families in crisis</h3>
                    <p className="persona-body">
                      Parents, partners, and siblings watching someone they love struggle with addiction or mental health.
                      Many have already tried everything they can think of and are not sure what to do next.
                    </p>
                    <p className="persona-signs-label">Sounds like:</p>
                    <ul className="persona-signs">
                      <li>“We have tried everything.”</li>
                      <li>“They will not listen to us.”</li>
                      <li>“We do not know what to do next.”</li>
                    </ul>
                    <p>
                      <a className="persona-cta" href="/contact-us/">Talk through your situation →</a>
                    </p>
                  </div>
                  <div className="persona-card">
                    <svg
                      className="persona-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="8" r="5" />
                      <path d="M3 21v-1a7 7 0 0 1 14 0v1" />
                    </svg>
                    <h3 className="persona-title">Young adults who are not launching</h3>
                    <p className="persona-body">
                      Young people who have left school, are not working, or are stuck in patterns that stop them from
                      building an independent life. Often these situations involve substance use, anxiety, or untreated
                      mental health concerns.
                    </p>
                    <p className="persona-signs-label">Sounds like:</p>
                    <ul className="persona-signs">
                      <li>“He will not get out of bed.”</li>
                      <li>“She is using and we cannot tell how badly.”</li>
                      <li>“They have given up on themselves.”</li>
                    </ul>
                    <p>
                      <a className="persona-cta" href="/contact-us/">Talk through your situation →</a>
                    </p>
                  </div>
                  <div className="persona-card">
                    <svg
                      className="persona-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <h3 className="persona-title">Professionals and high-profile individuals</h3>
                    <p className="persona-body">
                      Executives, public figures, and high-net-worth clients who need intervention support with discretion
                      preserved alongside the professional process. We work quietly and confidentially.
                    </p>
                    <p className="persona-signs-label">Sounds like:</p>
                    <ul className="persona-signs">
                      <li>“Privacy is not optional for us.”</li>
                      <li>“This cannot become public.”</li>
                      <li>“We need someone who has done this before.”</li>
                    </ul>
                    <p>
                      <a className="persona-cta" href="/contact-us/">Confidential consultation →</a>
                    </p>
                  </div>
                  <div className="persona-card">
                    <svg
                      className="persona-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 12l2 2 4-4" />
                      <circle cx="12" cy="12" r="9" />
                    </svg>
                    <h3 className="persona-title">Clinicians referring out</h3>
                    <p className="persona-body">
                      Therapists and counselors who need an intervention specialist for a client who is not engaging with
                      treatment, or who need a steady hand for a family they cannot reach alone.
                    </p>
                    <p className="persona-signs-label">Common reasons to refer:</p>
                    <ul className="persona-signs">
                      <li>Patient is not engaging with care</li>
                      <li>Family system is overwhelming the therapy</li>
                      <li>Acute moment requires structured intervention</li>
                    </ul>
                    <p>
                      <a className="persona-cta" href="/contact-us/">Coordinate a referral →</a>
                    </p>
                  </div>
                  <Gap />
                </div>
              </div>
            </section>
            <section>
              <div className="container container--wide">
                <span className="eyebrow">WHY US</span>
                <Gap />
                <h2>Why Los Angeles Families Choose Lifestyle Interventions</h2>
                <div className="diff-grid">
                  <div className="diff-card">
                    <p className="diff-number">16+</p>
                    <p className="diff-label">Years of practice</p>
                    <p className="diff-body">
                      Founder Chris Howard has guided hundreds of families through interventions. He holds CADC-III (Sober
                      College) and CCMI-M (Breining Institute) and a B.A. in Psychology from UCLA.
                    </p>
                    <Gap />
                  </div>
                  <div className="diff-card">
                    <p className="diff-number">LA</p>
                    <p className="diff-label">Based, not a call center</p>
                    <p className="diff-body">
                      We are based in West Los Angeles and work in person across LA County, traveling when situations
                      require it. The people who answer your call are the people who will be with your family through the
                      intervention.
                    </p>
                    <Gap />
                  </div>
                  <div className="diff-card">
                    <p className="diff-number">100%</p>
                    <p className="diff-label">Discretion non-negotiable</p>
                    <p className="diff-body">
                      We have worked with families whose privacy must be protected for professional, legal, or personal
                      reasons. That standard applies to every case, regardless of profile.
                    </p>
                    <Gap />
                  </div>
                  <Gap />
                </div>
                <div className="long-haul">
                  <p className="long-haul-eyebrow">THE DIFFERENCE</p>
                  <h3 className="long-haul-title">Built for the long haul</h3>
                  <p className="long-haul-intro">
                    We are not built around a thirty-day window. Acute care has a clear place in the system, and we
                    coordinate that care when it is needed. But the work families come back to us for happens outside
                    those short windows.
                  </p>
                  <div className="haul-bars">
                    <div className="haul-row">
                      <p className="haul-label">Acute treatment window</p>
                      <div className="haul-bar haul-bar--short">
                        <span>30 days</span>
                      </div>
                      <Gap />
                    </div>
                    <div className="haul-row">
                      <p className="haul-label">Lifestyle Interventions engagement</p>
                      <div className="haul-bar haul-bar--long">
                        <span>Weeks → months → years</span>
                      </div>
                      <Gap />
                    </div>
                    <Gap />
                  </div>
                  <p className="long-haul-close">
                    The family conversations that lead to acceptance, the mentoring that holds a person accountable for
                    weeks and months after they leave a program, the steady honest contact that helps a family rebuild
                    trust. That kind of work cannot be measured in 30-day blocks, which is why we do not try.
                  </p>
                </div>
              </div>
            </section>
            <section className="section--ground">
              <div className="container container--wide">
                <span className="eyebrow">SERVICE AREA</span>
                <Gap />
                <h2>Where We Work Across Greater Los Angeles</h2>
                <p>
                  We work with families throughout Los Angeles County and the surrounding regions. Common service
                  areas include:
                </p>
                <div className="area-split-grid">
                  <div className="area-split-map">
                    <div className="area-map">
                      <svg
                        viewBox="0 0 600 460"
                        role="img"
                        aria-label="Lifestyle Interventions network covering six Greater Los Angeles zones"
                      >
                        <defs>
                          <radialGradient id="li-hub-bg" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor="#F4F8F5" />
                            <stop offset="100%" stopColor="#E8EFE9" />
                          </radialGradient>
                          <pattern id="li-dotgrid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                            <circle cx="2" cy="2" r="1" fill="#1F3742" fillOpacity="0.05" />
                          </pattern>
                        </defs>
                        <rect x="0" y="0" width="600" height="460" fill="url(#li-dotgrid)" />
                        <g stroke="#1F3742" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="3 4" fill="none">
                          <line x1="300" y1="230" x2="300" y2="80" />
                          <line x1="300" y1="230" x2="480" y2="140" />
                          <line x1="300" y1="230" x2="120" y2="190" />
                          <line x1="300" y1="230" x2="180" y2="320" />
                          <line x1="300" y1="230" x2="460" y2="320" />
                          <line x1="300" y1="230" x2="300" y2="400" />
                        </g>
                        <circle cx="300" cy="230" r="62" fill="url(#li-hub-bg)" stroke="#1F3742" strokeWidth="1.5" />
                        <text className="li-hub-eyebrow" x="300" y="222">LIFESTYLE INTERVENTIONS</text>
                        <text className="li-hub-main" x="300" y="245">LA</text>
                        <text className="li-hub-sub" x="300" y="262">Los Angeles</text>
                        <g className="li-node">
                          <circle cx="300" cy="80" r="26" fill="#FBFAF7" stroke="#1F3742" strokeWidth="1.5" />
                          <text className="li-node-num" x="300" y="86">1</text>
                          <text className="li-node-label" x="300" y="46">San Fernando Valley</text>
                        </g>
                        <g className="li-node">
                          <circle cx="480" cy="140" r="26" fill="#FBFAF7" stroke="#1F3742" strokeWidth="1.5" />
                          <text className="li-node-num" x="480" y="146">2</text>
                          <text className="li-node-label" x="480" y="106">Pasadena</text>
                        </g>
                        <g className="li-node">
                          <circle cx="120" cy="190" r="26" fill="#FBFAF7" stroke="#1F3742" strokeWidth="1.5" />
                          <text className="li-node-num" x="120" y="196">3</text>
                          <text className="li-node-label" x="120" y="156">West LA</text>
                        </g>
                        <g className="li-node">
                          <circle cx="180" cy="320" r="26" fill="#FBFAF7" stroke="#1F3742" strokeWidth="1.5" />
                          <text className="li-node-num" x="180" y="326">4</text>
                          <text className="li-node-label" x="180" y="370">Beverly Hills</text>
                        </g>
                        <g className="li-node">
                          <circle cx="460" cy="320" r="26" fill="#FBFAF7" stroke="#1F3742" strokeWidth="1.5" />
                          <text className="li-node-num" x="460" y="326">5</text>
                          <text className="li-node-label" x="460" y="370">Hancock Park</text>
                        </g>
                        <g className="li-node">
                          <circle cx="300" cy="400" r="26" fill="#FBFAF7" stroke="#1F3742" strokeWidth="1.5" />
                          <text className="li-node-num" x="300" y="406">6</text>
                          <text className="li-node-label" x="300" y="446">South Bay</text>
                        </g>
                      </svg>
                      <Gap />
                      <p className="map-caption">
                        In-person service across all six zones, with same-day response when needed.
                      </p>
                    </div>
                  </div>
                  <div className="area-split-list">
                    <div className="area-box">
                      <h3 className="area-box-title">West LA</h3>
                      <p className="area-box-body">
                        Sawtelle, Brentwood, Pacific Palisades, Santa Monica
                      </p>
                    </div>
                    <div className="area-box">
                      <h3 className="area-box-title">Beverly Hills</h3>
                      <p className="area-box-body">West Hollywood, Hollywood Hills, Bel Air</p>
                    </div>
                    <div className="area-box">
                      <h3 className="area-box-title">Hancock Park</h3>
                      <p className="area-box-body">Mid-Wilshire, Larchmont, Silver Lake</p>
                    </div>
                    <div className="area-box">
                      <h3 className="area-box-title">San Fernando Valley</h3>
                      <p className="area-box-body">
                        Sherman Oaks, Studio City, Encino, Tarzana, Calabasas
                      </p>
                    </div>
                    <div className="area-box">
                      <h3 className="area-box-title">Pasadena</h3>
                      <p className="area-box-body">San Marino, Glendale, La Canada Flintridge</p>
                    </div>
                    <div className="area-box">
                      <h3 className="area-box-title">South Bay</h3>
                      <p className="area-box-body">Manhattan Beach, Hermosa Beach, Palos Verdes</p>
                    </div>
                  </div>
                  <Gap />
                </div>
                <p>
                  For situations outside Greater Los Angeles, we travel when families require in-person intervention
                  work. We have supported families across Southern California and nationally. See also our pages
                  on <a href="/los-angeles/family-intervention/">family intervention in Los
                  Angeles</a> and <a href="/">Los Angeles interventionist services</a>.
                </p>
              </div>
            </section>
            <section className="work-split">
              <div className="work-split-grid">
                <div className="work-split-text">
                  <span className="eyebrow">WHAT TO EXPECT</span>
                  <Gap />
                  <h2>What to Expect When You Call</h2>
                  <p>
                    The first call is a confidential conversation. There is no obligation, no pressure, and no
                    enrollment process at the start.
                  </p>
                  <p>
                    We will ask you to describe the situation. We will listen. We will ask the questions that help us
                    understand the family system and the person who is struggling. By the end of the call, you will have
                    a clear sense of whether a professional intervention is the right step, and what the alternatives
                    are if it is not.
                  </p>
                  <p>
                    If you are calling at a moment of acute crisis, we will tell you what to do next, whether or not we
                    end up involved in what comes after. If you or someone you love is in immediate danger, please call
                    the <a href="https://988lifeline.org" target="_blank" rel="noopener noreferrer">988 Suicide &amp;
                    Crisis Lifeline</a> or your local emergency services first.
                  </p>
                  <div className="safety-block">
                    <div className="safety-icon" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 9v4m0 4h.01" />
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                      </svg>
                    </div>
                    <div className="safety-meta">
                      <p className="safety-label">IF SOMEONE YOU LOVE IS IN IMMEDIATE DANGER</p>
                      <p className="safety-body">
                        Call <a href="tel:988">988</a> (Suicide and Crisis Lifeline) or your local emergency services. For
                        Los Angeles County mental health emergencies, the LA County DMH ACCESS line
                        is <a href="tel:8008547771">800-854-7771</a>.
                      </p>
                      <Gap />
                    </div>
                    <Gap />
                  </div>
                  <Gap />
                </div>
                <div className="work-split-image" aria-hidden="true">
                  <img
                    src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/happy-diverse-group-people-holding-hands-with-their-eyes-closed-rehab-meeting-overcome-their-addictions-scaled.jpg.webp"
                    alt="A diverse support group joining hands during a recovery meeting"
                    loading="lazy"
                    style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <Gap />
              </div>
            </section>
            <section className="section--sage faq-split">
              <div className="faq-split-grid">
                <div className="faq-split-image" aria-hidden="true">
                  <img
                    src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/multi-ethnic-businesswomen-talking-meet-modern-workspace-indian-female-apprentice-writing-helpful-information-listens-middleaged-mentor-company-boss-coach-advices-mentoring-interview-scaled.jpg.webp"
                    alt="A mentor and client in a confidential consultation conversation"
                    loading="lazy"
                    style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover" }}
                  />
                </div>
                <div className="faq-split-list">
                  <span className="eyebrow">FREQUENTLY ASKED</span>
                  <Gap />
                  <h2>Common Questions About Crisis Intervention in Los Angeles</h2>
                  <div className="faq-item">
                    <button className="faq-q" aria-expanded="false" aria-controls="faq-1">
                      <br />
                      <span className="faq-q-text">What does a crisis intervention specialist do?</span>
                      <br />
                      <span className="faq-icon" aria-hidden="true">+</span>
                      <br />
                    </button>
                    <div className="faq-a" id="faq-1" hidden>
                      <p>
                        A crisis intervention specialist plans and facilitates a structured meeting between a person in
                        crisis and their family. The goal is to help the person accept professional help. The specialist
                        coordinates the preparation, the conversation itself, and the immediate transition to treatment when
                        the person agrees.
                      </p>
                    </div>
                  </div>
                  <div className="faq-item">
                    <button className="faq-q" aria-expanded="false" aria-controls="faq-2">
                      <br />
                      <span className="faq-q-text">
                        When should a Los Angeles family call an intervention specialist?
                      </span>
                      <br />
                      <span className="faq-icon" aria-hidden="true">+</span>
                      <br />
                    </button>
                    <div className="faq-a" id="faq-2" hidden>
                      <p>
                        Families call when a loved one is in crisis and refusing help. Common triggers include substance use
                        that the person will not address, repeated unsuccessful treatment, a mental health emergency, or a
                        pattern of decline that the family cannot resolve alone.
                      </p>
                    </div>
                  </div>
                  <div className="faq-item">
                    <button className="faq-q" aria-expanded="false" aria-controls="faq-3">
                      <br />
                      <span className="faq-q-text">Is Lifestyle Interventions a treatment center?</span>
                      <br />
                      <span className="faq-icon" aria-hidden="true">+</span>
                      <br />
                    </button>
                    <div className="faq-a" id="faq-3" hidden>
                      <p>
                        No. Lifestyle Interventions is a crisis intervention, advisory, and recovery support service based
                        in Los Angeles. We coordinate treatment with established providers but do not provide direct
                        treatment ourselves.
                      </p>
                    </div>
                  </div>
                  <div className="faq-item">
                    <button className="faq-q" aria-expanded="false" aria-controls="faq-4">
                      <br />
                      <span className="faq-q-text">How quickly can you respond?</span>
                      <br />
                      <span className="faq-icon" aria-hidden="true">+</span>
                      <br />
                    </button>
                    <div className="faq-a" id="faq-4" hidden>
                      <p>
                        We respond to calls For acute crises, we mobilize quickly and can often start work with a family the
                        same day or the next. For planned interventions, we work with the family on the timeline that
                        supports the best outcome, which usually means a planning window of several days to a few weeks
                        before the meeting itself.
                      </p>
                    </div>
                  </div>
                  <div className="faq-item">
                    <button className="faq-q" aria-expanded="false" aria-controls="faq-5">
                      <br />
                      <span className="faq-q-text">What credentials does the team hold?</span>
                      <br />
                      <span className="faq-icon" aria-hidden="true">+</span>
                      <br />
                    </button>
                    <div className="faq-a" id="faq-5" hidden>
                      <p>
                        Founder Chris Howard holds a Certified Alcohol and Drug Counselor credential (CADC-III, Sober
                        College) and a Certified Case Manager Interventionist credential (CCMI-M, Breining Institute). He
                        holds a B.A. in Psychology from UCLA and has substantial experience in behavioral health. The wider
                        team brings additional credentials in mental health, family systems, and recovery support.
                      </p>
                    </div>
                  </div>
                  <div className="faq-item">
                    <button className="faq-q" aria-expanded="false" aria-controls="faq-6">
                      <br />
                      <span className="faq-q-text">Will my information be kept confidential?</span>
                      <br />
                      <span className="faq-icon" aria-hidden="true">+</span>
                      <br />
                    </button>
                    <div className="faq-a" id="faq-6" hidden>
                      <p>
                        Yes. Discretion is non-negotiable for every family we work with. We do not discuss cases, we do not
                        share names, and our clients’ privacy is protected at every stage of the engagement. For
                        professionals, executives, and public figures, the standard of discretion is the foundation of how
                        we operate.
                      </p>
                    </div>
                  </div>
                  <div className="faq-item">
                    <button className="faq-q" aria-expanded="false" aria-controls="faq-7">
                      <br />
                      <span className="faq-q-text">Do you only work in Los Angeles?</span>
                      <br />
                      <span className="faq-icon" aria-hidden="true">+</span>
                      <br />
                    </button>
                    <div className="faq-a" id="faq-7" hidden>
                      <p>
                        We are based in Los Angeles and most of our work happens across Greater LA. We also travel when
                        families outside the area need in-person intervention support, and we have worked with families
                        across Southern California and nationally.
                      </p>
                    </div>
                  </div>
                  <div className="faq-item">
                    <button className="faq-q" aria-expanded="false" aria-controls="faq-8">
                      <br />
                      <span className="faq-q-text">What does a crisis intervention cost?</span>
                      <br />
                      <span className="faq-icon" aria-hidden="true">+</span>
                      <br />
                    </button>
                    <div className="faq-a" id="faq-8" hidden>
                      <p>
                        Costs vary based on the complexity of the case, the level of family involvement, and the scope of
                        follow-up support. We discuss fees transparently during the initial consultation, with no obligation
                        to proceed.
                      </p>
                    </div>
                  </div>
                  <Gap />
                </div>
                <Gap />
              </div>
            </section>
          </div>
          <p>
            <br />
            <br />
          </p>
          <div
            className="lp-related-services"
            style={{ margin: "48px 0", padding: "32px", background: "#FBFAF7", border: "1px solid rgb(223,234,227)", borderRadius: "14px", fontFamily: "var(--font-lora),Georgia,serif" }}
          >
            <h3
              style={{ fontSize: "22px", fontWeight: "600", color: "#1F3742", margin: "0 0 18px 0", fontFamily: "var(--font-lora),Georgia,serif" }}
            >
              Related services in Los Angeles
            </h3>
            <ul
              style={{ listStyle: "none", padding: "0", margin: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: "14px" }}
            >
              <li style={{ margin: "0" }}>
                <a
                  href="/los-angeles/recovery-mentoring/"
                  style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontSize: "15px", fontFamily: "var(--font-lora),Georgia,serif", lineHeight: "1.5", display: "block" }}
                >
                  Recovery Mentoring in Los Angeles
                </a>
              </li>
              <li style={{ margin: "0" }}>
                <a
                  href="/los-angeles/family-support-services/"
                  style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontSize: "15px", fontFamily: "var(--font-lora),Georgia,serif", lineHeight: "1.5", display: "block" }}
                >
                  Family Support Services in Los Angeles
                </a>
              </li>
              <li style={{ margin: "0" }}>
                <a
                  href="/los-angeles/family-intervention/"
                  style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontSize: "15px", fontFamily: "var(--font-lora),Georgia,serif", lineHeight: "1.5", display: "block" }}
                >
                  Family Intervention in Los Angeles
                </a>
              </li>
              <li style={{ margin: "0" }}>
                <a
                  href="/"
                  style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontSize: "15px", fontFamily: "var(--font-lora),Georgia,serif", lineHeight: "1.5", display: "block" }}
                >
                  Interventionist in Los Angeles
                </a>
              </li>
            </ul>
          </div>
          <p>
            <br />
            <br />
            <br />
            <br />
          </p>
          <div
            className="lp-guide-cta"
            style={{ margin: "32px 0", padding: "24px 28px", background: "#FBFAF7", borderLeft: "4px solid rgb(10,113,135)", borderRadius: "0 12px 12px 0", fontFamily: "var(--font-lora),Georgia,serif" }}
          >
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "rgb(31,55,66)" }}>
              Before placement, families benefit from a simple framework for evaluating
              providers. <a href="/free-treatment-center-guide/" style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontWeight: "600" }}>Free
              guide: 7 questions to ask before choosing a treatment center</a>.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
