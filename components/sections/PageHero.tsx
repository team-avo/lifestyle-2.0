import "@/styles/components/page-hero.css";

type Props = {
  title: React.ReactNode;
  image?: string;
  /** Blog posts use a darker wash and a smaller white title. */
  variant?: "post";
  className?: string;
  children?: React.ReactNode;
};

/** Photo hero with a colored wash, used by Advisory, Contact, Blog and posts. */
export function PageHero({ title, image, variant, className, children }: Props) {
  return (
    <section
      className={["ph", variant && `ph-${variant}`, className].filter(Boolean).join(" ")}
      style={image ? { backgroundImage: `url("${image}")` } : undefined}
    >
      <div className="ph-inner">
        <h1>{title}</h1>
        {children}
      </div>
    </section>
  );
}
