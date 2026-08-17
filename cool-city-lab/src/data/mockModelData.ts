export const modelMeta = {
  name: "Random Forest Regression",
  estimators: 200,
  maxDepth: 18,
  trainingSamples: 179803,
  testingSamples: 44951,
  mae: 1.352,
  rmse: 1.727,
  r2: 0.434,
  sensor: "Landsat 8 OLI/TIRS",
  platform: "Google Earth Engine",
  studyArea: "Chennai, Tamil Nadu",
  split: "80 / 20 stratified by risk class",
};

export const featureImportance = [
  {
    key: "ndbi" as const,
    label: "NDBI",
    value: 59.14,
    color: "var(--color-heat-high)",
    statement: "Built-up intensity is the dominant feature.",
    detail:
      "Impervious surfaces explain most of the variance the model can resolve. Reducing surface sealing has the largest modelled leverage.",
  },
  {
    key: "ndwi" as const,
    label: "NDWI",
    value: 20.64,
    color: "var(--color-water)",
    statement: "Moisture availability is a secondary control.",
    detail:
      "Water and wet-soil pixels lower predicted temperature, especially along the Adyar and Cooum corridors.",
  },
  {
    key: "ndvi" as const,
    label: "NDVI",
    value: 20.22,
    color: "var(--color-forest)",
    statement: "Vegetation contributes measurable cooling.",
    detail:
      "Canopy density is the most actionable lever for planners even though its raw importance trails NDBI.",
  },
];

/** Deterministic actual-vs-predicted sample for the scatter plot. */
export const scatterSamples = Array.from({ length: 160 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin((i + 1) * n) * 43758.5453;
    return x - Math.floor(x);
  };
  const actual = +(30.5 + r(12.9898) * 9).toFixed(2);
  const error = +((r(78.233) - 0.5) * 4.2).toFixed(2);
  const predicted = +(actual * 0.72 + 9.4 + error).toFixed(2);
  return { actual, predicted, error: +(predicted - actual).toFixed(2) };
});

export const errorDistribution = (() => {
  const bins = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  return bins.map((b) => {
    const count = scatterSamples.filter(
      (s) => s.error >= b - 0.5 && s.error < b + 0.5,
    ).length;
    return { bin: `${b > 0 ? "+" : ""}${b}`, count };
  });
})();

export const learningCurve = [
  { samples: "20k", train: 0.61, test: 0.29 },
  { samples: "50k", train: 0.66, test: 0.35 },
  { samples: "90k", train: 0.69, test: 0.39 },
  { samples: "130k", train: 0.71, test: 0.42 },
  { samples: "180k", train: 0.72, test: 0.434 },
];