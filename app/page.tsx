import "@/styles/components/headings.css";
import "@/styles/pages/home.css";
import { JsonLd } from "@/components/JsonLd";
import { PillButton } from "@/components/primitives/PillButton";
import { FeaturedIn } from "@/components/sections/FeaturedIn";
import { VideoCards } from "@/components/sections/VideoCards";
import jsonLd from "@/data/jsonld/home.json";
import { site } from "@/data/site";
import { lato } from "@/lib/fonts";
import { seo } from "@/lib/seo";

export const metadata = seo("/");

const U = "https://lifestyleinterventions.com/wp-content/uploads/2025/12";

// The live "Explore More" buttons go nowhere (href="#"). Here they open the matching page.
const services = [
  {
    title: "Crisis Interventions",
    body: "Immediate, professional response to stabilize crises and secure safe transitions.",
    image: `${U}/f662995f04ec24f829deeb6918a87da7d48f4816-1024x576.jpg.webp`,
    href: "/crisis-interventions/",
  },
  {
    title: "Wellness Programs",
    body: "Individualized, long-term programs designed to match clients with the right providers and support for sustainable progress.",
    image: `${U}/8c00109a785e55c073bfa2799a02137db004fb95-1024x682.jpg.webp`,
    href: "/tailored-wellness-program/",
  },
  {
    title: "Ongoing Monitoring",
    body: "Long-term accountability with progress tracking, transparent reporting, and discreet communication.",
    image: `${U}/e6460fcd835fd48591d67fde02d41bd759df33e8-1024x684.jpg.webp`,
    href: "/signature-support-services/",
  },
];

const videos = [
  { id: "Mk8qug0au0Q", title: "From Adversity to an Ethos of Resilience", channel: "Against All Odds Podcast · 1:30:20" },
  { id: "gDr6ItIKPnM", title: "The Amazing Chris Howard, He Saved Our Son's Life", channel: "Chef Jeffrey Saad · 41:33" },
  { id: "DnsnMNPts68", title: "Ep 5: Chris Howard", channel: "Recovery Refined · 1:11:58" },
];

/* eslint-disable @next/next/no-img-element */
export default function HomePage() {
  return (
    <main id="main" className={`site pg-home ${lato.variable}`}>
      <JsonLd data={jsonLd} />

      <section className="hm-hero">
        <div className="hm-hero-inner">
          <div className="hm-pill-row">
            <span className="hm-pill">
              <span>Lifestyle</span> Interventions
            </span>
          </div>
          <h1>
            Discreet Support
            <br /> for Complex Challenges.
          </h1>
          <p>
            Lifestyle Interventions provides crisis intervention services for families in Los Angeles facing addiction
            or a mental health emergency. I plan and lead structured interventions using the Johnson and Invitational
            models, help families understand their options, and coordinate treatment placement when someone agrees to
            get help.
          </p>
          <PillButton href={site.primaryCta.href} size="lg">
            {site.primaryCta.label}
          </PillButton>
        </div>
      </section>

      <FeaturedIn />

      <section className="hm-services">
        <div className="hm-intro">
          <h2 className="kicker">Stability Through Structure.</h2>
          <h2 className="title-xl">Signature Services</h2>
          <p className="copy-lg">
            Crisis intervention, wellness programs, and ongoing monitoring designed to bring order, accountability, and
            progress to complex situations.
          </p>
        </div>
        {services.map((s) => (
          <article key={s.title} className="hm-card">
            <img src={s.image} alt={s.title} loading="lazy" />
            <h2>{s.title}</h2>
            <p>{s.body}</p>
            <PillButton href={s.href} tone="sage" size="sm">
              Explore More
            </PillButton>
          </article>
        ))}
      </section>

      <section className="hm-advisory">
        <div className="hm-advisory-intro">
          <h2 className="kicker">Where Care Meets Responsibility</h2>
          <h2 className="title-xl">Advisory</h2>
          <p className="copy-lg hm-wide-only">
            We provide structure, accountability, and strategic direction when situations require experienced
            leadership and objective oversight.
          </p>
        </div>

        <div className="hm-adv-text hm-adv-services">
          <h2 className="hm-dot">Advisory Services</h2>
          <ul>
            <li>
              <b>1. Treatment Placement</b>
            </li>
            <li>
              <b>2. Crisis Consultation &amp; Oversight</b>
            </li>
            <li>
              <b>3. Long-Term Care Coordination</b>
            </li>
          </ul>
        </div>
        <div className="hm-adv-img hm-adv-img-1">
          <img src={`${U}/Advisory-Services-.png`} alt="Advisory Services" width={619} height={427} loading="lazy" />
        </div>

        <div className="hm-adv-img hm-adv-img-2">
          <img
            src={`${U}/Advisory-Engagement-Framework-.png`}
            alt="Advisory Engagement Framework"
            width={619}
            height={426}
            loading="lazy"
          />
        </div>
        <div className="hm-adv-text hm-adv-framework">
          <h2 className="hm-dot">Advisory Engagement Framework</h2>
          <ul>
            <li>
              <b>1. Crisis Engagement </b>– Stabilization planning, crisis strategy, safe transitions, and
              recommendations within 72 hours.
            </li>
            <li>
              <b>2. Ongoing Advisory </b>– Long-term oversight, monthly updates, structured accountability, defensible
              reporting.
            </li>
            <li>
              <b>3. Comprehensive Oversight </b>– Crisis + ongoing advisory plus governance frameworks, annual reviews,
              and integrated professional coordination.
            </li>
          </ul>
        </div>
        <div className="hm-phone-only hm-adv-cta">
          <PillButton href={site.primaryCta.href} tone="sage" size="lg">
            {site.primaryCta.label}
          </PillButton>
        </div>
      </section>

      <section className="hm-wellness">
        <div className="hm-wellness-inner">
          <h2 className="kicker">Individualized Care. Lasting Results</h2>
          <h2 className="hm-wellness-title">Tailored Wellness Programs</h2>
          <p>
            Flexible, long-term wellness programs designed to match clients with the right
            <br className="hm-wide-only" /> providers and support for sustainable growth.
          </p>
          <PillButton href={site.primaryCta.href} tone="lime" size="xl">
            {site.primaryCta.label}
          </PillButton>
        </div>
      </section>

      <section className="hm-about">
        <div className="hm-about-img">
          <img
            src={`${U}/Discreet-communication.png`}
            alt="Discreet Communication"
            width={460}
            height={602}
            loading="lazy"
          />
        </div>
        <div className="hm-about-text">
          <h2 className="kicker">Confidential.Professional.Trusted.</h2>
          <h2 className="title-xl">About Lifestyle Interventions</h2>
          <p className="copy-lg">
            A discreet partner for families and professionals navigating the intersection of mental health, addiction,
            and long-term stability.
          </p>
          <div className="hm-box">
            <b>Who We Are</b>
            <p>
              Lifestyle Interventions is a discreet, concierge-level service specializing in crisis intervention,
              clinical coordination, advisory services, and ongoing monitoring. We prioritize confidentiality,
              precision, and outcomes.
            </p>
          </div>
          <div className="hm-box">
            <b>How We Work</b>
            <p>
              We support families, professional teams, and individuals requiring independent oversight and coordinated
              accountability.
            </p>
          </div>
        </div>
      </section>

      <section className="hm-videos">
        <div className="hm-videos-inner">
          <h2>Intervention &amp; Recovery: Interviews with Chris Howard</h2>
          <p>
            Founder Chris Howard shares his story and hard-won expertise on addiction, intervention, and long-term
            recovery.
          </p>
          <VideoCards videos={videos} />
        </div>
      </section>

      <section className="hm-cta">
        <div className="hm-cta-text">
          <h2 className="kicker">Start with a Conversation</h2>
          <h2 className="title-xl">Crisis Intervention and Recovery Support in Los Angeles</h2>
          <p className="copy-lg">
            When someone you love is in crisis, the right support changes everything. Lifestyle Interventions helps
            families navigate substance abuse, mental health emergencies, and behavioral challenges with professional
            guidance, real compassion, and a clear path forward.
          </p>
          <PillButton href={site.primaryCta.href}>{site.primaryCta.label}</PillButton>
        </div>
        <div className="hm-cta-img">
          <img src={`${U}/Contact-Us.png`} alt="Contact Us" width={617} height={426} loading="lazy" />
        </div>
      </section>

      <hr className="hm-rule" />
    </main>
  );
}
