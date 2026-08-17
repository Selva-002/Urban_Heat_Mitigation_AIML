import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPinned, Sparkles, SlidersHorizontal, ArrowRight } from "lucide-react";
import { KpiGrid } from "@/components/sections/KpiGrid";
import { FeatureImportance } from "@/components/sections/FeatureImportance";
import { RiskDonut } from "@/components/sections/RiskDonut";
import { HeatAtlas } from "@/components/map/HeatAtlas";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "URBANCOOLX — Urban Heat Intelligence for Chennai" },
      { name: "description", content: "AI-powered urban heat island mapping, prediction and mitigation planning for Chennai." },
      { property: "og:title", content: "URBANCOOLX — Urban Heat Intelligence for Chennai" },
      { property: "og:description", content: "Map, predict and cool Chennai's urban heat islands." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Climate Intelligence · Chennai"
        title="Cities are heating. We can map it, predict it, and cool it."
        intro="URBANCOOLX transforms Landsat 8 satellite thermal & spectral telemetry into actionable ward-level heat intelligence — identifying dominant heat drivers and prioritizing nature-based cooling interventions."
        actions={
          <>
            <Button asChild size="default" className="rounded-2xl gap-2 font-semibold shadow-md shadow-primary/20">
              <Link to="/heat-map">
                <MapPinned className="h-4 w-4" />
                <span>Open Heat Atlas</span>
              </Link>
            </Button>
            <Button asChild variant="outline" size="default" className="rounded-2xl gap-2 font-semibold border-border/80 bg-card">
              <Link to="/mitigation">
                <SlidersHorizontal className="h-4 w-4" />
                <span>Plan Mitigation</span>
              </Link>
            </Button>
          </>
        }
      />
      
      <KpiGrid />
      
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-foreground">Interactive Surface Temperature Atlas</h2>
            <p className="text-xs text-muted-foreground">Spatial distribution of LST across Chennai wards.</p>
          </div>
          <Button asChild variant="ghost" size="sm" className="rounded-xl text-xs gap-1">
            <Link to="/heat-map">
              <span>Full Screen Atlas</span>
              <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </div>
        <HeatAtlas height="480px" compact />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <FeatureImportance />
        <RiskDonut />
      </div>
    </div>
  );
}
