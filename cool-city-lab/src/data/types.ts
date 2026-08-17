export type RiskLevel = "LOW" | "MODERATE" | "HIGH" | "EXTREME";

export type IndexKey = "ndvi" | "ndwi" | "ndbi";

export type MapLayerKey = "lst" | "predicted" | "ndvi" | "ndwi" | "ndbi" | "risk";

export interface LocationRecord {
  id: string;
  name: string;
  description: string;
  lat: number;
  lng: number;
  lst: number;
  predictedLst: number;
  ndvi: number;
  ndwi: number;
  ndbi: number;
  risk: RiskLevel;
  dominantFactor: "NDVI" | "NDWI" | "NDBI";
}

export interface GridCell {
  id: string;
  lat: number;
  lng: number;
  lst: number;
  predictedLst: number;
  ndvi: number;
  ndwi: number;
  ndbi: number;
  risk: RiskLevel;
  nearest: string;
}

export interface LayerDefinition {
  key: MapLayerKey;
  label: string;
  icon: string;
  title: string;
  description: string;
  unit: string;
  legend: { color: string; label: string }[];
}

export interface Recommendation {
  id: string;
  trigger: string;
  headline: string;
  severity: RiskLevel;
  actions: { title: string; detail: string }[];
}

export interface MethodologyNode {
  id: string;
  label: string;
  group: string;
  summary: string;
  detail: string;
  formula?: string;
}