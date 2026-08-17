import { useState, useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from "recharts";
import { Cpu, Sparkles, Sliders, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { FeatureImportance } from "@/components/sections/FeatureImportance";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { RiskBadge } from "@/components/shared/RiskBadge";
import { errorDistribution, modelMeta, scatterSamples } from "@/data/mockModelData";
import { predictHeat, type PredictionResult } from "@/lib/api";

export const Route = createFileRoute("/prediction")({
  head: () => ({
    meta: [
      { title: "AI Prediction — URBANCOOLX" },
      { name: "description", content: "Random Forest surface temperature model performance, residuals and feature importance." },
      { property: "og:title", content: "AI Prediction — URBANCOOLX" },
      { property: "og:description", content: "Inspect model accuracy, error distribution and drivers of predicted heat." },
    ],
  }),
  component: PredictionPage,
});

function PredictionPage() {
  const [testNdvi, setTestNdvi] = useState(0.24);
  const [testNdwi, setTestNdwi] = useState(-0.35);
  const [testNdbi, setTestNdbi] = useState(0.45);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const runPrediction = async () => {
    setLoading(true);
    try {
      const res = await predictHeat(testNdvi, testNdwi, testNdbi);
      setPrediction(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runPrediction();
  }, [testNdvi, testNdwi, testNdbi]);

  const metrics = [
    { label: "R²", value: modelMeta.r2.toFixed(3) },
    { label: "RMSE", value: `${modelMeta.rmse} °C` },
    { label: "MAE", value: `${modelMeta.mae} °C` },
    { label: "Trees", value: String(modelMeta.estimators) },
    { label: "Train", value: modelMeta.trainingSamples.toLocaleString() },
    { label: "Test", value: modelMeta.testingSamples.toLocaleString() },
  ];

  return (
    <div className="space-y-6 p-4 sm:p-6">
      <PageHeader
        eyebrow="AI prediction"
        title={modelMeta.name}
        intro={`Trained on ${modelMeta.sensor} imagery via ${modelMeta.platform}, ${modelMeta.split}, for ${modelMeta.studyArea}.`}
      />
      
      {/* Live Inference Sandbox */}
      <section className="card-atlas border-ai/40 bg-ai-soft/30 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/50 pb-4">
          <div className="flex items-center gap-2 text-ai">
            <Cpu className="h-5 w-5" />
            <h2 className="text-base font-bold uppercase tracking-wider">Live Model Inference Playground</h2>
          </div>
          <span className="text-xs text-muted-foreground">Directly query Random Forest Regressor</span>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-3">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-semibold">
                <span>NDVI (Vegetation Index)</span>
                <span className="font-mono text-forest">{testNdvi.toFixed(2)}</span>
              </div>
              <Slider
                className="mt-2"
                min={-0.2}
                max={0.8}
                step={0.01}
                value={[testNdvi]}
                onValueChange={([v]) => setTestNdvi(v ?? 0)}
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold">
                <span>NDWI (Water Index)</span>
                <span className="font-mono text-water">{testNdwi.toFixed(2)}</span>
              </div>
              <Slider
                className="mt-2"
                min={-0.6}
                max={0.4}
                step={0.01}
                value={[testNdwi]}
                onValueChange={([v]) => setTestNdwi(v ?? 0)}
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold">
                <span>NDBI (Built-up Index)</span>
                <span className="font-mono text-heat-high">{testNdbi.toFixed(2)}</span>
              </div>
              <Slider
                className="mt-2"
                min={-0.4}
                max={0.8}
                step={0.01}
                value={[testNdbi]}
                onValueChange={([v]) => setTestNdbi(v ?? 0)}
              />
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-xl border border-border/60 bg-card/70 p-5 text-center lg:col-span-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Predicted Land Surface Temperature
            </p>
            <p className="num mt-2 text-4xl font-extrabold text-ai">
              {prediction ? `${prediction.predicted_lst.toFixed(1)} °C` : "Calculating..."}
            </p>
            {prediction && (
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
                <RiskBadge level={prediction.risk_level} size="sm" />
                <span className="text-xs text-muted-foreground font-medium">
                  Dominant Factor: <strong className="text-foreground">{prediction.dominant_factor}</strong>
                </span>
              </div>
            )}
            <p className="mt-3 text-xs text-muted-foreground">
              {prediction?.statement}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {metrics.map((m) => (
          <div key={m.label} className="card-atlas p-4">
            <p className="num text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{m.label}</p>
            <p className="num mt-1 text-xl font-bold">{m.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <section className="card-atlas p-5">
          <h2 className="text-lg font-semibold">Actual vs predicted LST</h2>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ left: -14, right: 8, top: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.35} />
                <XAxis type="number" dataKey="actual" name="Actual" unit="°C" domain={[30, 40]} tick={{ fontSize: 11 }} />
                <YAxis type="number" dataKey="predicted" name="Predicted" unit="°C" domain={[30, 40]} tick={{ fontSize: 11 }} />
                <ZAxis range={[26, 26]} />
                <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} cursor={{ strokeDasharray: "3 3" }} />
                <Scatter data={scatterSamples} fill="var(--color-ai)" fillOpacity={0.6} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </section>
        <FeatureImportance />
      </div>
      <section className="card-atlas p-5">
        <h2 className="text-lg font-semibold">Residual distribution</h2>
        <div className="mt-4 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={errorDistribution} margin={{ left: -18, right: 8, top: 8 }}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.35} />
              <XAxis dataKey="bin" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 10, fontSize: 12 }} />
              <Bar dataKey="count" fill="var(--color-ai)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}

