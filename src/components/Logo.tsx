// Author's personal identity mark (not an institutional logo), redrawn as a simple vector.
export function Logo({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="Identidad personal de Gabriel Bernardo Emmi Rodriguez">
      <rect width="64" height="64" rx="6" fill="#0f1f3d" />
      <path d="M32 12a20 20 0 1 0 17.3 30A16 16 0 1 1 32 12z" fill="#c9a227" />
      <path d="M14 48C26 40 38 28 52 16" stroke="#3b82c4" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx="46" cy="22" r="5" fill="#c9a227" />
    </svg>
  );
}
