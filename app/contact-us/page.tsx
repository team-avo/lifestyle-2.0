import "@/styles/components/headings.css";
import "@/styles/pages/contact-us.css";
import { PhoneIcon } from "@/components/primitives/icons";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/data/site";
import { lato } from "@/lib/fonts";
import { seo } from "@/lib/seo";

export const metadata = seo("/contact-us/");

export default function ContactPage() {
  return (
    <main id="main" className={`site pg-contact ${lato.variable}`}>
      <PageHero
        title="Contact Us"
        image="https://lifestyleinterventions.com/wp-content/uploads/2026/10/full-shot-young-girl-talking-therapist-scaled.jpg.webp"
      />
      <section className="ct">
        <div className="ct-intro">
          <div className="ct-sticky">
            <h2 className="kicker">Let’s Start Talking</h2>
            <h2 className="title-xl">Get in Touch We&apos;re Here for You</h2>
            <p className="copy-lg">
              Connect with us for any inquiries or support. We’re here to help and look forward to hearing from you.
            </p>
            <a className="ct-phone" href={site.phoneHref}>
              <span className="ct-phone-ring">
                <span>
                  <PhoneIcon />
                </span>
              </span>
              <span>
                <b>Contact</b>
                {site.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
        <div className="ct-form">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
