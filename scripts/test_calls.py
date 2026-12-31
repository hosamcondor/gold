from calls import score
for t, w in [("سبب غير متوقع وراء ارتفاع أسعار الذهب اليوم", None), ("الذهب يستقر وسط توقعات بأكبر تراجع سنوي منذ 2013", 0), ("الذهب يتجه لأسوأ أداء سنوي.. وتوقعات بارتفاعه 24% في 2027", 1),
 ("الذهب يتراجع بأكثر من 1% بفعل توقعات رفع الفائدة وقوة الدولار", None), ("الذهب يتراجع مع تزايد توقعات رفع أسعار الفائدة الأمريكية", None),
 ("توقعات بارتفاع أسعار الذهب إلى 5100 دولار خلال 2027", 5100), ("خبراء يتوقعون ارتفاع أسعار الذهب 40% في 2027", 1), ("خبير يتوقع انخفاض الذهب في 2027", -1),
 ("5 آلاف دولار للأونصة.. المستوى الذي قد تصل إليه أسعار الذهب خلال 2027", 5000), ("الذهب إلى 3000 دولار؟ خبير يكشف توقعاته", 0), ("توقعات الذهب: من قمة 5600 دولار إلى هبوط", 0),
 ("Gold will hit $5,000 by the end of next year, forecasts UBS", 5000), ("Gold price forecast: could fall to $3,000 in 2027", 3000), ("Gold to bounce back in 2027 after record selloff: FT survey", 1),
 ("Gold (XAU/USD) Price Forecast: Bearish Trend Faces Key Resistance", -1), ("Gold price forecast 2027: Could gold rebound more than 25%?", 0), ("Gold price forecast: failed rebound leaves $3,590 support exposed", 0),
 ("Gold will not crash in 2027", 0), ("Join our VIP gold signals: target $5,000", None), ("Samsung gold color expected 2027", None), ("توقعات العرافة: ارتفاع الذهب 2027", None), ("Gold predicted to climb higher than expected", 1), ("HSBC raises average gold price forecasts for 2027", 1), ("Bank cuts gold price forecast for 2027", -1), ("Goldman sees gold at $4.5k in 2027", 4500)]:
    r = score(t, 3565, 2027); got = None if r is None else (r[1] or r[0])
    assert got == w, (t, r, w)
print("forecast rules ok")
