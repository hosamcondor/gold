"""آخر خطوة: تفشل بوضوح لو البيانات المنشورة قديمة، عشان GitHub يبعت تنبيه."""
import csv, json, os, sys
from datetime import date, datetime, timezone
H = os.path.dirname(os.path.abspath(__file__)); js = lambda n: json.loads(open(f"{H}/../{n}").read().split("=", 1)[1].rstrip(";\n"))
age = lambda s: (datetime.now(timezone.utc).date() - date.fromisoformat(s[:10])).days
A = {"prices": (age(list(csv.DictReader(open(f"{H}/history.csv")))[-1]["date"]), 3), "model": (age(js("model.js")["asof"]), 6), "news": (age(js("news.js")["at"]), 2)}
print(A); sys.exit(", ".join(f"{k} {a} days old" for k, (a, m) in A.items() if a > m) or 0)
