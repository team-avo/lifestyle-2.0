"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/data/nav";
import { site } from "@/data/site";
import { AngleDownIcon, CloseIcon, MenuIcon, PhoneIcon } from "@/components/primitives/icons";

/**
 * Three layouts:
 *   >= 1025px  horizontal menu with a hover dropdown (phone number from 1280px)
 *   768-1024   menu button that drops a full-width list
 *   < 768      call button, and a menu button that slides in a panel from the right
 */
export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  // Desktop dropdown opens on hover and focus. After a page is picked the pointer is usually still over it and
  // the clicked link keeps focus, so it is held shut until the pointer leaves and comes back, or it is focused again.
  const [subDismissed, setSubDismissed] = useState(false);

  const current = (href: string) => (pathname === href || pathname === href.replace(/\/$/, "") ? "page" : undefined);

  // Close everything after navigating.
  useEffect(() => {
    setMenuOpen(false);
    setSubOpen(false);
    setSubDismissed(true);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sh">
      <div className="sh-inner">
        <div className="sh-logo">
          <Link href="/" aria-label="Lifestyle Interventions home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={site.logo} alt="Lifestyle Interventions" width={800} height={337} fetchPriority="high" />
          </Link>
        </div>

        <div className="sh-menu">
          <button
            type="button"
            className="sh-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <MenuIcon className={menuOpen ? "sh-icon-menu is-open" : "sh-icon-menu"} />
            <CloseIcon className={menuOpen ? "sh-icon-close is-open" : "sh-icon-close"} />
          </button>

          <div className={menuOpen ? "sh-overlay is-open" : "sh-overlay"} onClick={() => setMenuOpen(false)} />

          <nav id="site-menu" className={menuOpen ? "sh-nav is-open" : "sh-nav"} aria-label="Main">
            <button type="button" className="sh-panel-close" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <CloseIcon />
            </button>
            <ul>
              {nav.map((item) =>
                item.children ? (
                  <li
                    key={item.label}
                    className={["has-sub", subOpen && "is-open", subDismissed && "is-dismissed"].filter(Boolean).join(" ")}
                    onMouseEnter={() => setSubDismissed(false)}
                    onMouseLeave={() => setSubDismissed(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={subOpen}
                      onClick={() => {
                        setSubOpen((v) => !v);
                        setSubDismissed(false);
                      }}
                      onFocus={() => setSubDismissed(false)}
                    >
                      {item.label}
                      <span className="sh-caret">
                        <AngleDownIcon />
                      </span>
                    </button>
                    <ul className="sh-sub">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            aria-current={current(child.href)}
                            onClick={(e) => {
                              setSubDismissed(true);
                              e.currentTarget.blur();
                            }}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link href={item.href} aria-current={current(item.href)}>
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>
        </div>

        <div className="sh-cta">
          <a className="sh-phone" href={site.phoneHref} aria-label={`Call ${site.phoneDisplay}`}>
            <PhoneIcon />
            <span>{site.phoneDisplay}</span>
          </a>
          <Link className="sh-consult" href={site.primaryCta.href}>
            {site.primaryCta.label}
          </Link>
        </div>
      </div>
    </header>
  );
}
