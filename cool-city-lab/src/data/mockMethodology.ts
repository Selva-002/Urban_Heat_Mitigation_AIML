import type { MethodologyNode } from "./types";

export const methodologyNodes: MethodologyNode[] = [
  {
    id: "landsat",
    label: "Landsat 8",
    group: "Acquisition",
    summary: "OLI/TIRS surface reflectance and thermal scenes over Chennai.",
    detail:
      "Cloud-filtered Collection 2 Level-2 scenes covering the study window. Thermal band B10 supplies brightness temperature; optical bands supply the spectral indices.",
  },
  {
    id: "gee",
    label: "Google Earth Engine",
    group: "Acquisition",
    summary: "Cloud-side compositing and export of the study-area stack.",
    detail:
      "Scenes are masked, median-composited and clipped to the Chennai boundary, then exported as raster tiles for local processing.",
  },
  {
    id: "preprocessing",
    label: "Preprocessing",
    group: "Preparation",
    summary: "Cloud masking, resampling and co-registration to a 30 m grid.",
    detail:
      "QA_PIXEL bit masking removes cloud and shadow. All bands are resampled to a common 30 m grid and nodata pixels are dropped before index computation.",
  },
  {
    id: "indices",
    label: "NDVI / NDWI / NDBI",
    group: "Preparation",
    summary: "Three normalised difference indices describe the surface.",
    detail:
      "NDVI captures vegetation density, NDWI water and moisture, NDBI built-up intensity. Together they form the model's predictor space.",
    formula: "NDVI = (NIR − RED)/(NIR + RED)   NDWI = (GREEN − NIR)/(GREEN + NIR)   NDBI = (SWIR − NIR)/(SWIR + NIR)",
  },
  {
    id: "lst",
    label: "LST",
    group: "Preparation",
    summary: "Land surface temperature retrieved from the thermal band.",
    detail:
      "Brightness temperature is corrected with emissivity derived from the NDVI-threshold method to produce land surface temperature in °C.",
    formula: "LST = BT / (1 + (λ · BT / ρ) · ln ε) − 273.15",
  },
  {
    id: "training",
    label: "Training data",
    group: "Modelling",
    summary: "224,754 pixel samples split 80/20.",
    detail:
      "179,803 training and 44,951 testing samples, stratified across risk classes so extreme pixels are not under-represented.",
  },
  {
    id: "rf",
    label: "Random Forest",
    group: "Modelling",
    summary: "Ensemble regression over the three spectral predictors.",
    detail:
      "200 estimators, max depth 18, bootstrap sampling. Feature importance is read from mean impurity decrease across the ensemble.",
  },
  {
    id: "prediction",
    label: "Prediction",
    group: "Modelling",
    summary: "Predicted LST surface with MAE 1.352 °C, RMSE 1.727 °C.",
    detail:
      "R² of 0.434 indicates the three indices explain a meaningful but partial share of surface temperature variance — atmospheric and anthropogenic terms are not modelled.",
  },
  {
    id: "risk",
    label: "Heat Risk",
    group: "Application",
    summary: "Predicted temperature classified into four risk bands.",
    detail:
      "Thresholds at 33.5, 35.0 and 36.5 °C separate Low, Moderate, High and Extreme classes for planning use.",
  },
  {
    id: "mitigation",
    label: "Mitigation",
    group: "Application",
    summary: "Rule-based recommendations mapped to the dominant driver.",
    detail:
      "Each location's index profile triggers a matching intervention set, so guidance follows the measured cause rather than a generic checklist.",
  },
];

export const dataSources = [
  { label: "Sensor", value: "Landsat 8 OLI/TIRS" },
  { label: "Processing platform", value: "Google Earth Engine" },
  { label: "Spatial resolution", value: "30 m (thermal resampled)" },
  { label: "Study area", value: "Chennai, Tamil Nadu, India" },
  { label: "Model", value: "Random Forest Regression" },
  { label: "Dataset in this build", value: "Demo / mock values" },
];