from bars import best, brand
c = lambda n, p, i: f'<p data-testid="card-seller">x</p><h3 data-testid="card-name" class="a">{n}</h3><span data-testid="price-figure" >{p}</span><button data-id="{i}">'
s = c("سبيكة ذهب عيار 24 من بي تي سي BTC", "65720", 1) + c("سبيكة ذهب عيار 24 من بي تي سي BTC", "65,010", 2) + c("سبيكة ذهب عيار 24 من سام s a m", "65425", 3) + c("سبيكة ذهب عيار 24", "65000", 4) + c("سبيكة من KH", "20000", 5)
assert best(s, 10, 6411) == [["BTC", 90.0, "2"], ["SAM", 131.5, "3"]], best(s, 10, 6411)
assert best(c("ربع جنيه ذهب من BTC", "45600", 1) + c("جنيه ذهب عيار 21 من سام s a m", "46140", 2), 8, 5610, True) == [["SAM", 157.5, "2"]]
assert brand("سبيكة من ماستر جولد Master gold") == "Master Gold" and brand("سبيكة ذهب") is None
print("bar rules ok")
