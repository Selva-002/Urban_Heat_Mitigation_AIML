import type { LocationRecord, Recommendation } from "./types";

export const recommendationRules: (Recommendation & {
  test: (l: LocationRecord) => boolean;
})[] = [
  {
    id: "critical-heat",
    trigger: "LST > 36 °C",
    headline: "Critical heat intervention",
    severity: "EXTREME",
    test: (l) => l.lst > 36,
    actions: [
      { title: "Shade corridors", detail: "Continuous shaded walking routes along arterial roads." },
      { title: "Tree canopy", detail: "Target 30% canopy on public right-of-way within 5 years." },
      { title: "Cool surfaces", detail: "High-albedo coatings on bus depots, markets and schools." },
      { title: "Heat shelters", detail: "Cooled public rooms within a 10-minute walk of dense blocks." },
    ],
  },
  {
    id: "high-ndbi",
    trigger: "NDBI > 0.6",
    headline: "Reduce heat-absorbing built surfaces",
    severity: "HIGH",
    test: (l) => l.ndbi > 0.6,
    actions: [
      { title: "Cool roofs", detail: "Reflective roof retrofit programme for commercial rooftops." },
      { title: "Reflective pavement", detail: "Light-toned resurfacing on parking and service lanes." },
      { title: "Green roofs", detail: "Incentivise rooftop planting on buildings above 500 m²." },
      { title: "Urban shade", detail: "Pergolas and shade sails over transit stops and markets." },
    ],
  },
  {
    id: "low-ndvi",
    trigger: "NDVI < 0.3",
    headline: "Increase vegetation coverage",
    severity: "HIGH",
    test: (l) => l.ndvi < 0.3,
    actions: [
      { title: "Tree planting", detail: "Native species along medians and footpaths." },
      { title: "Urban parks", detail: "Convert vacant municipal plots into pocket parks." },
      { title: "Green corridors", detail: "Link fragmented green patches into continuous corridors." },
    ],
  },
  {
    id: "low-ndwi",
    trigger: "NDWI < 0.2",
    headline: "Improve water and moisture availability",
    severity: "MODERATE",
    test: (l) => l.ndwi < 0.2,
    actions: [
      { title: "Water-body restoration", detail: "Desilt and re-connect neighbourhood tanks (eris)." },
      { title: "Rainwater harvesting", detail: "Enforce recharge structures on all new plots." },
      { title: "Blue-green infrastructure", detail: "Bioswales and permeable edges along stormwater drains." },
    ],
  },
  {
    id: "stable",
    trigger: "All indicators within range",
    headline: "Maintain existing cooling assets",
    severity: "LOW",
    test: () => true,
    actions: [
      { title: "Protect canopy", detail: "Preserve mature trees during road-widening works." },
      { title: "Monitor", detail: "Continue seasonal LST monitoring to detect drift early." },
    ],
  },
];

export function recommendationsFor(location: LocationRecord): Recommendation[] {
  const matched = recommendationRules.filter((r) => r.id !== "stable" && r.test(location));
  if (matched.length === 0) return [recommendationRules[recommendationRules.length - 1]!];
  return matched;
}

export const problemOptions = [
  { id: "ndbi", label: "High built-up intensity" },
  { id: "ndvi", label: "Low vegetation" },
  { id: "ndwi", label: "Low water availability" },
  { id: "lst", label: "Extreme temperature" },
] as const;

export const interventionOptions = [
  { id: "trees", label: "Tree plantation" },
  { id: "roofs", label: "Cool roofs" },
  { id: "water", label: "Water restoration" },
  { id: "reflective", label: "Reflective surfaces" },
  { id: "corridors", label: "Green corridors" },
] as const;

type ProblemId = (typeof problemOptions)[number]["id"];
type InterventionId = (typeof interventionOptions)[number]["id"];

const impactMatrix: Record<ProblemId, Record<InterventionId, number>> = {
  ndbi: { trees: 2, roofs: 3, water: 1, reflective: 3, corridors: 2 },
  ndvi: { trees: 3, roofs: 1, water: 2, reflective: 1, corridors: 3 },
  ndwi: { trees: 2, roofs: 1, water: 3, reflective: 1, corridors: 2 },
  lst: { trees: 3, roofs: 3, water: 2, reflective: 2, corridors: 3 },
};

const scoreLabel = ["LOW", "LOW", "MEDIUM", "HIGH"] as const;
const priorityLabel = ["LOW", "MEDIUM", "HIGH", "CRITICAL"] as const;

export function planImpact(problem: ProblemId, intervention: InterventionId) {
  const score = impactMatrix[problem][intervention];
  const priorityBoost = problem === "lst" ? 1 : 0;
  return {
    impact: scoreLabel[score]!,
    priority: priorityLabel[Math.min(3, score - 1 + priorityBoost)]!,
    score,
    note:
      score >= 3
        ? "Strong modelled alignment between the problem and this intervention."
        : score === 2
          ? "Partial alignment — pair with a second intervention for meaningful effect."
          : "Weak alignment — this intervention addresses a different driver.",
  };
}