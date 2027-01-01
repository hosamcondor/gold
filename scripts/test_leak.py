"""هل التوقعات القديمة بتتغير لو لخبطنا أسعار المستقبل؟ لازم لأ. محتاج نت، وبيشتغل مع كل تعديل في الكود مش كل تحديث."""
import os, sys, numpy as np, pandas as pd
H = os.path.dirname(os.path.abspath(__file__)); src = open(f"{H}/model.py").read().split("# السجل بيتحسم")[0]; CUT = pd.Timestamp("2022-06-01"); C = {}
def rep(s, a, b): assert s.count(a) == 1, a; return s.replace(a, b)
src = rep(src, "    t = ~np.isnan(pb); yy", "    KEEP[('w', h)] = (g.index[d], pb.copy(), pa.copy())\n    t = ~np.isnan(pb); yy")
src = rep(src, "    t = ~np.isnan(md); e =", "    KEEP[('d', h)] = (g.index[d], md.copy())\n    t = ~np.isnan(md); e ="); src = rep(src, "range(1, 31)", "(1, 5, 21)")
src = rep(src, 'g = load("GC=F")', '''_get, _load = get, load
def get(u):
    k = u.split("&period2")[0] if "period2" in u else u
    if k not in C: C[k] = _get(u)
    return C[k]
def load(sym):
    s = _load(sym)
    if MIX: k = s.index >= CUT; s[k] = s[k] * np.exp(np.cumsum(np.random.default_rng(len(s)).normal(.002, .03, k.sum())))
    return s
g = load("GC=F")''')
def go(mix): G = {"KEEP": {}, "C": C, "CUT": CUT, "MIX": mix, "__file__": f"{H}/model.py"}; exec(src, G); return G["KEEP"]
a, b = go(False), go(True); n = 0
for k in a:
    i, j = a[k][0] < CUT, b[k][0] < CUT
    for p, q in zip(a[k][1:], b[k][1:]): assert np.allclose(p[i], q[j], equal_nan=True), ("future leaks into", k); n += int((~np.isnan(p[i])).sum())
assert any(not np.allclose(a[k][1][-50:], b[k][1][-50:]) for k in a), "the scramble did nothing"; print("no leak in", n, "past forecasts")
