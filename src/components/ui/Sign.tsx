/** Plus or minus, drawn so it sits exactly in the middle of its button (text characters don't) */
export default function Sign({ minus = false, className = "size-4" }: { minus?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className={className} aria-hidden>
      <path d={minus ? "M2.5 8h11" : "M8 2.5v11M2.5 8h11"} />
    </svg>
  );
}
