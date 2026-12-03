import "@/styles/components/headings.css";
import "@/styles/pages/advisory.css";
import { PillButton } from "@/components/primitives/PillButton";
import { PageHero } from "@/components/sections/PageHero";
import { lato } from "@/lib/fonts";
import { seo } from "@/lib/seo";

export const metadata = seo("/advisory/");

const U = "https://lifestyleinterventions.com/wp-content/uploads/2026/03";

const services = [
  {
    title: "1. Crisis Consultation & Oversight",
    image: `${U}/comforting-colleague-scaled.jpg.webp`,
    body: "Advisory services give families and professionals experienced oversight when a mental health or behavioral situation grows complex. Unlike clinical treatment, advisory work focuses on strategy, coordination, and accountability: assessing the situation, recommending next steps, and managing the moving parts. It is guidance and structure, not therapy or medical care.",
  },
  {
    title: "2. Long-Term Coordination",
    image: `${U}/happy-coworkes-shaking-hands-after-business-presentation-office-scaled.jpg.webp`,
    body: "Ongoing oversight ensuring continuity of care, aligned communication, and sustainable progress.",
  },
  {
    title: "3. Treatment Placement Strategy",
    image: `${U}/discussing-financial-reports-scaled.jpg.webp`,
    body: "Carefully curated treatment recommendations with seamless admissions and transition management for optimal fit.",
  },
];

const framework = [
  {
    title: "Crisis Engagement",
    body: "Stabilization planning, crisis strategy, safe transitions, and recommendations within 72 hours.",
  },
  {
    title: "Ongoing Advisory",
    body: "Long-term oversight, monthly updates, structured accountability, defensible reporting.",
  },
  {
    title: "Comprehensive Oversight",
    body: "Crisis + ongoing advisory plus governance frameworks, annual reviews, and integrated professional coordination.",
  },
];

export default function AdvisoryPage() {
  return (
    <main id="main" className={`site pg-advisory ${lato.variable}`}>
      <PageHero
        className="ad-hero"
        image={`${U}/businessman-showing-changes-report-scaled.jpg.webp`}
        title={
          <>
            Lifestyle Interventions <br />
            Advisory
          </>
        }
      >
        <PillButton href="/contact-us/" size="lg">
          Contact Us Today
        </PillButton>
      </PageHero>

      <section className="ad-services">
        <h2 className="kicker">Lifestyle Interventions Advisory</h2>
        <h2 className="title-xl">Where Care Meets Responsibility.</h2>
        <p className="copy-lg">
          Lifestyle Interventions provides non-clinical advisory and oversight services for families and professionals
          navigating complex mental health and substance use challenges.
        </p>
        <div className="ad-cards">
          {services.map((s) => (
            <article key={s.title} className="ad-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image} alt="" width={2560} height={1707} loading="lazy" />
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
        <PillButton href="/contact-us/" size="lg">
          Contact Us
        </PillButton>
      </section>

      <section className="ad-framework">
        <div className="ad-panel">
          <h2 className="kicker">Framework</h2>
          <h2 className="ad-panel-title">
            Advisory Engagement <br />
            Framework
          </h2>
          {framework.map((f) => (
            <div key={f.title} className="ad-row">
              <h4>{f.title}</h4>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
