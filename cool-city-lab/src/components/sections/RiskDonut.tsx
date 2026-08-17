import { useMemo } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Flame } from "lucide-react";
import { riskMeta, riskStats } from "@/data/mockRiskData";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/data/types";

export function RiskDonut() {
  const filter = useAppStore((s) => s.riskFilter);
  const setFilter = useAppStore((s) => s.setRiskFilter);
  const setLayer = useAppStore((s) => s.setLayer);
  const setHotspotMode = useAppStore((s) => s.setHotspotMode);

  const data = useMemo(
    () => riskStats.map((r) => ({ ...r, name: r.label, value: r.share })),
    [],
  );

  const select = (level: RiskLevel) => {
    setFilter(filter === level ? "ALL" : level);
    setLayer("risk");
    if (level === "EXTREME") setHotspotMode(true);
  };

  return (
    <section className="card-atlas p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-foreground">Risk Distribution</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Share of analysed grid cells per risk band across Chennai.
          </p>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-2xl bg-rose-500/10 text-rose-500">
          <Flame className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-4 h-56">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius="60%"
              outerRadius="90%"
              paddingAngle={3}
              onClick={(entry: unknown) => select((entry as { level: RiskLevel }).level)}
            >
              {data.map((d) => (
                <Cell
                  key={d.level}
                  fill={d.color}
                  opacity={filter === "ALL" || filter === d.level ? 1 : 0.25}
                  stroke="var(--color-card)"
                  strokeWidth={3}
                  className="cursor-pointer transition-opacity duration-200"
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(v: number, n: string) => [`${v}%`, n]}
              contentStyle={{ borderRadius: 12, fontSize: 12, border: "1px solid var(--color-border)", background: "var(--color-card)" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-2.5">
        {riskStats.map((r) => {
          const isActive = filter === r.level;
          return (
            <li key={r.level}>
              <button
                type="button"
                onClick={() => select(r.level)}
                aria-pressed={isActive}
                className={cn(
                  "w-full rounded-2xl border p-3 text-left text-xs transition-all duration-200",
                  isActive
                    ? "border-primary bg-primary/8 shadow-sm ring-2 ring-primary/20 dark:bg-primary/15"
                    : "border-border/80 bg-muted/30 hover:bg-muted/60 hover:border-border",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-bold text-foreground">
                    <span aria-hidden="true" style={{ color: r.color }}>
                      {riskMeta[r.level].symbol}
                    </span>
                    {r.label}
                  </span>
                  <span className="num font-extrabold text-foreground">{r.share}%</span>
                </div>
                <span className="num mt-1 block text-[11px] text-muted-foreground">
                  {r.cells} cells · {r.range}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}