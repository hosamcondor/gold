"""يجيب عناوين الأخبار، يصنّف تأثيرها المحتمل بقواعد معلنة، ويكتب news.js. العنوان والمصدر واللينك بس."""
import json, os, re, sys, urllib.request, urllib.parse
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from zoneinfo import ZoneInfo
H = os.path.dirname(os.path.abspath(__file__))
FEEDS = [("مصراوي", "https://www.masrawy.com/rss/feed/206/اقتصاد"), ("مصراوي", "https://www.masrawy.com/rss/feed/202/عرب-وعالم"),
 ("الجزيرة الإنجليزية", "https://www.aljazeera.com/xml/rss/all.xml"), ("BBC", "https://feeds.bbci.co.uk/news/world/rss.xml"),
 ("BBC", "https://feeds.bbci.co.uk/news/business/rss.xml"), ("Daily News Egypt", "https://dailynewsegypt.com/feed/"),
 ("الاحتياطي الفيدرالي", "https://www.federalreserve.gov/feeds/press_monetary.xml")]
def norm(s):
    s = re.sub(r"[\u064b-\u0652\u0640]", "", s.lower())
    return re.sub("[أإآ]", "ا", s).replace("ى", "ي").replace("ة", "ه").replace("’", "'")
def rx(t):
    t = re.escape(norm(t)); return re.compile(rf"(?<!\w)(?:و|ف)?(?:ال|بال|لل|ب|ل)?{t}(?!\w)" if re.search("[ء-ي]", t) else rf"\b{t}\b")
C = lambda *a: [rx(t) for t in a]
GOLD = C("gold", "bullion", "ذهب", "الذهب", "عيار 21", "عيار 24", "سبائك", "سبيكه")
SKIP = C("الفضه", "price war", "war film", "world war ii", "gold medal", "golden", "premier league", "حرب اسعار", "ميداليه", "الحرب العالميه الثانيه")
FED = C("fed", "federal reserve", "fomc", "powell", "الفيدرالي", "الامريكيه")
RULES = [("حرب وتوتر", 1, 0, C("airstrike", "airstrikes", "strikes", "missile", "missiles", "drone attack", "invasion", "invades", "declares war", "escalation", "troops", "غاره", "غارات", "قصف", "مقذوف", "هجوم صاروخي", "صواريخ", "غزو", "اعلان الحرب", "تصعيد", "التصعيد العسكري", "قوات عسكريه", "اندلاع حرب")),
 ("ممرات البترول", 1, 0, C("strait of hormuz", "tanker attack", "red sea attack", "مضيق هرمز", "هجوم علي ناقله", "هجمات البحر الاحمر")),
 ("تهدئة", -1, 0, C("انفراجه", "ceasefire", "truce", "peace deal", "peace talks", "وقف اطلاق النار", "هدنه", "اتفاق سلام", "محادثات سلام")),
 ("الفايدة الأمريكية", 1, 0, C("rate cut", "cuts rates", "cuts interest rates", "dovish", "يخفض الفائده", "خفض الفائده", "يخفض اسعار الفائده", "خفض اسعار الفائده")),
 ("الفايدة الأمريكية", -1, 0, C("rate hike", "raises rates", "raises interest rates", "hawkish", "يرفع الفائده", "رفع الفائده", "يرفع اسعار الفائده", "رفع اسعار الفائده")),
 ("الدولار عالميًا", 1, 0, C("dollar weakens", "dollar falls", "تراجع الدولار عالميا")),
 ("الدولار عالميًا", -1, 0, C("dollar strengthens", "dollar rallies", "صعود الدولار عالميا")),
 ("البنوك المركزية", 1, 0, C("central bank buys gold", "central banks buy gold", "مشتريات البنوك المركزيه")),
 ("الجنيه المصري", 0, 1, C("pound devaluation", "egyptian pound falls", "تعويم الجنيه", "تراجع الجنيه", "انخفاض الجنيه")),
 ("الجنيه المصري", 0, -1, C("egyptian pound gains", "imf tranche", "ارتفاع الجنيه", "تحسن الجنيه", "شريحه صندوق النقد"))]
INFO = C("fomc", "federal reserve", "interest rates", "inflation", "الفيدرالي", "اسعار الفائده", "البنك المركزي", "التضخم", "سعر الدولار", "النفط", "oil prices")
NEG = {norm(x) for x in ("no", "not", "denies", "rejects", "without", "لا", "لم", "لن", "ينفي", "نفي", "يرفض", "رفض", "يستبعد", "دون", "عدم", "whether")}
BREAK = C("collapses", "collapse", "violated", "violates", "violation", "violations", "breaks down", "fail", "fails", "failed", "is over", "ends", "انهيار", "خرق", "فشل")
UNSURE = C("may", "could", "might", "possible", "calls for", "forecast", "expected", "weighs", "threatens", "قد", "ربما", "يدعو", "لحشد", "سيناريوهات", "توقعات", "متوقع")
CIVIL = C("rail", "train", "doctors", "nurses", "teachers", "workers", "union", "lightning", "pay")
LOOKBACK = C("apologised", "apologized", "anniversary", "years ago", "legality", "reasons", "analysis", "ذكري")  # كلام عن حدث قديم، مش حدث جديد
HOLDS = C("holds", "holding", "extended", "extends", "صامد", "صمود", "تمديد")  # الهدنة مستمرة
TRADE = C("trade war", "tariff", "tariffs", "رسوم جمركيه", "حرب تجاريه", "الحرب التجاريه")
AFTER = re.compile(r"\b(?:after|inside|targeted (?:by|in)|hit by|aftermath|victims of|cubans?|residents)\b.*\bstrikes\b|\bstrikes\b.*\b(?:will help|were for)\b")  # تقارير عن ضربة حصلت خلاص
PLACES = [C(*p) for p in (("gaza", "hamas", "غزه", "حماس"), ("lebanon", "hezbollah", "لبنان", "حزب الله"), ("iran", "ايران", "طهران", "اصفهان", "بندر عباس"), ("ukraine", "russia", "kyiv", "اوكرانيا", "روسيا", "كييف"), ("cuba", "cubans", "havana", "كوبا"), ("yemen", "houthi", "اليمن", "الحوثي"), ("syria", "سوريا"), ("sudan", "السودان"), ("taiwan", "china", "تايوان", "الصين"), ("venezuela", "فنزويلا"))]
def once(items):
    """كذا خبر عن نفس الصراع في نفس الاتجاه بيتحسبوا مرة واحدة، والأحدث هو اللي بيتحسب"""
    seen = set()
    for i in items:
        v = i["g"] + i["e"]
        if i["c"] not in ("حرب وتوتر", "تهدئة", "ممرات البترول") or not v: continue
        k = {(n, v > 0) for n, L in enumerate(PLACES) if hit(L, norm(i["t"]))}
        if k and k <= seen: i["g"] = i["e"] = 0; i["c"] = "متابعة لنفس الحدث"
        seen |= k
    return items
hit = lambda L, s: next((m for m in (r.search(s) for r in L) if m), None)
def score(title):
    """(تصنيف, أثر على العالمي, أثر محلي, الكلمة) أو None لو الخبر مش متعلق."""
    s = norm(title)
    if hit(SKIP, s): return None
    if hit(GOLD, s) and not hit(RULES[7][3], s): return ("سعر الدهب", 0, 0, "")
    H_ = {}; old = hit(LOOKBACK, s)
    for cat, u, e, L in RULES:
        m = hit(L, s)
        if not m or (cat == "الفايدة الأمريكية" and not hit(FED, s)): continue
        if cat == "حرب وتوتر" and hit(CIVIL, s): continue
        if cat == "حرب وتوتر" and hit(TRADE, s): return ("حرب تجارية", 0, 0, "")
        if cat == "حرب وتوتر" and AFTER.search(s): u = 0
        if old: u = e = 0
        neg = bool(NEG & set(s[:m.start()].split()[-3:])); k = (cat, u, e)
        if cat == "تهدئة" and not old and (neg or hit(BREAK, s)) and not hit(HOLDS, s): u = 1
        elif neg: u, e = (-u, e) if cat == "الفايدة الأمريكية" else (0, 0)
        w = .5 if hit(UNSURE, s) else 1; H_[cat] = (cat, u * w, e * w, m.group(0).strip())
    if "تهدئة" in H_ and "حرب وتوتر" in H_: return ("حرب وتهدئة معًا", 0, 0, "")
    if H_: return max(H_.values(), key=lambda x: abs(x[1]) + abs(x[2]))
    return ("اقتصاد وفايدة", 0, 0, "") if hit(INFO, s) else None
def when(t):
    try: d = parsedate_to_datetime(t)
    except Exception: d = None
    if d is None: d = datetime.strptime(t.strip(), "%m/%d/%Y %I:%M:%S %p").replace(tzinfo=ZoneInfo("Africa/Cairo"))
    return (d if d.tzinfo else d.replace(tzinfo=timezone.utc)).astimezone(timezone.utc)
def main():
    now = datetime.now(timezone.utc); items, ok, bad = [], [], []
    for src, u in FEEDS:
        try:
            rq = urllib.request.Request(urllib.parse.quote(u, safe=":/?=&"), headers={"User-Agent": "Mozilla/5.0 (compatible; rss-reader)"})
            for it in ET.fromstring(urllib.request.urlopen(rq, timeout=30).read().strip()).iter("item"):
                t, l = (it.findtext("title") or "").strip(), (it.findtext("link") or "").strip()
                d = when(it.findtext("pubDate") or ""); sc = score(t)
                if sc and l.startswith("https://") and timedelta(0) - timedelta(hours=3) < now - d < timedelta(days=2):
                    items.append({"t": t, "u": l, "s": src, "d": d.strftime("%Y-%m-%dT%H:%MZ"), "c": sc[0], "g": sc[1], "e": sc[2], "k": sc[3]})
            ok.append(src)
        except Exception as x: bad.append(src); print("feed failed", src, x)
    if not ok: sys.exit("no feeds")
    out = []; tok = lambda s: set(re.findall(r"\w+", norm(s)))
    for i in sorted(items, key=lambda x: x["d"], reverse=True):
        a = tok(i["t"])
        if all(len(a & tok(o["t"])) / len(a | tok(o["t"])) < .6 for o in out): out.append(i)
    once(out); cats = {}
    for i in out: cats.setdefault(i["c"], []).append(i["g"] + i["e"])
    act = [max(-3, min(3, sum(v))) / 3 for v in cats.values() if any(v)]
    net = round(sum(act) / len(act), 2) if act else 0
    out.sort(key=lambda x: (x["g"] == x["e"] == 0, x["c"] == "سعر الدهب"))
    res = {"at": now.strftime("%Y-%m-%dT%H:%MZ"), "net": net, "up": sum(i["g"] + i["e"] > 0 for i in out), "down": sum(i["g"] + i["e"] < 0 for i in out), "items": out[:24], "failed": sorted(set(bad))}
    if not out: sys.exit("no relevant headlines")
    open(f"{H}/../news.js.tmp", "w").write("window.NEWS=" + json.dumps(res, ensure_ascii=False) + ";\n"); os.replace(f"{H}/../news.js.tmp", f"{H}/../news.js")
    print(len(out), "items net", net, "failed", bad)
    for i in out: print(i["g"] + i["e"], i["c"], "|", i["t"][:90], "|", i["k"])
if __name__ == "__main__": main()
