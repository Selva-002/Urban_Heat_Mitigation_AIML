import { lazy, Suspense, useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  Building2,
  Crosshair,
  Droplets,
  Flame,
  Leaf,
  SplitSquareHorizontal,
  Thermometer,
  Layers,
  ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ClientOnly } from "@/components/shared/ClientOnly";
import { RiskBadge } from "@/components/shared/RiskBadge";
import { AiAnalysisFlow } from "@/components/ai/AiAnalysisFlow";
import { getLayer, hotspots, mapLayers } from "@/data/mockHeatData";
import { getLocation, mockLocations } from "@/data/mockLocations";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";
import type { GridCell, MapLayerKey } from "@/data/types";

const AtlasMapClient = lazy(() => import("./AtlasMapClient"));

const icons: Record<MapLayerKey, typeof Thermometer> = {
  lst: Thermometer,
  predicted: Bot,
  ndvi: Leaf,
  ndwi: Droplets,
  ndbi: Building2,
  risk: Flame,
};

function MapSkeleton({ height }: { height: string }) {
  return (
    <div
      style={{ height }}
      className="flex w-full items-center justify-center bg-muted/50 text-sm font-medium text-muted-foreground animate-pulse"
    >
      Loading Chennai satellite atlas…
    </div>
  );
}

export function HeatAtlas({ height = "620px", compact = false }: { height?: string; compact?: boolean }) {
  const layerKey = useAppStore((s) => s.activeMapLayer);
  const setLayer = useAppStore((s) => s.setLayer);
  const compareMode = useAppStore((s) => s.compareMode);
  const toggleCompare = useAppStore((s) => s.toggleCompare);
  const hotspotMode = useAppStore((s) => s.hotspotMode);
  const setHotspotMode = useAppStore((s) => s.setHotspotMode);
  const hotspotIndex = useAppStore((s) => s.hotspotIndex);
  const nextHotspot = useAppStore((s) => s.nextHotspot);
  const selectedId = useAppStore((s) => s.selectedLocationId);
  const setLocation = useAppStore((s) => s.setLocation);
  const location = getLocation(selectedId);
  const layer = getLayer(layerKey);

  const [cell, setCell] = useState<GridCell | null>(null);
  const [fraction, setFraction] = useState(0.5);
  const dragRef = useRef(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const onSelectCell = useCallback(
    (c: GridCell) => {
      setCell(c);
      const nearest = mockLocations.find((l) => l.name === c.nearest);
      if (nearest) setLocation(nearest.id);
    },
    [setLocation],
  );

  const move = (clientX: number) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    setFraction(Math.min(0.95, Math.max(0.05, (clientX - rect.left) / rect.width)));
  };

  const panelLocation = location;
  const activeHotspot = hotspots[hotspotIndex % hotspots.length];

  return (
    <div
      ref={wrapRef}
      className="card-atlas relative overflow-hidden shadow-md"
      onPointerMove={(e) => dragRef.current && move(e.clientX)}
      onPointerUp={() => (dragRef.current = false)}
      onPointerLeave={() => (dragRef.current = false)}
    >
      <ClientOnly fallback={<MapSkeleton height={height} />}>
        <Suspense fallback={<MapSkeleton height={height} />}>
          <AtlasMapClient onSelectCell={onSelectCell} compareFraction={fraction} height={height} />
        </Suspense>
      </ClientOnly>

      {/* Layer switcher */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[500] flex flex-wrap items-start justify-between gap-3 p-3 sm:p-4">
        <div className="pointer-events-auto flex flex-wrap gap-1 rounded-2xl border border-border/80 bg-card/90 p-1.5 shadow-lg backdrop-blur-md">
          {mapLayers.map((l) => {
            const Icon = icons[l.key];
            const active = l.key === layerKey && !compareMode;
            return (
              <button
                key={l.key}
                type="button"
                onClick={() => setLayer(l.key)}
                aria-pressed={active}
                className={cn(
                  "flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition-all duration-200",
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{l.label}</span>
              </button>
            );
          })}
        </div>

        <div className="pointer-events-auto flex gap-2">
          <Button
            size="sm"
            variant={compareMode ? "default" : "outline"}
            onClick={toggleCompare}
            aria-pressed={compareMode}
            className="rounded-xl bg-card/90 shadow-md backdrop-blur-md font-semibold gap-1.5"
          >
            <SplitSquareHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Compare ML</span>
          </Button>
          <Button
            size="sm"
            variant={hotspotMode ? "default" : "outline"}
            onClick={() => setHotspotMode(!hotspotMode)}
            aria-pressed={hotspotMode}
            className="rounded-xl bg-card/90 shadow-md backdrop-blur-md font-semibold gap-1.5"
          >
            <Crosshair className="h-3.5 w-3.5 text-rose-500" aria-hidden="true" />
            <span>Hotspots</span>
          </Button>
        </div>
      </div>

      {/* Compare divider */}
      {compareMode ? (
        <div
          className="absolute inset-y-0 z-[600] w-0.5 bg-card"
          style={{ left: `${fraction * 100}%` }}
        >
          <div className="absolute -left-10 top-4 rounded-full bg-card/95 border border-border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground shadow-lg backdrop-blur-md">
            Actual
          </div>
          <div className="absolute -right-14 top-4 rounded-full bg-ai/90 text-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider shadow-lg backdrop-blur-md">
            Predicted
          </div>
          <button
            type="button"
            aria-label="Move comparison divider"
            onPointerDown={() => (dragRef.current = true)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") setFraction((f) => Math.max(0.05, f - 0.05));
              if (e.key === "ArrowRight") setFraction((f) => Math.min(0.95, f + 0.05));
            }}
            className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize rounded-full border-2 border-primary bg-card shadow-xl flex items-center justify-center text-primary"
          >
            <span aria-hidden="true" className="text-sm font-bold">
              ↔
            </span>
          </button>
        </div>
      ) : null}

      {/* Legend */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-[500] max-w-[17rem] rounded-2xl border border-border/80 bg-card/90 p-3.5 shadow-lg backdrop-blur-md sm:bottom-4 sm:left-4">
        <div className="flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5 text-primary" />
          <p className="text-xs font-bold text-foreground">{compareMode ? "Actual vs Predicted LST" : layer.title}</p>
        </div>
        <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
          {compareMode ? "Slide to compare observed satellite LST against the Random Forest inference." : layer.description}
        </p>
        <div className="mt-2.5 flex items-center gap-1">
          {layer.legend.map((l) => (
            <div key={l.label} className="flex-1 text-center">
              <div className="h-2 rounded-full shadow-inner" style={{ backgroundColor: l.color }} />
              <span className="num mt-1 block text-[9px] font-bold text-muted-foreground">{l.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Hotspot banner */}
      <AnimatePresence>
        {hotspotMode ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-1/2 top-20 z-[600] -translate-x-1/2 rounded-2xl border border-rose-500/40 bg-card/95 p-3.5 text-center shadow-xl backdrop-blur-md"
          >
            <p className="text-xs font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              AI Hotspot Tracker ({hotspots.length} Zones)
            </p>
            <p className="num mt-1 text-xs font-semibold text-foreground">
              Zone {hotspotIndex + 1}: <strong className="text-primary">{activeHotspot?.nearest}</strong> · {activeHotspot?.lst.toFixed(1)} °C
            </p>
            <Button size="sm" variant="default" className="mt-2 h-7 rounded-xl text-xs gap-1" onClick={nextHotspot}>
              <span>Next Zone</span>
              <ChevronRight className="h-3 w-3" />
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Location panel */}
      {!compact ? (
        <AnimatePresence mode="wait">
          <motion.aside
            key={panelLocation.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-3 right-3 top-20 z-[500] w-[20rem] max-w-[calc(100%-1.5rem)] overflow-y-auto rounded-3xl border border-border/80 bg-card/95 p-4 shadow-xl backdrop-blur-md sm:bottom-4 sm:right-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-primary">Selected Zone</span>
              <RiskBadge level={panelLocation.risk} size="sm" />
            </div>
            
            <h2 className="mt-1.5 text-lg font-extrabold text-foreground">{panelLocation.name}</h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{panelLocation.description}</p>
            {cell ? (
              <p className="num mt-2 text-[10px] font-medium text-muted-foreground bg-muted/40 rounded-lg px-2 py-0.5 inline-block">
                Pixel {cell.id} · ({cell.lat.toFixed(3)}, {cell.lng.toFixed(3)})
              </p>
            ) : null}

            <dl className="mt-3.5 grid grid-cols-2 gap-2">
              {[
                { k: "Observed LST", v: `${panelLocation.lst.toFixed(1)} °C`, col: "text-rose-600 dark:text-rose-400" },
                { k: "Model LST", v: `${panelLocation.predictedLst.toFixed(1)} °C`, col: "text-purple-600 dark:text-purple-400" },
                { k: "NDVI (Green)", v: panelLocation.ndvi.toFixed(2), col: "text-emerald-600 dark:text-emerald-400" },
                { k: "NDWI (Water)", v: panelLocation.ndwi.toFixed(2), col: "text-sky-600 dark:text-sky-400" },
                { k: "NDBI (Built)", v: panelLocation.ndbi.toFixed(2), col: "text-orange-600 dark:text-orange-400" },
                { k: "Primary Driver", v: panelLocation.dominantFactor, col: "text-foreground font-bold" },
              ].map((row) => (
                <div key={row.k} className="rounded-xl border border-border/60 bg-muted/30 p-2.5">
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{row.k}</dt>
                  <dd className={cn("num mt-0.5 text-sm font-extrabold", row.col)}>{row.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-4">
              <AiAnalysisFlow location={panelLocation} />
            </div>
          </motion.aside>
        </AnimatePresence>
      ) : null}
    </div>
  );
}