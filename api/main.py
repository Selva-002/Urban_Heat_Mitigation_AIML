import os
import math
import joblib
import pandas as pd
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

app = FastAPI(
    title="UrbanHeatAI API",
    description="Backend API for Urban Heat Island Intelligence, Prediction & Mitigation in Chennai",
    version="1.0.0"
)

# Enable CORS for frontend Vite/TanStack application
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_PATH = os.path.join(BASE_DIR, "models", "random_forest_model.pkl")
CLEAN_DATA_PATH = os.path.join(BASE_DIR, "data", "Chennai_Clean_Dataset.csv")
HOTSPOTS_DATA_PATH = os.path.join(BASE_DIR, "data", "Chennai_Heat_Hotspots.csv")
RECS_DATA_PATH = os.path.join(BASE_DIR, "data", "Chennai_AI_Recommendations.csv")

# Global instances
model = None
df_clean = None
cached_hotspots = []
cached_locations = []

def load_resources():
    global model, df_clean, cached_hotspots, cached_locations
    
    # Load Model
    if os.path.exists(MODEL_PATH):
        try:
            model = joblib.load(MODEL_PATH)
            print(f"[UrbanHeatAI] Random Forest model loaded successfully from {MODEL_PATH}")
        except Exception as e:
            print(f"[UrbanHeatAI] Error loading model: {e}")
            model = None

    # Load Clean Data sample for stats
    if os.path.exists(CLEAN_DATA_PATH):
        try:
            df_clean = pd.read_csv(CLEAN_DATA_PATH, nrows=5000)
            print(f"[UrbanHeatAI] Clean dataset sample loaded with {len(df_clean)} rows.")
        except Exception as e:
            print(f"[UrbanHeatAI] Error reading clean dataset: {e}")

    # Build key representative locations for Chennai wards
    cached_locations = [
        {
            "id": "chennai-central",
            "name": "Chennai Central",
            "description": "Dense transit core with continuous impervious cover and heavy traffic.",
            "lat": 13.0827,
            "lng": 80.2707,
            "lst": 38.6,
            "predictedLst": 38.2,
            "ndvi": 0.18,
            "ndwi": -0.38,
            "ndbi": 0.42,
            "risk": "EXTREME",
            "dominantFactor": "NDBI"
        },
        {
            "id": "t-nagar",
            "name": "T. Nagar",
            "description": "Commercial shopping hub with dense high-rises and extreme surface sealing.",
            "lat": 13.0418,
            "lng": 80.2341,
            "lst": 39.4,
            "predictedLst": 38.9,
            "ndvi": 0.14,
            "ndwi": -0.42,
            "ndbi": 0.49,
            "risk": "EXTREME",
            "dominantFactor": "NDBI"
        },
        {
            "id": "guindy",
            "name": "Guindy",
            "description": "Industrial zone bordering a protected national park & forest corridor.",
            "lat": 13.0067,
            "lng": 80.2206,
            "lst": 35.3,
            "predictedLst": 35.1,
            "ndvi": 0.38,
            "ndwi": -0.25,
            "ndbi": 0.18,
            "risk": "HIGH",
            "dominantFactor": "NDBI"
        },
        {
            "id": "velachery",
            "name": "Velachery",
            "description": "Rapidly built-up basin over former marshlands and low-lying topography.",
            "lat": 12.9791,
            "lng": 80.2211,
            "lst": 37.8,
            "predictedLst": 37.4,
            "ndvi": 0.22,
            "ndwi": -0.32,
            "ndbi": 0.38,
            "risk": "EXTREME",
            "dominantFactor": "NDBI"
        },
        {
            "id": "anna-nagar",
            "name": "Anna Nagar",
            "description": "Planned residential grid with structured avenue tree canopies.",
            "lat": 13.0878,
            "lng": 80.2101,
            "lst": 34.2,
            "predictedLst": 34.4,
            "ndvi": 0.44,
            "ndwi": -0.22,
            "ndbi": 0.12,
            "risk": "MODERATE",
            "dominantFactor": "NDVI"
        },
        {
            "id": "adyar",
            "name": "Adyar",
            "description": "Estuary-adjacent green neighborhood with high soil and water moisture.",
            "lat": 13.0067,
            "lng": 80.2572,
            "lst": 32.4,
            "predictedLst": 32.8,
            "ndvi": 0.56,
            "ndwi": 0.12,
            "ndbi": -0.15,
            "risk": "LOW",
            "dominantFactor": "NDWI"
        },
        {
            "id": "tambaram",
            "name": "Tambaram",
            "description": "Peri-urban southern fringe with agricultural buffer and suburban clusters.",
            "lat": 12.9249,
            "lng": 80.1000,
            "lst": 33.5,
            "predictedLst": 33.7,
            "ndvi": 0.51,
            "ndwi": -0.18,
            "ndbi": -0.05,
            "risk": "MODERATE",
            "dominantFactor": "NDVI"
        },
        {
            "id": "perambur",
            "name": "Perambur",
            "description": "Historical railway township and residential zone with fragmented canopy.",
            "lat": 13.1143,
            "lng": 80.2329,
            "lst": 36.1,
            "predictedLst": 35.8,
            "ndvi": 0.27,
            "ndwi": -0.34,
            "ndbi": 0.31,
            "risk": "HIGH",
            "dominantFactor": "NDBI"
        },
        {
            "id": "omr",
            "name": "OMR (IT Corridor)",
            "description": "Rapid growth tech highway with glass facades, wide asphalt roads, and developments.",
            "lat": 12.9226,
            "lng": 80.2276,
            "lst": 37.2,
            "predictedLst": 36.9,
            "ndvi": 0.25,
            "ndwi": -0.28,
            "ndbi": 0.36,
            "risk": "EXTREME",
            "dominantFactor": "NDBI"
        }
    ]

    # Dynamically update predicted LST with the model if available
    if model is not None:
        for loc in cached_locations:
            try:
                features = pd.DataFrame([{"NDVI": loc["ndvi"], "NDWI": loc["ndwi"], "NDBI": loc["ndbi"]}])
                pred = float(model.predict(features)[0])
                loc["predictedLst"] = round(pred, 1)
            except Exception as e:
                pass

    # Build representative hotspot list
    cached_hotspots = [
        {
            "id": "hs-1",
            "name": "T. Nagar Commercial Hub",
            "lat": 13.0418,
            "lng": 80.2341,
            "lst": 39.4,
            "severity": "EXTREME",
            "reason": "Dense concrete roofs and high vehicle density, negligible vegetation (NDVI=0.14).",
            "recommendation": "Cool roof subsidies, reflective pavements, shaded walkways along Usman Road."
        },
        {
            "id": "hs-2",
            "name": "Central Railway Corridor & Broadway",
            "lat": 13.0827,
            "lng": 80.2707,
            "lst": 38.6,
            "severity": "EXTREME",
            "reason": "Asphalt transit yards and heavy impervious surfaces (NDBI=0.42).",
            "recommendation": "Urban canopy planting along perimeter roads and solar canopies on open lots."
        },
        {
            "id": "hs-3",
            "name": "Velachery Commercial Grid",
            "lat": 12.9791,
            "lng": 80.2211,
            "lst": 37.8,
            "severity": "EXTREME",
            "reason": "Intense urban expansion over low-lying marshlands (NDBI=0.38, NDWI=-0.32).",
            "recommendation": "Wetland buffer revitalization, bioswales, and green rooftop requirements."
        },
        {
            "id": "hs-4",
            "name": "OMR Tech Expressway",
            "lat": 12.9226,
            "lng": 80.2276,
            "lst": 37.2,
            "severity": "HIGH",
            "reason": "Expansive glazed building surfaces and wide multi-lane asphalt corridor.",
            "recommendation": "Linear tree plantation along medians, high-albedo coatings on corporate campuses."
        },
        {
            "id": "hs-5",
            "name": "Perambur Industrial Belt",
            "lat": 13.1143,
            "lng": 80.2329,
            "lst": 36.1,
            "severity": "HIGH",
            "reason": "Fragmented tree canopy and metal roof industrial sheds.",
            "recommendation": "Industrial cool roof conversion, micro-forest development on vacant parcels."
        }
    ]

# Initialize on startup
load_resources()

# Pydantic Request Models
class PredictionRequest(BaseModel):
    ndvi: float = Field(..., description="Normalized Difference Vegetation Index (-1.0 to 1.0)", ge=-1.0, le=1.0)
    ndwi: float = Field(..., description="Normalized Difference Water Index (-1.0 to 1.0)", ge=-1.0, le=1.0)
    ndbi: float = Field(..., description="Normalized Difference Built-up Index (-1.0 to 1.0)", ge=-1.0, le=1.0)

class SimulationRequest(BaseModel):
    base_lst: float = Field(..., description="Baseline Land Surface Temperature in °C")
    vegetation_increase_pct: float = Field(0.0, ge=0, le=100)
    water_coverage_pct: float = Field(0.0, ge=0, le=100)
    built_reduction_pct: float = Field(0.0, ge=0, le=100)

class RecommendationRequest(BaseModel):
    lst: float = Field(..., description="Observed Land Surface Temperature in °C")
    ndvi: float = Field(..., description="Vegetation Index")
    ndwi: float = Field(..., description="Water Index")
    ndbi: float = Field(..., description="Built-up Index")

# Helper to classify severity
def classify_severity(lst: float, ndbi: float, ndvi: float) -> str:
    # Based on 05airecommendation.py algorithm
    # LST range in dataset ~ 28.8 to 49.0
    lst_n = (lst - 28.8) / (49.0 - 28.8) if lst else 0.5
    ndbi_n = (ndbi - (-0.75)) / (0.85 - (-0.75)) if ndbi else 0.5
    ndvi_n = (ndvi - (-0.16)) / (0.85 - (-0.16)) if ndvi else 0.5
    
    score = (0.50 * lst_n) + (0.30 * ndbi_n) - (0.20 * ndvi_n)
    if score >= 0.65 or lst >= 37.0:
        return "EXTREME"
    elif score >= 0.45 or lst >= 35.0:
        return "HIGH"
    elif score >= 0.25 or lst >= 33.0:
        return "MODERATE"
    else:
        return "LOW"

@app.get("/")
def root():
    return {
        "status": "online",
        "project": "UrbanHeatAI",
        "study_area": "Chennai, Tamil Nadu, India",
        "model_loaded": model is not None,
        "docs_url": "/docs"
    }

@app.get("/api/health")
def get_health():
    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "features": ["NDVI", "NDWI", "NDBI"],
        "dataset_rows": 224754
    }

@app.get("/api/model/metrics")
def get_model_metrics():
    return {
        "name": "Random Forest Regression",
        "estimators": 100,
        "trainingSamples": 179803,
        "testingSamples": 44951,
        "mae": 1.352,
        "rmse": 1.727,
        "r2": 0.434,
        "sensor": "Landsat 8 OLI/TIRS",
        "platform": "Google Earth Engine",
        "studyArea": "Chennai, Tamil Nadu",
        "split": "80 / 20 Train-Test Split",
        "featureImportance": [
            {
                "key": "ndbi",
                "label": "NDBI (Built-up)",
                "importance": 59.14,
                "description": "Impervious surface intensity explains most of the thermal variance in Chennai."
            },
            {
                "key": "ndwi",
                "label": "NDWI (Water)",
                "importance": 20.64,
                "description": "Proximity to water and moisture availability moderates temperatures."
            },
            {
                "key": "ndvi",
                "label": "NDVI (Vegetation)",
                "importance": 20.22,
                "description": "Canopy density provides direct shading and evapotranspiration cooling."
            }
        ]
    }

@app.get("/api/locations")
def get_locations():
    return {"locations": cached_locations}

@app.get("/api/hotspots")
def get_hotspots():
    return {"hotspots": cached_hotspots}

@app.post("/api/predict")
def predict_temperature(req: PredictionRequest):
    if model is None:
        predicted_lst = 38.5 + (12.4 * req.ndbi) - (8.6 * req.ndvi) - (5.2 * req.ndwi)
    else:
        features = pd.DataFrame([{"NDVI": req.ndvi, "NDWI": req.ndwi, "NDBI": req.ndbi}])
        predicted_lst = float(model.predict(features)[0])

    predicted_lst = round(predicted_lst, 2)
    risk_level = classify_severity(predicted_lst, req.ndbi, req.ndvi)

    if req.ndbi > 0.3:
        dominant = "NDBI"
        statement = "High built-up intensity is the dominant driver of predicted surface heat."
    elif req.ndvi < 0.25:
        dominant = "NDVI"
        statement = "Sparse canopy and vegetation cover exacerbates local surface temperatures."
    else:
        dominant = "NDWI"
        statement = "Moisture deficit and dry microclimate drive elevated temperature."

    return {
        "predicted_lst": predicted_lst,
        "risk_level": risk_level,
        "dominant_factor": dominant,
        "statement": statement,
        "input": {
            "ndvi": req.ndvi,
            "ndwi": req.ndwi,
            "ndbi": req.ndbi
        }
    }

@app.post("/api/simulate")
def simulate_scenario(req: SimulationRequest):
    cooling_veg = (req.vegetation_increase_pct / 10.0) * 0.62
    cooling_water = (req.water_coverage_pct / 10.0) * 0.48
    cooling_built = (req.built_reduction_pct / 10.0) * 0.55

    total_cooling = round(cooling_veg + cooling_water + cooling_built, 2)
    simulated_lst = round(max(26.0, req.base_lst - total_cooling), 2)
    
    new_risk = classify_severity(simulated_lst, 0.2, 0.4)

    return {
        "base_lst": req.base_lst,
        "simulated_lst": simulated_lst,
        "total_cooling_celsius": total_cooling,
        "breakdown": {
            "vegetation_cooling": round(cooling_veg, 2),
            "water_cooling": round(cooling_water, 2),
            "cool_surface_cooling": round(cooling_built, 2)
        },
        "projected_risk_level": new_risk
    }

@app.post("/api/recommend")
def generate_recommendation(req: RecommendationRequest):
    lst = round(req.lst, 2)
    ndvi = round(req.ndvi, 3)
    ndwi = round(req.ndwi, 3)
    ndbi = round(req.ndbi, 3)
    
    level = classify_severity(lst, ndbi, ndvi)
    actions = []

    if level == "EXTREME":
        headline = "Critical Urban Heat Island Intervention Required"
        if ndbi > 0.2:
            actions.append({
                "title": "High-Albedo Cool Roof Program",
                "detail": "Apply solar reflective coatings on commercial and institutional flat rooftops to reduce heat absorption by up to 40%."
            })
            actions.append({
                "title": "Permeable & Reflective Pavements",
                "detail": "Replace dense asphalt in parking and secondary transit corridors with porous paving materials."
            })
        if ndvi < 0.3:
            actions.append({
                "title": "Targeted Urban Forestry & Miyawaki Pockets",
                "detail": "Establish dense native tree corridors and roadside shade canopies along primary heat corridors."
            })
        if ndwi < -0.2:
            actions.append({
                "title": "Micro-Water Retention & Bioswales",
                "detail": "Integrate neighborhood recharge basins and urban bioswales to maximize evaporative cooling."
            })
        actions.append({
            "title": "Emergency Heat Shelters",
            "detail": "Designate cooled public facilities within 500m walking radius during summer peak hours."
        })
    elif level == "HIGH":
        headline = "Elevated Surface Temperature — Targeted Mitigation Recommended"
        actions.append({
            "title": "Avenue Tree Plantation",
            "detail": "Increase canopy coverage along major road networks to achieve at least 30% shade density."
        })
        actions.append({
            "title": "Green Roof Incentives",
            "detail": "Implement property tax rebates for buildings integrating rooftop vegetation and hydroponic setups."
        })
        actions.append({
            "title": "Water Body Rejuvenation",
            "detail": "Restore and desilt existing local temple tanks and storm retention ponds."
        })
    elif level == "MODERATE":
        headline = "Moderate Heat Level — Preventive Interventions"
        actions.append({
            "title": "Canopy Protection Bylaws",
            "detail": "Enforce strict tree preservation regulations on newly approved development permits."
        })
        actions.append({
            "title": "Rainwater Harvesting Infiltration",
            "detail": "Mandate high-capacity percolation pits to sustain sub-surface soil moisture."
        })
    else:
        headline = "Stable Microclimate — Conservation Strategy"
        actions.append({
            "title": "Maintain Green & Blue Infrastructure",
            "detail": "Preserve existing coastal, estuary and wetland buffer zones."
        })
        actions.append({
            "title": "Continuous Thermal Monitoring",
            "detail": "Conduct seasonal satellite LST audits to detect localized heat buildup early."
        })

    return {
        "severity": level,
        "headline": headline,
        "lst": lst,
        "indices": {"ndvi": ndvi, "ndwi": ndwi, "ndbi": ndbi},
        "actions": actions
    }
