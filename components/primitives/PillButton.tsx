import Link from "next/link";
import "@/styles/components/pill-button.css";
import { ArrowIcon } from "@/components/primitives/icons";

type Props = {
  href: string;
  children: React.ReactNode;
  tone?: "navy" | "sage" | "lime";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
};

/** Rounded button with the thin arrow, used across the Elementor-built pages. */
export function PillButton({ href, children, tone = "navy", size = "md", className }: Props) {
  return (
    <Link href={href} className={["pill", `pill-${tone}`, `pill-${size}`, className].filter(Boolean).join(" ")}>
      <span>{children}</span>
      <ArrowIcon />
    </Link>
  );
}
