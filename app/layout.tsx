import type { Metadata } from "next";
import { Inter, Lora, Open_Sans } from "next/font/google";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/header.css";
import "@/styles/footer.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

// Referenced in CSS as var(--font-*). Lato is separate: see lib/fonts.ts.
const openSans = Open_Sans({ subsets: ["latin"], variable: "--font-open-sans", display: "swap" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

// True italics for the same families. Used sparingly, so not preloaded.
const openSansItalic = Open_Sans({ subsets: ["latin"], style: "italic", variable: "--font-open-sans-i", preload: false });
const loraItalic = Lora({ subsets: ["latin"], style: "italic", variable: "--font-lora-i", preload: false });
const interItalic = Inter({ subsets: ["latin"], style: "italic", variable: "--font-inter-i", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://lifestyleinterventions.com"),
  title: {
    default: "Crisis Intervention & Recovery Support Los Angeles | Lifestyle Interventions",
    template: "%s - Lifestyle Interventions",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [openSans, lora, inter, openSansItalic, loraItalic, interItalic].map((f) => f.variable).join(" ");
  return (
    <html lang="en-US" className={fonts}>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
