import { motion } from "framer-motion";
import { Sliders, RotateCcw, TrendingDown, Sparkles } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { CountUp } from "@/components/shared/CountUp";
import {
  COOLING_COEFFICIENTS,
  simulatedTemperature,
  useAppStore,
  useSelectedLocation,
} from "@/store/useAppStore";

function tempColor(t: number) {
  if (t >= 36.5) return "var(--color-heat-extreme)";
  if (t >= 35) return "var(--color-heat-high)";
  if (t >= 33.5) return "var(--color-heat-moderate)";
  return "var(--color-forest)";
}

export function CoolerCitySimulator() {
  const location = useSelectedLocation();
  const sim = useAppStore((s) => s.simulation);
  const setSim = useAppStore((s) => s.setSimulation);
  const resetSim = useAppStore((s) => s.resetSimulation);
  const research = useAppStore((s) => s.researchMode);
  const { simulated, cooling } = simulatedTemperature(location.lst, sim);
  const pct = Math.min(1, Math.max(0, (simulated - 30) / 10));

  const controls = [
    { key: "vegetation" as const, label: "Urban Tree Canopy & Parks", max: 50, color: "text-emerald-600 dark:text-emerald-400" },
    { key: "water" as const, label: "Water Bodies & Retention Basins", max: 30, color: "text-sky-600 dark:text-sky-400" },
    { key: "builtReduction" as const, label: "Cool Roofs & High-Albedo Pavements", max: 30, color: "text-orange-600 dark:text-orange-400" },
  ];

  return (
    <section className="card-atlas p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-border/70">
        <div>
          <div className="flex items-center gap-2">
            <Sliders className="h-4 w-4 text-primary" />
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Interactive Climate Lab</span>
          </div>
          <h2 className="mt-1 text-xl font-extrabold text-foreground">What if we make Chennai cooler?</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Intervention simulator for <strong className="text-foreground">{location.name}</strong>. Adjust parameters to model cooling impact.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={resetSim} className="rounded-xl self-start sm:self-center gap-1.5">
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Sliders
        </Button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-6">
          {controls.map((c) => (
            <div key={c.key} className="rounded-2xl border border-border/70 bg-muted/20 p-4 transition-colors hover:bg-muted/40">
              <div className="flex items-baseline justify-between text-sm">
                <label htmlFor={`sim-${c.key}`} className="font-bold text-foreground">
                  {c.label}
                </label>
                <span className={`num font-extrabold ${c.color}`}>
                  +{sim[c.key]}% <span className="text-muted-foreground text-xs font-normal">/ {c.max}%</span>
                </span>
              </div>
              <Slider
                id={`sim-${c.key}`}
                className="mt-3.5"
                value={[sim[c.key]]}
                max={c.max}
                step={1}
                onValueChange={([v]) => setSim({ [c.key]: v ?? 0 })}
                aria-label={c.label}
              />
              {research ? (
                <p className="num mt-2 text-[11px] text-muted-foreground">
                  Rate: {COOLING_COEFFICIENTS[c.key]} °C per % · Reduction: −
                  {(sim[c.key] * COOLING_COEFFICIENTS[c.key]).toFixed(2)} °C
                </p>
              ) : null}
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-border/80 bg-gradient-to-b from-card to-muted/40 p-6 text-center shadow-sm">
          <div>
            <div className="flex items-center justify-center gap-1 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <span>Baseline LST</span>
            </div>
            <p className="num mt-1 text-2xl font-bold text-muted-foreground">{location.lst.toFixed(1)} °C</p>
            
            <div className="my-3 flex items-center justify-center">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-primary/10 text-primary">
                <TrendingDown className="h-4 w-4" />
              </span>
            </div>

            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Simulated LST</p>
            <motion.p
              key={simulated}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              className="num mt-1 text-5xl font-black"
              style={{ color: tempColor(simulated) }}
            >
              <CountUp value={simulated} decimals={1} suffix=" °C" duration={500} />
            </motion.p>
          </div>

          <div className="mt-5 space-y-3">
            <div className="h-3.5 overflow-hidden rounded-full heat-bar shadow-inner">
              <motion.div
                className="h-full bg-card/90"
                initial={false}
                animate={{ marginLeft: `${pct * 100}%`, width: `${(1 - pct) * 100}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
            </div>

            <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Net Cooling Impact
              </p>
              <p className="num mt-0.5 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                −{cooling.toFixed(1)} °C
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}