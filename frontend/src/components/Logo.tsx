/** OyeGrahak mark: an open "G" ring with a green chat bubble. Colors match the brand logo. */
export const BRAND_INK = '#141e24';
export const BRAND_GREEN = '#079b27';

export function LogoMark({ light = false, className = 'size-7' }: { light?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`${className} shrink-0`} aria-hidden>
      <path d="M23 8.7A11 11 0 1 0 12.1 25.8" stroke={light ? '#ffffff' : BRAND_INK} strokeWidth="5" fill="none" />
      <path d="M18 12H31V21Q31 26 26 26H19L15 29.5L15.6 25V15Q15.6 12 18 12Z" fill={BRAND_GREEN} />
      <circle cx="19.8" cy="19" r="1.25" fill="#ffffff" />
      <circle cx="23.3" cy="19" r="1.25" fill="#ffffff" />
      <circle cx="26.8" cy="19" r="1.25" fill="#ffffff" />
    </svg>
  );
}

/** `light`: white text and ring, for dark backgrounds. */
export function Logo({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <LogoMark light={light} />
      {!compact && (
        <span className={`text-base font-semibold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>OyeGrahak</span>
      )}
    </div>
  );
}
