import sys,io,json,os
from playwright.sync_api import sync_playwright
from PIL import Image
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    g=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A).new_page(viewport=dict(width=1080,height=1920));g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:m.type=='error' and print(m.text[:300]));g.goto('file://'+os.getcwd()+'/v.html');g.wait_for_function('window.OK',timeout=90000);g.evaluate('document.fonts.ready.then(()=>1)')
    sh=g.evaluate('SHOTS');D=g.evaluate('DUR');print(len(sh),'plans',D);json.dump(g.evaluate('EVS'),open('ev.json','w'))
    ts=eval(sys.argv[1],{'sh':sh,'D':D}) if len(sys.argv)>1 else [a+(b-a)*.62 for a,b in zip(sh,sh[1:]+[D])]
    for n in range(0,len(ts),18):
        W=Image.new('RGB',(6*300,3*530),'#222')
        for j,t in enumerate(ts[n:n+18]): g.evaluate(f'seek({t})');W.paste(Image.open(io.BytesIO(g.screenshot(type='jpeg',quality=90))).resize((296,526)),(j%6*300,j//6*530))
        W.save(f'pl{n//18}.png')
