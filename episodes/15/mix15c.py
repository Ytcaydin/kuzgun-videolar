import json,sys; sys.path.insert(0,'.')
from sfx import *
TL = json.load(open('e15/tl-cozum.json')); L = TL['lines']; D = TL['duration']
cut = lambda i: (L[i]['end'] + L[i + 1]['start']) / 2
wT = lambda i, w: next(x[1] for x in L[i]['words'] if x[0].lower().startswith(w.lower()))
def knock():
    t = t_(.12); return norm(np.sin(2*np.pi*140*t)*env(len(t),.001,.03) + lp(R.standard_normal(len(t)),1200)*env(len(t),.001,.015), .9)
E_ = [(0.0, boom(), .5), (0.05, whoosh(), .5)] + [(.2 + .15 * i, pop(), .4) for i in range(3)]
E_ += [(wT(0, 'Behçet'), whoosh(.2), .3), (wT(0, 'tuzağa') + .1, stamp(), .55)]
for i in range(6):
    if i != 5: E_.append((cut(i) - .15, whoosh(), .45))
E_ += [(wT(1, 'parmaklıklıydı'), pop(), .4), (wT(1, 'kedi'), pop(), .4)]
E_ += [(wT(2, 'sökülür'), stamp(), .45), (wT(2, 'çatlar'), pop(), .4)]
for w in ('vidalar', 'çatlak', 'açık'): E_.append((wT(3, w), pop(), .4))
mid = wT(4, 'sonra')
E_ += [(cut(3) - .05, projector(cut(4) - cut(3) + .1), .35), (mid + .9, stamp(), .4)]
for w in L[5]['words']:
    for j in range(len(w[0])):
        if j % 2 == 0: E_.append((w[1] + (w[2] - w[1]) * j / max(1, len(w[0])), key(), .18))
E_ += [(wT(6, 'Katil'), stamp(), .7), (wT(6, 'Katil'), boom(), .35), (cut(6) - .15, whoosh(), .45), (cut(6), caw(), .45),
       (L[7]['start'] - .1, pop(), .4), (L[7]['end'] + .5, caw(), .5)]
mix('e15/voice-cozum.wav', E_, 'e15/mix-cozum.wav', D); print('ok', D)
