"""يكتب الأسعار جوه index.html نفسه عشان محركات البحث تقراها من غير جافاسكريبت، ويعمل صفحة لكل موضوع وخريطة الموقع.
index.html هو الأصل اللي بيتعدل بالإيد. الصفحات التانية بتتولد منه، فما تتعدلش."""
import csv, hashlib, html, json, math, os, re
from datetime import date
H = os.path.dirname(os.path.abspath(__file__)); R = f"{H}/.."; BASE = "https://hosamcondor.github.io/gold/"
js = lambda f: json.loads(open(f"{R}/{f}").read().split("=", 1)[1].rstrip(";\n"))
n = lambda x: f"{x:,.0f}"; E = html.escape
MON = "يناير فبراير مارس أبريل مايو يونيو يوليو أغسطس سبتمبر أكتوبر نوفمبر ديسمبر".split()
row = list(csv.DictReader(open(f"{H}/history.csv")))[-1]; L = js("local.js"); D = date.fromisoformat(row["date"]); day = f"{D.day} {MON[D.month - 1]} {D.year}"
p = float(row["xauegp"]) / 31.1035 * .875 * L["f"]; spr = L["spr"]
K = [("جرام عيار 24", 24 / 21), ("جرام عيار 22", 22 / 21), ("جرام عيار 21", 1), ("جرام عيار 18", 18 / 21), ("جرام عيار 14", 14 / 21), ("جنيه دهب (8 جرام)", 8), ("سبيكة 10 جرام", 240 / 21)]
tab = "".join(f"<tr><td>{a}</td><td><b>{n(p * k)}</b></td><td>{n(p * k * spr)}</td></tr>" for a, k in K)
T = {  # الملف: (يفتح على، العنوان، الوصف، عنوان الصفحة، المقدمة)
 "index.html": ("home", "سعر الذهب اليوم في مصر: عيار 21 و24 و18 | بوصلة الدهب", "سعر الذهب اليوم في مصر لعيار 21 و24 و22 و18 و14 والجنيه الدهب والسبائك، بيع وشراء، مع مصنعية كل شركة وحاسبة الشراء والزكاة وتوقعات معاها نسبة صحتها.", "", ""),
 "sabayek.html": ("tools-bars", "أسعار سبائك الذهب اليوم ومصنعية BTC وSAM وكل شركة | بوصلة الدهب", "قارن مصنعية سبائك الذهب في مصر بين BTC وSAM وMaster Gold وشركات تانية، من 1 جرام لـ50 جرام والجنيه الدهب، وشوف هتخسر كام لو بعت.", "أسعار سبائك الذهب في مصر حسب الشركة", "نفس السبيكة بنفس الوزن بيفرق سعرها من شركة للتانية بسبب المصنعية. وكل ما الوزن يكبر، مصنعية الجرام غالبًا بتقل. الفرق ده مش بيرجعلك كله لما تبيع، فقارن قبل ما تشتري."),
 "hasba.html": ("tools-buy", "حاسبة شراء الذهب: المصنعية والضريبة والدمغة | بوصلة الدهب", "احسب هتدفع كام في الدهب بالمصنعية والضريبة والدمغة، وهتخسر كام لو بعت في نفس اليوم، والسعر لازم يوصل كام عشان ترجع فلوسك.", "حاسبة شراء الذهب بالمصنعية", "سعر الجرام اللي بتسمعه مش اللي هتدفعه. اكتب الوزن والمصنعية اللي قالهالك الصايغ، وهنفصّلك الفاتورة ونقولك السعر لازم يزيد قد إيه عشان تطلع من غير خسارة."),
 "zakat.html": ("tools-zakat", "حاسبة زكاة الذهب في مصر بسعر اليوم | بوصلة الدهب", "احسب زكاة الذهب بسعر اليوم في مصر لكل العيارات مع الفلوس المتحوشة. النصاب 85 جرام، وتختار عيار 21 أو 24.", "حاسبة زكاة الذهب بسعر اليوم", "النصاب 85 جرام دهب، والزكاة 2.5% لو المبلغ فضل فوق النصاب سنة هجرية كاملة. اكتب وزن كل عيار عندك وهنحسبها بسعر النهارده. لو عندك سؤال عن دهب الزينة، اسأل دار الإفتاء."),
 "sejel.html": ("record", "هل توقعات الذهب بتصيب؟ سجل توقعاتنا قصاد السعر الفعلي | بوصلة الدهب", "سجل علني لكل توقع لسعر الذهب في مصر قصاد السعر اللي حصل فعلًا: كام مرة صح، وكام مرة غلط، ومقارنة بأبسط توقع ممكن.", "سجل توقعات أسعار الذهب", "أي حد يقدر يتوقع سعر الدهب، بس قليل اللي ينشر توقعاته القديمة. هنا كل توقع متسجل بتاريخه، وجنبه السعر اللي حصل."),
 "qaren.html": ("tools-cmp", "قارن أسعار محلات الذهب واعرف الأوفر | بوصلة الدهب", "اكتب عرض كل محل دهب، الوزن والعيار والسعر النهائي، واعرف الأوفر والمصنعية الحقيقية للجرام وهتخسر كام لو بعت.", "قارن عروض محلات الذهب", "محل بيقولك مصنعية قليلة، والتاني سعر نهائي. عشان تقارن صح، حط السعر النهائي لكل واحد، وهنطلعلك المصنعية الحقيقية للجرام والخسارة لو بعت."),
 "about.html": ("about", "عن بوصلة الدهب: بنحسب السعر إزاي، والخصوصية وشروط الاستخدام", "إزاي بوصلة الدهب بتحسب سعر الذهب في مصر وبتتوقعه، وسياسة الخصوصية، وشروط الاستخدام، وطريقة التواصل.", "عن بوصلة الدهب", "موقع مصري مجاني ومستقل بيساعدك تفهم سعر الدهب قبل ما تشتري أو تبيع."),
 "tawaqo3.html": ("forecast-days", "توقعات أسعار الذهب في مصر الأيام الجاية بنسبة صحتها | بوصلة الدهب", "توقعات أسعار الذهب في مصر يوم بيوم لمدة 30 يوم عمل، بنطاق متوقع ونسبة صحته في اختبار على سنين فاتت، من غير وعود.", "توقعات أسعار الذهب في مصر", "محدش يقدر يعرف سعر بكرة بالظبط. عشان كده بنكتب نطاق لكل يوم، وجنبه كام مرة النطاق ده طلع صح لما جربناه على الأسعار القديمة."),
}
def sub(s, pat, to):
    s, c = re.subn(pat, lambda m: to, s, count=1, flags=re.S); assert c == 1, pat; return s
def head(s, f):
    st, t, d, _, _ = T[f]; u = BASE + ("" if f == "index.html" else f)
    ld = {"@context": "https://schema.org", "@type": "WebPage", "name": t, "description": d, "url": u, "inLanguage": "ar-EG", "dateModified": row["date"], "isPartOf": {"@type": "WebSite", "name": "بوصلة الدهب", "url": BASE}}
    m = f'<!--seo--><meta name="description" content="{E(d)}"><link rel="canonical" href="{u}"><meta property="og:type" content="website"><meta property="og:locale" content="ar_EG"><meta property="og:site_name" content="بوصلة الدهب"><meta property="og:title" content="{E(t)}"><meta property="og:description" content="{E(d)}"><meta property="og:url" content="{u}"><meta property="og:image" content="{BASE}icon-512.png"><meta name="twitter:card" content="summary"><script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script><!--/seo-->'
    s = re.sub(r"<!--seo-->.*?<!--/seo-->", "", s, flags=re.S); s = sub(s, r"<title>.*?</title>", f"<title>{E(t)}</title>{m}")
    return sub(s, r"<body[^>]*>", f'<body data-start="{st}">')
def fill(s, i, to):
    """يحط نص جوه عنصر بيتملي عادة بالجافاسكريبت، بين علامتين عشان يتبدل كل مرة"""
    a = rf'(<(\w+)[^>]*\bid="{i}"[^>]*>)(?:<!--s-->.*?<!--/s-->)?(?=</\2>)'
    s, c = re.subn(a, lambda m: f"{m[1]}<!--s-->{to}<!--/s-->", s, count=1, flags=re.S); assert c == 1, i; return s
pc = lambda x: f"{int(x * 100 + .5)}%"; dm = lambda d: (lambda x: f"{x.day} {MON[x.month - 1]}")(date.fromisoformat(d))
def results(s):
    """نتايج الاختبار والسجل والسبايك والأخبار كنص، للي بيقرا الصفحة من غير جافاسكريبت"""
    M, HN = js("model.js"), {"5": "بعد أسبوع", "21": "بعد شهر", "63": "بعد 3 شهور"}; h = M["h"]
    s = fill(s, "cov", "، ".join(f"{t} {pc(h[k]['cover'])}" for k, t in HN.items()))
    s = fill(s, "at", "".join(f"<tr><td>{t}</td><td><b>{pc(h[k]['base']['hit'])}</b></td><td>{pc(h[k]['all']['hit'])}</td><td>{pc(h[k]['usd_up'])}</td></tr>" for k, t in HN.items()))
    s = fill(s, "cmp", "والنتيجة: العوامل ما خلتش التوقع أدق." if all(h[k]["all"]["brier"] >= h[k]["base"]["brier"] for k in HN) else "والنتيجة مختلطة حسب المدة.")
    r, k = js("track.js")["rec"]["1"], .875 * L["f"] / 31.1035; x = M["d"][0]; key, name = ("in90", 90) if r["in90"][1] else ("in", 80); w, o = r[key]
    s = fill(s, "rk", f"<p>السعر وقع جوه نطاق الـ{name}% في <b>{w} من {o}</b>.{' العدد لسه قليل ومش بيثبت حاجة.' if r['n'] < 20 else ''}</p>" if o else "<p>لسه مفيش نتيجة.</p>")
    s = fill(s, "rx", f"<div><dt>نطاق الـ90% في الاختبار القديم</dt><dd>{pc(x['cover90'])}</dd></div><div><dt>نطاق الـ80% في الاختبار القديم</dt><dd>{pc(x['cover'])}</dd></div>" + (f"<div><dt>متوسط الخطأ</dt><dd>{r['err'] * 100:.2f}%</dd></div><div><dt>لو قلنا «زي النهارده»</dt><dd>{r['err0'] * 100:.2f}%</dd></div>" if r["n"] else ""))
    q = r["next"]; s = fill(s, "rn", f"<p>اتسجل على سعر يوم {dm(q['m'])}، وهيتحسم يوم {dm(q['d'])}. النطاق {n(q['lo'] * k)} إلى {n(q['hi'] * k)} ج، والسعر المتوقع {n(q['p'] * k)} ج.</p>" if q else "<p>مفيش توقع مستني دلوقتي.</p>")
    ok = lambda a: a["in"] if a["in90"] is None else a["in90"]
    s = fill(s, "rt", "<table><thead><tr><th>اليوم</th><th>النطاق</th><th>توقعنا</th><th>الفعلي</th><th>صح؟</th></tr></thead><tbody>" + "".join(f"<tr><td>{dm(a['d'])}</td><td><span>{n(a['lo'] * k)} إلى {n(a['hi'] * k)}{' (80%)' if a['in90'] is None else ''}</span></td><td>{n(a['p'] * k)}</td><td>{n(a['a'] * k)}</td><td>{'جوه' if ok(a) else 'بره'} النطاق</td></tr>" for a in r["rows"][::-1]) + "</tbody></table>")
    A = [r for r in csv.DictReader(open(f"{H}/history.csv"))][-9:]; z = A[-1]; a = [r for r in A[:-1] if date.fromisoformat(r["date"]).weekday() < 5][-1]  # آخر يوم عمل قبله، زي calc في app.js
    o0, o1, e0, e1 = float(a["xauusd"]), float(z["xauusd"]), float(a["xauegp"]), float(z["xauegp"]); t = math.log(e1 / e0); m = (e0 if abs(t) < 1e-9 else (e1 - e0) / t) * k
    go, gf = m * math.log(o1 / o0), m * math.log((e1 / o1) / (e0 / o0)); sg = lambda v: f"{'+' if v > 0 else '−' if v < 0 else ''}{n(abs(v))} ج"
    s = fill(s, "why", f"<p>جرام 21 {'زاد' if go + gf >= 0 else 'نزل'} {n(abs(go + gf))} ج من يوم {dm(a['date'])} ليوم {dm(z['date'])}: من الأوقية العالمية {sg(go)}، ومن الدولار قدام الجنيه {sg(gf)}.</p>")
    N = js("news.js"); s = fill(s, "nets", f"ممكن يرفع: {N['up']}، ممكن ينزّل: {N['down']}، مش واضح: {max(0, len(N['items']) - N['up'] - N['down'])}.")
    try: W = next(w for w in js("bars.js")["w"] if w[0] == 10)
    except Exception: return s
    g = p * 24 / 21
    return fill(s, "bt", "".join(f"<tr><td>{E(b)}</td><td>{n(m)} ج</td><td>{n((g + m) * 10)}</td><td>{n((g + m - g * spr) * 10)} ج</td></tr>" for b, m, _ in W[2]))
if __name__ == "__main__":
    s = open(f"{R}/index.html").read()
    s = sub(s, r'(?<=<div class="num" id="price" aria-live="off">).*?(?=</div>)', f"{n(p)} ج"); s = sub(s, r'(?<=<span id="sellp">).*?(?=</span>)', f"وتبيعه للصايغ بحوالي {n(p * spr)} ج")
    s = sub(s, r'(?<=<span id="age">).*?(?=</span>)', f"أسعار {day}"); s = sub(s, r'(?<=<tbody id="tab">).*?(?=</tbody>)', tab); s = sub(s, r'(?<=<h2 id="ph">).*?(?=</h2>)', f"أسعار {day}")
    for f in ("app.js", "style.css"):  # رقم نسخة، عشان المتصفح ما يخلطش صفحة جديدة بكود قديم
        v = hashlib.sha256(open(f"{R}/{f}", "rb").read()).hexdigest()[:8]; s = sub(s, rf'(?<="){re.escape(f)}(?:\?v=\w+)?(?=")', f"{f}?v={v}")
    s = results(s); s = head(s, "index.html"); open(f"{R}/index.html", "w").write(s)
    for f, (st, _, _, h1, intro) in T.items():
        if f == "index.html": continue
        x = head(s, f); v = st.split("-")[0]
        x = sub(x, r'<h1 id="head">(.*?)</h1>', '<p class="h1" id="head">سعر الدهب النهارده في مصر</p>')
        x = sub(x, r'<div class="view" id="home">', '<div class="view" id="home" hidden>'); x = sub(x, rf'<div class="view" id="{v}" hidden>', f'<div class="view" id="{v}">')
        x = sub(x, r"<main>", f'<main><section class="pg w"><h1>{h1}</h1><p>{intro}</p><p class="m">عيار 21 يوم {day}: تشتري بـ {n(p)} ج وتبيع بـ {n(p * spr)} ج.</p>' + "</section>")
        open(f"{R}/{f}", "w").write(x)
    open(f"{R}/sitemap.xml", "w").write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"<url><loc>{BASE}{'' if f == 'index.html' else f}</loc><lastmod>{row['date']}</lastmod></url>\n" for f in T) + "</urlset>\n")
    print("pages ok", n(p), day)
