import os
import pandas as pd
import matplotlib.pyplot as plt

# -------------------------------
# Load Dataset
# -------------------------------

df = pd.read_csv("data/Chennai_Clean_Dataset.csv")

# -------------------------------
# Create Output Folder
# -------------------------------

os.makedirs("outputs", exist_ok=True)

# -------------------------------
# Dataset Summary
# -------------------------------

print("="*60)
print("DATASET SUMMARY")
print("="*60)

print(df.head())

print("\nShape :", df.shape)

print("\nColumns")
print(df.columns)

print("\nStatistics")
print(df.describe())

# -------------------------------
# Histograms
# -------------------------------

columns = ["NDVI", "NDWI", "NDBI", "LST"]

for col in columns:

    plt.figure(figsize=(6,4))

    plt.hist(df[col], bins=40)

    plt.title(f"{col} Distribution")

    plt.xlabel(col)

    plt.ylabel("Frequency")

    plt.grid(True)

    plt.savefig(f"outputs/{col}_Histogram.png")

    plt.close()

print("Histograms Saved!")

# -------------------------------
# Scatter Plots
# -------------------------------

features = ["NDVI", "NDWI", "NDBI"]

for feature in features:

    plt.figure(figsize=(6,4))

    plt.scatter(df[feature], df["LST"], s=1)

    plt.title(f"{feature} vs LST")

    plt.xlabel(feature)

    plt.ylabel("LST")

    plt.grid(True)

    plt.savefig(f"outputs/{feature}_vs_LST.png")

    plt.close()

print("Scatter Plots Saved!")

# -------------------------------
# Correlation Matrix
# -------------------------------

corr = df[["NDVI","NDWI","NDBI","LST"]].corr()

print("\nCorrelation Matrix")

print(corr)

plt.figure(figsize=(6,6))

plt.imshow(corr)

plt.xticks(range(len(corr.columns)), corr.columns)

plt.yticks(range(len(corr.columns)), corr.columns)

plt.colorbar()

for i in range(len(corr.columns)):
    for j in range(len(corr.columns)):
        plt.text(j, i,
                 round(corr.iloc[i,j],2),
                 ha='center',
                 va='center')

plt.title("Correlation Matrix")

plt.savefig("outputs/Correlation_Matrix.png")

plt.close()

print("Correlation Matrix Saved!")

print("\nEDA Completed Successfully!")