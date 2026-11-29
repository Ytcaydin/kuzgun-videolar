import sys,numpy as np
from scipy.io import wavfile
from align import segs
def yin(fr,sr,fmin=60,fmax=420,th=.2):
    N=len(fr); tmax=int(sr/fmin); tmin=int(sr/fmax)
    d=np.array([np.sum((fr[:N-tmax]-fr[t:N-tmax+t])**2) for t in range(tmax)])
    c=np.cumsum(d[1:]); dn=np.ones_like(d); dn[1:]=d[1:]*np.arange(1,tmax)/np.maximum(c,1e-9)
    for t in range(tmin,tmax):
        if dn[t]<th:
            while t+1<tmax and dn[t+1]<dn[t]: t+=1
            return sr/t
    return None
fn=sys.argv[1]; sr,x=wavfile.read(fn); x=x.astype(np.float32); x/=np.abs(x).max()
S,_=segs(fn); S=[s for s in S if s[1]-s[0]>.1]
for i,(a,b) in enumerate(S,1):
    seg=x[int(a*sr):int(b*sr)]; F=[]; thr=np.sqrt((seg**2).mean())*0.7
    for j in range(0,len(seg)-1000,400):
        fr=seg[j:j+1000]
        if np.sqrt((fr**2).mean())<thr: continue
        f=yin(fr,sr)
        if f: F.append(f)
    # spectral centroid
    sp=np.abs(np.fft.rfft(seg*np.hanning(len(seg)))); fq=np.fft.rfftfreq(len(seg),1/sr); cen=(sp*fq).sum()/sp.sum()
    print(f'{i:2d} {a:6.2f}-{b:6.2f} f0={np.median(F) if F else 0:5.0f} n={len(F):3d} cent={cen:5.0f}')
