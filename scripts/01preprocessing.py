import pandas as pd

df = pd.read_csv(r"C:\Users\selva\OneDrive\Desktop\UrbanHeatAI\data\Chennai_Urban_Heat_Dataset_2024 (1).csv")

df = df.drop(columns=["system:index", ".geo"])

print(df.head())

print("\nColumns after cleaning:")
print(df.columns)

print("\nShape:", df.shape)

df.to_csv("data/Chennai_Clean_Dataset.csv", index=False)

print("Clean dataset saved successfully!")