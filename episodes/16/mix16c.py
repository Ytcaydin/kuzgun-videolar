import json,sys; sys.path.insert(0,'.')
from sfx import *
TL = json.load(open('e16/tl-cozum.json')); L = TL['lines']; D = TL['duration']
cut = lambda i: (L[i]['end'] + L[i + 1]['start']) / 2
nz = lambda s: ''.join(c for c in s.lower() if c.isalnum())
wT = lambda i, w: next(x[1] for x in L[i]['words'] if nz(x[0]).startswith(w.lower()))
E_ = [(0.0, boom(), .5), (0.05, whoosh(), .5)] + [(.2 + .15 * i, pop(), .4) for i in range(3)]
E_ += [(wT(0, 'suna'), whoosh(.2), .3), (wT(0, 'tuzağa') + .1, stamp(), .55)]
for i in range(8):
    if i not in (6, 7): E_.append((cut(i) - .15, whoosh(), .45))
E_ += [(wT(1, 'sesi'), pop(), .4), (wT(1, 'içinden'), stamp(), .4), (wT(2, 'mutfaktan'), riser(1.0), .25), (wT(3, 'kahya') - .2, pop(), .5)]
E_ += [(wT(4, 'cep'), pop(), .4), (wT(4, 'mahir'), stamp(), .4), (wT(5, 'lifleri'), pop(), .45)]
E_ += [(cut(5) - .05, projector(cut(6) - cut(5) + .1), .35)]
for w in L[7]['words']:
    for j in range(len(w[0])):
        if j % 2 == 0: E_.append((w[1] + (w[2] - w[1]) * j / max(1, len(w[0])), key(), .18))
E_ += [(cut(6) - .15, whoosh(), .45), (wT(8, 'katil'), stamp(), .7), (wT(8, 'katil'), boom(), .35), (cut(8) - .15, whoosh(), .45), (cut(8), caw(), .45),
       (L[9]['start'] - .1, pop(), .4), (L[9]['end'] + .5, caw(), .5)]
mix('e16/voice-cozum.wav', E_, 'e16/mix-cozum.wav', D); print('ok', D)
