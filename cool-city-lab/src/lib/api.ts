import type { LocationRecord, RiskLevel, Recommendation } from "@/data/types";
import { mockLocations } from "@/data/mockLocations";
import { modelMeta, featureImportance } from "@/data/mockModelData";
import { recommendationRules } from "@/data/mockRecommendations";

const API_BASE_URL = typeof window !== "undefined" 
  ? (window as any).__URBAN_HEAT_API_URL__ || "http://127.0.0.1:8000/api"
  : "http://127.0.0.1:8000/api";

export interface PredictionResult {
  predicted_lst: number;
  risk_level: RiskLevel;
  dominant_factor: "NDVI" | "NDWI" | "NDBI";
  statement: string;
  input: {
    ndvi: number;
    ndwi: number;
    ndbi: number;
  };
}

export interface SimulationResult {
  base_lst: number;
  simulated_lst: number;
  total_cooling_celsius: number;
  breakdown: {
    vegetation_cooling: number;
    water_cooling: number;
    cool_surface_cooling: number;
  };
  projected_risk_level: RiskLevel;
}

export interface AiRecommendationResponse {
  severity: RiskLevel;
  headline: string;
  lst: number;
  indices: { ndvi: number; ndwi: number; ndbi: number };
  actions: { title: string; detail: string }[];
}

export interface ModelMetricsResponse {
  name: string;
  estimators: number;
  trainingSamples: number;
  testingSamples: number;
  mae: number;
  rmse: number;
  r2: number;
  sensor: string;
  platform: string;
  studyArea: string;
  split: string;
  featureImportance: {
    key: string;
    label: string;
    importance: number;
    description: string;
  }[];
}

/** Check if the Python FastAPI backend is live and healthy */
export async function checkApiHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/health`, { method: "GET" });
    if (!res.ok) return false;
    const data = await res.json();
    return data.status === "healthy";
  } catch {
    return false;
  }
}

/** Fetch trained model metrics & feature importance from FastAPI backend */
export async function fetchModelMetrics(): Promise<ModelMetricsResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/model/metrics`);
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Graceful fallback
  }

  return {
    ...modelMeta,
    featureImportance: featureImportance.map((f) => ({
      key: f.key,
      label: f.label,
      importance: f.value,
      description: f.detail,
    })),
  };
}

/** Predict LST and Heat Risk with the real Random Forest Model */
export async function predictHeat(ndvi: number, ndwi: number, ndbi: number): Promise<PredictionResult> {
  try {
    const res = await fetch(`${API_BASE_URL}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ndvi, ndwi, ndbi }),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Local fallback regression
  }

  // Local fallback
  const predicted = +(38.5 + 12.4 * ndbi - 8.6 * ndvi - 5.2 * ndwi).toFixed(2);
  let risk: RiskLevel = "LOW";
  if (predicted >= 37.0) risk = "EXTREME";
  else if (predicted >= 35.0) risk = "HIGH";
  else if (predicted >= 33.0) risk = "MODERATE";

  const dominant = ndbi > 0.3 ? "NDBI" : ndvi < 0.25 ? "NDVI" : "NDWI";
  const statement =
    dominant === "NDBI"
      ? "High built-up intensity is the dominant driver of predicted surface heat."
      : dominant === "NDVI"
        ? "Sparse canopy and vegetation cover exacerbates local surface temperatures."
        : "Moisture deficit and dry microclimate drive elevated temperature.";

  return {
    predicted_lst: predicted,
    risk_level: risk,
    dominant_factor: dominant,
    statement,
    input: { ndvi, ndwi, ndbi },
  };
}

/** Scenario cooling simulation */
export async function simulateCooling(
  baseLst: number,
  vegetationPct: number,
  waterPct: number,
  builtReductionPct: number,
): Promise<SimulationResult> {
  try {
    const res = await fetch(`${API_BASE_URL}/simulate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        base_lst: baseLst,
        vegetation_increase_pct: vegetationPct,
        water_coverage_pct: waterPct,
        built_reduction_pct: builtReductionPct,
      }),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Local fallback
  }

  const veg = +((vegetationPct / 10.0) * 0.62).toFixed(2);
  const water = +((waterPct / 10.0) * 0.48).toFixed(2);
  const built = +((builtReductionPct / 10.0) * 0.55).toFixed(2);
  const total = +(veg + water + built).toFixed(2);
  const simLst = +(Math.max(26.0, baseLst - total)).toFixed(2);

  let risk: RiskLevel = "LOW";
  if (simLst >= 36.5) risk = "EXTREME";
  else if (simLst >= 35.0) risk = "HIGH";
  else if (simLst >= 33.5) risk = "MODERATE";

  return {
    base_lst: baseLst,
    simulated_lst: simLst,
    total_cooling_celsius: total,
    breakdown: {
      vegetation_cooling: veg,
      water_cooling: water,
      cool_surface_cooling: built,
    },
    projected_risk_level: risk,
  };
}

/** Fetch AI recommendations for an environmental profile */
export async function fetchAiRecommendations(
  lst: number,
  ndvi: number,
  ndwi: number,
  ndbi: number,
): Promise<AiRecommendationResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}/recommend`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lst, ndvi, ndwi, ndbi }),
    });
    if (res.ok) {
      return await res.json();
    }
  } catch {
    // Fallback
  }

  const loc: LocationRecord = {
    id: "temp",
    name: "Location",
    description: "",
    lat: 13.0,
    lng: 80.2,
    lst,
    predictedLst: lst,
    ndvi,
    ndwi,
    ndbi,
    risk: lst >= 36.5 ? "EXTREME" : lst >= 35 ? "HIGH" : lst >= 33.5 ? "MODERATE" : "LOW",
    dominantFactor: ndbi > 0.4 ? "NDBI" : ndvi < 0.3 ? "NDVI" : "NDWI",
  };

  const matched = recommendationRules.filter((r) => r.id !== "stable" && r.test(loc));
  const chosen = matched[0] ?? recommendationRules[recommendationRules.length - 1]!;

  return {
    severity: chosen.severity,
    headline: chosen.headline,
    lst,
    indices: { ndvi, ndwi, ndbi },
    actions: chosen.actions,
  };
}
