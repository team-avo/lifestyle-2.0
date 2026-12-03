import "@/styles/pages/service-landing.css";
import { JsonLd } from "@/components/JsonLd";
import { Gap } from "@/components/primitives/Gap";
import { FeaturedIn } from "@/components/sections/FeaturedIn";
import jsonLd from "@/data/jsonld/family-support-services.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/family-support-services/");

export default function FamilySupportServicesPage() {
  return (
    <main id="main" className="site pg-service-landing">
      <JsonLd data={jsonLd} />
      <div className="li-lp">
        <Gap />
        <section
          className="hero"
          style={{ background: "#1F3742", color: "#FBFAF7", padding: "64px 20px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}
        >
          <p className="eyebrow">Family Support Services {"\u00a0"}·{"\u00a0"} Los Angeles</p>
          <h1>Family Support Services in Los Angeles</h1>
          <p className="sub">
            Support for the family of someone struggling with substance use, mental health, or recovery. Because
            the family carries the load too.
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
        <Gap />
        <FeaturedIn variant="compact" />
        <Gap />
        <section className="section white" style={{ backgroundColor: "#ffffff", padding: "80px 0" }}>
          <div style={{ maxWidth: "100%", margin: "0", padding: "0 60px" }}>
            <div className="rm-intro">
              <div className="sticky-col">
                <h2 style={{ fontSize: "36px", margin: "0 0 20px", lineHeight: "1.2" }}>
                  What are family support services?
                </h2>
                <p>
                  Family support services are professional coaching, education, and accountability for the family
                  members of someone struggling with substance use, mental health, or recovery. The work helps
                  families navigate the situation as a whole system, not just the person in the middle of it.
                </p>
                <p>
                  When a family member is in crisis, in treatment, or in long-term recovery, the people closest to
                  them carry a load that is often invisible. Years of worry. Daily routines that have shifted around
                  someone else’s behavior. Conversations the family stopped having because they could not be had
                  safely. Patterns that helped the family survive but now hold them back.
                </p>
                <p>
                  Family support services are the work of helping the family find its own footing. We are not the
                  family’s therapist. We are not couples counseling or family clinical therapy. We are professional
                  coaches, educators, and accountability partners for the people around the person who is struggling,
                  recovering, or has just come home.
                </p>
                <p>
                  Lifestyle Interventions has provided family support services in Los Angeles for over a decade.
                  Founder Chris Howard holds CADC-III (Sober College) and CCMI-M (Breining Institute), with a B.A. in
                  Psychology from UCLA.
                </p>
                <div className="inline-callout">
                  <span style={{ fontSize: "22px", color: "#2BA6B5" }}>☎</span>
                  <br />
                  <span>
                    Call <a href="tel:8668260985">866-826-0985</a> to talk about your family situation today.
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
                      src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/parents-telling-psychologist-about-family-child-problems-family-psychologist-psychotherapy-w-scaled.jpg.webp"
                      alt="Parents in a confidential session with a family support practitioner in Los Angeles"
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
              Common family situations we work with
            </h2>
            <p
              style={{ fontSize: "16px", lineHeight: "1.65", color: "#2A3940", margin: "0 0 48px", maxWidth: "900px", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
            >
              These are some of the most common patterns families bring to us. Yours may not match exactly. The
              first call clarifies whether our work is the right fit for your specific situation.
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
                <p
                  style={{ color: "#1F3742", fontSize: "16px", lineHeight: "1.55", margin: "0", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  A parent has spent years managing an adult child in active substance use or cycling through
                  treatment without lasting change.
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
                <p
                  style={{ color: "#1F3742", fontSize: "16px", lineHeight: "1.55", margin: "0", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  A spouse is rebuilding a marriage after a partner returns from treatment or settles into the early
                  months of recovery.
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
                <p
                  style={{ color: "#1F3742", fontSize: "16px", lineHeight: "1.55", margin: "0", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  An adult child is now the responsible one for a parent in active substance use, often caught between
                  siblings who see things differently.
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
                <p
                  style={{ color: "#1F3742", fontSize: "16px", lineHeight: "1.55", margin: "0", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  A sibling has quietly carried the logistics and emotional weight while parents are overwhelmed by a
                  family member in crisis.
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
                <p
                  style={{ color: "#1F3742", fontSize: "16px", lineHeight: "1.55", margin: "0", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  A family is in shock after a recent overdose, hospitalization, treatment admission, or intervention
                  and needs help with what comes next.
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
                <p
                  style={{ color: "#1F3742", fontSize: "16px", lineHeight: "1.55", margin: "0", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  A family is grieving the loss of someone to addiction while still supporting other members in
                  recovery or in active use.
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
              What family support looks like in practice
            </h2>
            <p
              style={{ fontSize: "16px", lineHeight: "1.65", color: "#2A3940", margin: "0 0 56px", maxWidth: "900px", textAlign: "left", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
            >
              Every engagement follows a structured five-step cadence, shaped by the family’s situation rather
              than a fixed program.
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
                  Initial family inventory.
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                  We meet to understand the family system, the person at the center of the situation, the history,
                  what has been tried, and what each family member is hoping for. The first call is at no cost and
                  carries no obligation.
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
                  We agree on who participates, in what formats, and on what cadence. Some families work with us
                  through one or two designated family members. Others bring in the whole family for periodic
                  sessions. The plan is shaped by the situation, not by a fixed program.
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
                  Most engagements involve weekly or twice-weekly sessions in the early months, in person across
                  Greater LA or by secure video. Sessions focus on the specific work the family is doing that week: a
                  conversation that needs to happen, a boundary that needs to be set, a pattern that needs to change.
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
                  As needed
                </p>
                <h3
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "18px", color: "#1F3742", margin: "0 0 14px", lineHeight: "1.3", fontWeight: "500" }}
                >
                  Whole-family sessions.
                </h3>
                <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#2A3940", margin: "0" }}>
                  Periodically, we bring the family together for a longer working session. This may happen monthly,
                  quarterly, or only when the situation calls for it. The structure is determined by what the family
                  needs, not by a template.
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
                  The relationship does not end on a fixed date. Most families taper to monthly or quarterly check-ins
                  after the intensive work stabilizes. We stay available for crisis support, transitions, and the
                  predictable hard stretches that follow.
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
              Who family support is for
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
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "20px", color: "#1F3742", margin: "0 0 16px", lineHeight: "1.3", fontWeight: "500" }}
                >
                  Parents of an adult child in active use
                </h3>
                <p
                  style={{ fontSize: "16px", lineHeight: "1.65", color: "#2A3940", margin: "0 0 28px", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  Years of managing an adult child in active substance use, or cycling through treatment programs, or
                  refusing help. The parent has tried everything they know how to try, and they are running out of
                  energy.
                </p>
                <p
                  style={{ color: "#1F3742", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 14px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Sounds like:
                </p>
                <ul style={{ margin: "0 0 28px", paddingLeft: "22px", listStyle: "disc" }}>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “We have done everything we can think of.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “Every conversation turns into the same argument.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “We do not know who we are outside of this.”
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
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
                <h3
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "20px", color: "#1F3742", margin: "0 0 16px", lineHeight: "1.3", fontWeight: "500" }}
                >
                  Spouses rebuilding in early recovery
                </h3>
                <p
                  style={{ fontSize: "16px", lineHeight: "1.65", color: "#2A3940", margin: "0 0 28px", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  The person has just come home from treatment, or is some months into recovery. The marriage survived
                  the active phase, but the work of rebuilding has barely started. The spouse needs structure for what
                  comes next.
                </p>
                <p
                  style={{ color: "#1F3742", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 14px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Sounds like:
                </p>
                <ul style={{ margin: "0 0 28px", paddingLeft: "22px", listStyle: "disc" }}>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “We never really talked about what happened.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “I do not know how to trust again.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “The marriage feels like strangers living together.”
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
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "20px", color: "#1F3742", margin: "0 0 16px", lineHeight: "1.3", fontWeight: "500" }}
                >
                  Adult children of a parent in active use
                </h3>
                <p
                  style={{ fontSize: "16px", lineHeight: "1.65", color: "#2A3940", margin: "0 0 28px", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  The roles have inverted. The adult child is now the responsible one. They are tired, sometimes
                  angry, and often caught between siblings who see the situation differently.
                </p>
                <p
                  style={{ color: "#1F3742", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 14px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Sounds like:
                </p>
                <ul style={{ margin: "0 0 28px", paddingLeft: "22px", listStyle: "disc" }}>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “I am parenting my parent now.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “My siblings refuse to deal with it.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “I never signed up for this.”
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
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "20px", color: "#1F3742", margin: "0 0 16px", lineHeight: "1.3", fontWeight: "500" }}
                >
                  Families in shock after a recent crisis
                </h3>
                <p
                  style={{ fontSize: "16px", lineHeight: "1.65", color: "#2A3940", margin: "0 0 28px", fontFamily: "var(--font-inter),system-ui,sans-serif" }}
                >
                  A recent overdose, hospitalization, treatment admission, or intervention. The family is in shock.
                  They need help processing what just happened and figuring out how to support what comes next without
                  losing themselves.
                </p>
                <p
                  style={{ color: "#1F3742", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 14px", fontWeight: "600", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Sounds like:
                </p>
                <ul style={{ margin: "0 0 28px", paddingLeft: "22px", listStyle: "disc" }}>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “We did not see it coming.”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “What happens after they come home?”
                  </li>
                  <li style={{ fontSize: "15px", lineHeight: "1.55", color: "#2A3940", margin: "0 0 8px" }}>
                    “We need help and we do not know where to start.”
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
                  Founder Chris Howard has worked with Los Angeles families on the family-side work for more than
                  sixteen years. The pattern recognition is built from hundreds of families.
                </p>
              </div>
              <div style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "44px 38px" }}>
                <p
                  style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: "56px", lineHeight: "1.05", color: "#1F3742", margin: "0 0 24px", fontWeight: "600", letterSpacing: "-0.01em" }}
                >
                  Pro
                </p>
                <p
                  style={{ color: "#1F3742", fontSize: "12px", letterSpacing: "1.68px", textTransform: "uppercase", margin: "0 0 18px", fontWeight: "700", fontFamily: "var(--font-inter),system-ui,-apple-system,sans-serif" }}
                >
                  Credentialed practitioner
                </p>
                <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.65", margin: "0" }}>
                  Chris Howard holds CADC-III (Sober College) and CCMI-M (Breining Institute) with a B.A. in
                  Psychology from UCLA. Family support work requires professional training; we deliver it.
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
                  We work with families whose situations require the highest level of privacy. That standard applies
                  to every family, regardless of profile.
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
                We are not built around a thirty-day window. Acute care has a clear place, and we coordinate it when
                needed. But the family work that holds a household together happens outside those short windows.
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
                The family conversations that change how a household functions, the steady honest contact that helps
                a family rebuild trust, the coaching that gets a family unstuck week after week. That kind of work
                cannot be measured in 30-day blocks, which is why we do not try.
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
              We work with families in person across Los Angeles County and the surrounding regions. Common
              service areas include:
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
              For families outside Greater Los Angeles, we provide family support by secure video, with periodic
              in-person sessions when situations allow. See also our pages
              on <a href="/los-angeles/recovery-mentoring/" style={{ color: "#9E1B32" }}>recovery
              mentoring</a>, <a href="/crisis-interventions/" style={{ color: "#9E1B32" }}>crisis
              interventions</a>, and <a href="/signature-support-services/" style={{ color: "#9E1B32" }}>signature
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
                      We will ask about the situation: the family, the person at the center of it, the history, what has
                      been tried, and what each family member is hoping for. We will listen first.
                    </p>
                    <p style={{ color: "#2A3940", fontSize: "16px", lineHeight: "1.7", margin: "0 0 0" }}>
                      By the end of the call, you will have a clear sense of whether family support services are the right
                      next step, what the cadence and structure would look like, and what the alternatives are if our work
                      is not the right fit.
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
                      src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/medium-shot-therapist-discussing-with-family-1-scaled.jpg.webp"
                      alt="A family in a supportive session, representing the first confidential call about family support services in Los Angeles"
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
                      src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/parents-kid-doing-therapy-scaled.jpg.webp"
                      alt="A family in therapy together, representing the human side of family support services in Los Angeles"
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
                      Common Questions About Family Support Services in Los Angeles
                    </h2>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>Is family support the same as family therapy?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        No. Family therapy is clinical work performed by licensed family therapists, focused on trauma,
                        relational patterns, and mental health. Family support services are professional coaching,
                        education, and accountability for the family system, focused on practical week-to-week change. Many
                        families work with both at the same time.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>Do all family members need to be involved?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        No. We work with whatever family configuration is realistic. Some families engage us through one or
                        two designated members who do the bulk of the work. Others bring in the whole family for periodic
                        sessions. The structure is shaped by the situation, not by a fixed program.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>What if my loved one is not in recovery yet?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        Family support services are useful at every stage. We work with families whose loved one is in
                        active substance use, in treatment, in early recovery, in long-term recovery, or somewhere in
                        between. The work changes depending on where the person is, but the family’s need for support is
                        constant.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>How is this different from Al-Anon or Nar-Anon?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        Al-Anon, Nar-Anon, and similar mutual support groups are peer-based, voluntary fellowships with
                        their own programs and steps. They are valuable resources and many of our clients attend them.
                        Family support services are professional, with a credentialed practitioner, and focused on practical
                        coaching rather than a defined program. The two often work well together.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>Do you work with adult children of alcoholics or addicts?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        Yes. Adult children of parents with substance use issues are a significant portion of our family
                        support work. The situation has its own pattern, and we have worked with many adult children
                        navigating the inverted-roles dynamic.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>How long does family support last?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        There is no fixed length. Many families work with us intensively for three to six months after a
                        precipitating event (an intervention, a treatment admission, a relapse), then taper to monthly
                        check-ins, then taper again to occasional contact. The door stays open for years in most cases.
                      </p>
                    </details>
                    <details
                      className="lsi-faq"
                      style={{ background: "#FFFFFF", border: "1px solid #E5E5E5", borderRadius: "10px", padding: "0 24px", margin: "0 0 12px", listStyle: "none" }}
                    >
                      <summary
                        style={{ color: "#1F3742", fontWeight: "600", fontSize: "16px", padding: "20px 0", cursor: "pointer", listStyle: "none", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", fontFamily: "'Playfair Display',Georgia,serif" }}
                      >
                        <span>Can you help a family that has lost someone to addiction?</span>
                        <span
                          style={{ color: "#6B7681", fontSize: "24px", fontWeight: "300", lineHeight: "1", flex: "0 0 20px", textAlign: "center" }}
                        >
                          +
                        </span>
                      </summary>
                      <p style={{ color: "#2A3940", padding: "0 0 20px", margin: "0", lineHeight: "1.6", fontSize: "15px" }}>
                        Yes. Grief alongside the ongoing situation of other family members in recovery or in active use is
                        one of the hardest patterns we work with. We approach it with the care it deserves and coordinate
                        with grief therapists and bereavement professionals where appropriate.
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
              href="/los-angeles/recovery-mentoring/"
              style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontSize: "15px", fontFamily: "var(--font-lora),Georgia,serif", lineHeight: "1.5", display: "block" }}
            >
              Recovery Mentoring in Los Angeles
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
      <div
        className="lp-guide-cta"
        style={{ margin: "32px 0", padding: "24px 28px", background: "#FBFAF7", borderLeft: "4px solid rgb(10,113,135)", borderRadius: "0 12px 12px 0", fontFamily: "var(--font-lora),Georgia,serif" }}
      >
        <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.55", color: "rgb(31,55,66)" }}>
          When you are evaluating treatment options for a loved one in Los Angeles, a structured checklist
          helps. <a href="/free-treatment-center-guide/" style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontWeight: "600" }}>Free
          guide: 7 questions to ask before choosing a treatment center</a>.
        </p>
      </div>
    </main>
  );
}
