import json,subprocess
subprocess.check_call('npx esbuild episode.js --bundle --minify --outfile=episode.out.js --log-level=error',shell=True)
tl=open('tl_ok.json').read()
open('v.html','w').write('''<!doctype html><meta charset=utf-8><style>@font-face{font-family:Archivo;src:url(node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2);font-weight:100 900;font-stretch:62% 125%}
body{margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;font-family:Archivo;background:#000}canvas{display:block}
#sub{position:absolute;left:500px;top:1290px;width:max-content;max-width:900px;text-align:center;font-size:92px;line-height:1.02;font-weight:900;font-stretch:88%;color:#fff;-webkit-text-stroke:20px #111;paint-order:stroke fill;letter-spacing:.5px;word-spacing:.14em}
#lab{position:absolute;font-size:118px;font-weight:900;font-stretch:88%;color:#14171c;padding:14px 42px 18px;border-radius:26px;border:9px solid #14171c;white-space:nowrap}
#fin{position:absolute;left:500px;top:1400px;width:860px;text-align:center;font-size:84px;line-height:1.05;font-weight:900;font-stretch:90%;color:#14171c;background:#fff;border:9px solid #14171c;border-radius:34px;padding:30px 20px 36px;box-sizing:border-box}
#fl{position:absolute;inset:0;background:#fff;opacity:0}</style><body><div id=gl></div><div id=fl></div><div id=sub></div><div id=lab></div><div id=fin></div><script>window.TL='''+tl+'''</script><script src=episode.out.js></script>''')
