"""سعر السوق المصري من آي صاغة: بنحسب منه فرق السوق المحلي عن السعر العالمي (f) ونسبة شراء الصايغ (spr)."""
import csv, html, json, os, re, sys, urllib.request
from datetime import datetime, timezone
H = os.path.dirname(os.path.abspath(__file__)); URL = "https://market.isagha.com/prices"
num = lambda s: float(s.replace(",", ""))
def parse(s):
    t = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", re.sub(r"(?s)<(script|style).*?</\1>", "", s))))
    K = {int(k): (num(b), num(a)) for k, b, a in re.findall(r"عيار (\d\d) (?:\S )?شراء ([\d.,]+) ج\.م بيع ([\d.,]+) ج\.م", t)}
    oz = re.search(r"أوقية الذهب (?:\S )?شراء [\d.,]+ \$ بيع ([\d.,]+) \$", t)
    return K[21], K[18], num(oz[1])
def premium(sell, oz, fx): return sell / (oz * fx / 31.1035 * .875)
def sane(buy, sell, k18, oz, fx):
    return abs(k18 / sell * 21 / 18 - 1) < .01 and .95 <= buy / sell <= 1 and .97 <= premium(sell, oz, fx) <= 1.15
if __name__ == "__main__":
    r = list(csv.DictReader(open(f"{H}/history.csv")))[-1]; fx = float(r["xauegp"]) / float(r["xauusd"])
    s = urllib.request.urlopen(urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0 (gold price site)"}), timeout=30).read().decode()
    (buy, sell), (_, k18), oz = parse(s)
    if not sane(buy, sell, k18, oz, fx): sys.exit(f"odd prices: {buy} {sell} {k18} {oz} {fx}")
    d = {"at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%MZ"), "buy": buy, "sell": sell, "oz": oz, "f": round(premium(sell, oz, fx), 4), "spr": round(buy / sell, 5)}
    open(f"{H}/../local.js", "w").write("window.LOCAL=" + json.dumps(d) + ";\n"); print(d)
