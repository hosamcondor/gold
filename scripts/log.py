"""يسجل توقع النهارده ويحسم القديم بالسعر الفعلي. يكتب forecasts.csv و track.js."""
import csv, json, os
from datetime import date
H = os.path.dirname(os.path.abspath(__file__)); F = f"{H}/forecasts.csv"
js = lambda n: json.loads(open(f"{H}/../{n}").read().split("=", 1)[1].rstrip(";\n"))
M = js("model.js")
try: N = js("news.js")
except Exception: N = {"net": ""}
P = [r for r in csv.DictReader(open(f"{H}/history.csv")) if date.fromisoformat(r["date"]).weekday() < 5]
ix = {r["date"]: i for i, r in enumerate(P)}; px = [float(r["xauegp"]) for r in P]
K = ["date", "h", "base", "all", "news"]; L = list(csv.DictReader(open(F))) if os.path.exists(F) else []
t = P[-1]["date"]
fresh = ix.get(M["asof"], -9) >= len(P) - 2  # ما نسجلش توقع قديم على إنه بتاع النهارده
if fresh and not any(r["date"] == t for r in L): L += [{"date": t, "h": h, "base": m["base"]["p"], "all": m["all"]["p"], "news": N["net"]} for h, m in M["h"].items()]
with open(F, "w", newline="") as f: w = csv.DictWriter(f, K, lineterminator="\n"); w.writeheader(); w.writerows(L)
D = f"{H}/daily.csv"; Q = list(csv.DictReader(open(D))) if os.path.exists(D) else []
import math
if fresh and not any(r["date"] == t for r in Q):
    Q += [{"date": t, "h": h, "pred": round(px[-1] * math.exp(M["d"][h - 1]["m"] * M["d"][h - 1]["s"]), 1), "lo": round(px[-1] * math.exp(M["d"][h - 1]["lo"] * M["d"][h - 1]["s"]), 1), "hi": round(px[-1] * math.exp(M["d"][h - 1]["hi"] * M["d"][h - 1]["s"]), 1)} for h in (1, 5, 21)]
with open(D, "w", newline="") as f: w = csv.DictWriter(f, ["date", "h", "pred", "lo", "hi"], lineterminator="\n"); w.writeheader(); w.writerows(Q)
T = {"from": L[0]["date"] if L else t, "logged": len(L), "h": {}}
for h in M["h"]:
    D = [r for r in L if str(r["h"]) == h and r["date"] in ix and ix[r["date"]] + int(h) < len(px)]
    up = [px[ix[r["date"]] + int(h)] > px[ix[r["date"]]] for r in D]
    T["h"][h] = {"n": len(D), "base": sum((float(r["base"]) > .5) == u for r, u in zip(D, up)), "all": sum((float(r["all"]) > .5) == u for r, u in zip(D, up))}
T["days"] = [{"d": P[ix[r["date"]] + 1]["date"], "p": float(r["pred"]), "a": px[ix[r["date"]] + 1], "in": float(r["lo"]) <= px[ix[r["date"]] + 1] <= float(r["hi"])} for r in Q if str(r["h"]) == "1" and r["date"] in ix and ix[r["date"]] + 1 < len(px)][-30:]
open(f"{H}/../track.js", "w").write("window.TRACK=" + json.dumps(T) + ";\n"); print(T)
