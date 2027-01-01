import {T,lancer,shot,p,S1,scene,sky,MT,mesh,BX,Perso,add,look,moment,ambiance,objet,pluieObjets,ville,voiture,house,tree,herbes,cloud,fusion} from './moteur.js';
// Vitrine : tous les objets, les moments de la journée et des personnages variés. Ce n.est pas un épisode, seulement un modèle de code.
const K=['chaussette','cle','parapluie','valise','ballon','peluche','livre','telephone','canard','chapeau','lunettes','cadeau','lettre','gateau','fleur','montre','affiche'];
const V=scene(sky('#8fd0ff','#e6f6ff'),2.6,1.7);mesh(BX,MT('#e9d9b8','bois'),0,-.05,0,30,.1,30,V);mesh(BX,MT('#9fd6e8','platre'),0,5,-4,30,10,.3,V);K.forEach((k,i)=>{const o=objet(k);o.position.set(-1.9+(i%4)*1.27,0,1.6-Math.floor(i/4)*1.25);V.add(o)});
const O=pluieObjets(S1,['chaussette','cle','parapluie','peluche','lunettes','ballon','chapeau','livre'],26,{zone:[8,9,12],centre:[0,-6]});
const ft=ambiance(S1,'feuilles',60,[14,8,20],[0,-5]),pl=ambiance(S1,'pluie',260,[14,9,18],[0,-5]),lu=ambiance(S1,'lucioles',70,[14,5,18],[0,-5]),ne=ambiance(S1,'neige',200,[14,9,18],[0,-5]);
const P=[{style:'couettes',hair:'#d9822b',top:'#3aa0e8',motif:'salopette',pants:'#3468c0',cils:1,iris:'#3f8f5a',skin:'#f6cfae'},{style:'frise',hair:'#2a1a14',top:'#ffcf33',motif:'etoile',skin:'#8d5a3b',iris:'#3a2415',sac:'#e8553a'},{style:'carre',hair:'#2b2430',top:'#ff8fb0',motif:'coeur',jupe:'#8a6ff0',cils:1,skin:'#f0c8a0'},{style:'short',hair:'#7a4a22',cap:'#e8553a',top:'#6bbf59',motif:'capuche',skin:'#f0bd94',iris:'#3a78b5'}].map((o,i)=>add(S1,'q'+i,new Perso(o)));
const pose=t=>P.forEach((q,i)=>q.set(1.25+.12*(i%2)).at(-1.65+i*1.1,0,-3-.35*(i%2),.25-.17*i).talk(t+i,i%2).blink(t+i*.7));
const m=(k,a)=>(u,t)=>{moment(S1,k);S1.box(14,0,0,-6);O.visible=a==1;ft.visible=a==2;pl.visible=a==3;lu.visible=a==4;ne.visible=a==5;pose(t);look(.3,1.35,2.6,0,1.15,-4,50)};
shot(0,V,()=>look(0,4.6,6.6,0,.35,-.4,44));shot(2,S1,m('midi',1));shot(4,S1,m('soir',2));shot(6,S1,m('orage',3));shot(8,S1,m('nuit',4));shot(10,S1,m('matin',5));
shot(12,S1,(u,t)=>{moment(S1,'midi');O.visible=ft.visible=pl.visible=lu.visible=ne.visible=false;P[0].set(1.3).at(0,0,-3,.2).face(.02,.03,1);look(.25,1.2,-1.5,0,1.1,-3,40)});
lancer({});
