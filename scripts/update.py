"""يضيف أسعار الأيام الناقصة ويكتب data.js. مكتبة بايثون الأساسية فقط، من غير مفاتيح."""
import csv, io, json, os, re, tarfile, urllib.request
H = os.path.dirname(os.path.abspath(__file__))
F = f"{H}/history.csv"
rows = {r["date"]: [float(r["xauusd"]), float(r["xauegp"])] for r in csv.DictReader(open(F))}
last = max(rows)
get = lambda u: urllib.request.urlopen(u, timeout=60).read()
bad = []
meta = json.loads(get("https://registry.npmjs.org/@fawazahmed0/currency-api"))["versions"]
for v, m in meta.items():
    if not re.fullmatch(r"20\d\d\.\d+\.\d+", v): continue
    day = "%04d-%02d-%02d" % tuple(map(int, v.split(".")))
    if day <= last: continue
    t = tarfile.open(fileobj=io.BytesIO(get(m["dist"]["tarball"])))
    x = json.load(t.extractfile("package/v1/currencies/xau.min.json"))
    usd, egp = x["xau"].get("usd"), x["xau"].get("egp")
    pu, pe = rows[max(rows)]
    if not usd or not egp or abs(usd / pu - 1) > .25 or abs(egp / pe - 1) > .6:
        print("skip", day, usd, egp); bad.append(day); continue
    rows[x["date"]] = [round(usd, 2), round(egp, 1)]
with open(F, "w", newline="") as f:
    w = csv.writer(f, lineterminator="\n"); w.writerow(["date", "xauusd", "xauegp"])
    w.writerows([d, *rows[d]] for d in sorted(rows))
open(f"{H}/../data.js", "w").write("window.GOLD=" + json.dumps([[d, *rows[d]] for d in sorted(rows)], separators=(",", ":")).replace("],[", "],\n[") + ";\n")
print(len(rows), "days, last", max(rows), rows[max(rows)])
if bad: raise SystemExit(f"suspicious prices skipped: {bad}")
