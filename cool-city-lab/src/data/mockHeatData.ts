import { mockLocations } from "./mockLocations";
import type { GridCell, LayerDefinition, MapLayerKey, RiskLevel } from "./types";

/** Deterministic pseudo-random so the "satellite grid" is stable between renders. */
function rand(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function classifyRisk(lst: number): RiskLevel {
  if (lst >= 36.5) return "EXTREME";
  if (lst >= 35) return "HIGH";
  if (lst >= 33.5) return "MODERATE";
  return "LOW";
}

/**
 * Mock raster-like grid over Chennai. Each cell mimics one Landsat-8 pixel
 * aggregate. Swap this generator for a GeoTIFF/GeoJSON fetch later.
 */
function buildGrid(): GridCell[] {
  const cells: GridCell[] = [];
  const latMin = 12.88;
  const latMax = 13.18;
  const lngMin = 80.08;
  const lngMax = 80.32;
  const steps = 22;
  let seed = 1;

  for (let i = 0; i < steps; i++) {
    for (let j = 0; j < steps; j++) {
      const lat = latMin + ((latMax - latMin) * (i + 0.5)) / steps;
      const lng = lngMin + ((lngMax - lngMin) * (j + 0.5)) / steps;

      // Inverse-distance blend of the seeded neighbourhood records.
      let wSum = 0;
      let lst = 0;
      let pred = 0;
      let ndvi = 0;
      let ndwi = 0;
      let ndbi = 0;
      let nearest = mockLocations[0]!.name;
      let best = Infinity;

      for (const loc of mockLocations) {
        const d = Math.hypot(loc.lat - lat, loc.lng - lng) + 0.004;
        const w = 1 / (d * d);
        wSum += w;
        lst += loc.lst * w;
        pred += loc.predictedLst * w;
        ndvi += loc.ndvi * w;
        ndwi += loc.ndwi * w;
        ndbi += loc.ndbi * w;
        if (d < best) {
          best = d;
          nearest = loc.name;
        }
      }

      seed += 1;
      const jitter = (rand(seed) - 0.5) * 1.4;
      const finalLst = +(lst / wSum + jitter).toFixed(2);

      cells.push({
        id: `cell-${i}-${j}`,
        lat: +lat.toFixed(4),
        lng: +lng.toFixed(4),
        lst: finalLst,
        predictedLst: +(pred / wSum + jitter * 0.72).toFixed(2),
        ndvi: +clamp01(ndvi / wSum + (rand(seed + 500) - 0.5) * 0.12).toFixed(2),
        ndwi: +clamp01(ndwi / wSum + (rand(seed + 900) - 0.5) * 0.1).toFixed(2),
        ndbi: +clamp01(ndbi / wSum + (rand(seed + 1300) - 0.5) * 0.12).toFixed(2),
        risk: classifyRisk(finalLst),
        nearest,
      });
    }
  }
  return cells;
}

export const heatGrid: GridCell[] = buildGrid();

export const hotspots: GridCell[] = [...heatGrid]
  .sort((a, b) => b.lst - a.lst)
  .filter((cell, idx, arr) =>
    arr
      .slice(0, idx)
      .every((prev) => Math.hypot(prev.lat - cell.lat, prev.lng - cell.lng) > 0.03),
  )
  .slice(0, 5);

/* ---------------------------------- colors --------------------------------- */

const HEAT_STOPS = ["#2F6B4F", "#8FB89B", "#F4B942", "#E98B4A", "#D94A45"];

function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  const out = pa.map((v, i) => Math.round(v + (pb[i]! - v) * t));
  return `rgb(${out[0]}, ${out[1]}, ${out[2]})`;
}

function ramp(stops: string[], t: number) {
  const c = Math.min(0.999, Math.max(0, t)) * (stops.length - 1);
  const i = Math.floor(c);
  return mix(stops[i]!, stops[i + 1] ?? stops[i]!, c - i);
}

export const riskColors: Record<RiskLevel, string> = {
  LOW: "#2F6B4F",
  MODERATE: "#F4B942",
  HIGH: "#E98B4A",
  EXTREME: "#D94A45",
};

export function cellColor(cell: GridCell, layer: MapLayerKey): string {
  switch (layer) {
    case "lst":
      return ramp(HEAT_STOPS, (cell.lst - 31) / 8);
    case "predicted":
      return ramp(HEAT_STOPS, (cell.predictedLst - 31) / 8);
    case "ndvi":
      return ramp(["#F3EFE2", "#C7DCC6", "#8FB89B", "#2F6B4F"], cell.ndvi / 0.7);
    case "ndwi":
      return ramp(["#F3EFE2", "#BEE6E3", "#28A9A1", "#116E73"], cell.ndwi / 0.5);
    case "ndbi":
      return ramp(["#F3EFE2", "#F4D9A8", "#E98B4A", "#B4502B"], cell.ndbi / 0.85);
    case "risk":
      return riskColors[cell.risk];
  }
}

export function cellValue(cell: GridCell, layer: MapLayerKey): string {
  switch (layer) {
    case "lst":
      return `${cell.lst.toFixed(1)} °C`;
    case "predicted":
      return `${cell.predictedLst.toFixed(1)} °C`;
    case "ndvi":
      return cell.ndvi.toFixed(2);
    case "ndwi":
      return cell.ndwi.toFixed(2);
    case "ndbi":
      return cell.ndbi.toFixed(2);
    case "risk":
      return cell.risk;
  }
}

export const mapLayers: LayerDefinition[] = [
  {
    key: "lst",
    label: "LST",
    icon: "thermometer",
    title: "Land Surface Temperature",
    description: "Landsat-8 thermal band retrieval, resampled to 30 m and aggregated per cell.",
    unit: "°C",
    legend: [
      { color: "#2F6B4F", label: "≤ 32" },
      { color: "#8FB89B", label: "33" },
      { color: "#F4B942", label: "35" },
      { color: "#E98B4A", label: "37" },
      { color: "#D94A45", label: "≥ 39" },
    ],
  },
  {
    key: "predicted",
    label: "Predicted LST",
    icon: "bot",
    title: "Random Forest Predicted LST",
    description: "Model output from NDVI, NDWI and NDBI predictors (R² = 0.434).",
    unit: "°C",
    legend: [
      { color: "#2F6B4F", label: "≤ 32" },
      { color: "#8FB89B", label: "33" },
      { color: "#F4B942", label: "35" },
      { color: "#E98B4A", label: "37" },
      { color: "#D94A45", label: "≥ 39" },
    ],
  },
  {
    key: "ndvi",
    label: "NDVI",
    icon: "leaf",
    title: "Vegetation Density",
    description: "Higher values mark canopy and green cover, which generally cools surfaces.",
    unit: "index",
    legend: [
      { color: "#F3EFE2", label: "0.0" },
      { color: "#C7DCC6", label: "0.2" },
      { color: "#8FB89B", label: "0.4" },
      { color: "#2F6B4F", label: "0.7" },
    ],
  },
  {
    key: "ndwi",
    label: "NDWI",
    icon: "droplets",
    title: "Water & Moisture",
    description: "Surface water and soil moisture availability across the study area.",
    unit: "index",
    legend: [
      { color: "#F3EFE2", label: "0.0" },
      { color: "#BEE6E3", label: "0.15" },
      { color: "#28A9A1", label: "0.3" },
      { color: "#116E73", label: "0.5" },
    ],
  },
  {
    key: "ndbi",
    label: "NDBI",
    icon: "building2",
    title: "Built-up Intensity",
    description: "Impervious and heat-absorbing surfaces — the dominant heat driver in Chennai.",
    unit: "index",
    legend: [
      { color: "#F3EFE2", label: "0.0" },
      { color: "#F4D9A8", label: "0.3" },
      { color: "#E98B4A", label: "0.6" },
      { color: "#B4502B", label: "0.85" },
    ],
  },
  {
    key: "risk",
    label: "Heat Risk",
    icon: "flame",
    title: "Urban Heat Risk Class",
    description: "Classified risk bands derived from predicted temperature thresholds.",
    unit: "class",
    legend: [
      { color: "#2F6B4F", label: "Low" },
      { color: "#F4B942", label: "Moderate" },
      { color: "#E98B4A", label: "High" },
      { color: "#D94A45", label: "Extreme" },
    ],
  },
];

export function getLayer(key: MapLayerKey): LayerDefinition {
  return mapLayers.find((l) => l.key === key) ?? mapLayers[0]!;
}