export function Eyebrow({
  children,
  align = "left",
}: {
  children: React.ReactNode;
  align?: "left" | "center";
}) {
  return (
    <p
      className={`flex items-center gap-3 font-display text-xs font-semibold uppercase tracking-[0.2em] text-brand-500 ${
        align === "center" ? "justify-center" : ""
      }`}
    >
      {align === "center" && <span className="h-px w-12 bg-brand-500/70" />}
      {children}
      <span className="h-px w-12 bg-brand-500/70" />
    </p>
  );
}
