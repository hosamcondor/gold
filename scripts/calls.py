"""توقعات الناس والمحللين: عناوين من الصحف ويوتيوب وفيسبوك وإكس (اللي ظاهر منها في Google News)، بقواعد معلنة. يكتب calls.js.
بنعرض العنوان واللينك بس. التوقعات دي مش داخلة في النسبة: شوف OPINION_TEST في README."""
import csv, json, os, re, sys, time, urllib.request, urllib.parse
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from news import C, hit, norm
H = os.path.dirname(os.path.abspath(__file__))
AR, EN = "&hl=ar&gl=EG&ceid=EG:ar", "&hl=en-US&gl=US&ceid=US:en"
Q = [("press", "توقعات سعر الذهب خبير when:7d", AR), ("press", "gold price forecast when:7d", EN), ("press", "gold price target bank when:7d", EN),
     ("yt", "توقعات الذهب site:youtube.com when:7d", AR), ("yt", "gold price prediction site:youtube.com when:7d", EN),
     ("fb", "توقعات الذهب site:facebook.com when:7d", AR), ("x", "توقعات الذهب site:x.com when:7d", AR), ("x", "gold price forecast site:x.com when:7d", EN)]
YT = [("مرشدك المالي", "UCe5HlDCorqj8rNwavFqpQDw"), ("HENNAWIFX", "UCoHwG_JuqxPt_HlPYt5RCcw")]
GOLD = C("gold", "xau", "xauusd", "bullion", "ذهب", "عيار 21", "المعدن الاصفر", "اونصه")
FCST = C("forecast", "forecasts", "prediction", "predictions", "predicts", "predict", "outlook", "target", "targets", "expects", "expected", "sees", "predicted", "may", "analysts", "could", "will", "2027", "توقعات", "توقعاته", "توقعاتها", "توقعاتهم", "توقع", "يتوقع", "يتوقعون", "تتوقع", "متوقع", "سيناريو", "سيناريوهات", "مستقبل", "تحليل", "رايح")
# إعلانات وتوصيات مدفوعة وأسهم مناجم وحاجات ملهاش علاقة
JUNK = C("signals", "vip", "telegram", "تليجرام", "توصيات", "اشترك", "خصم", "giveaway", "prop firm", "samsung", "gold medal", "golden", "drill", "mining stock", "shares", "ira", "برج", "ابراج", "ماغي فرح", "عرافه", "العرافه", "فانجا", "astrology", "horoscope", "year ago", "range from", "rs", "lakh", "ليلي عبد اللطيف", "bitcoin", "crypto", "بيتكوين", "price target to")
# الاتجاه من غير رقم بيتحسب بس لو كلمة التوقع لازقة في الاتجاه. "الذهب يتراجع مع توقعات الفائدة" خبر، مش توقع
RATE = re.compile(r"غير متوقع\w*|(?:ب|ل)?(?:اكبر|اسوا|اسوء)\s+(?:تراجع|خساره|انخفاض|هبوط|اداء)\s+سنوي\w*|توقعات?\s+(?:ب|ال|لل)?(?:رفع|خفض|زياده|تثبيت|تشديد|فايده|الفايده|الفائده|بالتشديد|التشديد)\S*(?:\s+(?:اسعار|سعر))?(?:\s+(?:ال)?فائده)?|(?:rate|fed)\s+(?:hike|cut|rate)?\s*(?:expectations|bets)|(?:توقعات|ترقب)\s+الفائده")
_u = r"ارتفاع\w*|صعود\w*|تعافي?|انتعاش\w*|قفز\w*|زياده|مكاسب"; _d = r"انخفاض\w*|هبوط\w*|تراجع\w*|انهيار\w*|نزول\w*|خسائر"
_f = r"(?:توقعات|توقع|يتوقع\w*|تتوقع|متوقع|تراهن|يرجح\w*|ترجح)"
_eu = r"rise|rebound|recover|climb|rally|surge|soar|bounce back|gain|outperform|go higher"; _ed = r"fall|drop|decline|crash|slump|plunge|slide|go lower|tumble"
_m = r"(?:will|could|may|might|set to|poised to|expected to|likely to|predicted to|tipped to|seen|to|positioned for a)"
UP = re.compile(rf"{_f}\W+(?:\w+\W+){{0,3}}?(?:ب|ل|ال)?(?:{_u})|(?:سيرتفع|هيرتفع|هيزيد|سيصعد|قد يرتفع|قد يصعد)|\b{_m}\s+(?:{_eu}|recovery)\b|\bbullish\b|\bkeep (?:rising|climbing|growing)\b|\b(?:raises?|hikes?|lifts?|boosts?)\b.{{0,40}}\b(?:forecasts?|targets?)\b|\bforecasts?\b.{{0,30}}\bgains\b")
DN = re.compile(rf"{_f}\W+(?:\w+\W+){{0,3}}?(?:ب|ل|ال)?(?:{_d})|(?:سيهبط|سينخفض|هينزل|سيتراجع|قد يهبط|قد ينخفض|قد يتراجع)|\b{_m}\s+(?:{_ed})\b|\bbearish\b|\bkeep falling\b|\b(?:cuts?|lowers?|slash(?:es)?|trims?)\b.{{0,40}}\b(?:forecasts?|targets?)\b|\bdeeper correction\b")
PAST = re.compile(r"(?:record|peak|from|high of|after|below|under|past|surged|above|support|near|slips to|قمه|من|بعد|كسر|عند|خساره|تجاوز)\W+(?:\w+\W+){0,2}$")
NUM = re.compile(r"(?:us)?\$\s?(\d{1,2}[,.]?\d{3}|\d{1,2}(?:\.\d)?k)\b|(\d{1,2}[,.]?\d{3})\s?(?:دولار|دولارا|للاونصه|للاوقيه)|(\d{1,2}(?:\.\d)?)\s?(?:الاف|الف)\s?دولار")
NEG = {norm(x) for x in ("no", "not", "won't", "لا", "لن", "مش", "دون")}
def targets(s, spot):
    out = []
    for m in NUM.finditer(s):
        a = next(x for x in m.groups() if x)
        v = float(a[:-1]) * 1000 if a.endswith("k") else float(a) * 1000 if m.group(3) else float(re.sub("[,.]", "", a))
        if spot * .4 < v < spot * 3 and not PAST.search(s[:m.start()]): out.append(v)
    return out
def score(title, spot, year):
    """(الاتجاه: 1 أو -1 أو 0، السعر المستهدف أو None)، أو None لو العنوان مش توقع عن الدهب."""
    s = RATE.sub(" ", norm(re.sub(r"[#_]|[^\w\s$.,%?؟!:;/'-]", " ", title).replace("٬", ",")))
    if hit(JUNK, s) or not hit(GOLD, s) or not hit(FCST, s): return None
    if str(year - 1) in s and str(year) not in s and str(year + 1) not in s: return None
    T = targets(s, spot); far = [t for t in T if abs(t / spot - 1) > .03]; tg = sum(far) / len(far) if far else None
    if re.search(r"[?؟]", s) or re.search(r"\b(why|how|or|vs)\b|\b(ام|لماذا|هل)\b", s): return 0, None
    if far and (all(t > spot for t in far) or all(t < spot for t in far)): return (1 if tg > spot else -1), round(tg)
    if far: return 0, None
    def side(L):
        m = L.search(s); return bool(m) and not (NEG & set(s[:m.start()].split()[-3:]))
    return side(UP) - side(DN), None
short = lambda t, n=150: t if len(t) <= n else t[:n].rsplit(" ", 1)[0] + "…"
def fetch(u):
    for k in range(3):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (compatible; rss-reader)"}), timeout=30).read()
        except Exception as e:
            err = e; time.sleep(3 * (k + 1))
    raise err
def gnews(q, loc):
    for i in ET.fromstring(fetch("https://news.google.com/rss/search?q=" + urllib.parse.quote(q) + loc)).iter("item"):
        t, src = (i.findtext("title") or "").strip(), (i.findtext("source") or "").strip()
        if src and t.endswith(" - " + src): t = t[:-len(src) - 3]
        yield re.sub(r"\s+", " ", t).strip(), i.findtext("link") or "", src, parsedate_to_datetime(i.findtext("pubDate"))
def ytube(cid):
    a = "{http://www.w3.org/2005/Atom}"
    for e in ET.fromstring(fetch("https://www.youtube.com/feeds/videos.xml?channel_id=" + cid)).iter(a + "entry"):
        yield e.findtext(a + "title"), e.find(a + "link").get("href"), "", datetime.fromisoformat(e.findtext(a + "published"))
def dedupe(items):
    out = []; tok = lambda s: set(re.findall(r"\w+", norm(s)))
    for i in items:
        a = tok(i["t"])
        if a and all(len(a & tok(o["t"])) / len(a | tok(o["t"])) < .55 for o in out): out.append(i)
    return out
def main():
    now = datetime.now(timezone.utc); P = list(csv.DictReader(open(f"{H}/history.csv"))); spot = float(P[-1]["xauusd"]); items, bad, good = [], [], 0
    jobs = [(p, "", lambda q=q, l=l: gnews(q, l)) for p, q, l in Q] + [("yt", n, lambda c=c: ytube(c)) for n, c in YT]
    for p, name, f in jobs:
        try:
            for t, u, src, d in f():
                r = score(t, spot, now.year if now.month < 12 else now.year + 1)
                if r and u.startswith("https://") and timedelta(0) <= now - d < timedelta(days=7): items.append({"t": short(t), "u": u, "p": p, "s": name or src, "d": d.strftime("%Y-%m-%d"), "v": r[0], "g": r[1]})
            good += 1
        except Exception as e: bad.append(p); print("failed", p, name, type(e).__name__, str(e)[:80])
        time.sleep(1)
    if not good: sys.exit("no forecast sources")
    items = dedupe(sorted(items, key=lambda x: x["d"], reverse=True)); n = lambda v: sum(i["v"] == v for i in items); up, dn = n(1), n(-1)
    if not items: sys.exit("no forecasts found")
    # سجل يومي عشان نحسب بعدين الأغلبية كانت صح كام مرة
    F = f"{H}/opinions.csv"; L = list(csv.DictReader(open(F))) if os.path.exists(F) else []; W = [r for r in P if datetime.fromisoformat(r["date"]).weekday() < 5]; t = W[-1]["date"]
    if up + dn >= 5 and not any(r["date"] == t for r in L): L.append({"date": t, "up": up, "down": dn, "unclear": n(0)})
    with open(F, "w", newline="") as f: w = csv.DictWriter(f, ["date", "up", "down", "unclear"], lineterminator="\n"); w.writeheader(); w.writerows(L)
    ix = {r["date"]: i for i, r in enumerate(W)}; tr = {}
    for h in (5, 21, 63):
        X = [(int(r["up"]) > int(r["down"]), float(W[ix[r["date"]] + h]["xauusd"]) > float(W[ix[r["date"]]]["xauusd"])) for r in L if r["date"] in ix and ix[r["date"]] + h < len(W) and r["up"] != r["down"]]
        tr[h] = [sum(a == b for a, b in X), len(X)]
    pick = lambda p: [i for i in items if i["p"] == p and i["v"]][:12]
    show = sorted(pick("press") + pick("yt") + pick("fb") + pick("x"), key=lambda i: (bool(re.search("[ء-ي]", i["t"])), i["d"]), reverse=True)  # العربي الأول
    tg = sorted(i["g"] for i in items if i["g"]); med = tg[len(tg) // 2] if len(tg) >= 5 else None
    res = {"at": now.strftime("%Y-%m-%dT%H:%MZ"), "up": up, "down": dn, "unclear": n(0), "by": {p: [sum(i["p"] == p and i["v"] == v for i in items) for v in (1, 0, -1)] for p in ("press", "yt", "fb", "x")},
           "med": med, "nt": len(tg), "from": L[0]["date"] if L else t, "track": tr, "items": show, "failed": sorted(set(bad))}
    open(f"{H}/../calls.js.tmp", "w").write("window.CALLS=" + json.dumps(res, ensure_ascii=False) + ";\n"); os.replace(f"{H}/../calls.js.tmp", f"{H}/../calls.js")
    print(len(items), "forecasts up", up, "down", dn, "unclear", n(0), "median", med, "by", res["by"], "failed", bad)
    for i in items: print(i["v"], i["g"], i["p"], "|", i["s"][:18], "|", i["t"][:110])
if __name__ == "__main__": main()
