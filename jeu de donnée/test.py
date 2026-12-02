from pathlib import Path

import pandas as pd

csv_path = Path(__file__).resolve().parents[1] / "data" / "brut" / "caract-2025.csv"
df = pd.read_csv(csv_path, sep=";", dtype={"Num_Acc": str}, low_memory=False)

print(df.head(10).to_string(index=False))
# Garder un seul département et les colonnes utiles
