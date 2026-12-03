import "@/styles/pages/service-landing.css";
import { JsonLd } from "@/components/JsonLd";
import { Gap } from "@/components/primitives/Gap";
import { ShortAnswer } from "@/components/sections/ShortAnswer";
import { FeaturedIn } from "@/components/sections/FeaturedIn";
import jsonLd from "@/data/jsonld/los-angeles-recovery-mentoring.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/los-angeles/recovery-mentoring/");

export default function LosAngelesRecoveryMentoringPage() {
  return (
    <main id="main" className="site pg-service-landing">
      <JsonLd data={jsonLd} />
      <div className="li-lp">
        <Gap />
        <section
          className="hero"
          style={{ background: "#1F3742", color: "#FBFAF7", padding: "64px 20px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}
        >
          <p className="eyebrow">Recovery Mentoring {"\u00a0"}·{"\u00a0"} Los Angeles</p>
          <h1>Recovery Mentoring in Los Angeles</h1>
          <p className="sub">
            Recovery mentoring is ongoing, one-to-one support that helps a person stay connected to recovery
            over time. Long-arc professional support for people building a life in recovery. Practical.
            Accountable. Built for the months and years after treatment, not just the first thirty days.
          </p>
          <p className="badge-row">
            <span className="badge">Confidential</span>
          </p>
          <div
            className="cta-row"
            style={{ display: "flex", flexDirection: "row", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "14px", marginTop: "24px" }}
          >
            <a
              className="btn-primary"
              style={{ background: "#9E1B32", color: "#FFFFFF", borderRadius: "6px", padding: "14px 28px", fontWeight: "600", fontSize: "14px", letterSpacing: "0.05em", textTransform: "uppercase", textDecoration: "none", display: "inline-block", border: "none" }}
              href="/contact-us/"
            >
              Request a Confidential Consultation
            </a>
            <a
              className="btn-secondary"
              style={{ borderRadius: "6px", padding: "14px 28px", fontWeight: "600", fontSize: "14px", letterSpacing: "0.05em", textTransform: "uppercase", textDecoration: "none", display: "inline-block" }}
              href="tel:8668260985"
            >
              Call 866-826-0985
            </a>
          </div>
          <p>
            <br />
            <br />
          </p>
        </section>
        <ShortAnswer
          lead="Recovery mentoring is ongoing, one-to-one support that helps a person stay connected to recovery after an initial step such as treatment or an intervention."
          purpose="To provide continued guidance, encouragement, and a steady point of connection during the work of recovery."
          when="When a person and their family want continued support to maintain progress after the first step."
          process="Support varies by person and situation, with no fixed timeline. In general a mentor offers regular contact, practical guidance, and a steady point of connection through recovery."
        />
        <FeaturedIn />
        <Gap />
        <section className="section white" style={{ backgroundColor: "#ffffff", padding: "80px 0" }}>
          <div style={{ maxWidth: "100%", margin: "0", padding: "0 60px" }}>
            <div className="rm-intro">
              <div className="sticky-col">
                <h2 style={{ fontSize: "36px", margin: "0 0 20px", lineHeight: "1.2" }}>
                  What is recovery mentoring?
                </h2>
                <p>
                  Recovery mentoring is a professional accountability practice for people in long-term recovery from
                  substance use or mental health challenges. It is not therapy. It is not peer sponsorship. It is a
                  structured professional relationship focused on translating insight into action across the daily
                  life of someone building stability.
                </p>
                <p>
                  Most people in early recovery are surrounded by good resources that do specific things well. Therapy
                  addresses the inner work. Twelve-step programs and other peer fellowships provide community,
                  structure, and shared experience. <a href="/crisis-interventions/">Treatment programs and crisis
                  interventions</a> provide acute stabilization and a clinical foundation.
                </p>
                <p>
                  What none of these things do, by design, is hold a person accountable to the daily mechanics of
                  their new life. The sleep schedule. The exercise routine. The meeting attendance. The honest
                  conversation with the family that has been avoided for months. The phone call to the sponsor did not
                  happen because the person was tired.
                </p>
                <p>
                  That is the work of a recovery mentor. We hold the structure that makes the rest of the work
                  possible. We do this through a professional relationship that is direct, accountable, and built
                  around the specific life the person is trying to build. Based in Los Angeles, we support families
                  across the United States.
                </p>
                <div className="inline-callout">
                  <span style={{ fontSize: "22px", color: "#2BA6B5" }}>☎</span>
                  <br />
                  <span>
                    Call <a href="tel:8668260985">866-826-0985</a> to speak with a recovery mentor today.
                  </span>
                </div>
              </div>
              <div className="scroll-col">
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <Gap />
                  <div
                    className="li-img-real"
                    data-slot="section-the-work"
                    style={{ borderRadius: "8px", overflow: "hidden", minHeight: "380px" }}
                  >
                    <img
                      src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/patient-laying-scaled.jpg.webp"
                      alt="Recovery mentor and client in a calm one-to-one conversation in Los Angeles"
                      style={{ width: "100%", height: "100%", minHeight: "380px", objectFit: "cover", display: "block", borderRadius: "8px" }}
                      loading="lazy"
                    />
                  </div>
                  <Gap />
                  <div className="bio-card">
                    <div
                      className="avatar"
                      style={{ width: "240px", height: "240px", borderRadius: "50%", overflow: "hidden", margin: "0 auto 16px", border: "none", background: "transparent", padding: "0" }}
                    >
                      <img
                        src="https://lifestyleinterventions.com/wp-content/uploads/2026/05/Chris-Howard-Image.jpg.webp"
                        alt="Chris Howard, founder of Lifestyle Interventions, Los Angeles"
                        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        loading="lazy"
                      />
                    </div>
                    <p className="name">Chris Howard</p>
                    <p className="bio-text">
                      Chris Howard is the founder of Lifestyle Interventions. Based in Los Angeles, he and the team
                      support families across the United States.
                    </p>
                    <p>
                      <a className="bio-link" href="/about/">Meet your interventionist →</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Gap />
        <section className="section sage" style={{ backgroundColor: "#E8EFE9", padding: "96px 0" }}>
          <div style={{ maxWidth: "100%", margin: "0", padding: "0 60px" }}>
            <p
              style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 12px", textAlign: "left", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
            >
              When to call
            </p>
            <h2
              style={{ fontSize: "36px", lineHeight: "1.2", color: "#1F3742", margin: "0 0 16px", textAlign: "left", fontFamily: "'Playfair Display',Georgia,serif", fontWeight: "500" }}
            >
              When Los Angeles families call us
            </h2>
            <p
              style={{ fontSize: "16px", lineHeight: "1.65", color: "#2A3940", margin: "0 0 48px", maxWidth: "900px", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
            >
              We work with families across Greater Los Angeles when standard approaches have stopped working.
              Common situations include:
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "24px" }}>
              <div
                style={{ background: "#FFFFFF", borderRadius: "10px", padding: "32px 28px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1F3742"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ display: "block", margin: "0 0 18px" }}
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <p style={{ color: "#1F3742", fontSize: "16px", lineHeight: "1.55", margin: "0" }}>
                  Recovery mentoring usually begins after an initial step such as treatment or an intervention. A
                  treatment program is ending and the daily structure that held everything together is about to
                  disappear.
                </p>
              </div>
              <div
                style={{ background: "#FFFFFF", borderRadius: "10px", padding: "32px 28px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1F3742"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ display: "block", margin: "0 0 18px" }}
                >
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
                <p style={{ color: "#1F3742", fontSize: "16px", lineHeight: "1.55", margin: "0" }}>
                  A long stretch of recovery has gotten harder, after a relapse scare, a hard loss, or slow-building
                  pressure.
                </p>
              </div>
              <div
                style={{ background: "#FFFFFF", borderRadius: "10px", padding: "32px 28px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1F3742"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ display: "block", margin: "0 0 18px" }}
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <p style={{ color: "#1F3742", fontSize: "16px", lineHeight: "1.55", margin: "0" }}>
                  A young adult in early recovery is trying to build a working life and the old routines no longer
                  fit.
                </p>
              </div>
              <div
                style={{ background: "#FFFFFF", borderRadius: "10px", padding: "32px 28px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1F3742"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ display: "block", margin: "0 0 18px" }}
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <p style={{ color: "#1F3742", fontSize: "16px", lineHeight: "1.55", margin: "0" }}>
                  The family has carried the accountability alone for a long time and needs a steady third party to
                  hold it.
                </p>
              </div>
              <div
                style={{ background: "#FFFFFF", borderRadius: "10px", padding: "32px 28px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1F3742"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ display: "block", margin: "0 0 18px" }}
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <p style={{ color: "#1F3742", fontSize: "16px", lineHeight: "1.55", margin: "0" }}>
                  A professional or public figure needs recovery support that protects their privacy.
                </p>
              </div>
              <div
                style={{ background: "#FFFFFF", borderRadius: "10px", padding: "32px 28px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1F3742"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ display: "block", margin: "0 0 18px" }}
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <p style={{ color: "#1F3742", fontSize: "16px", lineHeight: "1.55", margin: "0" }}>
                  Insurance has ended and the person is not ready to step down to no support.
                </p>
              </div>
            </div>
          </div>
        </section>
        <Gap />
        <section className="section white" style={{ backgroundColor: "#FFFFFF", padding: "96px 0" }}>
          <div style={{ maxWidth: "100%", margin: "0", padding: "0 60px" }}>
            <p
              style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 12px", textAlign: "left", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
            >
              The process
            </p>
            <h2
              style={{ fontSize: "36px", lineHeight: "1.2", color: "#1F3742", margin: "0 0 16px", textAlign: "left", fontFamily: "'Playfair Display',Georgia,serif", fontWeight: "500" }}
            >
              What recovery mentoring looks like in practice
            </h2>
            <p
              style={{ fontSize: "16px", lineHeight: "1.65", color: "#2A3940", margin: "0 0 56px", maxWidth: "900px", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
            >
              Every engagement follows a structured five-step cadence, from the first call to the long-term
              tapering relationship.
            </p>
            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: "32px" }}>
              <div
                style={{ position: "absolute", top: "24px", left: "60px", right: "60px", height: "1px", background: "#D4DAD7", zIndex: "0" }}
              />
              <div style={{ position: "relative", zIndex: "1" }}>
                <div
                  style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#1F3742", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "18px", margin: "0 0 22px", fontFamily: "Georgia,serif" }}
                >
                  1
                </div>
                <p
                  style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 8px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  First Call
                </p>
                <h3
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                >
                  Initial assessment.
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                  We meet to understand the person, the family system, what has worked before and what has not, and
                  what the realistic goals are. We discuss whether recovery mentoring is the right fit. The first call
                  is at no cost and carries no obligation.
                </p>
              </div>
              <div style={{ position: "relative", zIndex: "1" }}>
                <div
                  style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#1F3742", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "18px", margin: "0 0 22px", fontFamily: "Georgia,serif" }}
                >
                  2
                </div>
                <p
                  style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 8px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Week 1
                </p>
                <h3
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                >
                  Engagement plan.
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                  We agree on the structure: how often we meet, what we will focus on in the first ninety days, what
                  role the family plays, and what coordination we will have with the person’s therapist and any peer
                  support. The plan is written, shared, and revisited.
                </p>
              </div>
              <div style={{ position: "relative", zIndex: "1" }}>
                <div
                  style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#1F3742", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "18px", margin: "0 0 22px", fontFamily: "Georgia,serif" }}
                >
                  3
                </div>
                <p
                  style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 8px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Months 1 to 3
                </p>
                <h3
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                >
                  Regular cadence.
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                  Recovery mentoring focuses on the practical, week-to-week parts of building a stable life in
                  recovery. We meet weekly or twice weekly in the early months. Sessions are in person across Greater
                  Los Angeles when possible, or by secure video. Each session has a structure: review of the week,
                  current focus, accountability targets, and family check-in.
                </p>
              </div>
              <div style={{ position: "relative", zIndex: "1" }}>
                <div
                  style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#1F3742", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "18px", margin: "0 0 22px", fontFamily: "Georgia,serif" }}
                >
                  4
                </div>
                <p
                  style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 8px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Months 3 to 12
                </p>
                <h3
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                >
                  Tapering as stability builds.
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                  As the person’s stability builds, we taper. Sessions move from weekly to every other week, then to
                  monthly check-ins. The relationship remains open for crisis support when situations spike.
                </p>
              </div>
              <div style={{ position: "relative", zIndex: "1" }}>
                <div
                  style={{ width: "48px", height: "48px", borderRadius: "50%", background: "#1F3742", color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "18px", margin: "0 0 22px", fontFamily: "Georgia,serif" }}
                >
                  5
                </div>
                <p
                  style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 8px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Year 1 and beyond
                </p>
                <h3
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                >
                  Long-term availability.
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                  We stay available. Most of our clients keep some form of contact with us for years, often just a
                  periodic check-in or a call when something hard comes up. The relationship does not end on a fixed
                  date. If a crisis comes up later, we coordinate <a href="/crisis-interventions/">crisis
                  intervention</a> directly.
                </p>
              </div>
            </div>
          </div>
        </section>
        <Gap />
        <section className="section sage" style={{ backgroundColor: "#E8EFE9", padding: "96px 0" }}>
          <div style={{ maxWidth: "100%", margin: "0", padding: "0 60px" }}>
            <p
              style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 12px", textAlign: "left", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
            >
              Who we serve
            </p>
            <h2
              style={{ fontSize: "36px", lineHeight: "1.2", color: "#1F3742", margin: "0 0 48px", textAlign: "left", fontFamily: "'Playfair Display',Georgia,serif", fontWeight: "500" }}
            >
              Who recovery mentoring is for
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "24px" }}>
              <div
                style={{ background: "#FFFFFF", borderRadius: "10px", padding: "44px 40px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1F3742"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ display: "block", margin: "0 0 18px" }}
                >
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <h3
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "20px", color: "#1F3742", margin: "0 0 16px", lineHeight: "1.25", fontWeight: "500" }}
                >
                  After treatment ends
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0 0 28px" }}>
                  The person has just finished a residential or intensive outpatient program, or insurance has run out
                  before they were ready. The structure of the program is gone. The first ninety days are
                  statistically the highest-risk window for relapse, and the family is anxious. The family is often
                  paying out of pocket for continuity and needs a structured way to do that.
                </p>
                <p
                  style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 14px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Sounds like:
                </p>
                <ul style={{ margin: "0 0 28px", paddingLeft: "22px", listStyle: "disc" }}>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “The program is over and I don’t know what holds it together now.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “The ninety days everyone warned us about are starting.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “Insurance stopped, but he is not ready to be on his own.”
                  </li>
                </ul>
                <p>
                  <a
                    href="/contact-us/"
                    style={{ color: "#9E1B32", fontWeight: "600", textDecoration: "none", fontSize: "15px", display: "inline-block" }}
                  >
                    Confidential consultation →
                  </a>
                </p>
              </div>
              <div
                style={{ background: "#FFFFFF", borderRadius: "10px", padding: "44px 40px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1F3742"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ display: "block", margin: "0 0 18px" }}
                >
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
                <h3
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "20px", color: "#1F3742", margin: "0 0 16px", lineHeight: "1.25", fontWeight: "500" }}
                >
                  Long-term recovery, hard stretch
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0 0 28px" }}>
                  The person has been sober for months or years, but something has shifted. A job loss, a relationship
                  change, a death in the family, or a slow accumulation of pressure that is making the work of
                  recovery harder than it has been in a long time. A confidential professional mentor can hold the
                  structure that prevents a relapse, especially for executives and professionals whose recovery
                  requires discretion.
                </p>
                <p
                  style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 14px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Sounds like:
                </p>
                <ul style={{ margin: "0 0 28px", paddingLeft: "22px", listStyle: "disc" }}>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “I have been sober for years, but this stretch feels different.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “Something shifted and the old routine is not holding.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “I do not want to lose what I have built.”
                  </li>
                </ul>
                <p>
                  <a
                    href="/contact-us/"
                    style={{ color: "#9E1B32", fontWeight: "600", textDecoration: "none", fontSize: "15px", display: "inline-block" }}
                  >
                    Talk through your situation →
                  </a>
                </p>
              </div>
              <div
                style={{ background: "#FFFFFF", borderRadius: "10px", padding: "44px 40px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1F3742"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ display: "block", margin: "0 0 18px" }}
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <h3
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "20px", color: "#1F3742", margin: "0 0 16px", lineHeight: "1.25", fontWeight: "500" }}
                >
                  Young adult building a sober life
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0 0 28px" }}>
                  The person is in their twenties, has done some treatment, and is trying to figure out how to work,
                  study, date, and live as an adult without substances. The structure of college or family does not
                  fit the new reality. A recovery mentor holds practical accountability through the transition into
                  adult life.
                </p>
                <p
                  style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 14px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Sounds like:
                </p>
                <ul style={{ margin: "0 0 28px", paddingLeft: "22px", listStyle: "disc" }}>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “He is sober, but he cannot seem to get a footing.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “College and the old plan do not fit anymore.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “She needs structure that does not come from us.”
                  </li>
                </ul>
                <p>
                  <a
                    href="/contact-us/"
                    style={{ color: "#9E1B32", fontWeight: "600", textDecoration: "none", fontSize: "15px", display: "inline-block" }}
                  >
                    Talk through your situation →
                  </a>
                </p>
              </div>
              <div
                style={{ background: "#FFFFFF", borderRadius: "10px", padding: "44px 40px", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1F3742"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ display: "block", margin: "0 0 18px" }}
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <h3
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "20px", color: "#1F3742", margin: "0 0 16px", lineHeight: "1.25", fontWeight: "500" }}
                >
                  Family needing third-party support
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0 0 28px" }}>
                  The family is exhausted from years of managing the person’s substance use. Now the person is in
                  recovery, but the family system still has the old patterns. A mentor can hold the accountability, so
                  the family does not have to. We coordinate closely with <a href="/family-support-services/">family
                  support services</a> when both layers are needed.
                </p>
                <p
                  style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 14px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Sounds like:
                </p>
                <ul style={{ margin: "0 0 28px", paddingLeft: "22px", listStyle: "disc" }}>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “We have been the accountability for years.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “We cannot be the parents and the police at the same time.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “We need someone outside the family to hold this.”
                  </li>
                </ul>
                <p>
                  <a
                    href="/contact-us/"
                    style={{ color: "#9E1B32", fontWeight: "600", textDecoration: "none", fontSize: "15px", display: "inline-block" }}
                  >
                    Coordinate a referral →
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
        <Gap />
        <section className="section white" style={{ backgroundColor: "#FFFFFF", padding: "96px 0" }}>
          <div style={{ maxWidth: "100%", margin: "0", padding: "0 60px" }}>
            <p
              style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 12px", textAlign: "left", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
            >
              Why us
            </p>
            <h2
              style={{ fontSize: "36px", lineHeight: "1.2", color: "#1F3742", margin: "0 0 48px", textAlign: "left", fontFamily: "'Playfair Display',Georgia,serif", fontWeight: "500" }}
            >
              Why Los Angeles Families Choose Lifestyle Interventions
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "24px" }}>
              <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "44px 38px" }}>
                <p
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "56px", lineHeight: "1.05", color: "#1F3742", margin: "0 0 24px", fontWeight: "600", letterSpacing: "-0.01em" }}
                >
                  16+
                </p>
                <p
                  style={{ color: "#1F3742", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 18px", fontWeight: "700", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Years of practice
                </p>
                <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.65", margin: "0" }}>
                  Founder Chris Howard has guided hundreds of families through interventions. He holds CADC-III (Sober
                  College) and CCMI-M (Breining Institute) and a B.A. in Psychology from UCLA.
                </p>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "44px 38px" }}>
                <p
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "56px", lineHeight: "1.05", color: "#1F3742", margin: "0 0 24px", fontWeight: "600", letterSpacing: "-0.01em" }}
                >
                  LA
                </p>
                <p
                  style={{ color: "#1F3742", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 18px", fontWeight: "700", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Based, not a call center
                </p>
                <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.65", margin: "0" }}>
                  We are based in West Los Angeles and work in person across LA County, traveling when situations
                  require it. The people who answer your call are the people who will be with your family through the
                  intervention.
                </p>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "44px 38px" }}>
                <p
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "56px", lineHeight: "1.05", color: "#1F3742", margin: "0 0 24px", fontWeight: "600", letterSpacing: "-0.01em" }}
                >
                  100%
                </p>
                <p
                  style={{ color: "#1F3742", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 18px", fontWeight: "700", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Discretion non-negotiable
                </p>
                <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.65", margin: "0" }}>
                  We have worked with families whose privacy must be protected for professional, legal, or personal
                  reasons. That standard applies to every case, regardless of profile.
                </p>
              </div>
            </div>
          </div>
        </section>
        <Gap />
        <section className="section white" style={{ backgroundColor: "#FFFFFF", padding: "32px 0 96px" }}>
          <div style={{ maxWidth: "100%", margin: "0", padding: "0 60px" }}>
            <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "14px", padding: "56px 56px" }}>
              <p
                style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 14px", fontWeight: "700", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
              >
                The difference
              </p>
              <h2
                style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "28px", color: "#1F3742", margin: "0 0 24px", fontWeight: "500", lineHeight: "1.2", textAlign: "left" }}
              >
                Built for the long haul
              </h2>
              <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.7", margin: "0 0 40px", maxWidth: "1100px" }}>
                Ongoing support after treatment is widely recognized as important for sustaining recovery. We are
                not built around a thirty-day window. Acute care has a clear place in the system, and we coordinate
                that care when it is needed. But the work families come back to us for happens outside those short
                windows.
              </p>
              <table
                style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0 16px", margin: "0 0 24px", tableLayout: "fixed" }}
              >
                <tbody>
                  <tr>
                    <td
                      style={{ width: "280px", color: "#6B7681", fontSize: "15px", padding: "8px 24px 8px 0", textAlign: "right", verticalAlign: "middle", background: "transparent", border: "none", boxShadow: "none" }}
                    >
                      Acute treatment window
                    </td>
                    <td
                      style={{ verticalAlign: "middle", background: "transparent", border: "none", boxShadow: "none", padding: "8px 0" }}
                    >
                      <span
                        style={{ background: "#7C8A95", color: "#FFFFFF", borderRadius: "6px", padding: "10px 16px", fontSize: "13px", fontWeight: "700", display: "inline-block", width: "14%", minWidth: "100px", letterSpacing: "0.02em" }}
                      >
                        30 days
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td
                      style={{ width: "280px", color: "#6B7681", fontSize: "15px", padding: "8px 24px 8px 0", textAlign: "right", verticalAlign: "middle", background: "transparent", border: "none", boxShadow: "none" }}
                    >
                      Lifestyle Interventions engagement
                    </td>
                    <td
                      style={{ verticalAlign: "middle", background: "transparent", border: "none", boxShadow: "none", padding: "8px 0" }}
                    >
                      <span
                        style={{ background: "#1F3742", color: "#FFFFFF", borderRadius: "6px", padding: "10px 16px", fontSize: "13px", fontWeight: "700", display: "inline-block", width: "80%", letterSpacing: "0.02em" }}
                      >
                        Weeks → months → years
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
              <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.7", margin: "24px 0 0", maxWidth: "1100px" }}>
                The family conversations that lead to acceptance, the mentoring that holds a person accountable for
                weeks and months after they leave a program, the steady honest contact that helps a family rebuild
                trust. That kind of work cannot be measured in 30-day blocks, which is why we do not try.
              </p>
            </div>
          </div>
        </section>
        <Gap />
        <section className="section cream" style={{ backgroundColor: "#FBFAF7", padding: "96px 0" }}>
          <div style={{ maxWidth: "100%", margin: "0", padding: "0 60px" }}>
            <p
              style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 12px", textAlign: "left", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
            >
              Service area
            </p>
            <h2
              style={{ fontSize: "36px", lineHeight: "1.2", color: "#1F3742", margin: "0 0 16px", textAlign: "left", fontFamily: "'Playfair Display',Georgia,serif", fontWeight: "500" }}
            >
              Where We Work Across Greater Los Angeles
            </h2>
            <p
              style={{ fontSize: "16px", lineHeight: "1.65", color: "#2A3940", margin: "0 0 48px", maxWidth: "1100px", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
            >
              We work with families throughout Los Angeles County and the surrounding regions. Common service
              areas include:
            </p>
            <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0", tableLayout: "fixed" }}>
              <tbody>
                <tr>
                  <td
                    style={{ width: "48%", verticalAlign: "middle", padding: "0 32px 0 0", background: "transparent", border: "none", boxShadow: "none" }}
                  >
                    <svg
                      viewBox="0 0 600 600"
                      style={{ width: "100%", maxWidth: "560px", height: "auto", display: "block", margin: "0 auto" }}
                    >
                      <line x1="300" y1="300" x2="300" y2="115" stroke="#9DA9A2" strokeWidth="1" strokeDasharray="3 4" />
                      <line x1="300" y1="300" x2="465" y2="205" stroke="#9DA9A2" strokeWidth="1" strokeDasharray="3 4" />
                      <line x1="300" y1="300" x2="135" y2="205" stroke="#9DA9A2" strokeWidth="1" strokeDasharray="3 4" />
                      <line x1="300" y1="300" x2="135" y2="395" stroke="#9DA9A2" strokeWidth="1" strokeDasharray="3 4" />
                      <line x1="300" y1="300" x2="465" y2="395" stroke="#9DA9A2" strokeWidth="1" strokeDasharray="3 4" />
                      <line x1="300" y1="300" x2="300" y2="485" stroke="#9DA9A2" strokeWidth="1" strokeDasharray="3 4" />
                      <circle cx="300" cy="300" r="82" fill="#E8EFE9" stroke="#1F3742" strokeWidth="2" />
                      <text x="300" y="280" textAnchor="middle" fill="#1F3742" fontSize="9" letterSpacing="2" fontFamily="system-ui">
                        LIFESTYLE INTERVENTIONS
                      </text>
                      <text x="300" y="318" textAnchor="middle" fill="#1F3742" fontSize="34" fontWeight="700" fontFamily="Georgia,serif">
                        LA
                      </text>
                      <text x="300" y="340" textAnchor="middle" fill="#1F3742" fontSize="11" fontFamily="system-ui">
                        Los Angeles
                      </text>
                      <circle cx="300" cy="115" r="26" fill="#FFFFFF" stroke="#1F3742" strokeWidth="2" />
                      <text x="300" y="124" textAnchor="middle" fill="#1F3742" fontSize="18" fontWeight="700" fontFamily="Georgia,serif">
                        1
                      </text>
                      <text x="300" y="68" textAnchor="middle" fill="#1F3742" fontSize="14" fontWeight="600" fontFamily="system-ui">
                        San Fernando Valley
                      </text>
                      <circle cx="465" cy="205" r="26" fill="#FFFFFF" stroke="#1F3742" strokeWidth="2" />
                      <text x="465" y="214" textAnchor="middle" fill="#1F3742" fontSize="18" fontWeight="700" fontFamily="Georgia,serif">
                        2
                      </text>
                      <text x="465" y="160" textAnchor="middle" fill="#1F3742" fontSize="14" fontWeight="600" fontFamily="system-ui">
                        Pasadena
                      </text>
                      <circle cx="135" cy="205" r="26" fill="#FFFFFF" stroke="#1F3742" strokeWidth="2" />
                      <text x="135" y="214" textAnchor="middle" fill="#1F3742" fontSize="18" fontWeight="700" fontFamily="Georgia,serif">
                        3
                      </text>
                      <text x="135" y="160" textAnchor="middle" fill="#1F3742" fontSize="14" fontWeight="600" fontFamily="system-ui">
                        West LA
                      </text>
                      <circle cx="135" cy="395" r="26" fill="#FFFFFF" stroke="#1F3742" strokeWidth="2" />
                      <text x="135" y="404" textAnchor="middle" fill="#1F3742" fontSize="18" fontWeight="700" fontFamily="Georgia,serif">
                        4
                      </text>
                      <text x="135" y="450" textAnchor="middle" fill="#1F3742" fontSize="14" fontWeight="600" fontFamily="system-ui">
                        Beverly Hills
                      </text>
                      <circle cx="465" cy="395" r="26" fill="#FFFFFF" stroke="#1F3742" strokeWidth="2" />
                      <text x="465" y="404" textAnchor="middle" fill="#1F3742" fontSize="18" fontWeight="700" fontFamily="Georgia,serif">
                        5
                      </text>
                      <text x="465" y="450" textAnchor="middle" fill="#1F3742" fontSize="14" fontWeight="600" fontFamily="system-ui">
                        Hancock Park
                      </text>
                      <circle cx="300" cy="485" r="26" fill="#FFFFFF" stroke="#1F3742" strokeWidth="2" />
                      <text x="300" y="494" textAnchor="middle" fill="#1F3742" fontSize="18" fontWeight="700" fontFamily="Georgia,serif">
                        6
                      </text>
                      <text x="300" y="540" textAnchor="middle" fill="#1F3742" fontSize="14" fontWeight="600" fontFamily="system-ui">
                        South Bay
                      </text>
                    </svg>
                  </td>
                  <td
                    style={{ verticalAlign: "top", padding: "0 0 0 32px", background: "transparent", border: "none", boxShadow: "none" }}
                  >
                    <table
                      style={{ width: "100%", borderCollapse: "separate", borderSpacing: "16px", tableLayout: "fixed", margin: "-16px" }}
                    >
                      <tbody>
                        <tr>
                          <td
                            style={{ width: "50%", background: "transparent", border: "none", boxShadow: "none", padding: "0", verticalAlign: "top" }}
                          >
                            <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "24px 28px" }}>
                              <h3
                                style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "17px", color: "#1F3742", margin: "0 0 8px", fontWeight: "600", lineHeight: "1.25" }}
                              >
                                West LA
                              </h3>
                              <p style={{ color: "#6B7681", fontSize: "16px", lineHeight: "1.5", margin: "0" }}>
                                Sawtelle, Brentwood, Pacific Palisades, Santa Monica
                              </p>
                            </div>
                          </td>
                          <td style={{ background: "transparent", border: "none", boxShadow: "none", padding: "0", verticalAlign: "top" }}>
                            <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "24px 28px" }}>
                              <h3
                                style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "17px", color: "#1F3742", margin: "0 0 8px", fontWeight: "600", lineHeight: "1.25" }}
                              >
                                Beverly Hills
                              </h3>
                              <p style={{ color: "#6B7681", fontSize: "16px", lineHeight: "1.5", margin: "0" }}>
                                West Hollywood, Hollywood Hills, Bel Air
                              </p>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td style={{ background: "transparent", border: "none", boxShadow: "none", padding: "0", verticalAlign: "top" }}>
                            <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "24px 28px" }}>
                              <h3
                                style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "17px", color: "#1F3742", margin: "0 0 8px", fontWeight: "600", lineHeight: "1.25" }}
                              >
                                Hancock Park
                              </h3>
                              <p style={{ color: "#6B7681", fontSize: "16px", lineHeight: "1.5", margin: "0" }}>
                                Mid-Wilshire, Larchmont, Silver Lake
                              </p>
                            </div>
                          </td>
                          <td style={{ background: "transparent", border: "none", boxShadow: "none", padding: "0", verticalAlign: "top" }}>
                            <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "24px 28px" }}>
                              <h3
                                style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "17px", color: "#1F3742", margin: "0 0 8px", fontWeight: "600", lineHeight: "1.25" }}
                              >
                                San Fernando Valley
                              </h3>
                              <p style={{ color: "#6B7681", fontSize: "16px", lineHeight: "1.5", margin: "0" }}>
                                Sherman Oaks, Studio City, Encino, Tarzana, Calabasas
                              </p>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td style={{ background: "transparent", border: "none", boxShadow: "none", padding: "0", verticalAlign: "top" }}>
                            <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "24px 28px" }}>
                              <h3
                                style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "17px", color: "#1F3742", margin: "0 0 8px", fontWeight: "600", lineHeight: "1.25" }}
                              >
                                Pasadena
                              </h3>
                              <p style={{ color: "#6B7681", fontSize: "16px", lineHeight: "1.5", margin: "0" }}>
                                San Marino, Glendale, La Cañada Flintridge
                              </p>
                            </div>
                          </td>
                          <td style={{ background: "transparent", border: "none", boxShadow: "none", padding: "0", verticalAlign: "top" }}>
                            <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "24px 28px" }}>
                              <h3
                                style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "17px", color: "#1F3742", margin: "0 0 8px", fontWeight: "600", lineHeight: "1.25" }}
                              >
                                South Bay
                              </h3>
                              <p style={{ color: "#6B7681", fontSize: "16px", lineHeight: "1.5", margin: "0" }}>
                                Manhattan Beach, Hermosa Beach, Palos Verdes
                              </p>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </td>
                </tr>
              </tbody>
            </table>
            <p style={{ fontSize: "15px", color: "#6B7681", margin: "48px 0 0", fontStyle: "italic", textAlign: "left" }}>
              In-person service across all six zones. For families across the United States, we provide recovery
              mentoring by secure video. See also our pages
              on <a href="/crisis-interventions/" style={{ color: "#9E1B32" }}>crisis
              interventions</a>, <a href="/family-support-services/" style={{ color: "#9E1B32" }}>family support
              services</a>, and <a href="/signature-support-services/" style={{ color: "#9E1B32" }}>signature
              support services</a>.
            </p>
          </div>
        </section>
        <Gap />
        <section className="section white" style={{ backgroundColor: "#FFFFFF", padding: "96px 0" }}>
          <div style={{ maxWidth: "100%", margin: "0", padding: "0 60px" }}>
            <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0", tableLayout: "fixed" }}>
              <tbody>
                <tr>
                  <td
                    style={{ width: "50%", verticalAlign: "middle", padding: "0 48px 0 0", background: "transparent", border: "none", boxShadow: "none" }}
                  >
                    <p
                      style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 12px", textAlign: "left", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                    >
                      What to expect
                    </p>
                    <h2
                      style={{ fontSize: "36px", lineHeight: "1.2", color: "#1F3742", margin: "0 0 28px", textAlign: "left", fontFamily: "'Playfair Display',Georgia,serif", fontWeight: "500" }}
                    >
                      What to Expect When You Call
                    </h2>
                    <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.7", margin: "0 0 20px" }}>
                      The first call is a confidential conversation. There is no obligation, no pressure, and no
                      enrollment process at the start.
                    </p>
                    <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.7", margin: "0 0 20px" }}>
                      We will ask about the situation: the person, where they are in their recovery, what has been tried,
                      what has worked, and what the family is hoping for. We will listen first.
                    </p>
                    <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.7", margin: "0 0 0" }}>
                      By the end of the call you will have a clear sense of whether recovery mentoring is the right next
                      step, what the cadence and structure would look like, and what the alternatives are if mentoring is
                      not the right fit.
                    </p>
                    <div
                      style={{ background: "#FBFAF7", border: "1px solid #E5E5E5", borderLeft: "4px solid #9E1B32", borderRadius: "0 10px 10px 0", padding: "22px 26px", margin: "32px 0 0" }}
                    >
                      <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <tbody>
                          <tr>
                            <td
                              style={{ width: "36px", verticalAlign: "top", padding: "0 12px 0 0", background: "transparent", border: "none", boxShadow: "none" }}
                            >
                              <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#9E1B32"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                style={{ display: "inline-block", flex: "0 0 24px", verticalAlign: "middle" }}
                              >
                                <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                                <line x1="12" y1="9" x2="12" y2="13" />
                                <line x1="12" y1="17" x2="12.01" y2="17" />
                              </svg>
                            </td>
                            <td style={{ verticalAlign: "top", background: "transparent", border: "none", boxShadow: "none", padding: "0" }}>
                              <p
                                style={{ color: "#9E1B32", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 8px", fontWeight: "700", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                              >
                                If someone you love is in immediate danger
                              </p>
                              <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.6", margin: "0" }}>
                                Call <a href="tel:988" style={{ color: "#9E1B32", fontWeight: "600" }}>988</a> (Suicide and Crisis
                                Lifeline) or your local emergency services. For Los Angeles County mental health emergencies, the LA
                                County DMH ACCESS line is <a href="tel:8008547771" style={{ color: "#9E1B32", fontWeight: "600" }}>800-854-7771</a>.
                              </p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </td>
                  <td
                    style={{ verticalAlign: "middle", padding: "0", background: "transparent", border: "none", boxShadow: "none" }}
                  >
                    <img
                      src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/front-view-psychologist-patient-scaled.jpg.webp"
                      alt="A supportive group session representing the first confidential call about recovery mentoring in Los Angeles"
                      style={{ width: "100%", height: "auto", display: "block", borderRadius: "12px" }}
                      loading="lazy"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <Gap />
        <section className="section sage" style={{ backgroundColor: "#E8EFE9", padding: "64px 0 32px" }}>
          <div style={{ maxWidth: "100%", margin: "0", padding: "0 60px" }}>
            <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "0", tableLayout: "fixed" }}>
              <tbody>
                <tr>
                  <td
                    style={{ width: "45%", verticalAlign: "middle", padding: "0 48px 0 0", background: "transparent", border: "none", boxShadow: "none" }}
                  >
                    <img
                      src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/teenage-girl-filling-form-therapy-session-1-scaled.jpg.webp"
                      alt="Two people in a calm conversation, representing the human side of recovery mentoring in Los Angeles"
                      style={{ width: "100%", height: "auto", display: "block", borderRadius: "12px" }}
                      loading="lazy"
                    />
                  </td>
                  <td
                    style={{ verticalAlign: "top", padding: "0 0 0 32px", background: "transparent", border: "none", boxShadow: "none" }}
                  >
                    <p
                      style={{ color: "#6B7681", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 12px", textAlign: "left", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                    >
                      Frequently asked
                    </p>
                    <h2
                      style={{ fontSize: "36px", lineHeight: "1.2", color: "#1F3742", margin: "0 0 32px", textAlign: "left", fontFamily: "'Playfair Display',Georgia,serif", fontWeight: "500" }}
                    >
                      Common Questions About Recovery Mentoring in Los Angeles
                    </h2>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>Is recovery mentoring the same as therapy?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        Recovery mentoring is distinct from clinical therapy and from peer sponsorship, though it can work
                        alongside both. No. Therapy is clinical work performed by licensed mental health clinicians.
                        Recovery mentoring is a professional accountability practice focused on the daily mechanics of life
                        in recovery. The two are complementary. Most of our mentoring clients also have a therapist, and we
                        coordinate with that therapist within the bounds of what the client consents to.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>Is recovery mentoring the same as having an AA sponsor?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        No. Sponsorship is a peer relationship between two people in recovery, structured around working the
                        steps of a specific program. It is voluntary, unpaid, and based on shared experience. Recovery
                        mentoring is a professional relationship structured around the broader work of life in recovery. The
                        two can and often do coexist; they do different things.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>How long does recovery mentoring last?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        There is no fixed length. Many clients work with us intensively for three to six months after a
                        transition (treatment discharge, relapse, life crisis), then taper to monthly check-ins, then taper
                        again to occasional contact. Some clients keep some form of relationship with us for years. The
                        cadence changes; the door stays open.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>How often do we meet?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        Usually weekly or twice weekly, but sometimes more often in the early months, depending on the
                        situation. Sessions are in person across Greater Los Angeles when possible, and by secure video for
                        out-of-area clients or when travel makes in-person impractical. As stability builds, we taper.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>Do you coordinate with my therapist or doctor?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        Yes, with your consent. The best outcomes happen when the clinical team, the mentor, and (where
                        appropriate) the family are working from the same picture. We never bypass the clinical providers;
                        we work within the client’s consent and the clinician’s scope.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>Does insurance cover recovery mentoring?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        Generally no. Recovery mentoring is paid directly by the client or family. We discuss fees
                        transparently in the initial consultation, with no obligation to proceed.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>Do you only work in Los Angeles?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        No. We are based in Los Angeles and meet clients in person across LA County. For families across the
                        United States, we provide recovery mentoring by secure video, with periodic in-person sessions when
                        situations allow.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>How do I get started?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        Call <a href="tel:8668260985">866-826-0985</a> or <a href="/contact-us/">request a confidential
                        consultation</a>. The first conversation is at no cost and carries no obligation.
                      </p>
                    </details>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
      <p>
        <br />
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
              href="/los-angeles/crisis-intervention-specialist/"
              style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontSize: "15px", fontFamily: "var(--font-lora),Georgia,serif", lineHeight: "1.5", display: "block" }}
            >
              Crisis Intervention Specialist in Los Angeles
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
    </main>
  );
}
