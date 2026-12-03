import "@/styles/pages/intervention-models.css";
import { JsonLd } from "@/components/JsonLd";
import { Gap } from "@/components/primitives/Gap";
import jsonLd from "@/data/jsonld/intervention-models.json";
import { seo } from "@/lib/seo";

export const metadata = seo("/intervention-models/");

export default function InterventionModelsPage() {
  return (
    <main id="main" className="site pg-intervention-models">
      <JsonLd data={jsonLd} />
      <div className="site-main" id="content">
        <div className="page-header">
          <h1 className="entry-title">Intervention Models: A Guide to How Family Interventions Work</h1>
        </div>
        <div className="page-content">
          <section
            className="lm-hero"
            style={{ background: "linear-gradient(135deg, rgba(31,55,66,0.92) 0%, rgba(10,113,135,0.85) 100%), url('https://lifestyleinterventions.com/wp-content/uploads/2026/06/long-shot-patient-psychologist-scaled.jpg.webp')", backgroundSize: "cover", backgroundPosition: "center", color: "#fff", padding: "96px 24px 110px 24px", textAlign: "center", borderRadius: "0 0 32px 32px", margin: "0", position: "relative", overflow: "hidden" }}
          >
            <div style={{ maxWidth: "880px", margin: "0 auto", position: "relative", zIndex: "2" }}>
              <p
                style={{ fontFamily: "var(--font-open-sans),sans-serif", fontSize: "13px", fontWeight: "600", color: "rgba(232,239,233,0.85)", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 28px 0" }}
              >
                Pillar Guide
              </p>
              <h1
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "48px", fontWeight: "600", lineHeight: "1.18", color: "rgb(232,239,233)", margin: "0 0 28px 0", textAlign: "center" }}
              >
                Intervention Models: A Guide to How Family Interventions Work
              </h1>
              <p
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "20px", lineHeight: "1.55", color: "rgba(255,255,255,0.92)", margin: "0 0 38px 0", fontStyle: "italic" }}
              >
                If you are thinking about an intervention for someone you love, you have probably realized there is
                more than one way to do it. Lifestyle Interventions in Los Angeles explains the three main models
                and how to decide which one fits your family.
              </p>
              <p>
                <a
                  href="/contact-us/"
                  style={{ display: "inline-block", background: "rgba(232,239,233,0.92)", color: "rgb(31,55,66)", padding: "18px 38px", fontFamily: "var(--font-open-sans),sans-serif", fontSize: "14px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", borderRadius: "999px", textDecoration: "none" }}
                >
                  Request a Confidential Consultation {"\u00a0"}↓
                </a>
              </p>
            </div>
          </section>
          <section
            className="lm-valueprop"
            style={{ background: "#fff", padding: "84px 24px 76px 24px", textAlign: "center", margin: "0" }}
          >
            <div style={{ maxWidth: "880px", margin: "0 auto" }}>
              <p className="u1" style={{ fontFamily: "var(--font-open-sans),sans-serif" }}>Intervention Models</p>
              <h2
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "44px", fontWeight: "600", lineHeight: "1.18", color: "rgb(31,42,52)", margin: "0 0 44px 0", textAlign: "center" }}
              >
                What Are Intervention Models?
              </h2>
              <p
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "19px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0", textAlign: "left", maxWidth: "780px", marginLeft: "auto", marginRight: "auto" }}
              >
                <span style={{ float: "left", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "88px", lineHeight: "0.85", fontWeight: "600", color: "rgb(168,179,167)", margin: "8px 16px 0 0" }}>A</span>n
                intervention model is a structured method that helps a family guide a loved one toward treatment.
                Different models vary in how direct or invitational they are, whether the person knows in advance,
                and how the family takes part. The right model depends on the situation, the relationships, and the
                urgency. There is no single “best” model for everyone, and a trained interventionist can help you
                match the method to your family’s needs.
              </p>
            </div>
          </section>
          <section className="lm-pain" style={{ background: "#fff", padding: "72px 24px", margin: "0" }}>
            <div
              style={{ maxWidth: "1180px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "center" }}
            >
              <div className="lm-pain-img" style={{ position: "relative" }}>
                <img
                  src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/psychologist-having-session-with-her-patient-office-scaled.jpg.webp"
                  alt="A psychologist having a session with a patient in a quiet office"
                  style={{ width: "100%", height: "auto", display: "block", borderRadius: "14px", boxShadow: "0 14px 40px rgba(0,0,0,0.12)", objectFit: "cover", aspectRatio: "1/1" }}
                />
              </div>
              <div className="lm-pain-content">
                <p className="u2" style={{ fontFamily: "var(--font-open-sans),sans-serif" }}>Why It Matters</p>
                <h2
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "42px", fontWeight: "600", lineHeight: "1.15", color: "rgb(31,42,52)", margin: "0 0 32px 0", textAlign: "left" }}
                >
                  Why the right model matters
                </h2>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0 0 18px 0", textAlign: "left" }}
                >
                  <span style={{ float: "left", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "82px", lineHeight: "0.85", fontWeight: "600", color: "rgb(168,179,167)", margin: "6px 14px 0 0" }}>T</span>he
                  goal of any intervention is the same: to help a loved one accept treatment. How you get there shapes
                  both the outcome and the relationship afterward.
                </p>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0 0 18px 0", textAlign: "left" }}
                >
                  A confrontational approach can break through strong denial quickly, but it can also feel harsh and
                  put trust at risk. An invitational approach is gentler and often easier for families to carry out,
                  but it usually takes more time. Choosing well means weighing speed, denial, and the strength of your
                  relationships.
                </p>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0", textAlign: "left" }}
                >
                  A <a href="/contact-us/" style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontWeight: "600" }}>trained
                  interventionist</a> helps families choose and carry out the model that fits their situation.
                </p>
              </div>
            </div>
          </section>
          <section
            className="lm-preview"
            style={{ background: "rgb(232,239,233)", padding: "88px 24px 96px 24px", margin: "0" }}
          >
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ textAlign: "center", maxWidth: "820px", margin: "0 auto 56px auto" }}>
                <p className="u3" style={{ fontFamily: "var(--font-open-sans),sans-serif" }}>The Models</p>
                <h2
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "46px", fontWeight: "600", lineHeight: "1.15", color: "rgb(31,42,52)", margin: "0 0 24px 0", textAlign: "center" }}
                >
                  The main intervention models
                </h2>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.6", color: "rgb(82,92,98)", margin: "0", textAlign: "center" }}
                >
                  Below are the two primary intervention models. They differ mainly in tone, structure, and whether
                  the person knows in advance.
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
                    J
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "22px", fontWeight: "600", color: "rgb(31,42,52)", lineHeight: "1.25", margin: "0 0 12px 0" }}
                  >
                    The Johnson Model
                  </h3>
                  <p
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", lineHeight: "1.6", color: "rgb(82,92,98)", margin: "0 0 16px 0" }}
                  >
                    The original and most familiar approach, developed by Dr. Vernon Johnson in the 1960s. A direct,
                    planned confrontation usually held without the person’s prior knowledge. Effective when denial is
                    strong and time is short.
                  </p>
                  <p>
                    <a
                      href="/intervention-models/johnson/"
                      style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "14px", fontWeight: "600" }}
                    >
                      Read the Johnson Model guide →
                    </a>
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
                    I
                  </div>
                  <h3
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "22px", fontWeight: "600", color: "rgb(31,42,52)", lineHeight: "1.25", margin: "0 0 12px 0" }}
                  >
                    Invitational Intervention
                  </h3>
                  <p
                    style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", lineHeight: "1.6", color: "rgb(82,92,98)", margin: "0 0 16px 0" }}
                  >
                    The broad, non-confrontational approach. The person is invited into the conversation from the very
                    beginning, and the process leans on honesty, care, and the family’s existing relationships.
                  </p>
                  <p>
                    <a
                      href="/intervention-models/invitational/"
                      style={{ color: "rgb(10,113,135)", textDecoration: "underline", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "14px", fontWeight: "600" }}
                    >
                      Read the Invitational guide →
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="lm-qualifier" style={{ background: "#fff", padding: "88px 24px 56px 24px" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
              <div style={{ textAlign: "center", maxWidth: "820px", margin: "0 auto 48px auto" }}>
                <p className="u3" style={{ fontFamily: "var(--font-open-sans),sans-serif" }}>At a Glance</p>
                <h2
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "44px", fontWeight: "600", lineHeight: "1.15", color: "rgb(31,42,52)", margin: "0 0 18px 0", textAlign: "center" }}
                >
                  Intervention models at a glance
                </h2>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.6", color: "rgb(82,92,98)", margin: "0", textAlign: "center" }}
                >
                  This table compares the main intervention models on the factors families ask about most. It focuses
                  on approach and structure, not success rates, because published outcome figures come from different
                  studies and are not directly comparable.
                </p>
              </div>
              <div style={{ overflowX: "auto" }}>
                <table
                  style={{ width: "100%", maxWidth: "1080px", margin: "0 auto", borderCollapse: "separate", borderSpacing: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "15px", background: "#fff", borderRadius: "14px", overflow: "hidden", boxShadow: "0 4px 18px rgba(0,0,0,0.05)" }}
                >
                  <thead>
                    <tr style={{ background: "rgb(31,55,66)", color: "#fff" }}>
                      <th style={{ padding: "18px 20px", textAlign: "left", fontWeight: "600", fontFamily: "var(--font-lora),Georgia,serif" }}>
                        Model
                      </th>
                      <th style={{ padding: "18px 20px", textAlign: "left", fontWeight: "600", fontFamily: "var(--font-lora),Georgia,serif" }}>
                        Approach
                      </th>
                      <th style={{ padding: "18px 20px", textAlign: "left", fontWeight: "600", fontFamily: "var(--font-lora),Georgia,serif" }}>
                        Person’s awareness
                      </th>
                      <th style={{ padding: "18px 20px", textAlign: "left", fontWeight: "600", fontFamily: "var(--font-lora),Georgia,serif" }}>
                        Structure
                      </th>
                      <th style={{ padding: "18px 20px", textAlign: "left", fontWeight: "600", fontFamily: "var(--font-lora),Georgia,serif" }}>
                        Often best for
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ background: "rgb(248,251,251)" }}>
                      <td
                        style={{ padding: "16px 20px", borderBottom: "1px solid rgb(223,234,227)", fontWeight: "600", color: "rgb(10,113,135)" }}
                      >
                        Johnson
                      </td>
                      <td style={{ padding: "16px 20px", borderBottom: "1px solid rgb(223,234,227)" }}>
                        Direct, confrontational
                      </td>
                      <td style={{ padding: "16px 20px", borderBottom: "1px solid rgb(223,234,227)" }}>
                        Usually a surprise
                      </td>
                      <td style={{ padding: "16px 20px", borderBottom: "1px solid rgb(223,234,227)" }}>
                        Single planned meeting
                      </td>
                      <td style={{ padding: "16px 20px", borderBottom: "1px solid rgb(223,234,227)" }}>
                        Strong denial, urgent cases
                      </td>
                    </tr>
                    <tr>
                      <td style={{ padding: "16px 20px", fontWeight: "600", color: "rgb(10,113,135)" }}>
                        Invitational
                      </td>
                      <td style={{ padding: "16px 20px" }}>Non-confrontational</td>
                      <td style={{ padding: "16px 20px" }}>Invited from the start</td>
                      <td style={{ padding: "16px 20px" }}>Flexible, relationship-based</td>
                      <td style={{ padding: "16px 20px" }}>Families who want to avoid a confrontation</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
          <section className="lm-choosing" style={{ background: "#FBFAF7", padding: "80px 24px", margin: "0" }}>
            <div style={{ maxWidth: "880px", margin: "0 auto" }}>
              <p className="u3" style={{ fontFamily: "var(--font-open-sans),sans-serif", textAlign: "center" }}>
                Choosing
              </p>
              <h2
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "42px", fontWeight: "600", lineHeight: "1.18", color: "rgb(31,42,52)", margin: "0 0 28px 0", textAlign: "center" }}
              >
                How to choose the right intervention model
              </h2>
              <p
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0 0 18px 0", textAlign: "left" }}
              >
                A few questions help narrow the choice. How strong is the person’s denial? How urgent is the
                situation? Are relationships stable enough to handle a direct confrontation? Or would an
                invitational approach protect trust while still moving toward treatment?
              </p>
              <p
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0", textAlign: "left" }}
              >
                There is no formula, and no model can guarantee a result. What helps most is talking with a
                professional who can hear your specific situation and recommend an approach, or a blend of
                approaches, that fits. Many interventionists draw on more than one model.
              </p>
            </div>
          </section>
          <section
            className="lm-leadmag"
            style={{ background: "rgb(31,55,66)", padding: "64px 24px", margin: "0", color: "#fff", textAlign: "center" }}
          >
            <div style={{ maxWidth: "780px", margin: "0 auto" }}>
              <p
                style={{ fontFamily: "var(--font-open-sans),sans-serif", fontSize: "12px", fontWeight: "600", color: "rgba(232,239,233,0.7)", letterSpacing: "3px", textTransform: "uppercase", margin: "0 0 18px 0" }}
              >
                Before placement
              </p>
              <h2
                className="u4"
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "34px", fontWeight: "600", lineHeight: "1.2", margin: "0 0 18px 0", textAlign: "center" }}
              >
                Ask the right questions about treatment, too
              </h2>
              <p
                style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.55", color: "rgba(255,255,255,0.88)", margin: "0 0 28px 0" }}
              >
                Picking an intervention model is only part of the journey. The treatment center your loved one
                enters matters just as much. Our free family guide helps you evaluate options with confidence.
              </p>
              <p>
                <a
                  href="/free-treatment-center-guide/"
                  style={{ display: "inline-block", background: "rgba(232,239,233,0.92)", color: "rgb(31,55,66)", padding: "16px 32px", fontFamily: "var(--font-open-sans),sans-serif", fontSize: "13px", fontWeight: "700", letterSpacing: "2px", textTransform: "uppercase", borderRadius: "999px", textDecoration: "none" }}
                >
                  Get the Free Guide {"\u00a0"}↓
                </a>
              </p>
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
                  Planning an intervention in Los Angeles?
                </h2>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0 0 18px 0", textAlign: "left" }}
                >
                  Choosing whether and how to stage an intervention is a difficult decision, and you do not have to
                  make it alone. At Lifestyle Interventions in Los Angeles, our team helps families understand these
                  models and plan a responsible path forward.
                </p>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", lineHeight: "1.7", color: "rgb(51,51,51)", margin: "0 0 18px 0", textAlign: "left" }}
                >
                  Our services include <a href="/crisis-interventions/" style={{ color: "rgb(31,42,52)", textDecoration: "underline", fontWeight: "700" }}>Crisis
                  Interventions</a> and <a href="/family-support-services/" style={{ color: "rgb(31,42,52)", textDecoration: "underline", fontWeight: "700" }}>Family
                  Support Services</a>. We can talk through your situation, explain how each model works, and help you
                  decide on a safe next step.
                </p>
                <p
                  style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "17px", lineHeight: "1.6", color: "rgb(125,147,133)", margin: "18px 0 0 0", fontStyle: "italic", textAlign: "left" }}
                >
                  We created this guide because families deserve to make this decision with clarity, not pressure.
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
                    A short, confidential consultation will help you understand which model fits your family.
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
                  src="https://lifestyleinterventions.com/wp-content/uploads/2026/06/people-having-debate-while-looking-computer-2-scaled.jpg.webp"
                  alt="People having a thoughtful discussion together while planning an intervention"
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
                      What are the main intervention models?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>−</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      The two main approaches are the Johnson Model and the Invitational Model. The Johnson Model is a
                      direct, confrontational intervention, usually held without the person’s prior knowledge. The
                      Invitational Model is a non-confrontational approach that includes the person from the start, with
                      no surprise.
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
                      The Johnson Model is a single, planned confrontation, usually held without the person’s prior
                      knowledge. The Invitational Model includes the person from the start, is transparent, and avoids the
                      element of surprise. They differ mainly in tone, pace, and whether the person is involved from the
                      beginning.
                    </p>
                  </details>
                  <details
                    className="lm-faq-item"
                    style={{ background: "#fff", border: "1px solid rgba(168,179,167,0.35)", borderRadius: "12px", marginBottom: "14px", overflow: "hidden" }}
                  >
                    <summary
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", fontWeight: "600", color: "rgb(31,42,52)", padding: "22px 64px 22px 26px", cursor: "pointer", listStyle: "none", position: "relative", display: "block" }}
                    >
                      Is a confrontational intervention a good idea?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>+</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      A confrontational approach can help when denial is strong and time is short. Research also shows
                      many families find it hard to follow through, which is why invitational models were developed. A
                      professional can help you weigh the tradeoffs.
                    </p>
                  </details>
                  <details
                    className="lm-faq-item"
                    style={{ background: "#fff", border: "1px solid rgba(168,179,167,0.35)", borderRadius: "12px", marginBottom: "14px", overflow: "hidden" }}
                  >
                    <summary
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", fontWeight: "600", color: "rgb(31,42,52)", padding: "22px 64px 22px 26px", cursor: "pointer", listStyle: "none", position: "relative", display: "block" }}
                    >
                      Do I need a professional interventionist?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>+</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      A trained interventionist is strongly recommended for any model. They help you choose an approach,
                      prepare the family, guide the process, and manage the emotions involved, which improves both safety
                      and the chance of a good outcome.
                    </p>
                  </details>
                  <details
                    className="lm-faq-item"
                    style={{ background: "#fff", border: "1px solid rgba(168,179,167,0.35)", borderRadius: "12px", marginBottom: "14px", overflow: "hidden" }}
                  >
                    <summary
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", fontWeight: "600", color: "rgb(31,42,52)", padding: "22px 64px 22px 26px", cursor: "pointer", listStyle: "none", position: "relative", display: "block" }}
                    >
                      Can intervention models be combined?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>+</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      Yes. Many interventionists blend elements of different models to fit a family’s situation. For
                      example, an invitational approach may be paired with the clear, prepared structure of a
                      Johnson-style meeting if needed.
                    </p>
                  </details>
                  <details
                    className="lm-faq-item"
                    style={{ background: "#fff", border: "1px solid rgba(168,179,167,0.35)", borderRadius: "12px", marginBottom: "14px", overflow: "hidden" }}
                  >
                    <summary
                      style={{ fontFamily: "var(--font-lora),Georgia,serif", fontSize: "18px", fontWeight: "600", color: "rgb(31,42,52)", padding: "22px 64px 22px 26px", cursor: "pointer", listStyle: "none", position: "relative", display: "block" }}
                    >
                      What happens after a loved one agrees to treatment?<span className="lm-faq-icon" style={{ position: "absolute", right: "22px", top: "50%", transform: "translateY(-50%)", width: "30px", height: "30px", borderRadius: "50%", background: "rgb(232,239,233)", color: "rgb(168,179,167)", textAlign: "center", lineHeight: "30px", fontSize: "18px", fontWeight: "700", fontFamily: "var(--font-open-sans),sans-serif" }}>+</span>
                    </summary>
                    <p
                      style={{ padding: "0 26px 24px 26px", margin: "0", fontFamily: "var(--font-lora),Georgia,serif", fontSize: "16px", lineHeight: "1.65", color: "rgb(82,92,98)" }}
                    >
                      The next step is entering an appropriate treatment program, followed by ongoing recovery support.
                      Choosing the right treatment center is an important decision, and our free family guide can help you
                      evaluate options.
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
                      help you understand which approach may fit your family.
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
