import { motion } from "framer-motion";
import { Building2, Droplets, Leaf } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { indexList } from "@/data/mockEnvironmentalData";
import { useAppStore, useSelectedLocation } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import type { IndexKey } from "@/data/types";

const icons: Record<IndexKey, typeof Leaf> = {
  ndvi: Leaf,
  ndwi: Droplets,
  ndbi: Building2,
};

const badgeClasses: Record<IndexKey, string> = {
  ndvi: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25",
  ndwi: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/25",
  ndbi: "bg-orange-500/10 text-orange-600 dark:text-orange-400 border-orange-500/25",
};

export function IndexCards({ compact = false }: { compact?: boolean }) {
  const selected = useAppStore((s) => s.selectedFeature);
  const setFeature = useAppStore((s) => s.setFeature);
  const setLayer = useAppStore((s) => s.setLayer);
  const research = useAppStore((s) => s.researchMode);
  const location = useSelectedLocation();

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {indexList.map((idx, i) => {
        const Icon = icons[idx.key];
        const active = selected === idx.key;
        return (
          <motion.button
            key={idx.key}
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            onClick={() => {
              setFeature(idx.key);
              setLayer(idx.key);
            }}
            aria-pressed={active}
            className={cn(
              "group relative overflow-hidden rounded-3xl border border-border/80 bg-card p-5 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md",
              active && "border-primary ring-4 ring-primary/20 shadow-md",
            )}
          >
            <div className="flex items-center justify-between">
              <span className={cn("inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs font-bold uppercase tracking-wider", badgeClasses[idx.key])}>
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {idx.label}
              </span>
              <span className="num text-[11px] font-medium text-muted-foreground">
                city avg: <strong className="text-foreground">{idx.cityValue.toFixed(2)}</strong>
              </span>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <div>
                <p className="num text-4xl font-extrabold tracking-tight" style={{ color: idx.colorVar }}>
                  {location[idx.key].toFixed(2)}
                </p>
                <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                  {idx.title} · <span className="text-foreground font-semibold">{location.name}</span>
                </p>
              </div>
            </div>

            {!compact ? (
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                {idx.description}
              </p>
            ) : null}

            <div className="mt-4 h-24 rounded-2xl bg-muted/20 p-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={idx.series} margin={{ top: 6, right: 6, bottom: 0, left: -24 }}>
                  <defs>
                    <linearGradient id={`g-${idx.key}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={idx.colorVar} stopOpacity={0.5} />
                      <stop offset="100%" stopColor={idx.colorVar} stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="bin" tick={{ fontSize: 9 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 9 }} tickLine={false} axisLine={false} domain={["dataMin - 1", "dataMax + 1"]} />
                  <Tooltip
                    formatter={(v: number) => [`${v} °C`, "Mean LST"]}
                    contentStyle={{ borderRadius: 12, fontSize: 12, border: "1px solid var(--color-border)", background: "var(--color-card)" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="lst"
                    stroke={idx.colorVar}
                    strokeWidth={2.5}
                    fill={`url(#g-${idx.key})`}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-2.5">
              <p className="text-xs font-semibold text-foreground">{idx.relationship}</p>
              <span className="num text-[11px] font-bold text-muted-foreground">
                r = {idx.correlationWithLst.toFixed(2)}
              </span>
            </div>

            {research ? (
              <p className="num mt-2 rounded-xl bg-muted/60 px-2.5 py-1 text-[10px] text-muted-foreground">
                {idx.formula}
              </p>
            ) : null}
          </motion.button>
        );
      })}
    </div>
  );
}