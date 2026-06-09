import os
import pandas as pd
import psycopg2
from dotenv import load_dotenv

load_dotenv(".env.local")

df = pd.read_csv("data/adultDaily_All_BON_2025_10YearAvg.csv")

# Map base column -> species label
species_cols = {
    "Chin": "Chinook", "JChin": "Jack Chinook",
    "Stlhd": "Steelhead", "WStlhd": "Wild Steelhead",
    "Sock": "Sockeye", "Coho": "Coho", "JCoho": "Jack Coho",
    "Shad": "Shad", "BTrout": "Bull Trout",
    "Chum": "Chum", "Pink": "Pink",
    "LmpryDay": "Lamprey Day", "LmpryNight": "Lamprey Night", "LmpryLPS": "Lamprey LPS",
}

rows = []
for base, label in species_cols.items():
    # actual counts
    if base in df.columns:
        sub = df[["Project", "Date", base]].copy()
        sub.columns = ["project", "date", "count"]
        sub["species"] = label
        sub["is_10yr_avg"] = False
        rows.append(sub)
    # 10yr averages
    avg_col = base + "10Yr"
    if avg_col in df.columns:
        sub = df[["Project", "Date", avg_col]].copy()
        sub.columns = ["project", "date", "count"]
        sub["species"] = label
        sub["is_10yr_avg"] = True
        rows.append(sub)

long = pd.concat(rows)
long["date"] = pd.to_datetime(long["date"], errors="coerce")
long = long.dropna(subset=["date"])
long["count"] = long["count"].fillna(0).astype(int)

conn = psycopg2.connect(os.environ["DATABASE_URL"])
cur = conn.cursor()
cur.executemany(
    "INSERT INTO adult_passage (date, project, species, count, is_10yr_avg) VALUES (%s, %s, %s, %s, %s)",
    long[["date", "project", "species", "count", "is_10yr_avg"]].itertuples(index=False, name=None)
)
conn.commit()
