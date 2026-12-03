"use client";

import { useEffect } from "react";

/** Opens and closes the button-style FAQ answers inside `root`. */
export function FaqToggle({ root }: { root: string }) {
  useEffect(() => {
    const el = document.querySelector(root);
    const onClick = (e: Event) => {
      const button = (e.target as Element).closest<HTMLElement>("button[aria-controls]");
      const answer = button && document.getElementById(button.getAttribute("aria-controls")!);
      if (!answer) return;
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      answer.hidden = open;
    };
    el?.addEventListener("click", onClick);
    return () => el?.removeEventListener("click", onClick);
  }, [root]);

  return null;
}
