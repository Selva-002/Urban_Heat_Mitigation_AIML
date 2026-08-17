import { useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Thermometer, Leaf, Droplets, Building2, Brain, Activity, Target } from "lucide-react";
import { CountUp } from "@/components/shared/CountUp";
import { modelMeta } from "@/data/mockModelData";
import { useAppStore, useSelectedLocation } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

export function KpiGrid() {
  const navigate = useNavigate();
  const location = useSelectedLocation();
  const setLayer = useAppStore((s) => s.setLayer);
  const setFeature = useAppStore((s) => s.setFeature);

  const cards = [
    {
      key: "lst",
      label: "LST",
      value: location.lst,
      decimals: 1,
      suffix: " °C",
      note: "Surface temperature",
      icon: Thermometer,
      accent: "text-rose-600 dark:text-rose-400",
      bgHover: "hover:border-rose-500/40 hover:bg-rose-500/5",
      badge: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
      onClick: () => {
        setLayer("lst");
        navigate({ to: "/heat-map" });
      },
    },
    {
      key: "ndvi",
      label: "NDVI",
      value: location.ndvi,
      decimals: 2,
      suffix: "",
      note: "Vegetation cover",
      icon: Leaf,
      accent: "text-emerald-600 dark:text-emerald-400",
      bgHover: "hover:border-emerald-500/40 hover:bg-emerald-500/5",
      badge: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      onClick: () => {
        setFeature("ndvi");
        setLayer("ndvi");
        navigate({ to: "/environment" });
      },
    },
    {
      key: "ndwi",
      label: "NDWI",
      value: location.ndwi,
      decimals: 2,
      suffix: "",
      note: "Water & moisture",
      icon: Droplets,
      accent: "text-sky-600 dark:text-sky-400",
      bgHover: "hover:border-sky-500/40 hover:bg-sky-500/5",
      badge: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
      onClick: () => {
        setFeature("ndwi");
        setLayer("ndwi");
        navigate({ to: "/environment" });
      },
    },
    {
      key: "ndbi",
      label: "NDBI",
      value: location.ndbi,
      decimals: 2,
      suffix: "",
      note: "Built-up intensity",
      icon: Building2,
      accent: "text-orange-600 dark:text-orange-400",
      bgHover: "hover:border-orange-500/40 hover:bg-orange-500/5",
      badge: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
      onClick: () => {
        setFeature("ndbi");
        setLayer("ndbi");
        navigate({ to: "/environment" });
      },
    },
    {
      key: "r2",
      label: "R² Fit",
      value: modelMeta.r2,
      decimals: 3,
      suffix: "",
      note: "Random forest score",
      icon: Brain,
      accent: "text-purple-600 dark:text-purple-400",
      bgHover: "hover:border-purple-500/40 hover:bg-purple-500/5",
      badge: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
      onClick: () => navigate({ to: "/prediction" }),
    },
    {
      key: "rmse",
      label: "RMSE",
      value: modelMeta.rmse,
      decimals: 3,
      suffix: " °C",
      note: "Root mean sq. error",
      icon: Activity,
      accent: "text-purple-600 dark:text-purple-400",
      bgHover: "hover:border-purple-500/40 hover:bg-purple-500/5",
      badge: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
      onClick: () => navigate({ to: "/prediction" }),
    },
    {
      key: "mae",
      label: "MAE",
      value: modelMeta.mae,
      decimals: 3,
      suffix: " °C",
      note: "Mean abs. error",
      icon: Target,
      accent: "text-purple-600 dark:text-purple-400",
      bgHover: "hover:border-purple-500/40 hover:bg-purple-500/5",
      badge: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
      onClick: () => navigate({ to: "/prediction" }),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-7">
      {cards.map((c, i) => {
        const Icon = c.icon;
        return (
          <motion.button
            key={c.key}
            type="button"
            onClick={c.onClick}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04, duration: 0.3 }}
            whileHover={{ y: -3 }}
            className={cn(
              "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card p-4 text-left shadow-sm transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              c.bgHover,
            )}
          >
            <div className="flex items-center justify-between">
              <span className="num text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                {c.label}
              </span>
              <span className={cn("grid h-7 w-7 place-items-center rounded-xl transition-transform duration-200 group-hover:scale-110", c.badge)}>
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </div>
            
            <div className="mt-3">
              <p className={cn("num text-2xl font-black tracking-tight", c.accent)}>
                <CountUp value={c.value} decimals={c.decimals} suffix={c.suffix} />
              </p>
              <p className="mt-1 truncate text-[11px] font-medium text-muted-foreground">
                {c.note}
              </p>
            </div>
          </motion.button>
        );
      })}
    </div>
  );
}