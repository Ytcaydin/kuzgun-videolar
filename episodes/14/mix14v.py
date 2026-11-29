import json,sys; sys.path.insert(0,'.')
from sfx import *
TL = json.load(open('e14/tl-vaka.json')); L = TL['lines']; D = TL['duration']
cut = lambda i: (L[i]['end'] + L[i + 1]['start']) / 2
wT = lambda i, w: next(x[1] for x in L[i]['words'] if x[0].lower().startswith(w.lower()))
E_ = [(0.0, boom(), .5), (0.05, whoosh(), .5), (0, wind(cut(2) + .2), .45), (wT(0, 'eksi'), pop(), .45)]
for i in range(7): E_.append((cut(i) - .15, whoosh(), .45))
E_ += [(wT(1, 'ölü'), pop(), .5), (wT(1, 'Paşa'), pop(), .45), (cut(0) + .3, bark(), .3)]
E_ += [(L[3]['words'][4][1] if len(L[3]['words'])>4 else L[3]['start'], bark(), .0)]
for li in (3, 4, 5):
    E_.append((L[li]['start'] - .1, pop(), .45))
    for w in L[li]['words']:
        for j in range(len(w[0])):
            if j % 2 == 0: E_.append((w[1] + (w[2] - w[1]) * j / max(1, len(w[0])), key(), .18))
E_ += [(cut(5), wind(L[6]['end'] - cut(5) + .3), .35), (wT(6, 'izler'), pop(), .45), (wT(6, 'botlarına') - .2, pop(), .45), (wT(6, 'Ölüm'), stamp(), .3)]
t0 = cut(6)
E_ += [(t0 + .1 + .15 * i, pop(), .45) for i in range(3)]
for w in ('Bir', 'iki', 'üç'): E_.append((wT(7, w), pop(), .35))
E_ += [(t0 + 1.0, stamp(), .3), (L[9]['start'] - 1.2, riser(1.2), .3), (L[9]['end'] + .2, caw(), .45)]
mix('e14/voice-vaka.wav', E_, 'e14/mix-vaka.wav', D); print('ok', D)
