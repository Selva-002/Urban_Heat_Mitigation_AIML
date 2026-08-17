import { heatGrid } from "./mockHeatData";
import type { RiskLevel } from "./types";

export const riskMeta: Record<
  RiskLevel,
  { label: string; color: string; range: string; guidance: string; symbol: string }
> = {
  LOW: {
    label: "Low",
    color: "#2F6B4F",
    range: "< 33.5 °C",
    guidance: "Cooling assets intact — protect existing canopy and water bodies.",
    symbol: "○",
  },
  MODERATE: {
    label: "Moderate",
    color: "#F4B942",
    range: "33.5 – 35.0 °C",
    guidance: "Early-stage warming — add street trees and permeable surfaces.",
    symbol: "◐",
  },
  HIGH: {
    label: "High",
    color: "#E98B4A",
    range: "35.0 – 36.5 °C",
    guidance: "Sustained heat stress — prioritise cool roofs and shade infrastructure.",
    symbol: "◑",
  },
  EXTREME: {
    label: "Extreme",
    color: "#D94A45",
    range: "≥ 36.5 °C",
    guidance: "Immediate intervention — deploy heat shelters and canopy programmes.",
    symbol: "●",
  },
};

export const riskDistribution: { level: RiskLevel; share: number }[] = [
  { level: "LOW", share: 25 },
  { level: "MODERATE", share: 35 },
  { level: "HIGH", share: 28 },
  { level: "EXTREME", share: 12 },
];

export const totalCells = heatGrid.length;

export function cellsByRisk(level: RiskLevel | "ALL") {
  return level === "ALL" ? heatGrid : heatGrid.filter((c) => c.risk === level);
}

export const riskStats = riskDistribution.map((d) => ({
  ...d,
  cells: Math.round((d.share / 100) * totalCells),
  ...riskMeta[d.level],
}));

export const exposureTrend = [
  { year: "2016", extreme: 5, high: 18 },
  { year: "2018", extreme: 7, high: 21 },
  { year: "2020", extreme: 8, high: 24 },
  { year: "2022", extreme: 10, high: 26 },
  { year: "2024", extreme: 12, high: 28 },
];