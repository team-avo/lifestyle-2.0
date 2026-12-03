import { Lato } from "next/font/google";

/**
 * Only for the pages that use .kicker headings. Kept out of the layout on
 * purpose: many pages name Lato in their CSS, but the live site never loads it
 * there, so visitors see the system font. Loading it everywhere changes them.
 */
export const lato = Lato({ subsets: ["latin"], weight: "700", variable: "--font-lato", display: "swap" });
