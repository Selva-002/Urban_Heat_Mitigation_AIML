import os
import joblib
import pandas as pd

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import (
    mean_absolute_error,
    mean_squared_error,
    r2_score
)

# ===================================================
# Load Dataset
# ===================================================

df = pd.read_csv("data/Chennai_Clean_Dataset.csv")

# ===================================================
# Features & Target
# ===================================================

X = df[["NDVI", "NDWI", "NDBI"]]

y = df["LST"]

# ===================================================
# Train Test Split
# ===================================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.20,
    random_state=42
)

print("Training Samples :", len(X_train))
print("Testing Samples  :", len(X_test))

# ===================================================
# Train Random Forest
# ===================================================

model = RandomForestRegressor(
    n_estimators=100,
    max_depth=16,
    min_samples_leaf=5,
    random_state=42,
    n_jobs=-1
)

print("\nTraining Model...")

model.fit(X_train, y_train)

print("Training Completed!")

# ===================================================
# Prediction
# ===================================================

predictions = model.predict(X_test)

# ===================================================
# Evaluation
# ===================================================

mae = mean_absolute_error(y_test, predictions)
rmse = mean_squared_error(y_test, predictions) ** 0.5
r2 = r2_score(y_test, predictions)

print("\n==============================")
print("MODEL PERFORMANCE")
print("==============================")

print(f"MAE  : {mae:.3f}")
print(f"RMSE : {rmse:.3f}")
print(f"R²   : {r2:.3f}")

# ===================================================
# Feature Importance
# ===================================================

importance = pd.DataFrame({
    "Feature": X.columns,
    "Importance": model.feature_importances_
})

importance = importance.sort_values(
    by="Importance",
    ascending=False
)

print("\nFeature Importance")
print(importance)

# ===================================================
# Save Model
# ===================================================

os.makedirs("models", exist_ok=True)

joblib.dump(model, "models/random_forest_model.pkl", compress=3)

print("\nModel Saved Successfully!")