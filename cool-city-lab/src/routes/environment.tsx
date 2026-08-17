import { createFileRoute } from "@tanstack/react-router";
import { Table, BarChart2 } from "lucide-react";
import { IndexCards } from "@/components/sections/IndexCards";
import { FeatureImportance } from "@/components/sections/FeatureImportance";
import { PageHeader } from "@/components/shared/PageHeader";
import { correlationLabels, correlationMatrix, interpretCorrelation } from "@/data/mockEnvironmentalData";

export const Route = createFileRoute("/environment")({
  head: () => ({
    meta: [
      { title: "Environmental Factors — URBANCOOLX" },
      { name: "description", content: "NDVI, NDWI and NDBI profiles and their correlation with Chennai land surface temperature." },
      { property: "og:title", content: "Environmental Factors — URBANCOOLX" },
      { property: "og:description", content: "Explore vegetation, water and built-up drivers of urban heat." },
    ],
  }),
  component: EnvironmentPage,
});

function EnvironmentPage() {
  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Environmental Factors"
        title="What drives the temperature you see"
        intro="Spectral indices (NDVI, NDWI, NDBI) measure green canopy, moisture levels, and impervious built structures. Select any card to filter layers across the platform."
      />
      
      <IndexCards />
      
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <section className="card-atlas p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-foreground">Correlation Matrix</h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Pearson correlation coefficients between spectral indices and Land Surface Temperature.
              </p>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-primary/10 text-primary">
              <Table className="h-4 w-4" />
            </span>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[28rem] border-separate border-spacing-2 text-center text-xs">
              <thead>
                <tr>
                  <th className="w-20" />
                  {correlationLabels.map((l) => (
                    <th key={l} className="num font-bold text-foreground p-2">{l}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {correlationMatrix.map((row, i) => (
                  <tr key={correlationLabels[i]}>
                    <th className="num text-left font-bold text-foreground p-2">{correlationLabels[i]}</th>
                    {row.map((v, j) => (
                      <td
                        key={j}
                        title={interpretCorrelation(v)}
                        className="num rounded-xl p-3 font-extrabold text-foreground shadow-sm transition-transform duration-150 hover:scale-105"
                        style={{
                          backgroundColor:
                            v >= 0
                              ? `color-mix(in oklab, var(--color-heat-high) ${Math.abs(v) * 65}%, var(--color-card))`
                              : `color-mix(in oklab, var(--color-forest) ${Math.abs(v) * 65}%, var(--color-card))`,
                        }}
                      >
                        {v.toFixed(2)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        
        <FeatureImportance />
      </div>
    </div>
  );
}
