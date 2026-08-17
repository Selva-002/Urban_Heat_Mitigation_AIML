import { motion } from "framer-motion";
import { Brain, Sparkles, Building2, Droplets, Leaf } from "lucide-react";
import { featureImportance } from "@/data/mockModelData";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

const icons = {
  ndbi: Building2,
  ndwi: Droplets,
  ndvi: Leaf,
};

export function FeatureImportance() {
  const selected = useAppStore((s) => s.selectedFeature);
  const setFeature = useAppStore((s) => s.setFeature);
  const setLayer = useAppStore((s) => s.setLayer);
  const active = featureImportance.find((f) => f.key === selected);

  return (
    <section className="card-atlas p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-foreground">Why is this area hot?</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Feature importance from the Random Forest model explaining thermal variance.
          </p>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
          <Brain className="h-4 w-4" />
        </span>
      </div>

      <ul className="mt-5 space-y-3">
        {featureImportance.map((f, i) => {
          const Icon = icons[f.key as keyof typeof icons] || Sparkles;
          const isSelected = selected === f.key;
          return (
            <li key={f.key}>
              <button
                type="button"
                onClick={() => {
                  setFeature(f.key);
                  setLayer(f.key);
                }}
                aria-pressed={isSelected}
                className={cn(
                  "w-full rounded-2xl border p-3.5 text-left transition-all duration-200",
                  isSelected
                    ? "border-primary bg-primary/8 shadow-sm ring-2 ring-primary/20 dark:bg-primary/15"
                    : "border-border/80 bg-muted/20 hover:bg-muted/60 hover:border-border",
                )}
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-bold text-foreground">
                    <Icon className="h-4 w-4" style={{ color: f.color }} />
                    {f.label}
                  </span>
                  <span className="num font-extrabold text-foreground">{f.value.toFixed(1)}%</span>
                </div>
                <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-muted/60">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${f.value}%` }}
                    transition={{ duration: 0.8, delay: i * 0.12 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: f.color }}
                  />
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      {active ? (
        <motion.div
          key={active.key}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 rounded-2xl border border-primary/25 bg-primary/5 p-4 dark:bg-primary/10"
        >
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Driver Insight</span>
          </div>
          <p className="mt-1 text-sm font-bold text-foreground">{active.statement}</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{active.detail}</p>
          <p className="num mt-2 text-[11px] font-semibold text-primary">
            ✓ {active.label} layer linked and activated on the Heat Atlas.
          </p>
        </motion.div>
      ) : null}
    </section>
  );
}