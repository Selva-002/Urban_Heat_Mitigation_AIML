# UrbanHeatAI — Urban Heat Island Intelligence & Mitigation Platform

An AI-driven climate platform for mapping, predicting, and mitigating Land Surface Temperature (LST) and Urban Heat Island (UHI) hotspots across Chennai, Tamil Nadu, India.

---

## 🌟 System Overview

UrbanHeatAI connects satellite remote sensing data (Landsat 8 OLI/TIRS) with machine learning algorithms and an interactive web command center.

```mermaid
flowchart LR
    Satellite["Landsat 8 Satellite Imagery (GEE)"] --> Preprocessing["Data Cleaning & Preprocessing"]
    Preprocessing --> Features["Spectral Indices: NDVI, NDWI, NDBI"]
    Features --> RFModel["Random Forest Regressor (models/random_forest_model.pkl)"]
    Features --> Severity["Heat Severity Scoring Engine"]
    RFModel --> FastAPI["FastAPI ML REST Backend (api/main.py:8000)"]
    Severity --> FastAPI
    FastAPI --> Frontend["URBANCOOLX Web Dashboard (cool-city-lab:5173)"]
```

---

## 📊 Machine Learning Model Details

- **Algorithm**: Random Forest Regressor (`scikit-learn`)
- **Target Variable**: Land Surface Temperature ($LST$ in °C)
- **Features**:
  - `NDVI` (Normalized Difference Vegetation Index)
  - `NDWI` (Normalized Difference Water Index)
  - `NDBI` (Normalized Difference Built-up Index)
- **Training Samples**: 179,803 pixels
- **Testing Samples**: 44,951 pixels
- **Model Metrics**:
  - $R^2$ Score: **0.434**
  - MAE: **1.352 °C**
  - RMSE: **1.727 °C**
- **Feature Importance**:
  1. **NDBI (Built-up Index)**: 59.14%
  2. **NDWI (Water Index)**: 20.64%
  3. **NDVI (Vegetation Index)**: 20.22%

---

## 🚀 Quickstart & Running

### Option 1: Run Full Stack with One Command
```bash
python run_project.py
```
This automatically boots:
- 📡 **FastAPI ML API Backend**: [http://127.0.0.1:8000](http://127.0.0.1:8000) (Interactive Swagger Docs at `/docs`)
- 💻 **Interactive Web App**: [http://localhost:5173](http://localhost:5173)

### Option 2: Run Separately

#### 1. Backend ML API
```bash
uvicorn api.main:app --reload --port 8000
```

#### 2. Frontend React Application
```bash
cd cool-city-lab
npm run dev
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service health and ML model status |
| `GET` | `/api/model/metrics` | Model performance, residuals, and feature importance |
| `GET` | `/api/locations` | Key Chennai hotspot locations and stats |
| `GET` | `/api/hotspots` | Ranked high-risk heat zones in Chennai |
| `POST` | `/api/predict` | Real-time LST inference given NDVI, NDWI, NDBI |
| `POST` | `/api/simulate` | Scenario simulator for urban cooling interventions |
| `POST` | `/api/recommend` | Generates targeted urban planning recommendations |

---

## 📁 Repository Structure

```
UrbanHeatAI/
├── api/
│   └── main.py                     # FastAPI ML inference & data backend
├── models/
│   └── random_forest_model.pkl      # Trained Random Forest regression model
├── data/
│   ├── Chennai_Urban_Heat_Dataset_2024 (1).csv
│   ├── Chennai_Clean_Dataset.csv
│   ├── Chennai_Heat_Hotspots.csv
│   └── Chennai_AI_Recommendations.csv
├── scripts/
│   ├── 01preprocessing.py          # Data cleaning & normalization
│   ├── 02eda.py                    # Exploratory Data Analysis & plots
│   ├── 03trainmodel.py             # Random Forest model training & export
│   ├── 04heathotspots.py           # Hotspot identification
│   └── 05airecommendation.py       # Severity scoring & recommendation logic
├── outputs/                        # Correlation matrix & distribution plots
├── cool-city-lab/                  # Vite + React + TanStack Start UI
│   ├── src/
│   │   ├── components/             # Map, AI, sections, charts, UI
│   │   ├── data/                   # Types, locations, and model data
│   │   ├── lib/api.ts              # API client connecting frontend to backend
│   │   └── routes/                 # Heat Map, Prediction, Risk, Mitigation
└── run_project.py                  # Full-stack orchestrator
```