import "@/styles/pages/service-landing.css";
import { JsonLd } from "@/components/JsonLd";
import { Gap } from "@/components/primitives/Gap";
import { ShortAnswer } from "@/components/sections/ShortAnswer";
import { FeaturedIn } from "@/components/sections/FeaturedIn";
import jsonLd from "@/data/jsonld/los-angeles-interventionist.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/los-angeles/interventionist/");

export default function LosAngelesInterventionistPage() {
  return (
    <main id="main" className="site pg-service-landing">
      <JsonLd data={jsonLd} />
      <div className="site-main" id="content">
        <div className="page-header">
          <h1 className="entry-title">Interventionist in Los Angeles</h1>
        </div>
        <div className="page-content">
          <div className="li-lp">
            <Gap />
            <section
              className="hero"
              style={{ background: "#1F3742", color: "#FBFAF7", padding: "64px 20px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}
            >
              <p className="eyebrow">Interventionist {"\u00a0"}·{"\u00a0"} Los Angeles</p>
              <h1>Interventionist in Los Angeles</h1>
              <p className="sub">
                Experienced, credentialed intervention specialists for families and the professionals who refer
                them.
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
              lead="An interventionist is a trained professional who helps a family plan and hold a structured conversation with a loved one who is struggling, and helps map the next step toward support."
              purpose="To bring structure, calm, and direction to a difficult conversation, and to coordinate the path to help."
              when="When a family wants professional guidance to approach a loved one and prepare for what comes next."
              process="The work varies by family. In general an interventionist helps the family prepare, guides the conversation, and helps coordinate the next step. An interventionist is not a therapist or a treatment provider."
            />
            <FeaturedIn />
            <Gap />
            <section className="section white" style={{ backgroundColor: "#ffffff", padding: "80px 0" }}>
              <div style={{ maxWidth: "100%", margin: "0", padding: "0 60px" }}>
                <div className="rm-intro">
                  <div className="sticky-col">
                    <h2 style={{ fontSize: "36px", margin: "0 0 20px", lineHeight: "1.2" }}>
                      What does an interventionist do?
                    </h2>
                    <p>
                      An interventionist is a trained professional who helps a family plan and hold a structured
                      conversation with a struggling loved one. An interventionist is a credentialed professional who
                      plans, facilitates, and follows through on a structured meeting designed to move a person who is
                      refusing help to accepting it. The role requires training in both behavioral health counseling and
                      intervention methodology, specifically.
                    </p>
                    <p>
                      An interventionist is not a therapist or a treatment provider, but helps coordinate the path to
                      care. The work has three parts. Thorough preparation with the family. Calm facilitation of the
                      meeting itself. Immediate coordination of treatment when the person agrees. Each part requires
                      specific skills, and the best interventionists are credentialed in both behavioral health counseling
                      and intervention methodology.
                    </p>
                    <p>
                      At Lifestyle Interventions, founder Chris Howard holds the Certified Alcohol and Drug Counselor
                      credential (CADC-III, Sober College) and the Certified Case Manager Interventionist credential
                      (CCMI-M, Breining Institute). He has practiced in Los Angeles for 16+ years and has guided hundreds
                      of families through this process.
                    </p>
                    <p>
                      An interventionist helps a family prepare for and guide a difficult but caring conversation. We work
                      with families directly and with clinicians who refer patients to us. Both situations begin the same
                      way: a confidential first call. There is no cost and no obligation.
                    </p>
                    <div className="inline-callout">
                      <span style={{ fontSize: "22px", color: "#2BA6B5" }}>☎</span>
                      <br />
                      <span>
                        Call <a href="tel:8668260985">866-826-0985</a> for a confidential consultation.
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
                          src="https://lifestyleinterventions.com/wp-content/uploads/2026/07/four-people-sitting-beanbag-chairs-around-table-scaled.jpg.webp"
                          alt="A credentialed interventionist in a confidential consultation with a couple in Los Angeles"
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
                  When to work with an interventionist
                </h2>
                <p
                  style={{ fontSize: "16px", lineHeight: "1.65", color: "#2A3940", margin: "0 0 48px", maxWidth: "900px", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  Families often work with an interventionist when earlier conversations on their own have not led to
                  help. We work with families across Greater Los Angeles when standard approaches have stopped
                  working. Common situations include:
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
                      <strong>The family has tried everything.</strong> Direct conversations, boundaries, ultimatums. None
                      of it is moving the person closer to accepting help.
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
                      <strong>Multiple failed treatment attempts.</strong> The person has cycled through programs and
                      continues to use or refuses to engage with any of them.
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
                      <strong>Acute crisis stabilized but unresolved.</strong> A recent overdose, hospitalization, or
                      arrest has stabilized. The window for action is closing.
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
                      <strong>Patient not engaging with clinical care.</strong> A therapist, psychiatrist, or case manager
                      has a patient who needs intervention support outside the clinical hour.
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
                      <strong>High-profile case requiring discretion.</strong> An executive, public figure, or
                      high-net-worth client requires intervention support with the highest privacy standards.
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
                      <strong>Young adult failure-to-launch.</strong> Adult child not in school or work, often with
                      underlying substance use or mental health concerns, refusing all family attempts to help.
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
                  How an engagement runs
                </h2>
                <p
                  style={{ fontSize: "16px", lineHeight: "1.65", color: "#2A3940", margin: "0 0 56px", maxWidth: "900px", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  Each engagement follows a structured arc. Specific timings vary by situation; the structure does
                  not.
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
                      First call
                    </p>
                    <h3
                      style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                    >
                      A confidential conversation.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                      For families: the person, the history, and what has been tried. For clinicians: the patient, the
                      family system, the clinical context. No cost, no obligation.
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
                      Pre-intervention
                    </p>
                    <h3
                      style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                    >
                      Preparation with the family.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                      With families: meeting in person across Greater LA to identify participants, develop the message,
                      prepare each member, and line up treatment options. With clinicians, coordination within the bounds
                      of the patient’s consent.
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
                      The day
                    </p>
                    <h3
                      style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                    >
                      The intervention meeting.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                      Structured meeting facilitated by a credentialed practitioner. Location chosen with care. The goal
                      is acceptance of treatment that day.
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
                      Transition
                    </p>
                    <h3
                      style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                    >
                      Treatment transition.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                      When the person agrees, we coordinate placement. Working relationships with treatment providers
                      across LA and Southern California at every level of care.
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
                      Months ahead
                    </p>
                    <h3
                      style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                    >
                      Long-arc engagement.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                      An interventionist also helps a family map the next step toward support after the conversation. We
                      stay involved with the family for weeks and months after the meeting. Recovery mentoring. Family
                      support. The steady honest contact that supports lasting change. For referring clinicians:
                      transparent updates within the bounds of patient consent.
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
                  How an interventionist differs from a therapist or case manager
                </h2>
                <p
                  style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.65", margin: "0 0 32px", fontFamily: "var(--font-inter),system-ui,sans-serif", maxWidth: "1100px" }}
                >
                  An interventionist supports the whole family, not only the person who is struggling. Families and
                  referring clinicians sometimes ask why the role of interventionist exists when therapists and case
                  managers already work with the same population. The answer is that the three roles do different
                  things. Done well, they work together.
                </p>
                <table
                  style={{ width: "100%", borderCollapse: "collapse", background: "#FFFFFF", borderRadius: "10px", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
                >
                  <thead>
                    <tr>
                      <th
                        style={{ padding: "18px 20px", borderBottom: "2px solid #1F3742", fontSize: "14px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif", background: "#FBFAF7" }}
                      />
                      <th
                        style={{ padding: "18px 20px", borderBottom: "2px solid #1F3742", fontSize: "14px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif", background: "#FBFAF7" }}
                      >
                        Therapist
                      </th>
                      <th
                        style={{ padding: "18px 20px", borderBottom: "2px solid #1F3742", fontSize: "14px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif", background: "#FBFAF7" }}
                      >
                        Case Manager
                      </th>
                      <th
                        style={{ padding: "18px 20px", borderBottom: "2px solid #1F3742", fontSize: "14px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif", background: "#FBFAF7" }}
                      >
                        Interventionist (our work)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "13px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top", background: "#FBFAF7" }}
                      >
                        Provides
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Ongoing clinical care
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Logistics coordination
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Structured intervention and family work
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "13px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top", background: "#FBFAF7" }}
                      >
                        Focus
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Internal work, emotional patterns, mental health
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Treatment placement, insurance, scheduling, follow-through
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Moving a person from refusing help to accepting it
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "13px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top", background: "#FBFAF7" }}
                      >
                        Goal
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Insight, healing, sustained therapeutic relationship
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Practical orchestration of care across providers
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Acceptance of treatment, with transition to care coordinated
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "13px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top", background: "#FBFAF7" }}
                      >
                        When it fits
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Once a person is willing to engage with clinical care
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Once a treatment plan exists and execution needs coordination
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        When the person will not engage with the care that is otherwise available
                      </td>
                    </tr>
                  </tbody>
                </table>
                <p
                  style={{ color: "#2A3940", fontSize: "15px", lineHeight: "1.65", margin: "32px 0 0", fontFamily: "var(--font-inter),system-ui,sans-serif", maxWidth: "1100px" }}
                >
                  The three roles complement each other. Our cases typically involve close coordination with the
                  family’s existing therapist and any case manager who is already engaged. We do not compete for the
                  clinical relationship; we add the specific work that the other roles do not do.
                </p>
                <aside
                  style={{ background: "#FBFAF7", border: "1px solid #E5E5E5", borderLeft: "4px solid #9E1B32", borderRadius: "0 10px 10px 0", padding: "32px 36px", margin: "48px 0 0" }}
                >
                  <p
                    style={{ color: "#9E1B32", fontSize: "12px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1.68px", margin: "0 0 8px", fontFamily: "var(--font-inter),sans-serif" }}
                  >
                    For clinicians referring out
                  </p>
                  <h3
                    style={{ color: "#1F3742", fontFamily: "'Playfair Display',Georgia,serif", fontSize: "24px", margin: "0 0 16px", fontWeight: "500", lineHeight: "1.3" }}
                  >
                    How we work with referral partners
                  </h3>
                  <p
                    style={{ color: "#2A3940", fontSize: "15px", lineHeight: "1.65", margin: "0 0 14px", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                  >
                    If you are a therapist, psychiatrist, social worker, or case manager and you have a patient or
                    family who needs an interventionist, here is how we work with you.
                  </p>
                  <p
                    style={{ color: "#2A3940", fontSize: "15px", lineHeight: "1.65", margin: "0 0 14px", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                  >
                    <strong>Direct communication.</strong> We coordinate with you within the bounds of the patient’s
                    consent. We do not bypass the referring clinician.
                  </p>
                  <p
                    style={{ color: "#2A3940", fontSize: "15px", lineHeight: "1.65", margin: "0 0 14px", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                  >
                    <strong>Clear handoff.</strong> We are explicit about what falls within our scope (planning and
                    facilitating the intervention, coordinating treatment placement, ongoing family support and recovery
                    mentoring) and what remains within yours (ongoing therapy, medication management, primary clinical
                    relationship).
                  </p>
                  <p
                    style={{ color: "#2A3940", fontSize: "15px", lineHeight: "1.65", margin: "0 0 14px", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                  >
                    <strong>No competition for the clinical relationship.</strong> Our role is the meeting and the
                    months that follow it. Your role is the therapy. Both work better together than either does alone.
                  </p>
                  <p
                    style={{ color: "#2A3940", fontSize: "15px", lineHeight: "1.65", margin: "0 0 14px", fontFamily: "var(--font-inter),system-ui,sans-serif", marginBottom: "0" }}
                  >
                    <strong>Transparent communication on outcome.</strong> After the intervention, you will know what
                    was said, what was agreed, and where the person went next, to the extent the family and the patient
                    have consented to share that information with you.
                  </p>
                </aside>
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
                  Why families and clinicians choose us
                </h2>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "24px" }}>
                  <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "44px 38px" }}>
                    <p
                      style={{ fontFamily: "\"Playfair Display\", Georgia, serif", fontSize: "38px", lineHeight: "1.05", color: "rgb(31, 55, 66)", margin: "0px 0px 24px", fontWeight: "600", letterSpacing: "-0.01em" }}
                    >
                      CADC-III
                    </p>
                    <p
                      style={{ color: "#1F3742", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 18px", fontWeight: "700", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                    >
                      Credentialed
                    </p>
                    <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.65", margin: "0" }}>
                      Founder Chris Howard holds the Certified Alcohol and Drug Counselor credential (Sober College), one
                      of the highest-level counseling credentials in California.
                    </p>
                  </div>
                  <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "44px 38px" }}>
                    <p
                      style={{ fontFamily: "\"Playfair Display\", Georgia, serif", fontSize: "38px", lineHeight: "1.05", color: "rgb(31, 55, 66)", margin: "0px 0px 24px", fontWeight: "600", letterSpacing: "-0.01em" }}
                    >
                      CCMI-M
                    </p>
                    <p
                      style={{ color: "#1F3742", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 18px", fontWeight: "700", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                    >
                      Intervention-specific
                    </p>
                    <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.65", margin: "0" }}>
                      Chris also holds the Certified Case Manager Interventionist credential (Breining Institute), the
                      dedicated intervention-methodology credential. The strongest practitioners hold both.
                    </p>
                  </div>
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
                      Chris’s more than sixteen years of guiding LA families through interventions. Hundreds of families.
                      Real practice, not theory.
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
                    Most interventionists end the engagement at the moment the person walks into treatment. We do not.
                    Acute intervention is one moment. The family work and recovery mentoring that follow are what give
                    the moment a lasting effect.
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
                    We stay involved with families for months and sometimes years, because real change happens after the
                    meeting, not just inside it.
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
                  We work with families and referral partners throughout Los Angeles County and the surrounding
                  regions. Common service areas include:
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
                  For situations outside Greater Los Angeles, we travel when families require in-person intervention
                  work. See also our pages on <a href="/crisis-interventions/" style={{ color: "#9E1B32" }}>crisis
                  intervention specialists</a>, <a href="/los-angeles/family-intervention/" style={{ color: "#9E1B32" }}>family
                  intervention</a>, <a href="/los-angeles/recovery-mentoring/" style={{ color: "#9E1B32" }}>recovery
                  mentoring</a>, and <a href="/los-angeles/family-support-services/" style={{ color: "#9E1B32" }}>family
                  support services</a> in Los Angeles.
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
                          For families, we will ask about the situation, the person, the history, and what has been tried. By
                          the end of the call, you will have a clear sense of whether our work is the right fit and what the
                          alternatives are if it is not.
                        </p>
                        <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.7", margin: "0 0 0" }}>
                          For clinicians, we will ask about the patient, the family system, and the clinical context. We will
                          tell you honestly whether an intervention is what the situation needs, or whether something else is
                          more appropriate.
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
                          src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/caucasian-female-psychologist-sits-chair-hugs-shoulders-teenage-girl-patient-scaled.jpg.webp"
                          alt="A supportive moment between a practitioner and a young client, representing the first confidential call about working with an interventionist in Los Angeles"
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
                          src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/portrait-woman-sitting-chair-holding-coffee-cup-looking-her-colleague-scaled.jpg.webp"
                          alt="A calm conversation between two people, representing the human side of working with an interventionist in Los Angeles"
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
                          Common Questions About Working with an Interventionist in Los Angeles
                        </h2>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>What is the difference between an interventionist and a therapist?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            A therapist provides ongoing clinical care, usually in a sustained one-on-one or group format. An
                            interventionist plans and facilitates a specific kind of structured meeting designed to move a
                            person from refusing help to accepting it. The two roles complement each other.
                          </p>
                        </details>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>What credentials should I look for in an interventionist?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            Look for credentials in both behavioral health counseling and intervention methodology specifically.
                            The CADC family of credentials verifies counseling training. The CCMI, CIP, or BRI credentials
                            verify intervention-specific training. The strongest practitioners hold both. Chris Howard holds
                            CADC-III and CCMI-M.
                          </p>
                        </details>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>How is Lifestyle Interventions different from a treatment center?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            We are not a treatment center. We are a Los Angeles-based intervention and recovery support service.
                            We coordinate treatment with established providers on behalf of families, but we do not provide
                            direct treatment ourselves.
                          </p>
                        </details>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>Do you accept referral fees from treatment centers?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            No. We do not accept referral fees, kickbacks, or any form of compensation from treatment
                            facilities. Our fees are paid by the families who engage us. This protects the independence of our
                            recommendations.
                          </p>
                        </details>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>How quickly can you respond?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            For acute crises, we move as quickly as the situation allows. For planned interventions, the
                            planning timeline depends on the family and the complexity of the situation.
                          </p>
                        </details>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>Will my information be kept confidential?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            Yes. Discretion is non-negotiable for every family we work with. We do not discuss cases, we do not
                            share names, and our clients’ privacy is protected at every stage of the engagement.
                          </p>
                        </details>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>Do you work with insurance?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            Intervention services themselves are typically not covered by health insurance and are paid directly
                            by the family. The treatment that we coordinate to follow the intervention is often covered by
                            insurance, depending on the treatment program and the family’s coverage.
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
                            We are based in Los Angeles, and most of our work happens across Greater LA. We also travel when
                            families outside the area need in-person intervention support, and we have supported families across
                            Southern California and nationally.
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
          <p>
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
          <div
            className="lsi-cta-block"
            style={{ textAlign: "center", margin: "64px 0 32px", padding: "40px 20px", background: "#f4f2ee", borderRadius: "8px" }}
          >
            <p style={{ margin: "0 0 20px", fontFamily: "var(--font-inter),sans-serif", fontSize: "18px", color: "#1F3742" }}>
              Ready to talk?
            </p>
            <p>
              <a
                className="cta-button"
                href="/contact-us/"
                style={{ display: "inline-block", background: "#1F3742", color: "#fff", padding: "16px 32px", textDecoration: "none", borderRadius: "6px", fontFamily: "var(--font-inter),sans-serif", fontWeight: "600", letterSpacing: "0.02em" }}
              >
                Request a Confidential Consultation
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
