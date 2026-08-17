import { cn } from "@/lib/utils";
import { riskMeta } from "@/data/mockRiskData";
import type { RiskLevel } from "@/data/types";

const styles: Record<RiskLevel, string> = {
  LOW: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
  MODERATE: "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/35",
  HIGH: "bg-orange-500/15 text-orange-800 dark:text-orange-300 border-orange-500/35",
  EXTREME: "bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-500/40 shadow-sm shadow-rose-500/10",
};

export function RiskBadge({
  level,
  className,
  size = "md",
}: {
  level: RiskLevel;
  className?: string;
  size?: "sm" | "md";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border font-bold uppercase tracking-wider transition-colors",
        size === "sm" ? "px-2.5 py-0.5 text-[10px]" : "px-3 py-1 text-xs",
        styles[level],
        className,
      )}
    >
      <span aria-hidden="true">{riskMeta[level].symbol}</span>
      <span>{riskMeta[level].label}</span>
      <span className="sr-only">risk level</span>
    </span>
  );
}