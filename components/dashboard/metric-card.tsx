import { cn } from "@/lib/utils";

export function MetricCard({ label, value, hint, accent = "taxi" }: { label: string; value: string; hint?: string; accent?: "taxi" | "cyan" }) {
  return (
    <div className="rounded-3xl border border-line bg-black/25 p-5 shadow-cyan backdrop-blur">
      <p className="text-xs font-bold uppercase tracking-[.25em] text-slate-400">{label}</p>
      <div className={cn("mt-3 text-4xl font-black", accent === "taxi" ? "text-taxi" : "text-cyanx")}>{value}</div>
      {hint && <p className="mt-2 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}
