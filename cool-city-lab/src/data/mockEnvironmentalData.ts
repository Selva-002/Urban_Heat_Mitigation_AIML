import type { IndexKey } from "./types";

export interface IndexProfile {
  key: IndexKey;
  label: string;
  title: string;
  cityValue: number;
  colorVar: string;
  formula: string;
  description: string;
  relationship: string;
  correlationWithLst: number;
  series: { bin: string; index: number; lst: number }[];
}

export const indexProfiles: Record<IndexKey, IndexProfile> = {
  ndvi: {
    key: "ndvi",
    label: "NDVI",
    title: "Vegetation Density",
    cityValue: 0.42,
    colorVar: "var(--color-forest)",
    formula: "NDVI = (NIR − RED) / (NIR + RED)",
    description:
      "Vegetation intercepts radiation and cools through evapotranspiration. Chennai's canopy is unevenly distributed, concentrated in Adyar, Guindy and the western suburbs.",
    relationship: "Vegetation generally contributes to surface cooling.",
    correlationWithLst: -0.51,
    series: [
      { bin: "0.0–0.1", index: 0.05, lst: 37.9 },
      { bin: "0.1–0.2", index: 0.15, lst: 37.0 },
      { bin: "0.2–0.3", index: 0.25, lst: 36.1 },
      { bin: "0.3–0.4", index: 0.35, lst: 35.0 },
      { bin: "0.4–0.5", index: 0.45, lst: 34.1 },
      { bin: "0.5–0.6", index: 0.55, lst: 33.0 },
      { bin: "0.6–0.7", index: 0.65, lst: 32.1 },
    ],
  },
  ndwi: {
    key: "ndwi",
    label: "NDWI",
    title: "Water & Moisture",
    cityValue: 0.28,
    colorVar: "var(--color-water)",
    formula: "NDWI = (GREEN − NIR) / (GREEN + NIR)",
    description:
      "Water bodies, wetlands and moist soils buffer daytime heating. Loss of Chennai's marshland has reduced this buffering capacity.",
    relationship: "Higher moisture availability moderates peak surface temperature.",
    correlationWithLst: 0.4,
    series: [
      { bin: "0.0–0.1", index: 0.05, lst: 37.4 },
      { bin: "0.1–0.2", index: 0.15, lst: 36.5 },
      { bin: "0.2–0.3", index: 0.25, lst: 35.2 },
      { bin: "0.3–0.4", index: 0.35, lst: 34.0 },
      { bin: "0.4–0.5", index: 0.45, lst: 32.6 },
    ],
  },
  ndbi: {
    key: "ndbi",
    label: "NDBI",
    title: "Built-up Intensity",
    cityValue: 0.51,
    colorVar: "var(--color-heat-high)",
    formula: "NDBI = (SWIR − NIR) / (SWIR + NIR)",
    description:
      "Concrete, asphalt and roofing store daytime radiation and release it slowly. This is the strongest single predictor in the trained model.",
    relationship: "Built-up intensity strongly increases surface temperature.",
    correlationWithLst: 0.63,
    series: [
      { bin: "0.2–0.3", index: 0.25, lst: 32.4 },
      { bin: "0.3–0.4", index: 0.35, lst: 33.3 },
      { bin: "0.4–0.5", index: 0.45, lst: 34.4 },
      { bin: "0.5–0.6", index: 0.55, lst: 35.6 },
      { bin: "0.6–0.7", index: 0.65, lst: 36.7 },
      { bin: "0.7–0.8", index: 0.75, lst: 37.9 },
    ],
  },
};

export const indexList = [indexProfiles.ndvi, indexProfiles.ndwi, indexProfiles.ndbi];

export const correlationLabels = ["NDVI", "NDWI", "NDBI", "LST"] as const;

export const correlationMatrix: number[][] = [
  [1.0, -0.96, -0.81, -0.51],
  [-0.96, 1.0, 0.7, 0.4],
  [-0.81, 0.7, 1.0, 0.63],
  [-0.51, 0.4, 0.63, 1.0],
];

export function interpretCorrelation(r: number): string {
  const a = Math.abs(r);
  const strength = a >= 0.9 ? "Very strong" : a >= 0.7 ? "Strong" : a >= 0.4 ? "Moderate" : "Weak";
  if (a === 1) return "Perfect self-correlation (diagonal of the matrix).";
  return `${strength} ${r < 0 ? "negative" : "positive"} relationship.`;
}