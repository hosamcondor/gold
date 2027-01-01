"""بيشغّل log.py على أسعار صناعية في فولدر مؤقت: الحسم صح، والقديم ما بيتغيرش، والتوقع القديم ما بيتسجلش."""
import csv, json, os, random, shutil, subprocess, sys, tempfile
from datetime import date, timedelta
H = os.path.dirname(os.path.abspath(__file__)); T = tempfile.mkdtemp(); S = f"{T}/scripts"; os.mkdir(S)
for f in ("log.py", "history.csv", "daily.csv", "forecasts.csv"): shutil.copy(f"{H}/{f}", S)
for f in ("model.js", "local.js", "news.js"): shutil.copy(f"{H}/../{f}", T)
random.seed(1); R = list(csv.DictReader(open(f"{S}/history.csv"))); K = list(R[0]); js = lambda f: json.loads(open(f"{T}/{f}").read().split("=", 1)[1].rstrip(";\n"))
tr = lambda d: d.weekday() < 5 and d.strftime("%m-%d") not in ("01-01", "12-25"); M = js("model.js"); before = list(csv.DictReader(open(f"{S}/daily.csv"))); d = date.fromisoformat(R[-1]["date"])
run = lambda: subprocess.run([sys.executable, f"{S}/log.py"], check=True, stdout=subprocess.DEVNULL); n = 0
def add(stale):
    global d
    d += timedelta(1)
    while not tr(d): d += timedelta(1)
    k = 1 + random.gauss(0, .009); R.append({"date": d.isoformat(), "xauusd": float(R[-1]["xauusd"]) * k, "xauegp": float(R[-1]["xauegp"]) * k})
    with open(f"{S}/history.csv", "w", newline="") as f: w = csv.DictWriter(f, K); w.writeheader(); w.writerows(R)
    if not stale: M["asof"] = d.isoformat()
    with open(f"{T}/model.js", "w") as f: f.write("window.MODEL=" + json.dumps(M) + ";\n")
    run(); run()  # مرتين: ما ينفعش يتسجل مكرر
for _ in range(40): add(False)
Q = list(csv.DictReader(open(f"{S}/daily.csv"))); assert Q[:len(before)] == before, "old forecasts changed"
new = Q[len(before):]; assert len(new) >= 120 and len({(r["date"], r["h"]) for r in Q}) == len(Q)
st = list(csv.DictReader(open(f"{S}/stamps.csv"))); assert [r["date"] for r in st] == sorted({r["date"] for r in new}) and all(0 <= (date.fromisoformat(r["date"]) - date.fromisoformat(r["asof"])).days <= 5 and r["logged_at"] for r in st)
c = len(Q); add(True); add(True); add(True); Q2 = list(csv.DictReader(open(f"{S}/daily.csv"))); assert len(Q2) == c + 3, ("stale model logged", len(Q2) - c)  # يوم واحد تأخير مسموح، أكتر لأ
days = [r["date"] for r in R if tr(date.fromisoformat(r["date"]))]; px = {r["date"]: float(r["xauegp"]) for r in R}
for h, r in js("track.js")["rec"].items():
    assert r["n"] > 15
    for x in r["rows"]:
        assert days.index(x["d"]) - days.index(x["m"]) == int(h) and x["a"] == px[x["d"]] and (x["in90"] is None or x["in90"] == (x["lo"] <= x["a"] <= x["hi"]))
shutil.rmtree(T); print("log rules ok")
