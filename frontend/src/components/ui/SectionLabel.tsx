/** Book-style chapter label: the chapter numeral, then its name. */
export default function SectionLabel({ index, children, className = "", tone = "light" }: { index: string; children: React.ReactNode; className?: string; tone?: "light" | "dark" }) {
  const muted = tone === "dark" ? "text-paper/60" : "text-ink-soft";
  return (
    <p className={`flex items-baseline gap-3 text-[12px] font-semibold uppercase tracking-[.16em] sm:text-[13px] sm:tracking-[.2em] ${muted} ${className}`}>
      <span className={`soft-italic shrink-0 whitespace-nowrap font-serif text-lg normal-case tracking-normal ${tone === "dark" ? "text-rose" : "text-wine"}`}>Chapter {index}</span>
      {children}
    </p>
  );
}
