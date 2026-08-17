import { createFileRoute } from "@tanstack/react-router";
import { Database, Workflow } from "lucide-react";
import { PageHeader } from "@/components/shared/PageHeader";
import { dataSources, methodologyNodes } from "@/data/mockMethodology";

export const Route = createFileRoute("/methodology")({
  head: () => ({
    meta: [
      { title: "Methodology — URBANCOOLX" },
      { name: "description", content: "Data sources, processing pipeline and modelling assumptions behind URBANCOOLX." },
      { property: "og:title", content: "Methodology — URBANCOOLX" },
      { property: "og:description", content: "How Landsat 8 imagery becomes ward-level heat intelligence." },
    ],
  }),
  component: MethodologyPage,
});

function MethodologyPage() {
  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Scientific Methodology"
        title="From satellite telemetry to cooling decisions"
        intro="A fully transparent and explainable AI architecture: Earth Engine acquisition, radiometric preprocessing, spectral index calculation, Random Forest regression, and spatial intervention rules."
      />
      
      <ol className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {methodologyNodes.map((n, i) => (
          <li key={n.id} className="card-atlas p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <span className="num inline-flex items-center gap-1.5 rounded-xl border border-primary/20 bg-primary/10 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider text-primary">
                Stage {i + 1}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {n.group}
              </span>
            </div>
            
            <h2 className="mt-3 text-lg font-bold text-foreground">{n.label}</h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{n.summary}</p>
            {n.detail ? (
              <div className="mt-3 rounded-2xl border border-border/70 bg-muted/40 p-3">
                <p className="num text-xs font-medium text-foreground">{n.detail}</p>
              </div>
            ) : null}
          </li>
        ))}
      </ol>

      <section className="card-atlas p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-foreground">Data Sources & Platforms</h2>
            <p className="mt-1 text-xs text-muted-foreground">Satellite constellations and software stacks used in the platform.</p>
          </div>
          <span className="grid h-9 w-9 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Database className="h-4 w-4" />
          </span>
        </div>

        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {dataSources.map((d) => (
            <li key={d.label} className="rounded-2xl border border-border/80 bg-muted/30 p-4 transition-colors hover:bg-muted/60">
              <p className="text-sm font-bold text-foreground">{d.label}</p>
              <p className="num mt-1 text-xs font-medium text-muted-foreground">{d.value}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
