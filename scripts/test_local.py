from local import parse, sane
p = "<b>18K</b> عيار 18 <i>▲</i> شراء 4770 ج.م بيع 4,812.75 ج.م عيار 21 ▲ شراء 5565 ج.م بيع 5,615 ج.م أوقية الذهب ▲ شراء 3577.33 $ بيع 3577.93 $"
assert parse(p) == ((5565, 5615), (4770, 4812.75), 3577.93), parse(p)
assert parse(p.replace("▲ ", "")) == parse(p)
assert sane(5565, 5615, 4812.75, 3577.93, 53.3)
assert not sane(5565, 5615, 4812.75, 3577.93, 40) and not sane(5615, 5565, 4812.75, 3577.93, 53.3) and not sane(5565, 5615, 5000, 3577.93, 53.3)
print("local price rules ok")
