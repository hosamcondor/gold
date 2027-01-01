from news import score, once
sg = lambda t: None if (r := score(t)) is None else (r[1] + r[2] > 0) - (r[1] + r[2] < 0)
for t, w in [("Gold jumps on Fed rate cut", 0), ("Ceasefire collapses in Gaza", 1), ("Israel and Lebanon agree ceasefire", -1), ("No invasion planned, minister says", 0),
 ("Fed raises rates by quarter point", -1), ("Bank of England rate hike", None), ("الفيدرالي يخفض الفائدة", 1), ("تراجع الجنيه أمام الدولار", 1), ("ارتفاع الجنيه أمام الدولار", -1),
 ("غارات إسرائيلية على جنوب لبنان", 1), ("إعلان وقف إطلاق النار", -1), ("سعر الذهب اليوم في مصر يعود للارتفاع", 0), ("Fed cuts interest rates", 1), ("الفيدرالي يخفض أسعار الفائدة", 1), ("Ceasefire talks fail", 1), ("The ceasefire is over", 1), ("Doctors strikes on Monday over pay", None), ("Lightning strikes kill two", None),
 ("Finland's president tells BBC how Putin apologised for downed Russian missile", 0), ("What reasons are US leaders giving for strikes on Cuba?", 0), ("Russia launches missile attack on Kyiv", 1),
 ("Russia strikes Kyiv, damaging kindergarten ahead of New Year ceasefire", 0), ("Russia strikes Kyiv", 1), ("Rail strikes to hit commuters", None),
 ("Aston Villa vs Liverpool", None), ("حرب أسعار بين شركات السيارات", None)]:
    assert sg(t) == w, (t, score(t), w)
for t, w in [("Russia and Ukraine exchange more prisoners as new year ceasefire holds despite claims of violations", -1), ("كوشنر: عدم إطلاق صواريخ من غزة خلال 2026 علامة فارقة", 0), ("Trump raises US auto tariffs on Canada in trade war escalation", 0),
 ("'This is no way to live': Cubans call for change after US strikes", 0), ("Inside Havana shipyard targeted by US strikes", 0), ("US strikes hit Iran nuclear site", 1), ("Ceasefire collapses despite talks", 1)]:
    assert sg(t) == w, (t, score(t), w)
I = [dict(t=t, c="حرب وتوتر", g=1, e=0) for t in ("US strikes Iran", "Iran hit by new missiles", "Russia strikes Kyiv")]
assert [i["g"] for i in once(I)] == [1, 0, 1]
print("news rules ok")
