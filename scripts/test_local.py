from local import SRC, parse, pick
E = "تالت"; SRC[E] = ("u", "")  # مصدر تالت للاختبار بس
A, G = (SRC[k][1] for k in list(SRC)[:2])
assert parse(A, "عيار 21 <i>▲</i> شراء 5565 ج.م بيع 5,615 ج.م") == (5565, 5615)
assert parse(G, "جرام عيار 21 — 5,591.37 ج.م 5,571.37 ج.م") == (5571.37, 5591.37)
a, g, e = SRC; P = {a: (5565, 5615), g: (5571, 5591), e: (5585, 5605)}
d = pick(P, 5365, 1.0465); assert (d["buy"], d["sell"], len(d["src"])) == (5571, 5605, 3)
assert len(pick({**P, g: (5765, 5800)}, 5365, None)["src"]) == 2  # واحد بعيد بيتشال
assert pick({a: (9000, 9100)}, 5365, None) is None and pick({}, 5365, 1.04) is None
assert pick({a: (5765, 5800)}, 5365, 1.0465) is None and pick({a: (5565, 5615)}, 5365, 1.0465)
print("local price rules ok")
