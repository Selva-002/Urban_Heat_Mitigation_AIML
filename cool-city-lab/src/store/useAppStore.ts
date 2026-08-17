import { create } from "zustand";
import { defaultLocationId, getLocation } from "@/data/mockLocations";
import type { IndexKey, MapLayerKey, RiskLevel } from "@/data/types";

export interface SimulationSettings {
  vegetation: number;
  water: number;
  builtReduction: number;
}

export interface AiAssessment {
  locationId: string;
  statement: string;
  risk: RiskLevel;
  dominantFactor: "NDVI" | "NDWI" | "NDBI";
}

export const defaultSimulation: SimulationSettings = {
  vegetation: 0,
  water: 0,
  builtReduction: 0,
};

interface AppState {
  selectedLocationId: string;
  activeMapLayer: MapLayerKey;
  riskFilter: RiskLevel | "ALL";
  compareMode: boolean;
  hotspotMode: boolean;
  hotspotIndex: number;
  selectedFeature: IndexKey | null;
  simulation: SimulationSettings;
  presentationMode: boolean;
  researchMode: boolean;
  sidebarCollapsed: boolean;
  aiAssessment: AiAssessment | null;
  aiPanelOpen: boolean;
  setLocation: (id: string) => void;
  setLayer: (layer: MapLayerKey) => void;
  setRiskFilter: (r: RiskLevel | "ALL") => void;
  toggleCompare: () => void;
  setHotspotMode: (v: boolean) => void;
  nextHotspot: () => void;
  setFeature: (f: IndexKey | null) => void;
  setSimulation: (s: Partial<SimulationSettings>) => void;
  resetSimulation: () => void;
  togglePresentation: () => void;
  toggleResearch: () => void;
  toggleSidebar: () => void;
  setAiPanelOpen: (v: boolean) => void;
  setAiAssessment: (a: AiAssessment | null) => void;
  resetDashboard: () => void;
}

const initial = {
  selectedLocationId: defaultLocationId,
  activeMapLayer: "lst" as MapLayerKey,
  riskFilter: "ALL" as RiskLevel | "ALL",
  compareMode: false,
  hotspotMode: false,
  hotspotIndex: 0,
  selectedFeature: null,
  simulation: defaultSimulation,
  presentationMode: false,
  researchMode: false,
  aiAssessment: null,
  aiPanelOpen: false,
};

export const useAppStore = create<AppState>((set) => ({
  ...initial,
  sidebarCollapsed: false,
  setLocation: (id) => set({ selectedLocationId: id, aiAssessment: null }),
  setLayer: (activeMapLayer) => set({ activeMapLayer }),
  setRiskFilter: (riskFilter) => set({ riskFilter }),
  toggleCompare: () => set((s) => ({ compareMode: !s.compareMode })),
  setHotspotMode: (v) => set({ hotspotMode: v, hotspotIndex: 0 }),
  nextHotspot: () => set((s) => ({ hotspotIndex: (s.hotspotIndex + 1) % 5 })),
  setFeature: (selectedFeature) => set({ selectedFeature }),
  setSimulation: (s) => set((state) => ({ simulation: { ...state.simulation, ...s } })),
  resetSimulation: () => set({ simulation: defaultSimulation }),
  togglePresentation: () => set((s) => ({ presentationMode: !s.presentationMode })),
  toggleResearch: () => set((s) => ({ researchMode: !s.researchMode })),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setAiPanelOpen: (aiPanelOpen) => set({ aiPanelOpen }),
  setAiAssessment: (aiAssessment) => set({ aiAssessment }),
  resetDashboard: () => set({ ...initial }),
}));

export const useSelectedLocation = () => getLocation(useAppStore((s) => s.selectedLocationId));

/** Illustrative cooling model — replace with a backend scenario endpoint later. */
export const COOLING_COEFFICIENTS = {
  vegetation: 0.062,
  water: 0.048,
  builtReduction: 0.055,
};

export function simulatedTemperature(baseLst: number, s: SimulationSettings) {
  const cooling =
    s.vegetation * COOLING_COEFFICIENTS.vegetation +
    s.water * COOLING_COEFFICIENTS.water +
    s.builtReduction * COOLING_COEFFICIENTS.builtReduction;
  return { simulated: +(baseLst - cooling).toFixed(1), cooling: +cooling.toFixed(1) };
}