import pandas as pd

# Load dataset
df = pd.read_csv("data/Chennai_Clean_Dataset.csv")

# Heat hotspot classification
def classify(lst):
    if lst < 35:
        return "Low"

    elif lst < 40:
        return "Moderate"

    elif lst < 43:
        return "High"

    else:
        return "Extreme"

# Apply classification
df["Heat_Risk"] = df["LST"].apply(classify)

# Count hotspots
print(df["Heat_Risk"].value_counts())

# Save
df.to_csv("data/Chennai_Heat_Hotspots.csv", index=False)

print("\nHeat hotspot dataset created successfully!")