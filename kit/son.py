import numpy as np,soundfile as sf,json
from scipy.signal import butter,sosfilt,fftconvolve
R=48000;v,sr=sf.read('ok.wav');D=json.load(open('tl_ok.json'))['dur'];n=int(D*R);rng=np.random.default_rng(3)
v=np.interp(np.arange(n)/R,np.arange(len(v))/sr,v,right=0)
L=[l for s in json.load(open('tl_ok.json'))['sc'] for l in s['L']]
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=R,output='sos'),x)
lp=lambda x,a:sosfilt(butter(2,a,'low',fs=R,output='sos'),x)
import os
C=json.load(open('son.json')) if os.path.exists('son.json') else {}   # voir LISEZMOI.md
# écho (grotte, tuyau, grande salle)
ir=rng.standard_normal(int(.9*R))*np.exp(-np.arange(int(.9*R))/R*6.5);ir=bp(ir,250,3500);ir/=np.sqrt((ir**2).sum())
env=np.zeros(n)
for i,a in C.get('echo',{}).items(): i=int(i);env[int(L[i]['t']*R):int((L[i]['e'])*R)]=a
wet=fftconvolve(v*env,ir)[:n]*.9
m=np.zeros(n)
def add(t,x,g=1):
    i=int(t*R)
    if i<0:x=x[-i:];i=0
    x=x[:max(0,n-i)];m[i:i+len(x)]+=x*g
T=lambda d:np.arange(int(d*R))/R
ph=lambda f:2*np.pi*np.cumsum(f)/R
def fx(k):
    if k=='cut': x=T(.16);return bp(rng.standard_normal(len(x)),900,5000)*np.sin(np.pi*x/.16)**2*.045
    if k=='whoosh': x=T(.45);return bp(rng.standard_normal(len(x)),300,2600)*np.sin(np.pi*x/.45)**2*.16
    if k=='grow': x=T(.5);f=260+620*np.minimum(1,(x/.3))**1.6+40*np.sin(2*np.pi*14*x)*(x>.25);return (np.sin(ph(f))+.35*np.sin(2*ph(f)))*np.minimum(1,x/.01)*np.exp(-np.maximum(0,x-.28)*11)*.11
    if k=='pop': x=T(.12);return np.sin(ph(380+900*np.exp(-x*45)))*np.exp(-x*32)*.25
    if k=='boom': x=T(1.1);return (np.sin(ph(38+70*np.exp(-x*12)))*np.exp(-x*4.2)*.55+lp(rng.standard_normal(len(x)),500)*np.exp(-x*9)*.5)
    if k=='hit': x=T(.8);return lp(sum(np.sign(np.sin(2*np.pi*f*x)) for f in(73.4,110,146.8,155.6)),900)*np.exp(-x*5)*.085
    if k=='drip': x=T(.3);return np.sin(ph(700+1100*np.minimum(1,x/.05)))*np.exp(-x*22)*.16
    if k=='rise': x=T(1.5);return bp(rng.standard_normal(len(x)),400,1800)*(x/1.5)**2*np.minimum(1,(1.5-x)/.1)*.13
    if k=='fall': x=T(1.0);return np.sin(ph(900-700*(x/1.0)))*np.sin(np.pi*x/1.0)*.05+bp(rng.standard_normal(len(x)),200,900)*np.sin(np.pi*x/1.0)*.14
    if k=='creak': x=T(.6);return bp(np.sign(np.sin(ph(70+50*np.sin(x*7)+30*x))),500,2400)*np.sin(np.pi*x/.6)*.12
    if k=='zip': x=T(1.1);return bp(rng.standard_normal(len(x)),2500,7000)*(np.sin(2*np.pi*26*x)>0)*.045
    if k=='water': x=T(1.7);return bp(rng.standard_normal(len(x)),250,1400)*(1+.6*np.sin(2*np.pi*5*x+3*np.sin(x*9)))*np.sin(np.pi*x/1.7)*.14
    if k=='sonne': x=T(.95);return (np.sign(np.sin(2*np.pi*880*x))*.3+np.sin(2*np.pi*1320*x))*(np.sin(2*np.pi*18*x)>0)*((x%.5)<.36)*.05
    if k=='sonne2': x=T(.8);return np.sin(2*np.pi*440*x)*np.minimum(1,x/.02)*np.minimum(1,(.8-x)/.02)*.07
    if k=='stop': x=T(.45);return np.sin(ph(420*np.exp(-x*6)+30))*np.exp(-x*4)*.13
for t,k in json.load(open('ev.json')): add(t,fx(k))
# musique originale : bpm, ton (demi-tons) et mode au choix, pour changer à chaque épisode
b=60/C.get('bpm',116);mu=np.zeros(n);ton=C.get('ton',0)
def note(t,f,d,g,h=(1,.45,.2,.08)):
    i=int(t*R)
    if i>=n:return
    x=T(d);y=sum(a*np.sin(2*np.pi*f*(j+1)*x)*np.exp(-x*(7+5*j)) for j,a in enumerate(h))*np.minimum(1,x/.003);y=y[:n-i]*g;mu[i:i+len(y)]+=y
hz=lambda q:440*2**((q+ton-69)/12)
MODES={'mystere':([38,38,45,38,36,36,43,36,34,34,41,34,33,33,40,45],[[62,65,69]]*2+[[60,64,67]]*2+[[58,62,65]]*2+[[57,61,64]]*2),
'rigolo':([36,43,40,43,41,48,45,48,43,50,47,50,36,43,40,43],[[60,64,67]]*2+[[60,65,69]]*2+[[59,62,67]]*2+[[60,64,67]]*2),
'tension':([33,33,33,40,33,33,34,33,31,31,31,38,32,32,39,32],[[57,60,64]]*2+[[57,60,65]]*2+[[55,59,62]]*2+[[56,59,64]]*2),
'triste':([33,40,45,40,29,36,41,36,36,43,48,43,31,38,43,38],[[57,60,64]]*2+[[57,60,65]]*2+[[55,60,64]]*2+[[55,59,62]]*2)}
ba,me=MODES[C.get('mode','mystere')]
k=0;t=.05
while t<D:
    q=k%16;note(t,hz(ba[q]),.5,.17);c=me[q//2];note(t+b/2,hz(c[k%3]+12),.35,.055);note(t+b/2,hz(c[(k+1)%3]+12),.35,.045)
    if k%8 in(3,6,7): note(t+b*.75,hz(c[2]+24),.3,.03)
    x=T(.14)
    for tt,y in((t,np.sin(ph(50+90*np.exp(-x*40)))*np.exp(-x*24)*.16*(k%2==0)),(t+b/2,bp(rng.standard_normal(len(x)),6000,12000)*np.exp(-x*60)*.05)):
        i=int(tt*R);y=y[:max(0,n-i)];mu[i:i+len(y)]+=y
    k+=1;t+=b
g=np.ones(n)
def mute(a,z):
    g[int(a*R):int(z*R)]=0
for i,j in C.get('silences',[]): mute(L[i]['e'],L[j]['t']-.05)
w=int(.03*R);g=np.convolve(g,np.ones(w)/w,'same')
tun=np.zeros(n)
if C.get('etouffe'): tun[int((L[C['etouffe'][0]]['t']-.06)*R):int(L[C['etouffe'][1]]['t']*R)]=1
tun=tun;tun=np.convolve(tun,np.ones(w)/w,'same')
mu=mu*(1-tun)+lp(mu,420)*1.5*tun
e=np.abs(v);e=np.convolve(e,np.ones(4800)/4800,'same');duck=1-.5*np.clip(e/.03,0,1)
mix=v*.95+wet+m*.9+mu*g*duck*.47
sf.write('mix.wav',mix/max(1,np.abs(mix).max()/.97),R);print('ok',D,np.abs(mix).max())
