import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const W=1080,H=1920,TL=window.TL,PH=TL.sc.flatMap(s=>s.L);
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;document.getElementById('gl').appendChild(R.domElement);
const cam=new T.PerspectiveCamera(45,W/H,.02,600);
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,io=k=>{k=cl(k);return k*k*(3-2*k)},out=k=>1-Math.pow(1-cl(k),3);
const ela=k=>k<=0?0:k>=1?1:1+Math.pow(2,-9*k)*Math.sin((k*9-.75)*2.09);
let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},pick=a=>a[Math.floor(rnd()*a.length)];
const mc={},M=(c,o={})=>{const k=c+JSON.stringify(o);return mc[k]??=new T.MeshLambertMaterial({color:c,...o})},MB=c=>mc['b'+c]??=new T.MeshBasicMaterial({color:c});
const RB=new RoundedBoxGeometry(1,1,1,3,.13),BX=new T.BoxGeometry(1,1,1),SP=new T.SphereGeometry(1,20,14),CY=new T.CylinderGeometry(1,1,1,24);
function mesh(g,m,x,y,z,sx=1,sy=sx,sz=sx,p){const o=new T.Mesh(g,typeof m=='string'?M(m):m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=o.receiveShadow=true;p&&p.add(o);return o}
// ---- personnages -----------------------------------------------------------
class Perso{constructor(o={}){const c=this.c={skin:'#f0bd94',top:'#e8553a',pants:'#33507a',hair:'#4a2e1f',shoe:'#26262b',...o};const g=this.g=new T.Group();
 this.leg=[-1,1].map(s=>{const q=new T.Group();q.m=mesh(RB,c.pants,0,-.5,0,1,1,1,q);q.s=mesh(RB,c.shoe,0,0,0,1,1,1,q);g.add(q);return q});
 this.tor=mesh(RB,c.top,0,0,0,1,1,1,g);
 this.arm=[-1,1].map(s=>{const q=new T.Group();q.m=mesh(RB,c.top,0,0,0,1,1,1,q);q.h=mesh(SP,c.skin,0,0,0,1,1,1,q);g.add(q);return q});
 const h=this.head=new T.Group();g.add(h);mesh(RB,c.skin,0,.5,0,1,1,.95,h);
 this.eye=[-1,1].map(s=>{const e=mesh(SP,MB('#17171c'),s*.2,.56,.475,.075,.12,.03,h);e.castShadow=false;const w=mesh(SP,MB('#fff'),s*.2+.025,.61,.5,.024,.034,.012,h);w.castShadow=false;e.w=w;return e});
 this.brow=[-1,1].map(s=>mesh(BX,c.hair,s*.2,.76,.49,.19,.045,.04,h));
 mesh(RB,new T.Color(c.skin).multiplyScalar(.88).getStyle(),0,.43,.5,.1,.13,.12,h);
 this.mo=mesh(SP,MB('#5b1a1f'),0,.25,.475,.15,.02,.03,h);this.mo.castShadow=false;
 const k=c.style||'short';
 if(k!='bald'){mesh(RB,c.hair,0,.95,-.03,1.08,.24,1.04,h);mesh(RB,c.hair,0,.68,-.42,1.08,.72,.2,h);if(k=='short')mesh(RB,c.hair,.18,.88,.44,.62,.2,.16,h);if(k=='bun'){mesh(SP,c.hair,0,1.2,-.1,.26,.24,.26,h);mesh(RB,c.hair,-.5,.62,0,.12,.6,.8,h);mesh(RB,c.hair,.5,.62,0,.12,.6,.8,h)}if(k=='long'){mesh(RB,c.hair,-.52,.42,-.1,.14,1.1,.8,h);mesh(RB,c.hair,.52,.42,-.1,.14,1.1,.8,h);mesh(RB,c.hair,0,.9,.46,.95,.14,.12,h)}if(k=='epi')for(let i=0;i<4;i++)mesh(RB,c.hair,-.33+i*.22,1.1,.15-.1*(i%2),.2,.28,.3,h).rotation.z=.25-i*.17}
 if(c.beard){mesh(RB,c.beard,0,.05,.4,.72,.42,.26,h);mesh(RB,c.beard,0,.33,.52,.36,.08,.08,h);mesh(RB,c.beard,-.5,.6,-.1,.1,.4,.6,h);mesh(RB,c.beard,.5,.6,-.1,.1,.4,.6,h)}
 if(c.glasses)[-1,1].forEach(s=>{const r=new T.Mesh(new T.TorusGeometry(.16,.022,8,24),M('#222'));r.position.set(s*.2,.56,.53);h.add(r)});
 if(c.hat){mesh(CY,c.hat,0,1.08,0,.72,.06,.72,h);mesh(CY,c.hat,0,1.38,0,.48,.6,.48,h);mesh(CY,'#e9b93a',0,1.16,0,.49,.1,.49,h)}
 if(c.lamp){mesh(CY,'#f4c542',0,1.02,0,.6,.16,.6,h);const l=mesh(SP,MB('#fff6c8'),0,.98,.56,.13,.13,.08,h)}
 if(c.tie)this.tie=mesh(RB,c.tie,0,0,0,1,1,1,g);this.set(1.1)}
 set(h,f=1){const n=Math.min(h,3.2),hs=this.hs=.33+.05*n,w=(.36+.055*n)*f,rem=h-hs,leg=rem*.53,tor=rem-leg;this.h=h;
  this.leg.forEach((q,i)=>{const s=i?1:-1;q.position.set(s*w*.25,leg,0);q.rotation.set(0,0,0);q.m.scale.set(w*.44,leg,w*.5);q.m.position.y=-leg/2;q.s.scale.set(w*.48,.1+.02*n,w*.78);q.s.position.set(0,-leg+.05+.01*n,w*.12)});
  this.tor.scale.set(w,tor*1.04,w*.62);this.tor.position.set(0,leg+tor/2,0);
  this.arm.forEach((q,i)=>{const s=i?1:-1,al=tor*.98;q.position.set(s*(w/2+w*.14),leg+tor-.03,0);q.rotation.set(0,0,s*.08);q.m.scale.set(w*.26,al,w*.34);q.m.position.y=-al/2+.02;q.h.scale.setScalar(w*.17);q.h.position.y=-al});
  this.head.position.set(0,h-hs,0);this.head.rotation.set(0,0,0);this.head.scale.setScalar(hs);
  if(this.tie){this.tie.scale.set(w*.16,tor*.7,.03);this.tie.position.set(0,leg+tor*.6,w*.32)}this.face();return this}
 face(m=.02,b=0,e=1,tilt=0){this.mo.scale.y=m;this.mo.scale.x=m>.03?.12:.15;this.eye.forEach(x=>{x.scale.y=.12*e;x.scale.x=.075*(e>1?1.2:1);x.w.visible=e>.5});this.brow.forEach((x,i)=>{x.position.y=.76+b;x.rotation.z=(i?-1:1)*tilt});return this}
 talk(t,on=1,b=0){return this.face(on?.03+.08*Math.abs(Math.sin(t*19)*Math.sin(t*7.3+1)):.02,b+.02*Math.sin(t*9)*on)}
 blink(t){if((t*.43%1)<.035)this.eye.forEach(x=>{x.scale.y=.012;x.w.visible=false});return this}
 walk(p,a=.5){this.leg[0].rotation.x=Math.sin(p)*a;this.leg[1].rotation.x=-Math.sin(p)*a;this.arm[0].rotation.x=-Math.sin(p)*a*.8;this.arm[1].rotation.x=Math.sin(p)*a*.8;return this}
 at(x,y,z,ry=0){this.g.position.set(x,y,z);this.g.rotation.set(0,ry,0);this.g.visible=true;return this}}
const sky=(a,b,c=b)=>{const k=document.createElement('canvas');k.width=4;k.height=512;const x=k.getContext('2d'),g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,a);g.addColorStop(.55,b);g.addColorStop(1,c);x.fillStyle=g;x.fillRect(0,0,4,512);const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;return t};
function scene(bg,sun=2.6,hemi=1.7,fog){const s=new T.Scene();s.background=bg;s.add(new T.HemisphereLight('#ffffff','#9a8f86',hemi));const l=s.sun=new T.DirectionalLight('#fff3dc',sun);l.position.set(14,26,16);l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.bias=-.0006;l.shadow.normalBias=.03;s.add(l,l.target);s.box=(r,x=0,y=0,z=0)=>{const c=l.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.near=.5;c.far=160;c.updateProjectionMatrix();l.target.position.set(x,y,z);l.position.set(x+14,y+26,z+16)};s.box(24);if(fog)s.fog=new T.Fog(fog,45,170);return s}
// ---- la ville --------------------------------------------------------------
function tri(w,h,d,m){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);const o=new T.Mesh(g,M(m));o.castShadow=o.receiveShadow=true;return o}
function house(p,x,z,ry,col,roof,h=4.2){const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;mesh(BX,col,0,h/2,0,6,h,5.4,g);const t=tri(6.9,2.5,6.1,roof);t.position.y=h;g.add(t);mesh(BX,'#7a4a2c',0,1.05,2.72,1.15,2.1,.1,g);mesh(SP,'#f4c542',.38,1.05,2.8,.07,.07,.07,g);mesh(BX,'#fff',0,2.16,2.72,1.35,.12,.14,g);
 for(const[a,b]of[[-1.95,1.5],[1.95,1.5],[-1.95,3.25],[0,3.25],[1.95,3.25]]){mesh(BX,'#fff',a,b,2.72,1.25,1.15,.08,g);mesh(BX,M('#8fd0f2',{emissive:'#2c5a73',emissiveIntensity:.5}),a,b,2.77,1.02,.92,.06,g);mesh(BX,'#fff',a,b,2.81,.07,.92,.04,g)}
 mesh(BX,'#a65b41',1.9,h+1.9,-.6,.7,1.7,.7,g);p.add(g);return g}
function tree(p,x,z,s=1){const g=new T.Group();g.position.set(x,0,z);g.scale.setScalar(s);mesh(CY,'#7b5232',0,.9,0,.2,1.8,.2,g);mesh(RB,'#4fae52',0,2.5,0,2,1.7,2,g);mesh(RB,'#62c162',.15,3.5,.1,1.35,1.1,1.35,g);p.add(g)}
function cloud(p,x,y,z,s=1,n=5){const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(s);for(let i=0;i<n;i++){const o=mesh(RB,M('#ffffff',{emissive:'#b9cfe0',emissiveIntensity:.35}),(i-n/2)*1.5+rnd(),rnd()*.9,rnd()*1.4-.7,2.3+rnd(),1.5+rnd(),2+rnd(),g);o.castShadow=false}p.add(g);return g}
function ville(s){const g=new T.Group();mesh(BX,'#7ccf6a',0,-.5,-40,260,1,260,g);mesh(BX,'#59606b',0,.01,-40,8.4,.04,200,g);[-1,1].forEach(k=>mesh(BX,'#d9d4c8',k*5.3,.07,-40,2.2,.16,200,g));for(let i=0;i<32;i++)mesh(BX,'#fff',0,.04,20-i*6,.22,.03,2.6,g);
 const C=['#ffd27a','#f59c8a','#9ad4c0','#a7b8f0','#f7efe0','#e9a8cf','#b9dd86'],F=['#c4493a','#5a6ea6','#3f7f74','#8a4f7d','#b8743a'];for(let i=0;i<15;i++)[-1,1].forEach(k=>{house(g,k*11,12-i*8.6,-k*Math.PI/2,C[(i*3+(k>0?2:0))%7],F[(i*2+(k>0?1:0))%5],3.9+((i*7)%3)*.5)});
 for(let i=0;i<13;i++)[-1,1].forEach(k=>{tree(g,k*6.9,7.8-i*8.6,.75+.12*(i%3));if(i%2){mesh(CY,'#3a424b',k*4.5,2,3-i*8.6,.07,4,.07,g);mesh(SP,MB('#fff4c4'),k*4.5,4.1,3-i*8.6,.22,.22,.22,g)}});
 for(let i=0;i<9;i++)mesh(SP,i%2?'#6fbd62':'#86cf74',-120+i*30,-6,-150,34,22+6*(i%3),20,g);s.add(g);for(let i=0;i<12;i++)cloud(s,-60+rnd()*120,26+rnd()*16,-50-rnd()*70,1.6+rnd());return g}
const day=sky('#3fa2ee','#a9dcff','#e8f7ff');
const S1=scene(day,2.6,1.75,'#cfeaff');ville(S1);
const hero=o=>new Perso({skin:'#f3c39c',top:'#ffcf33',pants:'#3468c0',hair:'#6b3d22',style:'epi',shoe:'#e8553a',...o});
const voisin=()=>new Perso({skin:'#eab78d',top:'#f4f6f8',pants:'#3b4252',hair:'#2c2320',tie:'#d23b3b'}),prof=()=>new Perso({skin:'#8d5a3b',top:'#7b4fb0',pants:'#33334a',hair:'#1f1512',style:'bun',glasses:1}),mere=()=>new Perso({skin:'#f0bd94',top:'#2fa08a',pants:'#5a4a78',hair:'#b4562a',style:'long'});
const maireO={skin:'#f0b690',top:'#26324d',pants:'#26324d',hair:'#dfe3e8',hat:'#1c2233',tie:'#d23b3b',shoe:'#15151a'};
const A={};const add=(s,k,p)=>{s.add(p.g);p.g.visible=false;(s.ps??=[]).push(p);return A[k]=p};
add(S1,'h',hero());add(S1,'v',voisin());add(S1,'p',prof());add(S1,'m',mere());add(S1,'maire',new Perso(maireO));
const cols=[['#e8553a','#33507a','short'],['#3aa0e8','#555','long'],['#f28ac0','#2d4a3a','bun'],['#6bbf59','#4a3a6a','short'],['#ff9a3c','#2b2b35','short'],['#8a6ff0','#3b5a3b','long'],['#fff','#a33','short'],['#2fb8a8','#444','bun'],['#d8d24a','#36425e','short'],['#c0553a','#223','long']];
const sk=['#f0bd94','#8d5a3b','#f3cfae','#c98d5e','#5e3a26'],hr=['#2c1d14','#7a4a22','#d9a441','#1b1b20','#a8442a'];
const foule=cols.map((c,i)=>add(S1,'f'+i,new Perso({top:c[0],pants:c[1],style:c[2],skin:sk[i%5],hair:hr[(i*2)%5]})));
// toise (plan « je ne mens jamais »)
const toise=new T.Group();S1.add(toise);toise.position.set(-7.55,0,-4.3);mesh(BX,'#f7efe0',-.28,1.4,0,.3,2.8,4,toise);mesh(BX,'#ffffff',-.1,1,-.55,.06,2,.34,toise);for(let i=1;i<20;i++)mesh(BX,MB(i%5?'#333':'#e8553a'),-.06,i*.1,-.62+(i%5?0:.06),.02,.014,i%5?.14:.26,toise);
// bouche d'égout
const egout=new T.Group();S1.add(egout);mesh(CY,MB('#0b0c0f'),0,.05,0,.95,.03,.95,egout);{const r=new T.Mesh(new T.TorusGeometry(1,.12,10,36),M('#3a424b'));r.rotation.x=Math.PI/2;r.position.y=.07;egout.add(r)}mesh(CY,'#4a535d',2,.1,.5,.95,.1,.95,egout);egout.position.set(0,.01,-3);egout.visible=false;
const grosNuages=[...Array(7)].map((_,i)=>cloud(S1,Math.sin(i*2.1)*9,0,Math.cos(i*1.7)*5-20,2.6,6));
// tête géante du maire
const tete=new Perso(maireO);tete.g.visible=false;S1.add(tete.g);const buste=mesh(RB,'#26324d',0,0,0,1,1,1,S1);buste.visible=false;
// ---- classe ----------------------------------------------------------------
const S2=scene(sky('#9fd8ff','#dff3ff'),1.6,3.3);{mesh(BX,'#d9a86c',0,-.05,0,14,.1,12,S2);mesh(BX,'#f5e6c4',-5,2.5,-4,4.4,5,.3,S2);mesh(BX,'#f5e6c4',5.3,2.5,-4,4.4,5,.3,S2);mesh(BX,'#f5e6c4',0,.6,-4,6.4,1.2,.3,S2);mesh(BX,'#f5e6c4',0,4.9,-4,6.4,1,.3,S2);for(const x of[-2.9,3.2])mesh(BX,'#fff',x,2.8,-3.95,.14,3.3,.4,S2);mesh(BX,'#fff',.1,1.2,-3.85,6.5,.14,.6,S2);mesh(BX,'#fff',.1,4.4,-3.9,6.5,.14,.45,S2);
 mesh(BX,'#7ccf6a',0,-1,-30,90,1,50,S2);for(let i=0;i<5;i++)tree(S2,-14+i*7,-20-i%2*4,1.4);
 mesh(BX,'#8a5a35',-4.6,2.5,-3.75,3,1.9,.12,S2);mesh(BX,'#2c5a46',-4.6,2.5,-3.68,2.8,1.7,.08,S2);for(let i=0;i<3;i++)mesh(BX,MB('#e8f0ea'),-4.9+.1*i,2.95-i*.35,-3.62,1.5-i*.25,.06,.02,S2);}
add(S2,'p2',prof());const tetep=new Perso({skin:'#8d5a3b',top:'#7b4fb0',hair:'#1f1512',style:'bun',glasses:1,pants:'#33334a'});S2.add(tetep.g);
const eleves=[...Array(6)].map((_,i)=>{const p=new Perso({top:cols[i][0],hair:hr[i%5],skin:sk[(i+2)%5],style:cols[i][2]});p.set(1.5);p.at(-2.6+(i%3)*2.5,0,.6+Math.floor(i/3)*2,Math.PI);S2.add(p.g);mesh(BX,'#c98d4a',-2.6+(i%3)*2.5,.72,-.1+Math.floor(i/3)*2,1.5,.1,.7,S2);return p});
// ---- cuisine ---------------------------------------------------------------
const S3=scene(new T.Color('#ffe3b0'),1.5,3.2);{mesh(BX,'#e9e4da',0,-.05,0,12,.1,10,S3);for(let i=0;i<36;i++)if((i+Math.floor(i/6))%2)mesh(BX,'#f59c8a',-5+(i%6)*2,.005,-4+Math.floor(i/6)*1.7,2,.01,1.7,S3);mesh(BX,'#ffe9c2',0,3,-3.2,12,6,.2,S3);mesh(BX,'#5fb0a5',0,.5,-2.5,9,1,1.2,S3);mesh(BX,'#fff',0,1.04,-2.5,9.2,.1,1.3,S3);for(let i=0;i<5;i++){mesh(BX,'#4f9a90',-3.6+i*1.8,.5,-1.88,1.6,.82,.05,S3);mesh(SP,'#f4c542',-3.1+i*1.8,.75,-1.82,.05,.05,.05,S3)}mesh(BX,'#5fb0a5',-3,3,-2.8,3,1.2,.8,S3);mesh(BX,'#5fb0a5',3.2,3,-2.8,3,1.2,.8,S3);{const q=mesh(BX,MB('#fff6e2'),0,4.15,0,12,.1,10,S3);q.castShadow=false}}
const robinet=new T.Group();S3.add(robinet);robinet.position.set(.2,1.09,-2.75);mesh(CY,'#c6ced6',0,.3,0,.06,.6,.06,robinet);mesh(CY,'#c6ced6',0,.58,.2,.055,.45,.055,robinet).rotation.x=Math.PI/2;mesh(CY,'#c6ced6',0,.5,.4,.06,.16,.06,robinet);mesh(RB,'#e8553a',0,.7,0,.26,.07,.07,robinet);const goutte=mesh(SP,M('#4db7f0',{emissive:'#1a6fa0'}),0,.38,.4,.035,.05,.035,robinet);
const assiette=new T.Group();S3.add(assiette);mesh(CY,'#fff',0,0,0,.34,.03,.34,assiette);for(let i=0;i<9;i++)mesh(BX,'#6b3b20',Math.cos(i*2.4)*.03*i,.03,Math.sin(i*2.4)*.03*i,.035,.025,.03,assiette);
const ampoule=new T.Group();S3.add(ampoule);ampoule.position.set(.72,4.1,-.3);mesh(CY,'#555',0,-.1,0,.02,.3,.02,ampoule);mesh(CY,'#888',0,-.28,0,.06,.1,.06,ampoule);const bulbe=mesh(SP,MB('#fff3a8'),0,-.4,0,.12,.14,.12,ampoule);
add(S3,'m3',mere());add(S3,'h3',hero());const choco=mesh(SP,'#5b3018',.14,.2,.48,.07,.05,.02,A.m3.head);const choco2=mesh(SP,'#5b3018',-.17,.27,.48,.045,.05,.02,A.m3.head);
// ---- coupe du sous-sol -----------------------------------------------------
const S4=scene(day,2.2,1.9);{mesh(BX,'#7ccf6a',0,-.3,-4,60,.6,10,S4);mesh(BX,'#8a5a3a',0,-10.6,-4,60,20,8,S4);mesh(BX,'#74482c',0,-6.6,-3.95,60,3.5,8.02,S4);mesh(BX,'#603a24',0,-14,-3.9,60,9,8.04,S4);for(let i=0;i<60;i++){let y=-1.2-rnd()*16;if(Math.abs(y+4.6)<1.7)y-=3.6;mesh(RB,pick(['#a87850','#5d3a25','#9a9a94','#c29a6c']),-26+rnd()*52,y,.08,.3+rnd()*.7,.25+rnd()*.5,.2,S4).rotation.z=rnd()*3}
 const cc=['#ffd27a','#f59c8a','#9ad4c0','#a7b8f0','#e9a8cf'];for(let i=0;i<7;i++)house(S4,-21+i*7,-4,0,cc[i%5],['#c4493a','#5a6ea6','#3f7f74'][i%3]);for(let i=0;i<6;i++)tree(S4,-17.5+i*7,-.9,.8);}
const PY=-4.6,PR=.95;{const g=new T.CylinderGeometry(PR,PR,60,40,1,true,Math.PI/2,Math.PI);const o=new T.Mesh(g,M('#4c5866',{side:T.DoubleSide}));o.rotation.z=Math.PI/2;o.position.set(0,PY,.15);o.receiveShadow=true;S4.add(o);[-1,1].forEach(k=>{mesh(BX,'#98a6b5',0,PY+k*(PR+.07),.22,60,.16,.34,S4)});for(let i=0;i<14;i++)[-1,1].forEach(k=>mesh(BX,'#7d8b9a',-26+i*4,PY+k*(PR+.08),.28,.5,.34,.36,S4));[['#333d48',0,1.9],['#3f4a56',-.1,1.45],['#4c5866',-.18,.95],['#586574',-.22,.45]].forEach(([c,y,h],i)=>{const f=mesh(BX,c,0,PY+y,.07+i*.004,60,h,.01,S4)})}
const bouchon=new T.Group();S4.add(bouchon);for(let i=0;i<14;i++)mesh(RB,['#6b5a2e','#7d6b3a','#4f5a2c','#8a7a4a'][i%4],(rnd()-.5)*.9,(rnd()-.5)*1.3,.15+rnd()*.25,.5+rnd()*.3,.5+rnd()*.3,.4,bouchon).rotation.z=rnd()*3;const eau=mesh(BX,M('#3aa8ee',{transparent:true,opacity:.8}),0,PY,.1,1,1,.7,S4);eau.castShadow=false;
add(S4,'h4',hero({lamp:1}));const vieuxO={skin:'#f3cdb0',top:'#8a5a35',pants:'#4d5a44',hair:'#eee',style:'bald',beard:'#f2f2f2',glasses:1};add(S4,'o4',new Perso(vieuxO));
const regle=new T.Group();S4.add(regle);mesh(BX,'#f4d23c',.7,0,0,1.5,.2,.03,regle);for(let i=0;i<=15;i++)mesh(BX,MB('#222'),i*.1-.04,.05,.02,.012,i%5?.07:.13,.01,regle);
// ---- tunnel ----------------------------------------------------------------
const S5=new T.Scene();S5.background=new T.Color('#07080b');S5.fog=new T.Fog('#07080b',2,16);S5.add(new T.HemisphereLight('#8fa6c8','#20160f',.55));const sp=new T.PointLight('#fff1cf',9,12,1.6);S5.add(sp);const sp2=new T.PointLight('#ffb84d',0,9,1.5);S5.add(sp2);
{const o=new T.Mesh(new T.CylinderGeometry(.8,.8,60,20,60,true),new T.MeshLambertMaterial({color:'#6d7a88',side:T.BackSide}));o.rotation.x=Math.PI/2;o.position.set(0,.8,-20);S5.add(o);for(let i=0;i<40;i++){const r=new T.Mesh(new T.TorusGeometry(.79,.045,6,24),M(i%2?'#4d5864':'#8a5a3a'));r.position.set(0,.8,8-i*1.3);S5.add(r)}for(let i=0;i<30;i++)mesh(SP,'#3f5a3a',-.35+rnd()*.7,.06+rnd()*.05,6-i*1.1,.12+rnd()*.14,.04,.12,S5)}
add(S5,'h5',hero({lamp:1}));const porte=new T.Group();S5.add(porte);mesh(CY,'#39434e',0,.8,-.1,.85,.1,.85,porte).rotation.x=Math.PI/2;mesh(BX,MB('#ffd98a'),0,.34,0,.37,.62,.02,porte);mesh(BX,'#9a5a2c',0,.33,.02,.32,.57,.03,porte);mesh(SP,'#f4c542',.11,.32,.05,.022,.022,.022,porte);porte.position.set(0,0,-9);
// ---- salon du vieux (taille d'un pouce) --------------------------------------
const S6=scene(new T.Color('#5a3420'),1.5,1.5);S6.sun.color.set('#ffe0ae');{mesh(BX,'#b9783f',0,-.05,0,9,.1,8,S6);for(let i=0;i<9;i++)mesh(BX,'#9c6232',-4+i,.004,0,.04,.01,8,S6);mesh(BX,'#7d9a6a',-2.9,1.9,-2.6,3.4,3.9,.2,S6);mesh(BX,'#7d9a6a',2.9,1.9,-2.6,3.4,3.9,.2,S6);mesh(BX,'#7d9a6a',0,2.95,-2.6,2.5,1.9,.2,S6);mesh(BX,'#5b3a22',-1.2,1,-2.5,.14,2.1,.3,S6);mesh(BX,'#5b3a22',1.2,1,-2.5,.14,2.1,.3,S6);mesh(BX,'#5b3a22',0,2.05,-2.5,2.54,.14,.3,S6);mesh(CY,'#c4493a',0,.01,.4,1.7,.02,1.3,S6);
 // lit = boîte d'allumettes, table = pièce sur une bobine, lampe = allumette
 const b=new T.Group();b.position.set(-2.9,0,-1.1);S6.add(b);mesh(BX,'#3a6fc0',0,.25,0,1.5,.5,2.4,b);mesh(BX,'#f4d23c',0,.27,1.205,1.1,.3,.01,b);mesh(RB,'#fff',0,.58,.1,1.3,.22,2.1,b);mesh(RB,'#e8553a',0,.66,.45,1.34,.16,1.4,b);
 const c=new T.Group();c.position.set(2.35,0,-.6);S6.add(c);mesh(CY,'#d9b38a',0,.3,0,.3,.6,.3,c);mesh(CY,'#e9b93a',0,.64,0,.75,.08,.75,c);mesh(CY,'#f6d269',0,.69,0,.62,.02,.62,c);mesh(CY,'#e0b887',.1,1.1,0,.05,.85,.05,c);mesh(SP,MB('#ffcf5a'),.1,1.6,0,.12,.17,.12,c);
 for(let i=0;i<4;i++){const x=[-3.6,-2.2,2.1,3.5][i];mesh(BX,'#e9b93a',x,2.6,-2.47,.8,1,.06,S6);mesh(BX,'#efe3c8',x,2.6,-2.43,.64,.84,.04,S6);mesh(SP,sk[i],x,2.66,-2.4,.17,.2,.04,S6);mesh(SP,hr[i],x,2.84,-2.4,.19,.09,.05,S6);mesh(RB,cols[i][0],x,2.36,-2.4,.36,.22,.04,S6)}}
const li=new T.PointLight('#ffb84d',14,12,1.5);li.position.set(2.4,2,.3);S6.add(li);const pd=new T.Group();S6.add(pd);pd.position.set(-1.12,0,-2.45);mesh(BX,'#9a5a2c',1.12,1,0,2.2,2,.1,pd);mesh(SP,'#f4c542',2,1,.1,.08,.08,.08,pd);
add(S6,'o6',new Perso(vieuxO));const th=hero({lamp:1});S6.add(th.g);const pouce=new T.Group();S6.add(pouce);{const q=mesh(SP,'#f3c39c',0,1.0,0,.5,.62,.42,pouce);mesh(CY,'#f3c39c',0,.1,0,.46,1.9,.4,pouce);mesh(RB,'#ffe3d0',0,1.05,.36,.58,.62,.14,pouce)}
// ---- salle de bain -----------------------------------------------------------
const S7=scene(new T.Color('#bfe6ea'),1.7,2);{mesh(BX,'#bfe6ea',0,2,-1.6,8,7,.2,S7);for(let i=0;i<9;i++)mesh(BX,'#a5d6dc',0,-1+i*.7,-1.49,8,.03,.02,S7);for(let i=0;i<12;i++)mesh(BX,'#a5d6dc',-4+i*.7,2,-1.49,.03,7,.02,S7);mesh(RB,'#8fb8c8',0,2.75,-1.42,1.8,2.1,.1,S7);mesh(RB,'#eafaff',0,2.75,-1.37,1.6,1.9,.06,S7);}
{const pts=[[.06,-.5],[.1,-.5],[.5,-.42],[.95,-.1],[1.1,.12],[1.32,.14],[1.36,.02],[1.1,-.35],[.5,-.75],[.2,-.9]].map(p=>new T.Vector2(...p));const o=new T.Mesh(new T.LatheGeometry(pts,48),M('#ffffff',{side:T.DoubleSide}));o.position.set(0,1,0);o.scale.z=.85;o.receiveShadow=o.castShadow=true;S7.add(o);const r=new T.Mesh(new T.TorusGeometry(.17,.035,10,30),M('#b8c2cc'));r.rotation.x=Math.PI/2;r.position.set(0,.52,0);S7.add(r);mesh(CY,MB('#050608'),0,.515,0,.16,.01,.16,S7);mesh(CY,'#c6ced6',0,1.35,-.98,.08,.6,.08,S7);mesh(CY,'#c6ced6',0,1.62,-.72,.07,.6,.07,S7).rotation.x=Math.PI/2;mesh(RB,'#3aa0e8',-.3,1.24,-.98,.2,.1,.1,S7);mesh(RB,'#e8553a',.3,1.24,-.98,.2,.1,.1,S7)}
const eau7=mesh(CY,M('#3aa8ee',{transparent:true,opacity:.62}),0,.5,0,1,.01,.85,S7);eau7.castShadow=false;const yeux=[-1,1].map(s=>{const g=new T.Group();mesh(SP,MB('#fff'),0,0,0,.042,.004,.05,g);mesh(SP,MB('#111'),0,.004,.006,.02,.004,.026,g);g.position.set(s*.062,.527,.01);S7.add(g);return g});
// ---- plans -------------------------------------------------------------------
const look=(x,y,z,a,b,c,f=45,roll=0)=>{cam.position.set(x,y,z);cam.fov=f;cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(a,b,c);cam.updateProjectionMatrix()};
const shake=(t,a)=>{cam.position.x+=Math.sin(t*71)*a;cam.position.y+=Math.sin(t*93+1)*a};
const p=i=>PH[i].t-.06,e=i=>PH[i].e;const SH=[],EV=[];
const shot=(a,s,f,l)=>SH.push({a,s,f,l:l||[]});
const hide=s=>{(s.ps||[]).forEach(q=>q.g.visible=false);if(s==S1){egout.visible=false;toise.visible=false;tete.g.visible=false;buste.visible=false;grosNuages.forEach(c=>c.visible=false)}};
const gr=(t,t0,a,b,d=.55)=>mix(a,b,ela((t-t0)/d));
const passants=(t,z0=-6)=>foule.forEach((q,i)=>{const h=[3.4,2.6,4.6,3.1,5.4,2.9,3.8,6.2,3.3,4.2][i],s=i%2?1:-1;q.set(h).at(s*(1+((i*7)%5)*.75),0,z0-i*3.1+s*(t*1.1%40),s>0?0:Math.PI).walk(t*(5-h*.35)+i,.45)});
// ---- lancement : sous-titres, étiquettes, seek(t) ---------------------------
function lancer(o={}){const CH=[];PH.forEach(l=>{const w=l.s.replace(/ ([:?!»])/g,'\u00a0$1').replace(/« /g,'«\u00a0').split(' ');const gs=[];let c=[];w.forEach((x,i)=>{c.push(x);const s=c.join(' ');if(s.length>=11||c.length==3||/[.,…:?!]$/.test(x)){gs.push(s);c=[]}});if(c.length)gs.push(c.join(' '));const tot=gs.reduce((a,s)=>a+s.length+2,0);let t=l.t;gs.forEach(s=>{const d=(l.e-l.t)*(s.length+2)/tot;CH.push({t,e:t+d,s,w:l.w});t+=d})});
CH.forEach((c,i)=>{const n=CH[i+1];c.x=n&&n.t-c.e<.35?n.t:c.e+.25});
const sub=document.getElementById('sub'),lab=document.getElementById('lab'),fin=document.getElementById('fin'),fl=document.getElementById('fl');
window.DUR=TL.dur;if(o.fin)fin.textContent=o.fin;SH.sort((a,b)=>a.a-b.a);window.EVS=EV.concat(SH.slice(1).map(s=>[s.a,'cut']));window.SHOTS=SH.map(s=>s.a);
window.seek=t=>{let i=0;while(i+1<SH.length&&SH[i+1].a<=t)i++;const s=SH[i];hide(s.s);s.f(t-s.a,t);R.render(s.s,cam);
 const c=CH.find(c=>t>=c.t-.03&&t<c.x);if(c){const k=out((t-c.t+.03)/.1);sub.textContent=c.s;sub.style.transform=`translate(-50%,-50%) scale(${.82+.18*k})`;sub.style.color=c.w=='m'?'#9fd0ff':c.w=='v'?'#ffe08a':'#fff';sub.style.display='block'}else sub.style.display='none';
 const l=s.l.find(l=>t>=l.t);if(l){const u=t-l.t,k=ela(u/.45);lab.style.display='block';lab.textContent=l.s;lab.style.background=l.c||'#ffe14a';lab.style.left=l.x*W+'px';lab.style.top=l.y*H+'px';lab.style.transform=`translate(-50%,-50%) rotate(-5deg) scale(${.3+.7*k})`}else lab.style.display='none';
 const q=o.fin?t-o.finA:-1;fin.style.display=q>0?'block':'none';fin.style.transform=`translate(-50%,-50%) scale(${.7+.3*ela(q/.5)})`;
 fl.style.opacity=i?Math.max(0,.35-(t-s.a)*5):0;R.getContext().finish()};seek(0);window.OK=1;}
export {T,R,W,H,TL,PH,cam,cl,mix,io,out,ela,rnd,pick,M,MB,RB,BX,SP,CY,mesh,Perso,sky,scene,tri,house,tree,cloud,ville,day,add,hide,look,shake,p,e,shot,EV,gr,passants,lancer,cols,sk,hr,foule,A,S1,S2,S3,S4,S5,S6,S7,hero,voisin,prof,mere,maireO,vieuxO,toise,egout,grosNuages,tete,buste,tetep,eleves,robinet,goutte,assiette,ampoule,bulbe,choco,choco2,PY,PR,bouchon,eau,regle,sp,sp2,porte,li,pd,th,pouce,eau7,yeux};
