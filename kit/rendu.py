import sys,subprocess,os
from playwright.sync_api import sync_playwright
i,N=int(sys.argv[1]),int(sys.argv[2])
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    g=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A).new_page(viewport=dict(width=1080,height=1920));g.goto('file://'+os.getcwd()+'/v.html');g.wait_for_function('window.OK',timeout=90000);g.evaluate('document.fonts.ready.then(()=>1)')
    F=int(g.evaluate('DUR')*30);a,b=F*i//N,F*(i+1)//N
    ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','19','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',f'tmp{i}.mp4'],stdin=subprocess.PIPE)
    for f in range(a,b):
        g.evaluate(f'seek({f/30})');ff.stdin.write(g.screenshot(type='jpeg',quality=93))
        if f%100==0: print(i,f-a,'/',b-a,flush=True)
ff.stdin.close();assert ff.wait()==0;os.rename(f'tmp{i}.mp4',f'p{i}.mp4');print(i,'fini',flush=True)
