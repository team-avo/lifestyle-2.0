// Global site facts, pulled from the live lifestyleinterventions.com.
// Images are hotlinked from the live WordPress uploads for now; they get copied
// into /public at cutover.
const WP = "https://lifestyleinterventions.com/wp-content/uploads";

export const site = {
  name: "Lifestyle Interventions",
  phoneDisplay: "866-826-0985",
  phoneHref: "tel:8668260985",
  email: "info@lifestyleinterventions.com",
  logo: `${WP}/2025/12/2110f36c4b87b17063f0bc027b7d9ea6dd9ecea9-1024x431.png.webp`,
  primaryCta: {
    label: "Request a Confidential Consultation",
    href: "/contact-us/",
  },
  vip: {
    heading: "VIP Access",
    blurb: "By invitation only. High-profile cases require the highest level of discretion.",
    href: "/contact-us/",
  },
  footerBlurb:
    "At Lifestyle Interventions, we help families in Los Angeles navigate mental health and substance use crises. Our experienced team guides families through their options, coordinates care with licensed providers, and supports them in deciding on the next step, with discretion at every stage.",
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms of Service", href: "/terms-and-conditions/" },
  ],
  copyright: "2026 © lifestyleinterventions | All rights reserved",
} as const;
