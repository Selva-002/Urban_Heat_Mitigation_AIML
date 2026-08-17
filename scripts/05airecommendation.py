import pandas as pd
from sklearn.preprocessing import MinMaxScaler

# ==========================================================
# Load Dataset
# ==========================================================

df = pd.read_csv("data/Chennai_Heat_Hotspots.csv")

# ==========================================================
# Normalize Features
# ==========================================================

scaler = MinMaxScaler()

df["LST_N"] = scaler.fit_transform(df[["LST"]])
df["NDVI_N"] = scaler.fit_transform(df[["NDVI"]])
df["NDWI_N"] = scaler.fit_transform(df[["NDWI"]])
df["NDBI_N"] = scaler.fit_transform(df[["NDBI"]])

# ==========================================================
# AI Heat Severity Score
# ==========================================================

df["Heat_Severity_Score"] = (
    0.50 * df["LST_N"] +
    0.30 * df["NDBI_N"] -
    0.20 * df["NDVI_N"]
)

# ==========================================================
# Heat Severity Level
# ==========================================================

def severity(score):

    if score < 0.25:
        return "Low"

    elif score < 0.50:
        return "Moderate"

    elif score < 0.75:
        return "High"

    else:
        return "Extreme"

df["Heat_Severity_Level"] = df["Heat_Severity_Score"].apply(severity)

# ==========================================================
# AI Recommendation Engine
# ==========================================================

def recommend(row):

    lst = round(row["LST"], 2)
    ndvi = round(row["NDVI"], 3)
    ndwi = round(row["NDWI"], 3)
    ndbi = round(row["NDBI"], 3)

    level = row["Heat_Severity_Level"]

    # ======================================================
    # EXTREME
    # ======================================================

    if level == "Extreme":

        if ndbi > 0 and ndvi < 0.30:

            return (
                f"Extreme Urban Heat Alert: The observed Land Surface Temperature is {lst}°C. "
                f"The vegetation index (NDVI = {ndvi}) is low while the built-up index "
                f"(NDBI = {ndbi}) is relatively high, indicating a dense urban environment "
                "with insufficient green cover. It is strongly recommended to establish "
                "urban forests, increase roadside tree plantations, implement cool roofs, "
                "replace conventional pavements with reflective or permeable materials, "
                "and promote rooftop gardens. These measures can significantly reduce "
                "surface temperatures and improve thermal comfort."
            )

        elif ndwi < -0.35:

            return (
                f"Extreme Urban Heat Alert: This location records a temperature of {lst}°C. "
                f"The water index (NDWI = {ndwi}) suggests limited nearby water resources. "
                "Developing artificial ponds, restoring lakes, implementing rainwater "
                "harvesting systems, and preserving existing water bodies are recommended "
                "to improve evaporative cooling and reduce heat accumulation."
            )

        else:

            return (
                f"Extreme Urban Heat Alert: The measured surface temperature is {lst}°C, "
                "indicating severe heat stress. Immediate interventions such as green roofs, "
                "vertical gardens, reflective roofing materials, shaded public spaces, "
                "and extensive tree plantations should be implemented to enhance urban "
                "climate resilience."
            )

    # ======================================================
    # HIGH
    # ======================================================

    elif level == "High":

        if ndvi < 0.35:

            return (
                f"This location experiences high heat conditions with a Land Surface "
                f"Temperature of {lst}°C and limited vegetation (NDVI = {ndvi}). "
                "Increasing roadside tree plantations, creating neighborhood parks, "
                "expanding green corridors, and restoring degraded green spaces are "
                "recommended to naturally reduce urban temperatures."
            )

        elif ndbi > 0:

            return (
                f"The observed temperature is {lst}°C, while the built-up index "
                f"(NDBI = {ndbi}) indicates significant urban development. "
                "Introducing cool pavements, green roofs, shaded pedestrian pathways, "
                "and sustainable building materials is recommended to reduce heat "
                "absorption and improve outdoor comfort."
            )

        else:

            return (
                f"The location records a relatively high surface temperature of {lst}°C. "
                "Maintaining existing vegetation, increasing tree density, and protecting "
                "urban green spaces will help minimize future heat stress."
            )

    # ======================================================
    # MODERATE
    # ======================================================

    elif level == "Moderate":

        return (
            f"The current Land Surface Temperature is {lst}°C, indicating moderate heat "
            "conditions. Routine maintenance of vegetation, protection of open green "
            "spaces, periodic environmental monitoring, and sustainable urban planning "
            "are recommended to prevent future heat intensification."
        )

    # ======================================================
    # LOW
    # ======================================================

    else:

        return (
            f"This location currently records a Land Surface Temperature of {lst}°C, "
            "which represents relatively low thermal stress. Existing vegetation and "
            "environmental conditions provide effective natural cooling. Continued "
            "conservation of green spaces, water resources, and ecological balance is "
            "recommended to maintain long-term climate resilience."
        )

# Apply Recommendation Engine
df["Recommendation"] = df.apply(recommend, axis=1)

# ==========================================================
# Save Final Dataset
# ==========================================================

output_file = "data/Chennai_AI_Recommendations.csv"

df.to_csv(output_file, index=False)

# ==========================================================
# Display Sample Results
# ==========================================================

print("=" * 80)
print("AI-BASED URBAN HEAT MITIGATION RECOMMENDATIONS")
print("=" * 80)

print(df[[
    "LST",
    "NDVI",
    "NDWI",
    "NDBI",
    "Heat_Severity_Score",
    "Heat_Severity_Level",
    "Recommendation"
]].head())

print("\n")

print("=" * 80)
print("Heat Severity Distribution")
print("=" * 80)

print(df["Heat_Severity_Level"].value_counts())

print("\n")

print("=" * 80)
print("Dataset saved successfully!")
print("Location :", output_file)
print("=" * 80)