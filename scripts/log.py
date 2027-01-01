"""يسجل توقع النهارده ويحسم القديم بالسعر الفعلي. يكتب forecasts.csv و track.js."""
import csv, json, os
from datetime import date, datetime, timedelta, timezone
H = os.path.dirname(os.path.abspath(__file__)); F = f"{H}/forecasts.csv"
js = lambda n: json.loads(open(f"{H}/../{n}").read().split("=", 1)[1].rstrip(";\n"))
M = js("model.js")
try: N = js("news.js")
except Exception: N = {"net": ""}
P = [r for r in csv.DictReader(open(f"{H}/history.csv")) if date.fromisoformat(r["date"]).weekday() < 5 and r["date"][5:] not in ("01-01", "12-25")]  # أيام التداول بس
ix = {r["date"]: i for i, r in enumerate(P)}; px = [float(r["xauegp"]) for r in P]
K = ["date", "h", "base", "all", "news"]; L = list(csv.DictReader(open(F))) if os.path.exists(F) else []
t = P[-1]["date"]
# سعر يوم t بيطلع أول اليوم، يعني بيعادل إغلاق t-1 في بيانات التوقع. فـ asof لازم يبقى t أو يوم العمل اللي قبله، وبيتسجل مع وقت كتابة التوقع في stamps.csv
fresh = ix.get(M["asof"], -9) >= len(P) - 2
if fresh and not any(r["date"] == t for r in L): L += [{"date": t, "h": h, "base": m["base"]["p"], "all": m["all"]["p"], "news": N["net"]} for h, m in M["h"].items()]
with open(F, "w", newline="") as f: w = csv.DictWriter(f, K, lineterminator="\n"); w.writeheader(); w.writerows(L)
D = f"{H}/daily.csv"; Q = list(csv.DictReader(open(D))) if os.path.exists(D) else []
import math
if fresh and not any(r["date"] == t for r in Q):
    days, e = [], date.fromisoformat(t)
    while len(days) < 21:
        e += timedelta(1)
        if e.weekday() < 5 and e.strftime("%m-%d") not in ("01-01", "12-25"): days.append(e)
    try: LF = json.loads(open(f"{H}/../local.js").read().split("=", 1)[1].rstrip(";\n"))["f"]
    except Exception: LF = 1.0465
    W = 50 / (.875 * LF / 31.1035)  # 50 جنيه في جرام 21، محسوبة على سعر الأوقية
    def f(x, k, h):
        w = sum((b - a).days >= 3 for a, b in zip([date.fromisoformat(t), *days], days[:h]))
        return round(px[-1] * math.exp(x[k] * x["s"] * math.sqrt((h + .3 * w) / (1.06 * h))), 1)
    A = f"{H}/stamps.csv"; new = not os.path.exists(A)  # ملف منفصل، عشان سطور السجل القديمة ما تتغيرش خالص
    with open(A, "a") as s: s.write(("date,asof,logged_at\n" if new else "") + f'{t},{M["asof"]},{datetime.now(timezone.utc):%Y-%m-%dT%H:%MZ}\n')
    Q += [{"date": t, "h": h, "pred": f(x, "m", h), **{k: f(x, k, h) for k in ("lo", "hi", "lo90", "hi90")}, **({"lo100": round(f(x, "m", h) - W, 1), "hi100": round(f(x, "m", h) + W, 1)} if h == 1 else {})} for h in (1, 5, 21) for x in [M["d"][h - 1]]]
with open(D, "w", newline="") as f: w = csv.DictWriter(f, ["date", "h", "pred", "lo", "hi", "lo90", "hi90", "lo100", "hi100"], restval="", lineterminator="\n"); w.writeheader(); w.writerows(Q)
T = {"from": L[0]["date"] if L else t, "logged": len(L), "h": {}}
for h in M["h"]:
    D = [r for r in L if str(r["h"]) == h and r["date"] in ix and ix[r["date"]] + int(h) < len(px)]
    up = [px[ix[r["date"]] + int(h)] > px[ix[r["date"]]] for r in D]
    T["h"][h] = {"n": len(D), "base": sum((float(r["base"]) > .5) == u for r, u in zip(D, up)), "all": sum((float(r["all"]) > .5) == u for r, u in zip(D, up))}
def after(d, h):
    """اليوم رقم h من أيام التداول بعد d"""
    e = date.fromisoformat(d)
    while h:
        e += timedelta(1); h -= e.weekday() < 5 and e.strftime("%m-%d") not in ("01-01", "12-25")
    return e.isoformat()
def rec(h):
    """كل توقعات المدة h: اللي اتحسم منها، وآخر واحد لسه مستني. خطأ err0 هو خطأ اللي يقول «زي النهارده»"""
    A = [r for r in Q if int(r["h"]) == h and r["date"] in ix]; D = [r for r in A if ix[r["date"]] + h < len(px)]; R = []
    for r in D:
        i = ix[r["date"]]; a, b, p = px[i + h], px[i], float(r["pred"]); ok = lambda k: float(r["lo" + k]) <= a <= float(r["hi" + k]) if r.get("lo" + k) else None
        R.append({"m": r["date"], "d": P[i + h]["date"], "p": p, "a": a, "lo": float(r["lo90"] or r["lo"]), "hi": float(r["hi90"] or r["hi"]), "in": ok(""), "in90": ok("90"), "in100": ok("100"), "e": abs(p / a - 1), "e0": abs(b / a - 1)})
    c = lambda k: [sum(x[k] is True for x in R), sum(x[k] is not None for x in R)]; w = A[-1] if A and A[-1] not in D else None
    return {"n": len(R), "in": c("in"), "in90": c("in90"), "in100": c("in100"), "err": round(sum(x["e"] for x in R) / len(R), 5) if R else None, "err0": round(sum(x["e0"] for x in R) / len(R), 5) if R else None,
            "rows": [{k: v for k, v in x.items() if k not in ("e", "e0")} for x in R[-60:]], "next": {"m": w["date"], "d": after(w["date"], h), "p": float(w["pred"]), "lo": float(w["lo90"] or w["lo"]), "hi": float(w["hi90"] or w["hi"])} if w else None}
def day(r):
    i = ix[r["date"]] + 1; a = px[i]; ok = lambda lo, hi: float(r[lo]) <= a <= float(r[hi]) if r.get(lo) else None
    return {"d": P[i]["date"], "p": float(r["pred"]), "a": a, "in": ok("lo", "hi"), "in90": ok("lo90", "hi90"), "in100": ok("lo100", "hi100")}
W = [day(r) for r in Q if str(r["h"]) == "1" and r["date"] in ix and ix[r["date"]] + 1 < len(px)]
T["rec"] = {str(h): rec(h) for h in (1, 5, 21)}; T["days"] = W[-30:]; T["hit"] = {k: [sum(x[k] is True for x in W), sum(x[k] is not None for x in W)] for k in ("in", "in90", "in100")}
open(f"{H}/../track.js", "w").write("window.TRACK=" + json.dumps(T) + ";\n"); print(T)
