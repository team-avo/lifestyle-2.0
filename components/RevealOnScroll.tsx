"use client";

import { useEffect } from "react";

/** Adds the "show" class to matching elements as they scroll into view. */
export function RevealOnScroll({ selector }: { selector: string }) {
  useEffect(() => {
    const items = document.querySelectorAll(selector);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((el) => el.classList.add("show"));
      return;
    }
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("show");
          seen.unobserve(e.target);
        }),
      { threshold: 0.15 }
    );
    items.forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [selector]);

  return null;
}
