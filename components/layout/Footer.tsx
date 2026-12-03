import Link from "next/link";
import { site } from "@/data/site";
import { EnvelopeIcon, LockIcon, PhoneIcon } from "@/components/primitives/icons";

const laServices = [
  { label: "Crisis Intervention Specialist", href: "/los-angeles/crisis-intervention-specialist/" },
  { label: "Recovery Mentoring", href: "/los-angeles/recovery-mentoring/" },
  { label: "Family Support Services", href: "/family-support-services/" },
  { label: "Family Intervention", href: "/los-angeles/family-intervention/" },
  { label: "Interventionist", href: "/los-angeles/interventionist/" },
];

const support = [
  { label: "Advisory", href: "/advisory/" },
  { label: "Wellness program", href: "/tailored-wellness-program/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact-us/" },
];

export function Footer() {
  return (
    <footer className="sf">
      <nav className="sf-la" aria-label="Los Angeles Services">
        <div className="sf-la-inner">
          <h4>Los Angeles Services</h4>
          <ul>
            {laServices.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <div className="sf-resources">
            <strong>Resources</strong>
            <Link href="/free-treatment-center-guide/">
              Free guide: 7 questions to ask before choosing a treatment center
            </Link>
          </div>
        </div>
      </nav>

      <div className="sf-grid">
        <div className="sf-about">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logo} alt="Lifestyle Interventions" width={800} height={337} loading="lazy" />
          <p>{site.footerBlurb}</p>
        </div>

        <div className="sf-support">
          <h4>Support</h4>
          <ul className="sf-main">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/signature-support-services/">Signature Services</Link>
            </li>
          </ul>
          <ul className="sf-more">
            {support.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="sf-contact">
          <h4>Contact</h4>
          <ul>
            <li>
              <a href={site.phoneHref}>
                <PhoneIcon />
                <span>{site.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <EnvelopeIcon />
                <span>{site.email}</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="sf-vip">
          <h4>{site.vip.heading}</h4>
          <Link href={site.vip.href}>
            <LockIcon />
            <span>Confidential Access</span>
          </Link>
          <p>{site.vip.blurb}</p>
        </div>
      </div>

      <div className="sf-legal">
        <p>
          {site.copyright}
          {site.legal.map((l) => (
            <span key={l.href}>
              {" "}
              | <Link href={l.href}>{l.label}</Link>
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
