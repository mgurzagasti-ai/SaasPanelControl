interface StatusBadgeProps {
  tone?: "emerald" | "amber" | "sky" | "rose" | "slate";
  children: React.ReactNode;
}

const toneClasses = {
  emerald: "bg-emerald-500/15 text-emerald-200 ring-1 ring-emerald-400/30",
  amber: "bg-amber-500/15 text-amber-100 ring-1 ring-amber-300/30",
  sky: "bg-sky-500/15 text-sky-100 ring-1 ring-sky-300/30",
  rose: "bg-rose-500/15 text-rose-100 ring-1 ring-rose-300/30",
  slate: "bg-white/8 text-slate-200 ring-1 ring-white/10",
};

export function StatusBadge({
  tone = "slate",
  children,
}: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold tracking-wide ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
