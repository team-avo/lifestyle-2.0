"use client";

import { useEffect, useState } from "react";
import { AngleDownIcon } from "@/components/primitives/icons";
import type { TocItem } from "@/lib/toc";

/** Open on desktop and closed on smaller screens until the reader toggles it. */
export function TableOfContents({ items }: { items: TocItem[] }) {
  const [open, setOpen] = useState<boolean | null>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = items.flatMap((i) => [i.id, ...i.children.map((c) => c.id)]);
    const heads = ids.map((id) => document.getElementById(id)).filter((el) => el !== null);
    const onScroll = () => setActive(heads.findLast((h) => h.getBoundingClientRect().top <= 120)?.id ?? "");
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  const link = (i: { id: string; text: string }) => (
    <span className="toc-item">
      <a href={`#${i.id}`} aria-current={active === i.id || undefined}>
        {i.text}
      </a>
    </span>
  );

  function toggle() {
    setOpen((o) => !(o ?? window.matchMedia("(min-width: 1025px)").matches));
  }

  return (
    <nav className={open === null ? "toc" : open ? "toc is-open" : "toc is-closed"} aria-label="Table of contents">
      <button type="button" className="toc-head" aria-expanded={open ?? undefined} onClick={toggle}>
        Table of Contents
        <AngleDownIcon />
      </button>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            {link(i)}
            {i.children.length > 0 && (
              <ol>
                {i.children.map((c) => (
                  <li key={c.id}>{link(c)}</li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
