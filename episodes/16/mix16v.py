import json,sys; sys.path.insert(0,'.')
from sfx import *
TL = json.load(open('e16/tl-vaka.json')); L = TL['lines']; D = TL['duration']
cut = lambda i: (L[i]['end'] + L[i + 1]['start']) / 2
nz = lambda s: ''.join(c for c in s.lower() if c.isalnum())
wT = lambda i, w: next(x[1] for x in L[i]['words'] if nz(x[0]).startswith(w.lower()))
E_ = [(0.0, boom(), .5), (0.05, whoosh(), .5), (0, wind(cut(0) + .2), .45), (wT(0, 'eksi'), pop(), .45), (wT(0, 'içeride'), pop(), .4)]
for i in range(8): E_.append((cut(i) - .15, whoosh(), .45))
E_ += [(wT(1, 'haldun'), pop(), .4), (wT(1, 'sürgülüydü'), pop(), .45), (wT(1, 'parmaklıklıydı'), pop(), .45)]
E_ += [(wT(2, 'yirmi'), pop(), .45), (wT(2, 'elektriği') - .2, stamp(), .4)]
E_ += [(wT(3, 'dokuzu'), pop(), .4), (wT(3, 'kimse') - .1, boom(), .35)]
for li in (4, 5, 6):
    E_.append((L[li]['start'] - .1, pop(), .45))
    for w in L[li]['words']:
        for j in range(len(w[0])):
            if j % 2 == 0: E_.append((w[1] + (w[2] - w[1]) * j / max(1, len(w[0])), key(), .18))
E_ += [(cut(6), caw(), .45), (cut(6) + .05, boom(), .35), (wT(7, 'ama'), stamp(), .45)]
t0 = cut(7); E_ += [(t0 + .1 + .15 * i, pop(), .45) for i in range(3)]
for w in ('bir', 'iki', 'üç'): E_.append((wT(8, w), pop(), .35))
E_ += [(t0 + 1.0, stamp(), .3), (L[10]['start'] - 1.2, riser(1.2), .3), (L[10]['end'] + .2, caw(), .45)]
mix('e16/voice-vaka.wav', E_, 'e16/mix-vaka.wav', D); print('ok', D)
