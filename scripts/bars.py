"""مصنعية السبايك والجنيهات حسب الشركة: أقل سعر معروض ومتاح في متجر آي صاغة. 6 طلبات، مرة في اليوم بس."""
import html, json, os, re, sys, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone
H = os.path.dirname(os.path.abspath(__file__)); F = f"{H}/../bars.js"; SHOP = "https://market.isagha.com/products"
NAMES = {"btc": "BTC", "s a m": "SAM", "master gold": "Master Gold", "mb": "ملاك وبشرى MB", "kh": "KH", "gaied": "Gaied Gold", "algalla": "الجلّا", "selema": "سليمة جولد", "masa": "ماسا جولد", "swiss": "Swiss Gold", "pamp": "PAMP", "valcambi": "Valcambi", "fine gold": "Fine Gold", "safe haven": "Safe Haven"}
def brand(name): return next((v for k, v in NAMES.items() if re.search(rf"(?<![a-z]){k}(?![a-z])", name.lower())), None)
def cards(s):
    g = lambda p, b: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", m[1]))).strip() if (m := re.search(p, b, re.S)) else ""
    for b in s.split('data-testid="card-seller"')[1:]:
        n, p, i = g(r'data-testid="card-name"[^>]*>(.*?)</h3>', b), g(r'data-testid="price-figure"[^>]*>(.*?)<', b).replace(",", ""), g(r'data-id="(\d+)"', b)
        if n and i and re.fullmatch(r"\d+(\.\d+)?", p): yield n, float(p), i
def best(s, w, gram, coin=False):
    """أقل مصنعية للجرام لكل شركة"""
    R = {}
    for n, p, i in cards(s):
        b = brand(n); mk = (p - w * gram) / w
        if not b or n.startswith("جنيه") != coin or not 0 <= mk <= .12 * gram: continue
        if b not in R or mk < R[b][1]: R[b] = [b, round(mk, 1), i]
    return sorted(R.values(), key=lambda r: r[1])
def get(c, w):
    u = SHOP + "?" + urllib.parse.urlencode({"category": c, "weight[0]": w, "in_stock": 1})
    return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (gold price site)"}), timeout=40).read().decode()
if __name__ == "__main__":
    now = datetime.now(timezone.utc); D = lambda s: datetime.strptime(s, "%Y-%m-%dT%H:%MZ").replace(tzinfo=timezone.utc)
    try: old = json.loads(open(F).read().split("=", 1)[1].rstrip(";\n"))
    except Exception: old = None
    if old and now - D(old["at"]) < timedelta(hours=20): print("bars are fresh"); sys.exit()
    L = json.loads(open(f"{H}/../local.js").read().split("=", 1)[1].rstrip(";\n")); g21 = next((s[2] for s in L["src"] if "isagha" in s[1]), None)
    if not g21 or now - D(L["at"]) > timedelta(hours=1): sys.exit("no fresh shop gram price")
    W = []
    for w, q in ((1, "1"), (5, "5"), (10, "10"), (31.1035, "31.1035"), (50, "50")): W.append([w, 24, best(get("gold-bars", q), w, g21 * 8 / 7)])
    W.append([8, 21, best(get("gold-pounds", "8"), 8, g21, True)]); W = [x for x in W if x[2]]
    if len(W) < 3: sys.exit("too few bar prices")
    open(F, "w").write("window.BARS=" + json.dumps({"at": now.strftime("%Y-%m-%dT%H:%MZ"), "w": W}, ensure_ascii=False) + ";\n"); print(W)
