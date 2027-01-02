import os,hashlib,sherpa_onnx,soundfile as sf,numpy as np,json,glob,re,sys,difflib,unicodedata,subprocess
V=json.loads(sys.argv[1]);N=int(sys.argv[2]);OUT=sys.argv[3]   # V={"n":[sid,vitesse,hauteur],...}
d='tts/'
m=sherpa_onnx.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin')
T=sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(supertonic=m,num_threads=2,provider='cpu')))
w=glob.glob('asr/*')[0]+'/small-'
R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='fr',num_threads=2)
SR=44100
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode().replace('centimetres','cm').replace('dix cm','10 cm').replace('onze','11');return re.sub(r'[^a-z0-9]','',s)
def asr(x):
    y=np.interp(np.arange(0,len(x),SR/16000),np.arange(len(x)),x).astype('float32');y=np.concatenate([np.zeros(4000,'float32'),y,np.zeros(20000,'float32')])
    s=R.create_stream();s.set_option('max_tokens_per_second','20');s.accept_waveform(16000,y);R.decode_stream(s);return s.result.text
def trim(x):
    e=np.array([np.sqrt((x[i:i+441]**2).mean()) for i in range(0,len(x)-441,441)]);k=np.where(e>.008)[0];return x[max(0,k[0]-2)*441:min(len(x),(k[-1]+5)*441)]
def pitch(x,p): return x if p==1 else np.interp(np.arange(0,len(x)-1,p),np.arange(len(x)),x).astype('float32')
out=[np.zeros(int(.05*SR),'float32')];t=.05;sc=[];os.makedirs('cache',exist_ok=True)
for S in json.load(open('script.json')):
    L=[]
    for who,parle,sous,pause in S:
        sid,vit,p=V[who];best=None;c='cache/'+hashlib.md5(f'{parle}|{sid}|{vit}|{p}'.encode()).hexdigest()+'.npz'
        if os.path.exists(c): z=np.load(c);best=(float(z['s']),z['x'],str(z['h']))
        for n in range(0 if best else N):
            g=sherpa_onnx.GenerationConfig();g.sid=sid;g.num_steps=16;g.speed=vit/p;g.extra={'lang':'fr'}
            x=pitch(trim(np.array(T.generate(parle,g).samples,dtype='float32')),p);h=asr(x)
            s=max(difflib.SequenceMatcher(None,norm(h),norm(q)).ratio() for q in(parle,sous))
            if best is None or s>best[0]: best=(s,x,h)
            if s>.985: break
        np.savez(c,s=best[0],x=best[1],h=best[2]);s,x,h=best;x=np.clip(x/max(.05,np.sqrt((x**2).mean()))*.1,-.98,.98)
        f=int(.006*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f)
        L.append(dict(t=round(t,3),e=round(t+len(x)/SR,3),s=sous,w=who));out+=[x,np.zeros(int(pause*SR),'float32')];t+=len(x)/SR+int(pause*SR)/SR
        print(f'{L[-1]["t"]:6.2f} {s:.2f} {"  " if s>.9 else "!!"} {h}',flush=True)
    sc.append(dict(t=L[0]['t'],L=L))
for i,s in enumerate(sc): s['e']=sc[i+1]['t'] if i+1<len(sc) else round(t,2)
sf.write(OUT+'.wav',np.concatenate(out),SR);json.dump(dict(dur=sc[-1]['e'],sc=sc),open('tl_'+OUT+'.json','w'),ensure_ascii=False);print('durée',sc[-1]['e'])
