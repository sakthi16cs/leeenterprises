export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const text = tone === "dark" ? "text-navy-900" : "text-white";
  return (
    <span className={`relative inline-flex items-end font-display leading-none ${text} ${className}`}>
      <svg
        viewBox="0 0 120 30"
        className="absolute -top-3 left-0 h-5 w-[5.5rem] text-brand-500"
        fill="none"
        aria-hidden
      >
        <path
          d="M2 26C28 4 78 -2 118 10"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[1.9rem] font-extrabold tracking-tight">LEE</span>
      <span className="mb-[3px] ml-1.5 text-[1.05rem] font-semibold tracking-wide">ENTERPRISES</span>
    </span>
  );
}
