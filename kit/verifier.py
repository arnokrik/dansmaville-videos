# Contrôle du fichier fini : format, durée, volume, et chaque phrase comprise malgré la musique
import sys,json,subprocess,glob,re,difflib,unicodedata,numpy as np,soundfile as sf,sherpa_onnx
V=sys.argv[1];bad=[]
q=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration,size:stream=width,height','-of','json',V],capture_output=True,text=True).stdout;q=json.loads(q)
d=float(q['format']['duration']);w=[s for s in q['streams'] if 'width' in s][0];mo=int(q['format']['size'])/1e6
if not 61<=d<=95: bad.append(f'durée {d:.1f} s (attendu 61 à 95)')
if (w['width'],w['height'])!=(1080,1920): bad.append('format')
if mo>95: bad.append(f'{mo:.0f} Mo (95 max)')
lu=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',subprocess.run(['ffmpeg','-hide_banner','-i',V,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr)[-1])
if not -18<lu<-12: bad.append(f'volume {lu} LUFS')
subprocess.run(['ffmpeg','-v','error','-y','-i',V,'-ac','1','-ar','16000','chk.wav'],check=True);x,_=sf.read('chk.wav',dtype='float32')
m=glob.glob('asr/*')[0]+'/small-';R=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=m+'encoder.int8.onnx',decoder=m+'decoder.int8.onnx',tokens=m+'tokens.txt',language='fr',num_threads=2)
def norm(s):
    s=unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode().replace('centimetres','cm');return re.sub(r'[^a-z0-9]','',s)
faibles=0;P=[l for s in json.load(open('tl_ok.json'))['sc'] for l in s['L']]
for i,l in enumerate(P):
    a=x[int(max(0,l['t']-.1)*16000):int((l['e']+.15)*16000)];a=np.concatenate([np.zeros(4000,'float32'),a,np.zeros(20000,'float32')]);s=R.create_stream();s.set_option('max_tokens_per_second','20');s.accept_waveform(16000,a);R.decode_stream(s);h=s.result.text
    r=difflib.SequenceMatcher(None,norm(h),norm(l['s'])).ratio()
    if r<.72: faibles+=1;print(f'  phrase {i} ({r:.2f}) attendu « {l["s"]} » entendu « {h} »')
if faibles>len(P)*.2: bad.append(f'{faibles} phrases mal comprises sur {len(P)}')
if P[0]['t']>.3 or P[0]['e']>3.2: print(f'  ouverture trop lente : première phrase de {P[0]["t"]:.1f} à {P[0]["e"]:.1f} s (viser la fin avant 2,6 s)')
print(f'{d:.1f} s, {mo:.1f} Mo, {lu} LUFS, {faibles} phrase(s) à surveiller');print('ÉCHEC : '+' ; '.join(bad) if bad else 'CONTRÔLE OK');sys.exit(bool(bad))
