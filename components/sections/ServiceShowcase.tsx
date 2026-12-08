"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowIcon } from "@/components/primitives/icons";

export type ShowcaseService = { title: string; body: string; image: string; alt: string; href: string };

/**
 * All services listed at once. On wide screens the photo beside the list follows the row you point at
 * or tab to; on phones each row shows its own photo.
 */
export function ServiceShowcase({ services }: { services: ShowcaseService[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="hm-show">
      <ol className="hm-show-list">
        {services.map((s, i) => (
          <li
            key={s.title}
            className={i === active ? "on" : undefined}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hm-show-thumb" src={s.image} alt={s.alt} loading="lazy" />
            <span className="hm-show-n">0{i + 1}</span>
            <div>
              <h3>
                <Link href={s.href}>{s.title}</Link>
              </h3>
              <p>{s.body}</p>
              <span className="hm-more" aria-hidden="true">
                Learn more <ArrowIcon />
              </span>
            </div>
          </li>
        ))}
      </ol>
      <div className="hm-show-media" aria-hidden="true">
        {services.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={s.title} src={s.image} alt="" className={i === active ? "on" : undefined} loading={i === 0 ? "eager" : "lazy"} />
        ))}
      </div>
    </div>
  );
}
