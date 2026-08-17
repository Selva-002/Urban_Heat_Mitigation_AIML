import { createFileRoute } from "@tanstack/react-router";
import { HeatAtlas } from "@/components/map/HeatAtlas";
import { PageHeader } from "@/components/shared/PageHeader";

export const Route = createFileRoute("/heat-map")({
  head: () => ({
    meta: [
      { title: "Heat Atlas — URBANCOOLX" },
      { name: "description", content: "Interactive Chennai land surface temperature atlas with layer switching, hotspot tracking and AI assessment." },
      { property: "og:title", content: "Heat Atlas — URBANCOOLX" },
      { property: "og:description", content: "Explore Chennai's surface heat, vegetation, water and built-up layers." },
    ],
  }),
  component: HeatMapPage,
});

function HeatMapPage() {
  return (
    <div className="space-y-6 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Heat Atlas"
        title="Chennai surface heat, layer by layer"
        intro="Switch between thermal data, spectral indices (NDVI, NDWI, NDBI) and risk layers. Compare observed vs predicted LST and run instant AI assessments on any ward."
      />
      <HeatAtlas height="660px" />
    </div>
  );
}
