import "@/styles/pages/intervention-models-johnson.css";
import { JsonLd } from "@/components/JsonLd";
import { ShortAnswer } from "@/components/sections/ShortAnswer";
import { Gap } from "@/components/primitives/Gap";
import jsonLd from "@/data/jsonld/intervention-models-johnson.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/intervention-models/johnson/");

export default function InterventionModelsJohnsonPage() {
  return (
    <main id="main" className="site pg-intervention-models-johnson">
      <JsonLd data={jsonLd} />
      <div className="site-main" id="content">
        <div className="page-header">
          <h1 className="entry-title">The Johnson Model of Intervention: How It Works</h1>
        </div>
        <div className="page-content">
          <section
            className="lm-hero"
            style={{ background: "linear-gradient(135deg, rgba(31,55,66,0.92) 0%, rgba(10,113,135,0.85) 100%), url('https://lifestyleinterventions.com/wp-content/uploads/2026/06/long-shot-patient-psychologist-scaled.jpg.webp')", backgroundSize: "cover", backgroundPosition: "center", color: "#fff", padding: "96px 24px 110px 24px", textAlign: "center", borderRadius: "0 0 32px 32px", margin: "0", position: "relative", overflow: "hidden" }}
          >
            <div style={{ maxWidth: "820px", margin: "0 auto", position: "relative", zIndex: "2" }}>
              <p
                style={{ fontFamily: "var(--font-open-sans),sans-serif", fontSize: "13px", fontWeight: "600", color: "rgba(232,239,233,0.85)", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 28px 0" }}
              >
                Intervention Models
              </p>
              <h1
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "50px", fontWeight: "600", lineHeight: "1.18", color: "rgb(232,239,233)", margin: "0 0 28px 0", textAlign: "center" }}
              >
                The Johnson Model of Intervention: How It Works
              </h1>
              <p
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "20px", lineHeight: "1.55", color: "rgba(255,255,255,0.92)", margin: "0 0 38px 0", fontStyle: "italic" }}
              >
                The Johnson Model is a direct intervention approach developed by Vernon Johnson in the 1960s. When
                you picture an intervention, you are probably picturing the Johnson Model. The original, most
                familiar approach, explained honestly by Lifestyle Interventions in Los Angeles.
              </p>
              <p>
                <a
                  href="/contact-us/"
                  style={{ display: "inline-block", background: "rgba(232,239,233,0.92)", color: "rgb(31,55,66)", padding: "18px 38px", fontFamily: "var(--font-open-sans),sans-serif", fontSize: "14px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", borderRadius: "999px", textDecoration: "none", transition: "all .2s" }}
                >
                  Request a Confidential Consultation {"\u00a0"}↓
                </a>
              </p>
            </div>
          </section>
          <ShortAnswer
            lead="The Johnson Model is a direct intervention approach, developed by Vernon Johnson in the 1960s, in which a family prepares as a group and presents its concerns to a loved one in a structured meeting."
            purpose="To deliver a clear, prepared expression of concern that encourages a loved one to accept help."
            when="When a family wants a direct, organized conversation and a structured meeting is likely to reach the person."
            process="The approach is a template, not a rigid script, and details vary. In general the family prepares together, agrees on what to say, and holds a structured conversation with a planned next step ready."
          />
          <section
            className="lm-valueprop"
            style={{ background: "#fff", padding: "84px 24px 76px 24px", textAlign: "center", margin: "0" }}
          >
            <div style={{ maxWidth: "880px", margin: "0 auto" }}>
              <p className="u1" style={{ fontFamily: "var(--font-open-sans),sans-serif" }}>Our Approach</p>
              <h2
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "44px", fontWeight: "600", lineHeight: "1.18", color: "rgb(31,42,52)", margin: "0 0 44px 0", textAlign: "center" }}
              >
                A clearer way to think about the Johnson Model
              </h2>
              <p
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "19px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0", textAlign: "left", maxWidth: "780px", marginLeft: "auto", marginRight: "auto" }}
              >
                <span style={{ float: "left", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "88px", lineHeight: "0.85", fontWeight: "600", color: "rgb(168,179,167)", margin: "8px 16px 0 0" }}>D</span>one
                well, the Johnson Model is far more thoughtful than the confrontations dramatized on television. It
                is a structured, family-led conversation that pairs honest reflection with care. This page walks
                through how it works, who it suits, and the honest tradeoffs every family should understand before
                choosing it.
              </p>
            </div>
          </section>
          <section className="lm-pain" style={{ background: "#fff", padding: "72px 24px", margin: "0" }}>
            <div
              style={{ maxWidth: "1180px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}
            >
              <div className="lm-pain-img" style={{ position: "relative" }}>
                <img
                  src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/full-shot-indigenous-friends-hanging-out-scaled.jpg.webp"
                  alt="A small group of friends sitting together, supporting each other through a difficult conversation"
                  style={{ width: "100%", height: "auto", display: "block", borderRadius: "14px", boxShadow: "0 14px 40px rgba(0,0,0,0.12)", objectFit: "cover", aspectRatio: "1/1" }}
                />
              </div>
              <div className="lm-pain-content">
                <p className="u2" style={{ fontFamily: "var(--font-open-sans),sans-serif" }}>You’re not alone</p>
                <h2
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "42px", fontWeight: "600", lineHeight: "1.15", color: "rgb(31,42,52)", margin: "0 0 32px 0", textAlign: "left" }}
                >
                  When you are weighing how to approach an intervention
                </h2>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0 0 18px 0", textAlign: "left" }}
                >
                  <span style={{ float: "left", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "82px", lineHeight: "0.85", fontWeight: "600", color: "rgb(168,179,167)", margin: "6px 14px 0 0" }}>I</span>f
                  you are reading this, you may be sitting with the hardest question a family faces, and looking for a
                  clear way forward. Gentler approaches may not have worked. Time may feel short. And you may not be
                  sure whether your family can hold a unified message under the pressure of a real meeting.
                </p>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0 0 18px 0", textAlign: "left" }}
                >
                  At <a href="/contact-us/" style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontWeight: "600" }}>Lifestyle
                  Interventions</a> in Los Angeles, we talk with families in exactly this position regularly. The good
                  news is that there is a structured way to think about whether the Johnson Model fits your situation,
                  or whether a different approach might serve you better.
                </p>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0", textAlign: "left" }}
                >
                  This page walks through the model in plain language, so the family understands exactly what’s
                  involved before moving forward.
                </p>
              </div>
            </div>
          </section>
          <section
            className="lm-preview"
            style={{ background: "rgb(232,239,233)", padding: "88px 24px 96px 24px", margin: "0", borderRadius: "0" }}
          >
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 56px auto" }}>
                <p className="u3" style={{ fontFamily: "var(--font-open-sans),sans-serif" }}>Inside the Model</p>
                <h2
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "46px", fontWeight: "600", lineHeight: "1.15", color: "rgb(31,42,52)", margin: "0 0 24px 0", textAlign: "center" }}
                >
                  Seven steps of a Johnson Model intervention
                </h2>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.6", color: "rgb(82,92,98)", margin: "0", textAlign: "center" }}
                >
                  In the Johnson Model, the family prepares together before presenting concerns to a loved one in one
                  meeting. A Johnson intervention is carefully planned. The meeting itself is brief, but the
                  preparation behind it is what makes it work. Below is the structure most families follow.
                </p>
              </div>
              <div className="lm-step-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "24px" }}>
                <div
                  className="lm-step-card"
                  style={{ position: "relative", background: "#fff", padding: "36px 30px 32px 30px", borderRadius: "14px", boxShadow: "0 4px 18px rgba(0,0,0,0.04)" }}
                >
                  <span
                    style={{ position: "absolute", top: "24px", right: "28px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "34px", fontWeight: "600", color: "rgba(168,179,167,0.55)", letterSpacing: "1px" }}
                  >
                    01
                  </span>
                  <Gap />
                  <div
                    style={{ width: "54px", height: "54px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", fontFamily: "var(--font-lora),Georgia,serif", fontWeight: "700", fontSize: "24px", textAlign: "center", lineHeight: "54px", marginBottom: "24px" }}
                  >
                    T
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "22px", fontWeight: "600", color: "rgb(31,42,52)", lineHeight: "1.25", margin: "0 0 12px 0" }}
                  >
                    Build the Team
                  </h3>
                  <p
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", lineHeight: "1.6", color: "rgb(82,92,98)", margin: "0" }}
                  >
                    A professional interventionist helps identify trusted family members and close friends who can speak
                    with credibility and care.
                  </p>
                </div>
                <div
                  className="lm-step-card"
                  style={{ position: "relative", background: "#fff", padding: "36px 30px 32px 30px", borderRadius: "14px", boxShadow: "0 4px 18px rgba(0,0,0,0.04)" }}
                >
                  <span
                    style={{ position: "absolute", top: "24px", right: "28px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "34px", fontWeight: "600", color: "rgba(168,179,167,0.55)", letterSpacing: "1px" }}
                  >
                    02
                  </span>
                  <Gap />
                  <div
                    style={{ width: "54px", height: "54px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", fontFamily: "var(--font-lora),Georgia,serif", fontWeight: "700", fontSize: "24px", textAlign: "center", lineHeight: "54px", marginBottom: "24px" }}
                  >
                    P
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "22px", fontWeight: "600", color: "rgb(31,42,52)", lineHeight: "1.25", margin: "0 0 12px 0" }}
                  >
                    Plan and Prepare
                  </h3>
                  <p
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", lineHeight: "1.6", color: "rgb(82,92,98)", margin: "0" }}
                  >
                    The team meets with the interventionist beforehand to learn about addiction, rehearse the meeting,
                    and prepare emotionally.
                  </p>
                </div>
                <div
                  className="lm-step-card"
                  style={{ position: "relative", background: "#fff", padding: "36px 30px 32px 30px", borderRadius: "14px", boxShadow: "0 4px 18px rgba(0,0,0,0.04)" }}
                >
                  <span
                    style={{ position: "absolute", top: "24px", right: "28px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "34px", fontWeight: "600", color: "rgba(168,179,167,0.55)", letterSpacing: "1px" }}
                  >
                    03
                  </span>
                  <Gap />
                  <div
                    style={{ width: "54px", height: "54px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", fontFamily: "var(--font-lora),Georgia,serif", fontWeight: "700", fontSize: "24px", textAlign: "center", lineHeight: "54px", marginBottom: "24px" }}
                  >
                    W
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "22px", fontWeight: "600", color: "rgb(31,42,52)", lineHeight: "1.25", margin: "0 0 12px 0" }}
                  >
                    Write Impact Statements
                  </h3>
                  <p
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", lineHeight: "1.6", color: "rgb(82,92,98)", margin: "0" }}
                  >
                    Each participant prepares a statement describing specific ways the person’s substance use has
                    affected them, framed around concern rather than anger.
                  </p>
                </div>
                <div
                  className="lm-step-card"
                  style={{ position: "relative", background: "#fff", padding: "36px 30px 32px 30px", borderRadius: "14px", boxShadow: "0 4px 18px rgba(0,0,0,0.04)" }}
                >
                  <span
                    style={{ position: "absolute", top: "24px", right: "28px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "34px", fontWeight: "600", color: "rgba(168,179,167,0.55)", letterSpacing: "1px" }}
                  >
                    04
                  </span>
                  <Gap />
                  <div
                    style={{ width: "54px", height: "54px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", fontFamily: "var(--font-lora),Georgia,serif", fontWeight: "700", fontSize: "24px", textAlign: "center", lineHeight: "54px", marginBottom: "24px" }}
                  >
                    A
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "22px", fontWeight: "600", color: "rgb(31,42,52)", lineHeight: "1.25", margin: "0 0 12px 0" }}
                  >
                    Arrange Treatment
                  </h3>
                  <p
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", lineHeight: "1.6", color: "rgb(82,92,98)", margin: "0" }}
                  >
                    Treatment options are secured before the meeting so the person can enter care immediately if they
                    agree.
                  </p>
                </div>
                <div
                  className="lm-step-card"
                  style={{ position: "relative", background: "#fff", padding: "36px 30px 32px 30px", borderRadius: "14px", boxShadow: "0 4px 18px rgba(0,0,0,0.04)" }}
                >
                  <span
                    style={{ position: "absolute", top: "24px", right: "28px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "34px", fontWeight: "600", color: "rgba(168,179,167,0.55)", letterSpacing: "1px" }}
                  >
                    05
                  </span>
                  <Gap />
                  <div
                    style={{ width: "54px", height: "54px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", fontFamily: "var(--font-lora),Georgia,serif", fontWeight: "700", fontSize: "24px", textAlign: "center", lineHeight: "54px", marginBottom: "24px" }}
                  >
                    M
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "22px", fontWeight: "600", color: "rgb(31,42,52)", lineHeight: "1.25", margin: "0 0 12px 0" }}
                  >
                    Hold the Meeting
                  </h3>
                  <p
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", lineHeight: "1.6", color: "rgb(82,92,98)", margin: "0" }}
                  >
                    The team gathers and, guided by the interventionist, shares their statements with the person. The
                    tone stays firm but caring.
                  </p>
                </div>
                <div
                  className="lm-step-card"
                  style={{ position: "relative", background: "#fff", padding: "36px 30px 32px 30px", borderRadius: "14px", boxShadow: "0 4px 18px rgba(0,0,0,0.04)" }}
                >
                  <span
                    style={{ position: "absolute", top: "24px", right: "28px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "34px", fontWeight: "600", color: "rgba(168,179,167,0.55)", letterSpacing: "1px" }}
                  >
                    06
                  </span>
                  <Gap />
                  <div
                    style={{ width: "54px", height: "54px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", fontFamily: "var(--font-lora),Georgia,serif", fontWeight: "700", fontSize: "24px", textAlign: "center", lineHeight: "54px", marginBottom: "24px" }}
                  >
                    C
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "22px", fontWeight: "600", color: "rgb(31,42,52)", lineHeight: "1.25", margin: "0 0 12px 0" }}
                  >
                    Present Consequences
                  </h3>
                  <p
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", lineHeight: "1.6", color: "rgb(82,92,98)", margin: "0" }}
                  >
                    The family clearly states the boundaries if the person declines treatment, then offers the prepared
                    treatment path as the way forward.
                  </p>
                </div>
                <div
                  className="lm-step-card"
                  style={{ position: "relative", background: "#fff", padding: "36px 30px 32px 30px", borderRadius: "14px", boxShadow: "0 4px 18px rgba(0,0,0,0.04)" }}
                >
                  <span
                    style={{ position: "absolute", top: "24px", right: "28px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "34px", fontWeight: "600", color: "rgba(168,179,167,0.55)", letterSpacing: "1px" }}
                  >
                    07
                  </span>
                  <Gap />
                  <div
                    style={{ width: "54px", height: "54px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", fontFamily: "var(--font-lora),Georgia,serif", fontWeight: "700", fontSize: "24px", textAlign: "center", lineHeight: "54px", marginBottom: "24px" }}
                  >
                    F
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "22px", fontWeight: "600", color: "rgb(31,42,52)", lineHeight: "1.25", margin: "0 0 12px 0" }}
                  >
                    Follow Through
                  </h3>
                  <p
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", lineHeight: "1.6", color: "rgb(82,92,98)", margin: "0" }}
                  >
                    If the person agrees, they move into the arranged treatment without delay. The family continues to
                    provide support through recovery.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="lm-qualifier" style={{ background: "#fff", padding: "88px 24px 56px 24px" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 60px auto" }}>
                <p className="u3" style={{ fontFamily: "var(--font-open-sans),sans-serif" }}>Who it’s for</p>
                <h2
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "48px", fontWeight: "600", lineHeight: "1.15", color: "rgb(31,42,52)", margin: "0", textAlign: "center" }}
                >
                  Is this approach right for your situation?
                </h2>
              </div>
              <div className="lm-qual-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "36px" }}>
                <div
                  className="lm-qual-card-fit"
                  style={{ background: "#fff", border: "1.5px solid rgba(168,179,167,0.55)", borderRadius: "18px", padding: "48px 44px 44px 44px" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "32px" }}>
                    <div
                      style={{ width: "54px", height: "54px", borderRadius: "50%", background: "rgb(168,179,167)", color: "#fff", textAlign: "center", lineHeight: "54px", fontSize: "24px", fontWeight: "700", flexShrink: "0" }}
                    >
                      ✓
                    </div>
                    <h3
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "26px", fontWeight: "600", color: "rgb(31,42,52)", margin: "0", lineHeight: "1.2" }}
                    >
                      This may be a good fit if you…
                    </h3>
                  </div>
                  <ul style={{ listStyle: "none", padding: "0", margin: "0" }}>
                    <li
                      style={{ position: "relative", padding: "14px 0 14px 32px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.55", color: "rgb(51,51,51)" }}
                    >
                      <span style={{ position: "absolute", left: "0", top: "14px", color: "rgb(168,179,167)", fontWeight: "700", fontSize: "18px" }}>✓</span>Have
                      tried gentler approaches, and denial has not moved the person.
                    </li>
                    <li
                      style={{ position: "relative", padding: "14px 0 14px 32px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.55", color: "rgb(51,51,51)" }}
                    >
                      <span style={{ position: "absolute", left: "0", top: "14px", color: "rgb(168,179,167)", fontWeight: "700", fontSize: "18px" }}>✓</span>Are
                      facing a situation that calls for a clear, immediate decision point.
                    </li>
                    <li
                      style={{ position: "relative", padding: "14px 0 14px 32px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.55", color: "rgb(51,51,51)" }}
                    >
                      <span style={{ position: "absolute", left: "0", top: "14px", color: "rgb(168,179,167)", fontWeight: "700", fontSize: "18px" }}>✓</span>Can
                      keep the family caring and consistent under pressure.
                    </li>
                    <li
                      style={{ position: "relative", padding: "14px 0 14px 32px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.55", color: "rgb(51,51,51)" }}
                    >
                      <span style={{ position: "absolute", left: "0", top: "14px", color: "rgb(168,179,167)", fontWeight: "700", fontSize: "18px" }}>✓</span>Plan
                      to work with a trained interventionist to lead the planning and the meeting.
                    </li>
                  </ul>
                </div>
                <div
                  className="lm-qual-card-not"
                  style={{ background: "rgba(216,184,176,0.10)", border: "1.5px solid rgba(193,140,131,0.45)", borderRadius: "18px", padding: "48px 44px 44px 44px" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "32px" }}>
                    <div
                      style={{ width: "54px", height: "54px", borderRadius: "50%", background: "rgb(193,140,131)", color: "#fff", textAlign: "center", lineHeight: "54px", fontSize: "26px", fontWeight: "700", flexShrink: "0" }}
                    >
                      !
                    </div>
                    <h3
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "26px", fontWeight: "600", color: "rgb(31,42,52)", margin: "0", lineHeight: "1.2" }}
                    >
                      Not the right step right now if…
                    </h3>
                  </div>
                  <ul style={{ listStyle: "none", padding: "0", margin: "0 0 24px 0" }}>
                    <li
                      style={{ position: "relative", padding: "12px 0 12px 32px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.55", color: "rgb(51,51,51)" }}
                    >
                      <span style={{ position: "absolute", left: "0", top: "12px", color: "rgb(193,140,131)", fontWeight: "700", fontSize: "20px", lineHeight: "1" }}>!</span>Someone
                      is in immediate danger.
                    </li>
                    <li
                      style={{ position: "relative", padding: "12px 0 12px 32px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.55", color: "rgb(51,51,51)" }}
                    >
                      <span style={{ position: "absolute", left: "0", top: "12px", color: "rgb(193,140,131)", fontWeight: "700", fontSize: "20px", lineHeight: "1" }}>!</span>Relationships
                      are fragile and a surprise could cause lasting harm.
                    </li>
                    <li
                      style={{ position: "relative", padding: "12px 0 12px 32px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.55", color: "rgb(51,51,51)" }}
                    >
                      <span style={{ position: "absolute", left: "0", top: "12px", color: "rgb(193,140,131)", fontWeight: "700", fontSize: "20px", lineHeight: "1" }}>!</span>The
                      family is divided and mixed messages would undermine the meeting.
                    </li>
                    <li
                      style={{ position: "relative", padding: "12px 0 12px 32px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.55", color: "rgb(51,51,51)" }}
                    >
                      <span style={{ position: "absolute", left: "0", top: "12px", color: "rgb(193,140,131)", fontWeight: "700", fontSize: "20px", lineHeight: "1" }}>!</span>You
                      prefer a transparent, invitational approach instead.
                    </li>
                  </ul>
                  <div
                    style={{ background: "rgba(216,184,176,0.18)", borderLeft: "4px solid rgb(193,140,131)", padding: "18px 22px", borderRadius: "0 8px 8px 0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", lineHeight: "1.6", color: "rgb(51,51,51)" }}
                  >
                    <strong style={{ color: "rgb(193,140,131)" }}>In a crisis:</strong> Please
                    call <strong style={{ color: "rgb(193,140,131)" }}>911</strong>, or call or
                    text <strong style={{ color: "rgb(193,140,131)" }}>988</strong> (Suicide &amp; Crisis Lifeline) for
                    immediate help. The Johnson Model can wait; safety can’t.
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="lm-capture" style={{ background: "rgb(240,247,235)", padding: "0", margin: "0" }}>
            <div
              className="lm-about-grid"
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0", alignItems: "stretch" }}
            >
              <div
                className="lm-about-content"
                style={{ padding: "72px 80px 72px 80px", display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: "780px", justifySelf: "end" }}
              >
                <p className="u3" style={{ fontFamily: "var(--font-open-sans),sans-serif" }}>Why us</p>
                <h2
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "46px", fontWeight: "600", lineHeight: "1.15", color: "rgb(31,42,52)", margin: "0 0 30px 0", textAlign: "left" }}
                >
                  About Lifestyle Interventions
                </h2>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0 0 18px 0", textAlign: "left" }}
                >
                  Lifestyle Interventions is a Los Angeles-based team that supports families navigating mental health
                  and substance use crises. Family involvement is at the center of how we work, because the family is
                  often the leverage that makes an intervention move.
                </p>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0 0 18px 0", textAlign: "left" }}
                >
                  Our services include <a href="/crisis-interventions/" style={{ color: "rgb(31,42,52)", textDecoration: "underline", fontWeight: "700" }}>Crisis
                  Interventions</a>, <a href="/family-support-services/" style={{ color: "rgb(31,42,52)", textDecoration: "underline", fontWeight: "700" }}>Family
                  Support Services</a>, and <a href="/signature-support-services/" style={{ color: "rgb(31,42,52)", textDecoration: "underline", fontWeight: "700" }}>Mentoring
                  &amp; Recovery Support</a>. Founded by Chris Howard, our team helps families understand their
                  options and decide on a next step together.
                </p>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.6", color: "rgb(125,147,133)", margin: "18px 0 0 0", fontStyle: "italic", textAlign: "left" }}
                >
                  We created this page because families deserve to make this decision with clarity, on their own
                  timing.
                </p>
                <div className="lm-about-cta" style={{ marginTop: "24px" }}>
                  <p
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "20px", fontWeight: "600", color: "rgb(31,42,52)", margin: "0 0 10px 0", textAlign: "left" }}
                  >
                    Talk through your situation
                  </p>
                  <p
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.55", color: "rgb(82,92,98)", margin: "0 0 22px 0", textAlign: "left" }}
                  >
                    Every family is different. A short, confidential consultation will help you decide whether the
                    Johnson Model fits, or whether another approach might serve you better.
                  </p>
                  <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                    <a
                      href="/contact-us/"
                      style={{ display: "inline-block", background: "rgb(10,113,135)", color: "#fff", padding: "14px 26px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", fontWeight: "600", borderRadius: "8px", textDecoration: "none" }}
                    >
                      Request a Consultation
                    </a>
                    <br />
                    <a
                      href="tel:8668260985"
                      style={{ display: "inline-block", background: "transparent", color: "rgb(10,113,135)", padding: "14px 26px", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", fontWeight: "600", border: "2px solid rgb(10,113,135)", borderRadius: "8px", textDecoration: "none" }}
                    >
                      Call 866-826-0985
                    </a>
                  </div>
                </div>
              </div>
              <div className="lm-about-image" style={{ position: "relative", minHeight: "540px" }}>
                <img
                  src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/mother-daughter-holding-hands-therapy-session-scaled.jpg.webp"
                  alt="A mother and adult daughter holding hands during a family therapy session"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", position: "absolute", inset: "0" }}
                />
              </div>
            </div>
          </section>
          <section className="lm-faq" style={{ background: "#fff", padding: "88px 0 56px 0", margin: "0" }}>
            <div
              className="lm-faq-grid"
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "start", maxWidth: "none" }}
            >
              <div className="lm-faq-image" style={{ position: "relative" }}>
                <img
                  src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/man-patient-talking-psychologist-sofa-mental-health-depression-anxiety-counselling-t-scaled.jpg.webp"
                  alt="A man speaking with a psychologist on a sofa in a quiet counselling room"
                  style={{ width: "100%", height: "auto", display: "block", borderRadius: "0 18px 18px 0", objectFit: "cover", aspectRatio: "1/1.05" }}
                />
              </div>
              <div className="lm-faq-content" style={{ paddingRight: "80px" }}>
                <p className="u2" style={{ fontFamily: "var(--font-open-sans),sans-serif" }}>Common Questions</p>
                <h2
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "42px", fontWeight: "600", lineHeight: "1.15", color: "rgb(31,42,52)", margin: "0 0 36px 0", textAlign: "left" }}
                >
                  Frequently asked questions
                </h2>
                <div className="lm-faq-accordion">
                  <details
                    className="lm-faq-item"
                    open
                    style={{ background: "#fff", border: "1px solid rgba(168,179,167,0.35)", borderRadius: "12px", marginBottom: "14px", overflow: "hidden", borderTop: "2px solid rgb(10,113,135)" }}
                  >
                    <summary
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", fontWeight: "600", color: "rgb(31,42,52)", padding: "22px 64px 22px 26px", cursor: "pointer", listStyle: "none", position: "relative", display: "block" }}
                    >
                      What is the Johnson Model of intervention?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>−</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      The Johnson Model is a direct, structured intervention in which family and close friends, guided by
                      a professional interventionist, confront a loved one about their substance use and present an
                      immediate path into treatment.
                    </p>
                  </details>
                  <details
                    className="lm-faq-item"
                    style={{ background: "#fff", border: "1px solid rgba(168,179,167,0.35)", borderRadius: "12px", marginBottom: "14px", overflow: "hidden" }}
                  >
                    <summary
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", fontWeight: "600", color: "rgb(31,42,52)", padding: "22px 64px 22px 26px", cursor: "pointer", listStyle: "none", position: "relative", display: "block" }}
                    >
                      Who created the Johnson Model?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>+</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      Dr. Vernon Johnson, an Episcopal priest, developed the model in the 1960s and described it in his
                      1973 book “I’ll Quit Tomorrow.” He is often referred to as the father of intervention.
                    </p>
                  </details>
                  <details
                    className="lm-faq-item"
                    style={{ background: "#fff", border: "1px solid rgba(168,179,167,0.35)", borderRadius: "12px", marginBottom: "14px", overflow: "hidden" }}
                  >
                    <summary
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", fontWeight: "600", color: "rgb(31,42,52)", padding: "22px 64px 22px 26px", cursor: "pointer", listStyle: "none", position: "relative", display: "block" }}
                    >
                      Is a Johnson intervention a surprise?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>+</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      Usually, yes. The meeting is typically planned in advance without the person’s prior knowledge. The
                      element of surprise is meant to break through denial, though it is one reason some families prefer
                      invitational models.
                    </p>
                  </details>
                  <details
                    className="lm-faq-item"
                    style={{ background: "#fff", border: "1px solid rgba(168,179,167,0.35)", borderRadius: "12px", marginBottom: "14px", overflow: "hidden" }}
                  >
                    <summary
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", fontWeight: "600", color: "rgb(31,42,52)", padding: "22px 64px 22px 26px", cursor: "pointer", listStyle: "none", position: "relative", display: "block" }}
                    >
                      Is the Johnson Model confrontational?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>+</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      The Johnson Model emphasizes a unified, caring, and prepared approach rather than confrontation for
                      its own sake. It is direct and confrontational, but Johnson designed it to be led by care rather
                      than blame. Family members express concern and describe specific impacts, not anger or accusations.
                    </p>
                  </details>
                  <details
                    className="lm-faq-item"
                    style={{ background: "#fff", border: "1px solid rgba(168,179,167,0.35)", borderRadius: "12px", marginBottom: "14px", overflow: "hidden" }}
                  >
                    <summary
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", fontWeight: "600", color: "rgb(31,42,52)", padding: "22px 64px 22px 26px", cursor: "pointer", listStyle: "none", position: "relative", display: "block" }}
                    >
                      What happens if the person refuses treatment?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>+</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      The family states the consequences they prepared in advance, such as changes to support or contact.
                      The goal is to make the path into treatment the clear, immediate next step.
                    </p>
                  </details>
                  <details
                    className="lm-faq-item"
                    style={{ background: "#fff", border: "1px solid rgba(168,179,167,0.35)", borderRadius: "12px", marginBottom: "14px", overflow: "hidden" }}
                  >
                    <summary
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", fontWeight: "600", color: "rgb(31,42,52)", padding: "22px 64px 22px 26px", cursor: "pointer", listStyle: "none", position: "relative", display: "block" }}
                    >
                      How is the Johnson Model different from the Invitational
                      Model?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>+</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      The Johnson Model is one of several recognized approaches to intervention used today. The Johnson
                      Model is a single, planned intervention, often a surprise. The Invitational Model includes the
                      person from the start, is transparent, and avoids the element of surprise.
                    </p>
                  </details>
                  <details
                    className="lm-faq-item"
                    style={{ background: "#fff", border: "1px solid rgba(168,179,167,0.35)", borderRadius: "12px", marginBottom: "14px", overflow: "hidden" }}
                  >
                    <summary
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", fontWeight: "600", color: "rgb(31,42,52)", padding: "22px 64px 22px 26px", cursor: "pointer", listStyle: "none", position: "relative", display: "block" }}
                    >
                      Do we need a professional interventionist?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>+</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      A trained interventionist is strongly recommended. They guide the planning, prepare the family, lead
                      the meeting, and help manage the emotions that arise.
                    </p>
                  </details>
                  <details
                    className="lm-faq-item"
                    style={{ background: "#fff", border: "1px solid rgba(168,179,167,0.35)", borderRadius: "12px", marginBottom: "14px", overflow: "hidden" }}
                  >
                    <summary
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", fontWeight: "600", color: "rgb(31,42,52)", padding: "22px 64px 22px 26px", cursor: "pointer", listStyle: "none", position: "relative", display: "block" }}
                    >
                      How do we get started in Los Angeles?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>+</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      Call 866-826-0985 or submit a request through our contact page. We will discuss your situation and
                      help you understand which approach may fit.
                    </p>
                  </details>
                </div>
              </div>
            </div>
          </section>
          <Gap />
        </div>
      </div>
    </main>
  );
}
