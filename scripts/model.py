"""يدرّب ويختبر التوقع ويكتب model.js. يحتاج numpy pandas scikit-learn xlrd.
base = نسبة المرات اللي السعر بالجنيه زاد فيها قبل كده. all = انحدار لوجستي بكل العوامل + مؤشر الحروب.
الاختبار متدرج زمنيًا: كل توقع اتحسب من بيانات انتهت قبله. لو أي مصدر فشل، الملف القديم يفضل زي ما هو."""
import json, os, urllib.request, urllib.parse, time
import warnings; warnings.filterwarnings("ignore")
import numpy as np, pandas as pd, xlrd
from sklearn.linear_model import LogisticRegression as LR
H = os.path.dirname(os.path.abspath(__file__))
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
def load(sym):
    r = json.loads(get(f"https://query1.finance.yahoo.com/v8/finance/chart/{urllib.parse.quote(sym)}?period1=946684800&period2={int(time.time())}&interval=1d"))["chart"]["result"][0]
    ix = pd.to_datetime(r["timestamp"], unit="s", utc=True).tz_convert("America/New_York").tz_localize(None).normalize()
    s = pd.Series(r["indicators"]["quote"][0]["close"], index=ix).astype(float).dropna()
    return s[~s.index.duplicated(keep="last")]
g = load("GC=F"); raw = {k: load(s) for k, s in {"dxy": "DX-Y.NYB", "tnx": "^TNX", "vix": "^VIX", "oil": "CL=F", "fx": "EGP=X"}.items()}
al = lambda k: raw[k].reindex(g.index, method="ffill", limit=5)
fx = al("fx")  # قراءة الدولار الشاذة بتتشال من غير ما نبص على أيام بعدها: بنقبل القفزة لو السعر الجديد ثبت 3 أيام
calm = (fx / fx.rolling(11, min_periods=1).median() - 1).abs() < .15; held = ((fx / fx.shift(1) - 1).abs() < .1) & ((fx / fx.shift(2) - 1).abs() < .1)
fx = fx.where(calm | held).ffill()
sh = xlrd.open_workbook(file_contents=get("https://www.matteoiacoviello.com/gpr_files/data_gpr_daily_recent.xls")).sheet_by_index(0)
hd = sh.row_values(0); R = [sh.row_values(i) for i in range(1, sh.nrows)]
gp = pd.Series([float(r[hd.index("GPRD")] or "nan") for r in R], index=pd.to_datetime([str(r[0])[:8] for r in R])).dropna().rolling(7).mean().dropna()
gpr = gp.reindex(g.index, method="ffill"); oil = al("oil").clip(lower=5)
v60 = np.sqrt((np.log(g).diff() ** 2).rolling(60).mean())
# حجم الحركة: مؤشر تقلب الدهب GVZ (من 2008) مع تقلب الدولار/جنيه. قبل 2008 أو لو GVZ مش متاح: تقلب السعر بالجنيه نفسه.
# القفزات اليومية محدودة بـ 4% عشان تعويم واحد ما يوسّعش النطاق شهور
ew = lambda s: np.sqrt((np.log(s).diff().clip(-.04, .04) ** 2).ewm(alpha=.06, min_periods=60).mean())
own = ew(g * fx)
try: gvz = load("^GVZ"); gvz = gvz.reindex(g.index.union(gvz.index)).ffill(limit=7).reindex(g.index) / 100 / np.sqrt(252)
except Exception as e: print("GVZ missing", e); gvz = own * np.nan
v = np.sqrt(gvz ** 2 + ew(fx) ** 2).fillna(own)
# التذبذب العالي بيهدى مع الوقت: ليوم واحد بنستخدم التقلب الحالي، ومن 10 أيام بنمزجه بالنص (هندسيًا) مع الوسيط التاريخي المعروف وقتها
med = v.expanding(250).median().fillna(v)
def scale(h):
    a = 1 - .5 * min(1, (h - 1) / 9); return (v ** a * med ** (1 - a)).values * np.sqrt(h)
X = pd.DataFrame({"trend": np.log(g / g.rolling(210).mean()), "dxy": np.log(al("dxy")).diff(63).shift(1), "tnx": al("tnx").diff(63).shift(1),
    "vix": np.log(al("vix")).shift(1), "oil": np.log(oil).diff(63).shift(1), "gpr": np.log(gpr.clip(lower=5)).shift(6)})
F = list(X); pos = np.arange(len(g)); keep = (X.notna().all(axis=1) & v60.notna() & v.notna() & fx.notna()).values
first = pos[keep][0]; dec = pos[(pos >= first) & ((pos - first) % 5 == 0) & keep]; now = pos[keep][-1]
rng = np.random.default_rng(0)
def ci(x, b):
    n = len(x); k = -(-n // b); s = rng.integers(0, n - b + 1, (2000, k))
    return [round(float(q), 3) for q in np.percentile(x[(s[:, :, None] + np.arange(b)).reshape(2000, -1)[:, :n]].mean(1), [2.5, 97.5])]
def fit(tr, y, te):
    m, s = tr.mean(0), tr.std(0); return LR(C=.1).fit((tr - m) / s, y).predict_proba((te - m) / s)[:, 1]
egp = (g * fx).values; usd = g.values; out = {"asof": str(g.index[now].date()), "since": str(g.index[first].date()), "vol": round(float(v.iloc[now]), 5), "gvz": bool(gvz.notna().iloc[now]), "sig": round(float(scale(10)[now] / np.sqrt(10)), 5), "h": {}}
for h in (5, 21, 63):
    d = dec[dec + h < len(g)]; A = X.values[d]; y = (egp[d + h] > egp[d]).astype(int); yu = (usd[d + h] > usd[d]).astype(int)
    rr = np.log(egp[d + h] / egp[d]); z = rr / scale(h)[d]; pb = np.full(len(d), np.nan); pa = pb.copy(); cov = pb.copy()
    for a in range(250, len(d), 13):
        tr = d + h <= d[a]; te = slice(a, a + 13); pb[te] = y[tr].mean(); pa[te] = fit(A[tr], y[tr], A[te])
        lo, hi = np.quantile(z[tr], [.1, .9]); cov[te] = (z[te] >= lo) & (z[te] <= hi)
    t = ~np.isnan(pb); yy = y[t]; b = max(8, 2 * h // 5); r = {}
    for k, p in (("base", pb[t]), ("all", pa[t])):
        hit = ((p > .5) == yy).astype(float); r[k] = {"hit": round(hit.mean(), 3), "ci": ci(hit, b), "brier": round(((p - yy) ** 2).mean(), 4)}
    r["base"]["p"] = round(y.mean(), 3); r["all"]["p"] = round(float(fit(A, y, X.values[[now]])[0]), 3)
    out["h"][h] = {**r, "usd_up": round(yu[t].mean(), 3), "cover": round(np.nanmean(cov), 3), "n": int(t.sum()), "all_n": len(d), "raw": [round(float(q), 4) for q in np.quantile(rr, np.arange(1, 100) / 100)], "z": [round(float(q), 3) for q in np.quantile(z, np.arange(1, 100) / 100)]}
# توقع يومي: لكل يوم عمل من 1 إلى 30، السعر الأوسط والنطاق ونسبة الصحة ومتوسط الخطأ. الاختبار متدرج زمنيًا على كل الأيام، مش يوم واحد في الأسبوع،
# لأن الحركة من الجمعة للاتنين أكبر: كل إجازة أسبوع بتتحسب 0.3 يوم زيادة (نفس المعادلة في days() في app.js وفي log.py)
gap = np.r_[(g.index[1:] - g.index[:-1]).days.values >= 3, False]; cg = np.r_[0, np.cumsum(gap)]
allg = pos[keep]; out["d"] = []
try: LF = json.loads(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "local.js")).read().split("=", 1)[1].rstrip(";\n"))["f"]
except Exception: LF = 1.0465
W100 = 50 / (egp[now] / 31.1035 * .875 * LF)  # نص نطاق الـ100 جنيه كنسبة من سعر جرام 21
for h in range(1, 31):
    d = allg[allg + h < len(g)]; ret = np.log(egp[d + h] / egp[d]); s_ = scale(h)[d] * np.sqrt((h + .3 * (cg[d + h] - cg[d])) / (1.06 * h)); z = ret / s_
    md = np.full(len(d), np.nan); cv = md.copy(); c9 = md.copy(); n1 = md.copy(); n0 = md.copy()
    for a in range(1000, len(d), 21):
        tr = d + h <= d[a]; te = slice(a, a + 21); lo, m, hi, l9, h9 = np.quantile(z[tr], [.1, .5, .9, .05, .95])
        md[te] = m * s_[te]; cv[te] = (z[te] >= lo) & (z[te] <= hi); c9[te] = (z[te] >= l9) & (z[te] <= h9)
        n1[te] = np.abs(ret[te] - md[te]) <= W100; n0[te] = np.searchsorted(np.sort(np.abs(z[tr] - m)), W100 / s_[te], "right") / tr.sum()
    t = ~np.isnan(md); e = np.abs(np.exp(md[t] - ret[t]) - 1); e0 = np.abs(np.exp(-ret[t]) - 1); hit = ((md[t] > 0) == (ret[t] > 0)).astype(float)
    like = t & (s_ > .85 * scale(h)[now]) & (s_ < 1.2 * scale(h)[now])  # أيام حركتها زي دلوقتي
    q = np.quantile(z, [.1, .5, .9, .05, .95]); f = lambda x, n=3: round(float(x), n)
    out["d"].append({"s": f(scale(h)[now], 5), "lo": f(q[0]), "m": f(q[1]), "hi": f(q[2]), "lo90": f(q[3]), "hi90": f(q[4]), "hit": f(hit.mean()), "ci": ci(hit, max(20, 2 * h)),
        "err": f(np.median(e), 4), "err0": f(np.median(e0), 4), "cover": f(np.nanmean(cv)), "cover90": f(np.nanmean(c9)), "last": f(cv[-500:].mean()), "last90": f(c9[-500:].mean()), "up": f((ret > 0).mean()),
        "q": [f(x, 2) for x in np.quantile(z, [.005, *np.arange(1, 40) / 40, .995])], "n100": [f(n0[like].mean()), f(n1[like].mean()), int(like.sum())] if like.sum() >= 200 else None})
# السجل بيتحسم بأسعار history.csv، مش بأسعار الاختبار. فبنجرب نفس النطاقات، بنفس الترتيب الزمني، على مصدر الحسم نفسه.
# سعر يوم t في الملف بيطلع أول اليوم، فأقرب حاجة ليه إغلاق t-1 هنا. عشان كده آخر بيانات مسموح بيها هي t-1
def settle(h):
    P = pd.read_csv(f"{H}/history.csv", parse_dates=["date"]).set_index("date")["xauegp"]
    P = P[[d.weekday() < 5 and d.strftime("%m-%d") not in ("01-01", "12-25") for d in P.index]]; p, D = P.values, P.index
    d = allg[allg + h < len(g)]; s1 = scale(h); z = np.log(egp[d + h] / egp[d]) / (s1[d] * np.sqrt((h + .3 * (cg[d + h] - cg[d])) / (1.06 * h))); R = []
    for i in range(len(p) - h):
        a = g.index.searchsorted(D[i]) - 1; lo, hi, l9, h9 = np.quantile(z[d + h <= a], [.1, .9, .05, .95]); q = D[i:i + h + 1]
        x = np.log(p[i + h] / p[i]) / (s1[a] * np.sqrt((h + .3 * ((q[1:] - q[:-1]).days >= 3).sum()) / (1.06 * h))); R.append((lo <= x <= hi, l9 <= x <= h9))
    m = np.mean(R, 0); return {"n": len(R), "in": round(float(m[0]), 3), "in90": round(float(m[1]), 3), "last90": round(float(np.mean([r[1] for r in R[-250:]])), 3), "from": str(D[0].date())}
out["settle"] = {h: settle(h) for h in (1, 5, 21)}; print("settle", out["settle"])
# حركة آخر شهر وعلاقتها المعتادة بالدهب في نفس الشهر (تفسير، مش توقع)
ser = {"dxy": np.log(al("dxy")), "tnx": al("tnx"), "vix": np.log(al("vix")), "oil": np.log(oil), "gpr": np.log(gpr.clip(lower=5))}
val = {"dxy": al("dxy"), "tnx": al("tnx"), "vix": al("vix"), "oil": al("oil"), "gpr": gpr}
gm = np.log(g).diff(21); out["factors"] = {}
for k, s in ser.items():
    c = s.diff(21); out["factors"][k] = {"v": round(float(val[k].ffill().iloc[-1]), 2), "prev": round(float(val[k].ffill().iloc[-22]), 2), "corr": round(float(c.corr(gm)), 2)}
out["gpr_date"] = str(gp.index[-1].date())
ok = lambda p: 0 < p < 1
assert (pd.Timestamp.now() - g.index[now]).days <= 6, "market data too old"
assert all(ok(r[k][f]) for r in out["h"].values() for k in ("base", "all") for f in ("p", "hit")) and all(ok(x["hit"]) and x["lo90"] < x["lo"] < x["m"] < x["hi"] < x["hi90"] for x in out["d"]) and .001 < out["vol"] < .08
open(f"{H}/../model.js.tmp", "w").write("window.MODEL=" + json.dumps(out, allow_nan=False) + ";\n"); os.replace(f"{H}/../model.js.tmp", f"{H}/../model.js")
for h, r in out["h"].items(): print(h, {k: v for k, v in r.items() if k != "z"})
for i in (0,1,4,9,20,29): print(i+1, out["d"][i])
print(out["factors"], out["gpr_date"], out["asof"])
