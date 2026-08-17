import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Check, Loader2, Sparkles, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RiskBadge } from "@/components/shared/RiskBadge";
import { useAppStore } from "@/store/useAppStore";
import { predictHeat } from "@/lib/api";
import type { LocationRecord } from "@/data/types";

const STEPS = [
  "Reading environmental indicators",
  "Extracting NDVI, NDWI & NDBI indices",
  "Running Random Forest inference",
  "Evaluating feature importance",
  "Generating actionable mitigation plan",
];

function fallbackStatementFor(l: LocationRecord) {
  if (l.dominantFactor === "NDBI")
    return "High built-up intensity is the dominant contributor to the predicted heat condition.";
  if (l.dominantFactor === "NDVI")
    return "Vegetation cover is the strongest control here — canopy loss would raise predicted temperature sharply.";
  return "Water and moisture availability is the strongest control on the predicted heat condition at this location.";
}

export function AiAnalysisFlow({ location }: { location: LocationRecord }) {
  const [step, setStep] = useState(-1);
  const [livePredictedTemp, setLivePredictedTemp] = useState<number | null>(null);
  const assessment = useAppStore((s) => s.aiAssessment);
  const setAssessment = useAppStore((s) => s.setAiAssessment);
  const setFeature = useAppStore((s) => s.setFeature);
  const running = step >= 0 && step < STEPS.length;
  const done = assessment?.locationId === location.id;

  useEffect(() => {
    setStep(-1);
    setLivePredictedTemp(null);
  }, [location.id]);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(async () => {
      const next = step + 1;
      setStep(next);
      if (next === STEPS.length) {
        try {
          const res = await predictHeat(location.ndvi, location.ndwi, location.ndbi);
          setLivePredictedTemp(res.predicted_lst);
          setAssessment({
            locationId: location.id,
            statement: res.statement,
            risk: res.risk_level,
            dominantFactor: res.dominant_factor,
          });
          setFeature(res.dominant_factor.toLowerCase() as "ndvi" | "ndwi" | "ndbi");
        } catch {
          setAssessment({
            locationId: location.id,
            statement: fallbackStatementFor(location),
            risk: location.risk,
            dominantFactor: location.dominantFactor,
          });
          setFeature(location.dominantFactor.toLowerCase() as "ndvi" | "ndwi" | "ndbi");
        }
      }
    }, 420);
    return () => clearTimeout(t);
  }, [running, step, location, setAssessment, setFeature]);

  return (
    <div className="rounded-xl border border-ai/30 bg-ai-soft/60 p-4">
      <div className="flex items-center gap-2 text-ai">
        <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
        <h3 className="text-sm font-semibold uppercase tracking-wide">AI heat assessment</h3>
      </div>

      {step < 0 && !done ? (
        <>
          <p className="mt-2 text-sm text-muted-foreground">
            Run the demo model on {location.name} to identify the dominant heat driver.
          </p>
          <Button className="mt-3 w-full bg-ai text-primary-foreground hover:bg-ai/90" onClick={() => setStep(0)}>
            Run AI analysis
          </Button>
        </>
      ) : null}

      {running ? (
        <div className="mt-3 space-y-2" aria-live="polite">
          <p className="text-sm font-medium">Analyzing {location.name}…</p>
          {STEPS.map((s, i) => (
            <motion.div
              key={s}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: i <= step ? 1 : 0.35, x: 0 }}
              className="flex items-center gap-2 text-xs"
            >
              {i < step ? (
                <Check className="h-3.5 w-3.5 text-forest" aria-hidden="true" />
              ) : i === step ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-ai" aria-hidden="true" />
              ) : (
                <span className="h-3.5 w-3.5 rounded-full border border-border" aria-hidden="true" />
              )}
              <span>{s}</span>
            </motion.div>
          ))}
        </div>
      ) : null}

      <AnimatePresence>
        {done && !running ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-3 space-y-3"
          >
            <p className="text-sm leading-relaxed">{assessment!.statement}</p>
            {livePredictedTemp !== null && (
              <div className="flex items-center justify-between rounded-lg border border-ai/20 bg-background/60 px-3 py-2 text-xs">
                <span className="text-muted-foreground">Random Forest Prediction:</span>
                <span className="font-mono font-semibold text-ai">{livePredictedTemp.toFixed(1)} °C</span>
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <RiskBadge level={assessment!.risk} size="sm" />
              <span className="num">Dominant: {assessment!.dominantFactor}</span>
              <span className="flex items-center gap-1 font-mono text-[11px] text-ai">
                <Cpu className="h-3 w-3" /> RF Model
              </span>
            </div>
            <Button asChild variant="outline" className="w-full">
              <Link to="/mitigation">View recommendations</Link>
            </Button>
            <button
              type="button"
              className="w-full text-xs text-muted-foreground underline underline-offset-2"
              onClick={() => {
                setAssessment(null);
                setStep(-1);
              }}
            >
              Re-run analysis
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}