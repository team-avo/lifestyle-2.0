import "@/styles/pages/service-landing.css";
import { JsonLd } from "@/components/JsonLd";
import { Gap } from "@/components/primitives/Gap";
import { ShortAnswer } from "@/components/sections/ShortAnswer";
import { FeaturedIn } from "@/components/sections/FeaturedIn";
import jsonLd from "@/data/jsonld/los-angeles-family-intervention.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/los-angeles/family-intervention/");

export default function LosAngelesFamilyInterventionPage() {
  return (
    <main id="main" className="site pg-service-landing">
      <JsonLd data={jsonLd} />
      <div className="site-main" id="content">
        <div className="page-header">
          <h1 className="entry-title">Family Intervention in Los Angeles</h1>
        </div>
        <div className="page-content">
          <div className="li-lp">
            <Gap />
            <section
              className="hero"
              style={{ background: "#1F3742", color: "#FBFAF7", padding: "64px 20px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}
            >
              <p className="eyebrow">Family Intervention {"\u00a0"}·{"\u00a0"} Los Angeles</p>
              <h1>Family Intervention in Los Angeles</h1>
              <p className="sub">
                A professionally guided family meeting that helps a loved one accept the help they need. Planned
                with care. Held with compassion. Followed through to treatment.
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
              lead="A family intervention is a planned, supportive conversation in which a family, often with a professional's help, encourages a loved one to accept help for a substance use or mental health concern."
              purpose="To help a family speak with one voice and guide a struggling loved one toward support."
              when="When direct conversations have not worked and a loved one's struggle is affecting their safety, health, or relationships."
              process="Every family is different, so the process varies rather than following a fixed script. In general the family prepares together, holds a structured conversation, and maps out the next step."
            />
            <FeaturedIn />
            <Gap />
            <section className="section white" style={{ backgroundColor: "#ffffff", padding: "80px 0" }}>
              <div style={{ maxWidth: "100%", margin: "0", padding: "0 60px" }}>
                <div className="rm-intro">
                  <div className="sticky-col">
                    <h2 style={{ fontSize: "36px", margin: "0 0 20px", lineHeight: "1.2" }}>
                      What is a family intervention?
                    </h2>
                    <p>
                      A family intervention is a structured, professionally facilitated meeting between a person who is
                      struggling and the family members closest to them. The goal is acceptance of professional help that
                      day, with treatment coordinated to begin immediately.
                    </p>
                    <p>
                      A family intervention is planned in advance so the conversation stays calm, focused, and supportive.
                      A family intervention is not a confrontation. It is not an ambush. Done well, it is a conversation
                      the family has needed to have for a long time, organized by someone who knows how to keep it on
                      track.
                    </p>
                    <p>
                      Careful preparation is widely considered the most important part of a successful family
                      intervention. The work has three parts. The first happens before the meeting: identifying who should
                      participate, preparing each family member, and lining up treatment options before the meeting takes
                      place. The second is the meeting itself, facilitated by a credentialed professional. The third is
                      the immediate transition to care when the person agrees to accept help.
                    </p>
                    <p>
                      Lifestyle Interventions has guided hundreds of Los Angeles families through this process. Founder
                      Chris Howard holds two of the highest-level credentials in the field: Certified Alcohol and Drug
                      Counselor (CADC-III, Sober College) and Certified Case Manager Interventionist (CCMI-M, Breining
                      Institute).
                    </p>
                    <div className="inline-callout">
                      <span style={{ fontSize: "22px", color: "#2BA6B5" }}>☎</span>
                      <br />
                      <span>
                        Call <a href="tel:8668260985">866-826-0985</a> to plan an intervention with us.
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
                          src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/young-family-psychologist-counseling-meeting-psychotherapy-session-scaled.jpg.webp"
                          alt="A young family in a counseling session with a professional interventionist in Los Angeles"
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
                  When families decide to hold an intervention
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
                      <strong>Adult child in repeated treatment cycles.</strong> Has cycled through programs and continues
                      to use. The family is out of options.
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
                      <strong>Partner in slow private decline.</strong> A spouse or partner is drinking or using through a
                      gradual unraveling that the family has been unable to address.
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
                      <strong>Young adult refusing all help.</strong> Will not leave the house, will not work, and will
                      not engage with therapy or treatment. The family does not know what to do.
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
                      <strong>High-functioning professional hiding the problem.</strong> A successful person is privately
                      struggling, and the family has been carrying the secret. Discretion is non-negotiable.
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
                      <strong>Mental health decline, refuses care.</strong> A loved one’s mental health is deteriorating,
                      and they refuse to see a psychiatrist or engage with any clinical intervention.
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
                      <strong>Post-crisis window closing.</strong> A recent acute event (overdose, hospitalization,
                      arrest) has stabilized. The window for action is closing as the person’s resistance returns.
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
                  How a family intervention works
                </h2>
                <p
                  style={{ fontSize: "16px", lineHeight: "1.65", color: "#2A3940", margin: "0 0 56px", maxWidth: "900px", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  A professional family intervention follows a structured process. The work that happens before the
                  meeting is as important as the meeting itself.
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
                      Initial confidential consultation.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                      The goal of a family intervention is to encourage a loved one to accept help, not to assign blame.
                      We listen first. You describe the situation, the family, the history, and what has been tried. We
                      ask the questions that help us understand whether a professional intervention is the right step. The
                      first call is at no cost and carries no obligation.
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
                      Pre-intervention planning.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                      We meet with the family across Greater Los Angeles, in person where possible and by secure video for
                      out-of-area members. We identify the participants, develop the message, and prepare each family
                      member for their role. We also identify treatment options that fit the person’s clinical picture
                      before the meeting takes place.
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
                      The meeting
                    </p>
                    <h3
                      style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                    >
                      The intervention.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                      A professional can help a family choose an approach that fits their situation. The structured
                      meeting takes place at a location chosen with care: a family home, a private setting, or sometimes a
                      third-party location. We facilitate the conversation. The family speaks. The goal is acceptance of
                      treatment that day.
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
                      Immediate transition to care.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                      When the person agrees to treatment, we coordinate placement. We have working relationships with
                      treatment providers across Los Angeles and Southern California at every level of care.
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
                      Weeks and months ahead
                    </p>
                    <h3
                      style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                    >
                      Family support and recovery mentoring.
                    </h3>
                    <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                      The intervention is the beginning of the work, not the end. We stay involved with the family for
                      weeks and months after the meeting, providing ongoing family support, recovery mentoring, and the
                      steady, honest contact that supports lasting change.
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
                  The two primary intervention models
                </h2>
                <p
                  style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.65", margin: "0 0 32px", fontFamily: "var(--font-inter),system-ui,sans-serif", maxWidth: "1100px" }}
                >
                  Two intervention models are used most often in professional practice in the United States: the
                  Johnson Model and the Invitational Model. Each has an established track record. The right one
                  depends on the family and the person. Lifestyle Interventions is trained in both.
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
                        Johnson Model
                      </th>
                      <th
                        style={{ padding: "18px 20px", borderBottom: "2px solid #1F3742", fontSize: "14px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif", background: "#FBFAF7" }}
                      >
                        Invitational Model
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "13px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top", background: "#FBFAF7" }}
                      >
                        Format
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Structured surprise meeting
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Invitational meeting, less prescriptive and more flexible
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "13px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top", background: "#FBFAF7" }}
                      >
                        The person knows
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        No, the meeting is unexpected
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Yes, the person is invited to the meeting
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "13px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top", background: "#FBFAF7" }}
                      >
                        Tone
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Directive: family delivers prepared statements
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Transparent and flexible
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "13px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top", background: "#FBFAF7" }}
                      >
                        Pace
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Single meeting after preparation
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Often a single meeting with possible follow-up
                      </td>
                    </tr>
                    <tr>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "13px", fontWeight: "700", color: "#1F3742", textTransform: "uppercase", letterSpacing: "0.05em", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top", background: "#FBFAF7" }}
                      >
                        Best for
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Families with a unified front; clear consequences are needed
                      </td>
                      <td
                        style={{ padding: "18px 20px", borderBottom: "1px solid #E5E5E5", fontSize: "15px", lineHeight: "1.55", color: "#2A3940", fontFamily: "var(--font-inter),system-ui,sans-serif", verticalAlign: "top" }}
                      >
                        Families who want a transparent approach where the person is invited rather than surprised
                      </td>
                    </tr>
                  </tbody>
                </table>
                <p
                  style={{ color: "#2A3940", fontSize: "15px", lineHeight: "1.65", margin: "32px 0 0", fontFamily: "var(--font-inter),system-ui,sans-serif", maxWidth: "1100px" }}
                >
                  Most intervention services in Los Angeles are trained in one model and apply it to every family. We
                  are trained in both and select based on the family system, the person’s history, the nature of the
                  substance use or mental health issue, and the family’s tolerance for surprise versus transparency.
                  The choice of model is a clinical decision, not a stylistic preference. In a confidential
                  consultation, we discuss which model fits your situation and why. Sometimes we recommend neither and
                  suggest a different approach entirely.
                </p>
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
                      Founder Chris Howard has guided hundreds of Los Angeles families through interventions. Credentialed
                      (CADC-III, CCMI-M) and degreed (UCLA, B.A. Psychology).
                    </p>
                  </div>
                  <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "44px 38px" }}>
                    <p
                      style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "56px", lineHeight: "1.05", color: "#1F3742", margin: "0 0 24px", fontWeight: "600", letterSpacing: "-0.01em" }}
                    >
                      2
                    </p>
                    <p
                      style={{ color: "#1F3742", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 18px", fontWeight: "700", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                    >
                      Models, not just one
                    </p>
                    <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.65", margin: "0" }}>
                      Trained in both primary intervention models, Johnson and Invitational. We match the model to the
                      family rather than forcing one approach on every situation.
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
                      reasons. That standard applies to every case.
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
                    The intervention is one moment in a longer process. Most acute intervention services end the
                    engagement at the moment the person walks into treatment. We do not.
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
                  For families outside Greater Los Angeles, we travel when situations require in-person intervention
                  work. See also our pages on <a href="/crisis-interventions/" style={{ color: "#9E1B32" }}>crisis
                  interventions</a>, <a href="/los-angeles/recovery-mentoring/" style={{ color: "#9E1B32" }}>recovery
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
                          We will ask you to describe the situation. We will listen. We will ask the questions that help us
                          understand the family system, the history, and the person who is struggling.
                        </p>
                        <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.7", margin: "0 0 0" }}>
                          By the end of the call, you will have a clear sense of whether a professional family intervention is
                          the right step, which model is likely to fit, and what the alternatives are if an intervention is
                          not the right answer.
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
                          src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/parents-kid-doing-therapy-1-scaled.jpg.webp"
                          alt="A family in a supportive session representing the first confidential call about a family intervention in Los Angeles"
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
                          src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/girl-buttoning-her-father-s-shirt-scaled.jpg.webp"
                          alt="Two people in a calm conversation, representing the human side of a family intervention in Los Angeles"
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
                          Common Questions About Family Intervention in Los Angeles
                        </h2>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>
                              What is the difference between a family intervention and just talking to my loved one?
                            </span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            A family intervention is a structured, professionally facilitated meeting with a defined goal:
                            acceptance of treatment that day. The structure matters. Without it, family conversations about
                            substance use or mental health tend to repeat patterns the family has already tried, and the loved
                            one responds the way they have always responded.
                          </p>
                        </details>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>Will my loved one resent us for holding an intervention?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            Some people are angry at first. Most come to view the intervention later as the turning point in
                            their recovery, and the family as the people who refused to give up on them. Resentment fades. The
                            patterns that led to the crisis do not fade on their own.
                          </p>
                        </details>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>Which intervention model is right for our family?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            There are two primary models in current practice: Johnson and Invitational. The Johnson Model fits
                            situations where the family is unified and the person has been resistant. The Invitational Model
                            fits families who prefer a transparent approach, where the person is invited to the meeting rather
                            than surprised by it. In a confidential consultation, we discuss which approach is likely to fit
                            your situation.
                          </p>
                        </details>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>What if my loved one refuses treatment at the intervention?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            This happens. A well-prepared intervention plan accounts for it. The family delivers prepared
                            consequences, the offer of help remains open, and we work with the family on the follow-through that
                            often leads to acceptance days or weeks later. Refusal in the moment is not the end of the work.
                          </p>
                        </details>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>How long does it take to plan a family intervention?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            The timeline depends on travel for out-of-area family, the complexity of the situation, and how much
                            preparation the family needs. For urgent situations, we move faster.
                          </p>
                        </details>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>Who pays for the intervention services?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            The family that engages us pays the consulting fee directly. Treatment itself is separate, paid by
                            the family or covered by insurance to the treatment facility. We do not accept referral fees from
                            treatment centers.
                          </p>
                        </details>
                        <details
                          className="lsi-faq"
                          style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                        >
                          <summary
                            style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                          >
                            <span>Is Lifestyle Interventions a treatment center?</span>
                            <span
                              style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                            >
                              +
                            </span>
                          </summary>
                          <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                            No. Lifestyle Interventions is a crisis intervention, advisory, and recovery support service based
                            in Los Angeles. We coordinate treatment with established providers but do not provide direct
                            treatment ourselves.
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
                  href="/"
                  style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontSize: "15px", fontFamily: "var(--font-lora),Georgia,serif", lineHeight: "1.5", display: "block" }}
                >
                  Interventionist in Los Angeles
                </a>
              </li>
            </ul>
          </div>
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
