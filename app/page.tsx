import Link from "next/link";
import "@/styles/pages/home.css";
import { JsonLd } from "@/components/JsonLd";
import { ArrowIcon } from "@/components/primitives/icons";
import { PillButton } from "@/components/primitives/PillButton";
import { FeaturedIn } from "@/components/sections/FeaturedIn";
import { ServiceShowcase, type ShowcaseService } from "@/components/sections/ServiceShowcase";
import { VideoCards } from "@/components/sections/VideoCards";
import jsonLd from "@/data/jsonld/home.json";
import { site } from "@/data/site";
import { seo } from "@/lib/seo";

export const metadata = seo("/");

const U = "https://lifestyleinterventions.com/wp-content/uploads";

const audiences = [
  {
    title: "Parents of adult children",
    body: "Parents of adult children keep considerable influence: money, housing, access, relationship, and the family’s collective position.",
    image: `${U}/2026/10/couple-doing-family-therapy-scaled.jpg.webp`,
    href: "/who-we-help/parents-adult-children/",
  },
  {
    title: "Spouses and partners",
    body: "For husbands and wives of people who are drinking or using drugs, and wondering when a structured family intervention is the sensible next step.",
    image: `${U}/2026/10/full-shot-couple-undergoing-therapy-scaled.jpg.webp`,
    href: "/who-we-help/spouses/",
  },
  {
    title: "Brothers and sisters",
    body: "Siblings often become the quietly functional ones while a family focuses on someone else.",
    image: `${U}/2026/10/three-friends-learning-from-books-notebook-study-session-scaled.jpg.webp`,
    href: "/who-we-help/siblings/",
  },
  {
    title: "Teens and young adults",
    body: "Help for parents of a teenager or young adult who is using substances or in crisis.",
    image: `${U}/2026/09/social-worker-psychologist-talking-father-daughter-teenage-parenting-conflicts-kids-crisis-scaled.jpg.webp`,
    href: "/teen-intervention/",
  },
  {
    title: "Executives and professionals",
    body: "Discreet intervention services planned around your privacy, your schedule and your professional exposure.",
    image: `${U}/2026/10/man-sitting-psychologist-s-office-talking-about-problems-scaled.jpg.webp`,
    href: "/executive-interventions/",
  },
];

const steps = [
  {
    title: "A confidential conversation",
    body: "Call or request a consultation. We talk through what is happening, what has been tried, and what your options are.",
  },
  {
    title: "A plan for your family",
    body: "I recommend the right approach, using the Johnson or Invitational model, and prepare everyone who will take part.",
  },
  {
    title: "The intervention",
    body: "I lead a structured intervention focused on safety and on your loved one agreeing to get help.",
  },
  {
    title: "Treatment and ongoing support",
    body: "When they agree, I coordinate placement and a safe transition, then stay involved through monitoring and family support.",
  },
];

const services: ShowcaseService[] = [
  {
    title: "Crisis Interventions",
    body: "Immediate, professional response to stabilize crises and secure safe transitions.",
    image: `${U}/2026/06/front-view-psychologist-patient-scaled.jpg.webp`,
    alt: "Counselor sitting beside a young man who is looking down at his hands",
    href: "/crisis-interventions/",
  },
  {
    title: "Wellness Programs",
    body: "Individualized, long-term programs designed to match clients with the right providers and support for sustainable progress.",
    image: `${U}/2026/10/woman-consulting-therapist-clinic-scaled.jpg.webp`,
    alt: "Woman talking with a counselor who is taking notes",
    href: "/tailored-wellness-program/",
  },
  {
    title: "Ongoing Monitoring",
    body: "Long-term accountability with progress tracking, transparent reporting, and discreet communication.",
    image: `${U}/2026/06/long-shot-patient-psychologist-scaled.jpg.webp`,
    alt: "Two people in a one-to-one meeting by a large window",
    href: "/signature-support-services/",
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

const videos = [
  { id: "Mk8qug0au0Q", title: "From Adversity to an Ethos of Resilience", channel: "Against All Odds Podcast · 1:30:20" },
  { id: "gDr6ItIKPnM", title: "The Amazing Chris Howard, He Saved Our Son's Life", channel: "Chef Jeffrey Saad · 41:33" },
  { id: "DnsnMNPts68", title: "Ep 5: Chris Howard", channel: "Recovery Refined · 1:11:58" },
];

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/* eslint-disable @next/next/no-img-element */
export default function HomePage() {
  return (
    <main id="main" className="site pg-home">
      <JsonLd data={jsonLd} />

      {/* Banner: headline on solid navy, photo beside it */}
      <section className="hm-hero">
        <div className="hm-hero-text">
          <p className="hm-eyebrow">Crisis intervention · Los Angeles</p>
          <h1>Discreet Support for Complex Challenges.</h1>
          <p className="hm-lede">
            When someone you love is in crisis, the right support changes everything. Lifestyle Interventions helps
            families navigate substance abuse, mental health emergencies, and behavioral challenges with professional
            guidance, real compassion, and a clear path forward.
          </p>
          <div className="hm-actions">
            <PillButton href={site.primaryCta.href} tone="lime" size="lg">
              {site.primaryCta.label}
            </PillButton>
            <PillButton href={site.phoneHref} tone="outline" size="lg" arrow={false}>
              Call {site.phoneDisplay}
            </PillButton>
          </div>
          <Link href="/when-to-stage-an-intervention/" className="hm-hero-link">
            Not sure it&rsquo;s time? Take the three-minute checklist <ArrowIcon />
          </Link>
          <ul className="hm-trust">
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path {...icon} d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z" />
                <path {...icon} d="M9 12l2 2 4-4" />
              </svg>
              Led by Chris Howard, CADC-III, CCMI-M
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle {...icon} cx="9" cy="8" r="3" />
                <circle {...icon} cx="17" cy="9" r="2.5" />
                <path {...icon} d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 2 6 5.5" />
              </svg>
              Johnson and Invitational models
            </li>
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect {...icon} x="5" y="11" width="14" height="10" rx="2" />
                <path {...icon} d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              Confidential from the first call
            </li>
          </ul>
        </div>
        <figure className="hm-hero-photo">
          <img
            src={`${U}/2026/06/mother-daughter-holding-hands-therapy-session-scaled.jpg.webp`}
            alt="Mother and daughter holding hands on a sofa during a counseling session"
            fetchPriority="high"
          />
        </figure>
      </section>

      <FeaturedIn variant="inline" />

      {/* Who we help */}
      <section className="hm-sec">
        <header className="hm-head">
          <div>
            <p className="hm-eyebrow dark">Who we help</p>
            <h2>Help for the people closest to someone in crisis</h2>
          </div>
          <p>Every family is different. Choose the situation closest to yours to see what tends to help.</p>
        </header>
        <ul className="hm-who">
          {audiences.map((a) => (
            <li key={a.href}>
              <Link href={a.href} className="hm-who-row">
                <img src={a.image} alt="" loading="lazy" />
                <h3>{a.title}</h3>
                <p>{a.body}</p>
                <span className="hm-circle" aria-hidden="true">
                  <ArrowIcon />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/who-we-help/" className="hm-text-link">
          See everyone we help <ArrowIcon />
        </Link>
      </section>

      {/* How it works */}
      <section className="hm-sec hm-tint">
        <header className="hm-head">
          <div>
            <p className="hm-eyebrow dark">How it works</p>
            <h2>What happens when you reach out</h2>
          </div>
          <p>A clear, structured process from the first call to life after treatment.</p>
        </header>
        <ol className="hm-steps">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="hm-step-n">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="hm-steps-cta">
          <PillButton href={site.primaryCta.href}>Start with a confidential consultation</PillButton>
          <span>
            or call <a href={site.phoneHref}>{site.phoneDisplay}</a>
          </span>
        </div>
      </section>

      {/* Signature Services */}
      <section className="hm-sec">
        <header className="hm-head">
          <div>
            <p className="hm-eyebrow dark">Signature Services</p>
            <h2>Stability through structure.</h2>
          </div>
          <p>
            Crisis intervention, wellness programs, and ongoing monitoring designed to bring order, accountability, and
            progress to complex situations.
          </p>
        </header>
        <ServiceShowcase services={services} />
      </section>

      {/* Founder */}
      <section className="hm-sec hm-tint">
        <div className="hm-duo">
          <figure className="hm-duo-photo hm-portrait">
            <img src={`${U}/2026/05/Chris-Howard-Image.jpg.webp`} alt="Chris Howard, founder of Lifestyle Interventions" loading="lazy" />
          </figure>
          <div>
            <p className="hm-eyebrow dark">About Lifestyle Interventions</p>
            <blockquote className="hm-quote">
              <p>
                I plan and lead structured interventions using the Johnson and Invitational models, help families
                understand their options, and coordinate treatment placement when someone agrees to get help.
              </p>
              <footer>
                <b>Chris Howard, CADC-III, CCMI-M</b>
                Founder, Lifestyle Interventions
              </footer>
            </blockquote>
            <div className="hm-facts">
              <div>
                <h3>Who We Are</h3>
                <p>
                  A discreet, concierge-level service specializing in crisis intervention, clinical coordination,
                  advisory services, and ongoing monitoring. We prioritize confidentiality, precision, and outcomes.
                </p>
              </div>
              <div>
                <h3>How We Work</h3>
                <p>
                  We support families, professional teams, and individuals requiring independent oversight and
                  coordinated accountability.
                </p>
              </div>
            </div>
            <PillButton href="/about/" tone="line">
              About Chris Howard
            </PillButton>
          </div>
        </div>
      </section>

      {/* Advisory */}
      <section className="hm-sec">
        <div className="hm-duo hm-duo-rev">
          <div>
            <p className="hm-eyebrow dark">Advisory</p>
            <h2>Where care meets responsibility.</h2>
            <p className="hm-intro">
              We provide structure, accountability, and strategic direction when situations require experienced
              leadership and objective oversight.
            </p>
            <ol className="hm-list">
              {framework.map((f, k) => (
                <li key={f.title}>
                  <span>0{k + 1}</span>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <PillButton href="/advisory/" tone="line">
              Explore Advisory
            </PillButton>
          </div>
          <figure className="hm-duo-photo">
            <img
              src={`${U}/2026/10/mental-issues-group-people-having-psychotherapy-session-scaled.jpg.webp`}
              alt="Professionals in discussion around a small circle of chairs"
              loading="lazy"
            />
          </figure>
        </div>
      </section>

      {/* Tailored Wellness Programs */}
      <section className="hm-wellness">
        <div className="hm-wellness-row">
          <div>
            <p className="hm-eyebrow">Individualized care. Lasting results.</p>
            <h2>Tailored Wellness Programs</h2>
          </div>
          <div>
            <p>
              Flexible, long-term wellness programs designed to match clients with the right providers and support for
              sustainable growth.
            </p>
            <PillButton href="/tailored-wellness-program/" tone="lime" size="lg">
              Explore Wellness Programs
            </PillButton>
          </div>
        </div>
      </section>

      {/* Interviews */}
      <section className="hm-sec">
        <header className="hm-head">
          <div>
            <p className="hm-eyebrow dark">Interviews</p>
            <h2>Intervention &amp; Recovery: Interviews with Chris Howard</h2>
          </div>
          <p>Founder Chris Howard shares his story and hard-won expertise on addiction, intervention, and long-term recovery.</p>
        </header>
        <VideoCards videos={videos} />
      </section>

      {/* Closing card */}
      <section className="hm-sec hm-close">
        <div className="hm-card">
          <figure className="hm-card-photo">
            <img
              src={`${U}/2026/06/medium-shot-therapist-discussing-with-family-1-scaled.jpg.webp`}
              alt="Counselor speaking with parents and their daughter on a sofa"
              loading="lazy"
            />
          </figure>
          <div className="hm-card-copy">
            <p className="hm-eyebrow dark">Start with a conversation</p>
            <h2>Crisis Intervention and Recovery Support in Los Angeles</h2>
            <p>Talk through what is happening and what your options are, in confidence.</p>
            <div className="hm-actions">
              <PillButton href={site.primaryCta.href} size="lg">
                {site.primaryCta.label}
              </PillButton>
              <PillButton href={site.phoneHref} tone="line" size="lg" arrow={false}>
                Call {site.phoneDisplay}
              </PillButton>
            </div>
            <p className="hm-urgent">
              If someone is in immediate danger, call <a href="tel:911">911</a>. For a mental health crisis, call or
              text <a href="tel:988">988</a>.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
