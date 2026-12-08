import "@/styles/components/page-hero.css";

type Props = {
  title: React.ReactNode;
  image?: string;
  /** Leave empty when the photo is only decoration. */
  alt?: string;
  /** CSS object-position, for photos whose subject is off center. */
  focus?: string;
  /** Short credit set on navy in the corner of the photo. */
  caption?: React.ReactNode;
  /** "home" is taller with a larger title, "post" has a smaller title for long headlines. */
  variant?: "home" | "post";
  /** The audience pages have their h1 further down, so their banner title is a p. */
  titleAs?: "h1" | "p";
  children?: React.ReactNode;
};

/**
 * Page banner: text on solid navy, photo beside it (below it on phones).
 * Text never sits on the photo, so both stay clear whatever the picture is.
 */
export function PageHero({ title, image, alt = "", focus, caption, variant, titleAs: Title = "h1", children }: Props) {
  return (
    <section className={["ph", variant && `ph-${variant}`, !image && "ph-plain"].filter(Boolean).join(" ")}>
      <div className="ph-text">
        <Title className="ph-title">{title}</Title>
        {children}
      </div>
      {image && (
        <figure className="ph-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={alt} fetchPriority="high" style={focus ? { objectPosition: focus } : undefined} />
          {caption && <figcaption>{caption}</figcaption>}
        </figure>
      )}
    </section>
  );
}
