// Inline icons. Solid glyphs are Font Awesome Free (CC BY 4.0).
type IconProps = { className?: string };

function Glyph({ w = 512, d, className }: IconProps & { w?: number; d: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${w} 512`} fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

/** Arrow used inside the pill buttons and text links. */
export function ArrowIcon({ className }: IconProps) {
  return (
    <svg className={className} width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
      <path d="M1 7h15.5M11 1.5 16.5 7 11 12.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LineIcon({ d, className }: IconProps & { d: string }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <path d={d} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export const MenuIcon = (p: IconProps) => <LineIcon {...p} d="M2 5h18M2 11h18M2 17h18" />;

export const CloseIcon = (p: IconProps) => <LineIcon {...p} d="M4 4l14 14M18 4 4 18" />;

export const AngleDownIcon = (p: IconProps) => (
  <Glyph {...p} w={448} d="M201.4 374.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 306.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z" />
);

export const PhoneIcon = (p: IconProps) => (
  <Glyph {...p} d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z" />
);

export const EnvelopeIcon = (p: IconProps) => (
  <Glyph {...p} d="M48 64C21.5 64 0 85.5 0 112c0 15.1 7.1 29.3 19.2 38.4L236.8 313.6c11.4 8.5 27 8.5 38.4 0L492.8 150.4c12.1-9.1 19.2-23.3 19.2-38.4c0-26.5-21.5-48-48-48L48 64zM0 176L0 384c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-208L294.4 339.2c-22.8 17.1-54 17.1-76.8 0L0 176z" />
);

export const LockIcon = (p: IconProps) => (
  <Glyph {...p} w={448} d="M144 144l0 48 160 0 0-48c0-44.2-35.8-80-80-80s-80 35.8-80 80zM80 192l0-48C80 64.5 144.5 0 224 0s144 64.5 144 144l0 48 16 0c35.3 0 64 28.7 64 64l0 192c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 256c0-35.3 28.7-64 64-64l16 0z" />
);
