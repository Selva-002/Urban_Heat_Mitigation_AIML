import { createFileRoute } from "@tanstack/react-router";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import { TrendingUp, AlertTriangle } from "lucide-react";
import { RiskDonut } from "@/components/sections/RiskDonut";
import { PageHeader } from "@/components/shared/PageHeader";
import { exposureTrend, riskMeta } from "@/data/mockRiskData";
import { riskOrder } from "@/data/mockLocations";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/risk")({
  head: () => ({
    meta: [
      { title: "Risk Assessment — URBANCOOLX" },
      { name: "description", content: "Heat risk bands, exposure trends and guidance for Chennai wards." },
      { property: "og:title", content: "Risk Assessment — URBANCOOLX" },
      { property: "og:description", content: "Understand where heat risk concentrates across Chennai." },
    ],
  }),
  component: RiskPage,
});

const borderStyles = {
  LOW: "border-emerald-500/30 hover:border-emerald-500/60 bg-emerald-500/5",
  MODERATE: "border-amber-500/30 hover:border-amber-500/60 bg-amber-500/5",
  HIGH: "border-orange-500/30 hover:border-orange-500/60 bg-orange-500/5",
  EXTREME: "border-rose-500/30 hover:border-rose-500/60 bg-rose-500/5",
};

function RiskPage() {
  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Risk Assessment"
        title="Where heat risk concentrates"
        intro="Thermal risk bands integrate observed satellite Land Surface Temperature with vegetation loss, moisture deficit, and built-up surface intensity across Chennai."
      />
      
      <div className="grid gap-6 lg:grid-cols-2">
        <RiskDonut />
        
        <section className="card-atlas p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-foreground">Long-Term Exposure Trend</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Historical growth of High & Extreme heat risk pixels (2016–2024).
              </p>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-primary/10 text-primary">
              <TrendingUp className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-5 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={exposureTrend} margin={{ left: -14, right: 12, top: 12, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.25} />
                <XAxis dataKey="year" tick={{ fontSize: 11, fontWeight: 500 }} />
                <YAxis tick={{ fontSize: 11, fontWeight: 500 }} unit="%" />
                <Tooltip contentStyle={{ borderRadius: 12, fontSize: 12, border: "1px solid var(--color-border)", background: "var(--color-card)" }} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                <Line type="monotone" dataKey="high" name="High Risk Band" stroke={riskMeta.HIGH.color} strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="extreme" name="Extreme Risk Band" stroke={riskMeta.EXTREME.color} strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {riskOrder.map((level) => (
          <article
            key={level}
            className={cn(
              "rounded-3xl border p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md",
              borderStyles[level],
            )}
          >
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-foreground">
                <span aria-hidden="true" style={{ color: riskMeta[level].color }}>
                  {riskMeta[level].symbol}
                </span>
                <span>{riskMeta[level].label} Risk</span>
              </h3>
              <span className="num text-xs font-bold text-muted-foreground bg-card/80 border border-border px-2 py-0.5 rounded-lg">
                {riskMeta[level].range}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {riskMeta[level].guidance}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
