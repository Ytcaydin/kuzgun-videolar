import json,sys; sys.path.insert(0,'.')
from sfx import *
TL = json.load(open('e15/tl-vaka.json')); L = TL['lines']; D = TL['duration']
cut = lambda i: (L[i]['end'] + L[i + 1]['start']) / 2
wT = lambda i, w: next(x[1] for x in L[i]['words'] if x[0].lower().startswith(w.lower()))
def knock():
    t = t_(.12); return norm(np.sin(2*np.pi*140*t)*env(len(t),.001,.03) + lp(R.standard_normal(len(t)),1200)*env(len(t),.001,.015), .9)
E_ = [(0.0, boom(), .5), (0.05, whoosh(), .5), (wT(0,'Telkari')-.1, whoosh(.3), .3)]
tk = wT(0, 'ses'); E_ += [(tk - .3, knock(), .6), (tk - .1, knock(), .6)]
E_ += [(wT(0,'saatlerdir'), pop(), .45)]
for i in range(7): E_.append((cut(i) - .15, whoosh(), .45))
hit = wT(1, 'kırdı'); E_ += [(hit - .5, knock(), .5), (hit - .25, knock(), .6), (hit, stamp(), .8), (hit, boom(), .3), (wT(1,'sürgülü'), pop(), .45), (wT(1,'ölüydü'), pop(), .5)]
E_ += [(wT(2, 'aralıktı'), pop(), .45)]
for li in (3, 4, 5):
    E_.append((L[li]['start'] - .1, pop(), .45))
    for w in L[li]['words']:
        for j in range(len(w[0])):
            if j % 2 == 0: E_.append((w[1] + (w[2] - w[1]) * j / max(1, len(w[0])), key(), .18))
E_ += [(wT(6, 'Behçet'), pop(), .45), (wT(6, 'Ama') - .1, whoosh(.3), .35)]
t0 = cut(6); E_ += [(t0 + .1 + .15 * i, pop(), .45) for i in range(3)]
for w in ('Bir', 'iki', 'üç'): E_.append((wT(7, w), pop(), .35))
E_ += [(t0 + 1.0, stamp(), .3), (L[9]['start'] - 1.2, riser(1.2), .3), (L[9]['end'] + .2, caw(), .45)]
mix('e15/voice-vaka.wav', E_, 'e15/mix-vaka.wav', D); print('ok', D)
