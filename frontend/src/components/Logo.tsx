/** `light`: white text, for dark backgrounds. */
export function Logo({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <svg viewBox="0 0 32 32" className="size-7 shrink-0" aria-hidden>
        <rect width="32" height="32" rx="8" className="fill-brand-600" />
        <path d="M9 9h14a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-7l-4.5 3.5V21H9a2.5 2.5 0 0 1-2.5-2.5v-7A2.5 2.5 0 0 1 9 9z" stroke="white" strokeWidth="2.25" fill="none" strokeLinejoin="round" />
        <path d="M11.5 15h9" stroke="white" strokeWidth="2.25" strokeLinecap="round" />
      </svg>
      {!compact && (
        <span className={`text-base font-semibold ${light ? 'text-white' : 'text-ink'}`}>Oye Grahak</span>
      )}
    </div>
  );
}
