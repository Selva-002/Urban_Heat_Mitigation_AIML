import { createFileRoute } from "@tanstack/react-router";
import { CoolerCitySimulator } from "@/components/sections/CoolerCitySimulator";
import { RecommendationPanel } from "@/components/sections/RecommendationPanel";
import { PageHeader } from "@/components/shared/PageHeader";
import { LocationSelect } from "@/components/shared/LocationSelect";

export const Route = createFileRoute("/mitigation")({
  head: () => ({
    meta: [
      { title: "Mitigation Planner — URBANCOOLX" },
      { name: "description", content: "Rule-based cooling recommendations and a what-if simulator for Chennai wards." },
      { property: "og:title", content: "Mitigation Planner — URBANCOOLX" },
      { property: "og:description", content: "Simulate greening, water and built-up interventions and see the cooling response." },
    ],
  }),
  component: MitigationPage,
});

function MitigationPage() {
  return (
    <div className="space-y-8 p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      <PageHeader
        eyebrow="Mitigation Engine"
        title="From thermal diagnosis to cooling action"
        intro="Actionable recommendations tailored to each ward's specific environmental profile. Simulate nature-based solutions and evaluate projected temperature reductions."
        actions={<LocationSelect className="w-60 shadow-sm" />}
      />
      <CoolerCitySimulator />
      <RecommendationPanel />
    </div>
  );
}
