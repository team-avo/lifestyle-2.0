import Link from "next/link";
import "@/styles/components/pill-button.css";
import { ArrowIcon } from "@/components/primitives/icons";

type Props = {
  href: string;
  children: React.ReactNode;
  /** lime and outline go on navy backgrounds, navy and line on light ones. */
  tone?: "navy" | "line" | "lime" | "outline";
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
};

/** Rounded button used by the banners, homepage, Advisory and Blog. */
export function PillButton({ href, children, tone = "navy", size = "md", arrow = true, className }: Props) {
  return (
    <Link href={href} className={["pill", `pill-${tone}`, `pill-${size}`, className].filter(Boolean).join(" ")}>
      <span>{children}</span>
      {arrow && <ArrowIcon />}
    </Link>
  );
}
