"""سعر السوق المصري: السعر الأوسط من كذا موقع. بنحسب منه فرق السوق المحلي عن العالمي (f) ونسبة شراء الصايغ (spr).
المواقع اللي في SRC ما لقيناش في شروطها منع للقراءة الآلية (اتراجعت 1/1/2027). dahabchart وgoldbullioneg بيمنعوها، وeDahab ودهب زمان بيقيّدوا استخدام بياناتهم، فما نضيفهمش من غير إذن."""
import csv, html, json, os, re, sys, urllib.request
from datetime import datetime, timezone
from statistics import median
H = os.path.dirname(os.path.abspath(__file__)); N = r"([\d,]+(?:\.\d+)?)"
SRC = {
    "آي صاغة": ("https://market.isagha.com/prices", rf"عيار 21 (?:\S )?شراء {N} ج\.م بيع {N} ج\.م"),
    "جولدن سيركل": ("https://golden-circle.net/ar/prices", rf"جرام عيار 21 (?:\S )?{N} ج\.م {N} ج\.م"),
}
text = lambda s: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"(?s)<(script|style).*?</\1>", "", s))))
def parse(pat, s):
    a, b = (float(x.replace(",", "")) for x in re.search(pat, text(s)).groups()); return min(a, b), max(a, b)  # الأعلى هو اللي الزبون بيدفعه
def pick(P, world, old):
    """P: {اسم: (شراء، بيع)}، وworld: سعر جرام 21 العالمي بالجنيه"""
    P = {k: v for k, v in P.items() if .97 <= v[1] / world <= 1.15 and .95 <= v[0] / v[1] <= 1}
    if not P: return None
    m = median(v[1] for v in P.values()); P = {k: v for k, v in P.items() if abs(v[1] / m - 1) < .02}
    if not P: return None
    sell, buy = median(v[1] for v in P.values()), median(v[0] for v in P.values()); f = sell / world
    if len(P) == 1 and old and abs(f / old - 1) > .02: return None  # مصدر واحد وبعيد عن آخر مرة: ما نصدقوش
    return {"buy": round(buy, 2), "sell": round(sell, 2), "f": round(f, 4), "spr": round(buy / sell, 5), "src": [[k, SRC[k][0], v[1], v[0]] for k, v in P.items()]}
def get(u): return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (gold price site)"}), timeout=30).read().decode()
if __name__ == "__main__":
    F = f"{H}/../local.js"
    try: O = json.loads(open(F).read().split("=", 1)[1].rstrip(";\n"))
    except Exception: O = {}
    old = O.get("f")
    r = list(csv.DictReader(open(f"{H}/history.csv")))[-1]; oz = float(r["xauusd"]); fx = float(r["xauegp"]) / oz
    try: oz = float(json.loads(get("https://api.gold-api.com/price/XAU"))["price"])
    except Exception as e: print("live ounce failed", e)
    P = {}
    for k, (u, pat) in SRC.items():
        try: P[k] = parse(pat, get(u))
        except Exception as e: print("failed", u, repr(e)[:120])
    d = pick(P, oz * fx / 31.1035 * .875, old); print(P, d)
    if not d: sys.exit("no usable local price")
    T = datetime.now(timezone.utc); t = T.strftime("%Y-%m-%d"); hist = [h for h in O.get("hist", []) if h[0] != t]
    if T.weekday() < 5: hist.append([t, d["f"]])  # آخر قراءة في كل يوم تداول
    d["hist"] = hist[-90:]
    with open(f"{H}/readings.csv", "a") as s:  # سجل كل قراءة: الوقت والمصدر والبيع والشراء، ودخلت في الحساب ولا لأ
        if not s.tell(): s.write("read_at,source,sell,buy,used\n")
        for k, v in P.items(): s.write(f"{T:%Y-%m-%dT%H:%MZ},{SRC[k][0].split('/')[2]},{v[1]},{v[0]},{int(any(x[0] == k for x in d['src']))}\n")
    open(F, "w").write("window.LOCAL=" + json.dumps({"at": T.strftime("%Y-%m-%dT%H:%MZ"), "oz": oz, **d}, ensure_ascii=False) + ";\n")
