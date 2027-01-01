// Rendu d'image : occlusion ambiante, halo lumineux, flou d'arrière-plan, étalonnage.
import * as T from 'three';
const V='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export function creerImage(R,W,H){
 const rt=(w,h,o={})=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false,...o});
 const S=rt(W,H,{samples:window.ANTICRENELAGE||0,depthBuffer:true}),F=rt(W,H,{type:T.UnsignedByteType});S.depthTexture=new T.DepthTexture(W,H,T.FloatType);
 const w2=W>>1,h2=H>>1,a1=rt(w2,h2),a2=rt(w2,h2),b1=rt(w2,h2),b1b=rt(w2,h2),b2=rt(W>>2,H>>2),b2b=rt(W>>2,H>>2),b3=rt(W>>3,H>>3),b3b=rt(W>>3,H>>3);
 const sc=new T.Scene(),c=new T.OrthographicCamera(-1,1,1,-1,0,1),q=new T.Mesh(new T.PlaneGeometry(2,2));q.frustumCulled=false;sc.add(q);
 const mat=(u,f)=>new T.ShaderMaterial({uniforms:Object.fromEntries(Object.entries(u).map(([k,x])=>[k,{value:x}])),vertexShader:V,fragmentShader:'varying vec2 v;\n'+f,depthTest:false,depthWrite:false,toneMapped:false});
 const LIN='uniform sampler2D d;uniform float n,f;float lin(vec2 p){float z=texture2D(d,p).x*2.-1.;return 2.*n*f/(f+n-z*(f-n));}\n';
 const AO=mat({d:S.depthTexture,n:.1,f:100,tx:new T.Vector2(1/W,1/H),k:new T.Vector2(1,1)},LIN+`uniform vec2 tx,k;
 vec3 P(vec2 p){p=(floor(p/tx)+.5)*tx;float z=lin(p);return vec3((p*2.-1.)*k*z,-z);}
 void main(){vec2 v0=v+tx*.5;float z=lin(v0);if(z>140.){gl_FragColor=vec4(1.);return;}
 vec3 p=P(v0),r=P(v0+vec2(tx.x,0.))-p,l=p-P(v0-vec2(tx.x,0.)),u=P(v0+vec2(0.,tx.y))-p,b=p-P(v0-vec2(0.,tx.y));
 vec3 N=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));
 float ra=.055*z+.03,o=0.;ivec2 g=ivec2(gl_FragCoord.xy)&3;int y=g.x^g.y,bb=((y&1)<<3)|((g.y&1)<<2)|(y&2)|((g.y&2)>>1);float a0=6.2832*float(bb)/16.,j=(float((bb*5+3)&15)+.5)/16.;
 for(int i=0;i<9;i++){float s=(float(i)+j)/9.,a=a0+float(i)*2.39996;vec2 q=v0+vec2(cos(a),sin(a))*s*ra/z/k*.5;
 vec3 e=P(q)-p;float m=dot(e,e);o+=max(0.,dot(e,N)-.004*z)/(m+.0004*z*z)*max(0.,1.-m/(ra*ra*1.6));}
 gl_FragColor=vec4(vec3(clamp(1.-o*ra*.253,0.,1.)),1.);}`);
 const FL=mat({t:null,d:S.depthTexture,n:.1,f:100,dir:new T.Vector2(),c:new T.Vector2(.5/W,.5/H)},LIN+`uniform sampler2D t;uniform vec2 dir,c;void main(){float z=lin(v+c),s=0.,w=0.;for(int i=-3;i<=3;i++){vec2 q=v+dir*float(i);float e=exp(-abs(lin(q+c)-z)/(z*.02))*(1.-abs(float(i))*.25);s+=texture2D(t,q).x*e;w+=e;}gl_FragColor=vec4(vec3(s/w),1.);}`);
 const DN=mat({t:null,tx:new T.Vector2(),s:0},`uniform sampler2D t;uniform vec2 tx;uniform float s;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++)c+=min(texture2D(t,v+tx*(vec2(i%2,i/2)*2.-1.)).rgb,vec3(6.));c*=.25;float l=max(c.r,max(c.g,c.b));if(s>0.)c*=smoothstep(s,s+.5,l);gl_FragColor=vec4(c,1.);}`);
 const GA=mat({t:null,dir:new T.Vector2()},`uniform sampler2D t;uniform vec2 dir;void main(){vec3 c=texture2D(t,v).rgb*.227;c+=(texture2D(t,v+dir*1.385).rgb+texture2D(t,v-dir*1.385).rgb)*.316;c+=(texture2D(t,v+dir*3.231).rgb+texture2D(t,v-dir*3.231).rgb)*.0702;gl_FragColor=vec4(c,1.);}`);
 const CO=mat({t:S.texture,ao:a1.texture,b1:b1.texture,b2:b2.texture,b3:b3.texture,d:S.depthTexture,n:.1,f:100,foc:5,flou:1,ex:1,sat:1.08,teinte:new T.Color('#ffffff'),vig:.3},LIN+`uniform sampler2D t,ao,b1,b2,b3;uniform float foc,flou,ex,sat,vig;uniform vec3 teinte;
 vec3 neutre(vec3 c){float x=min(c.r,min(c.g,c.b)),o=x<.08?x-6.25*x*x:.04;c-=o;float p=max(c.r,max(c.g,c.b)),s=.76;if(p<s)return c;float e=1.-s,m=1.-e*e/(p+e-s);c*=m/p;return mix(c,vec3(m),1.-1./(.15*(p-m)+1.));}
 void main(){float z=lin(v),k=clamp((z/foc-2.2)*.14,0.,.8)*flou;vec3 s=texture2D(t,v).rgb,b=mix(texture2D(b1,v).rgb,texture2D(b2,v).rgb,smoothstep(.45,1.,k));
 vec3 c=mix(s,b,smoothstep(.0,.55,k));float o=texture2D(ao,v).x;c*=mix(vec3(1.),mix(vec3(.30,.24,.34),vec3(1.),o),1.-k*.5);
 vec3 g=texture2D(b3,v).rgb;c+=g*.20;c*=ex*teinte;c=neutre(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,sat);c=c*c*(3.-2.*c)*.22+c*.78;
 vec2 e=(v-.5)*vec2(.9,1.);c*=1.-vig*smoothstep(.25,.95,length(e)*1.35);c=clamp(c,0.,1.);c=mix(c*12.92,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
 c+=(fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.067,.00584))))-.5)/255.;gl_FragColor=vec4(c,1.);}`);
 // lissage des contours (FXAA)
 const FX=mat({t:F.texture,p:new T.Vector2(1/W,1/H)},`uniform sampler2D t;uniform vec2 p;float l(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(t,v).rgb;float a=l(texture2D(t,v+p*vec2(-1,-1)).rgb),b=l(texture2D(t,v+p*vec2(1,-1)).rgb),c=l(texture2D(t,v+p*vec2(-1,1)).rgb),d=l(texture2D(t,v+p*vec2(1,1)).rgb),e=l(m),mi=min(e,min(min(a,b),min(c,d))),ma=max(e,max(max(a,b),max(c,d)));
 if(ma-mi<max(.03,ma*.07)){gl_FragColor=vec4(m,1.);return;}vec2 r=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float f=max((a+b+c+d)*.03,.0078);r=clamp(r/(min(abs(r.x),abs(r.y))+f),-8.,8.)*p;vec3 A=.5*(texture2D(t,v+r*(1./3.-.5)).rgb+texture2D(t,v+r*(2./3.-.5)).rgb),B=A*.5+.25*(texture2D(t,v-r*.5).rgb+texture2D(t,v+r*.5).rgb);float k=l(B);gl_FragColor=vec4(k<mi||k>ma?A:B,1.);}`);
 const pas=(m,o)=>{q.material=m;R.setRenderTarget(o);R.render(sc,c)};
 const gau=(a,b,s=1)=>{GA.uniforms.t.value=a.texture;GA.uniforms.dir.value.set(s/a.width,0);pas(GA,b);GA.uniforms.t.value=b.texture;GA.uniforms.dir.value.set(0,s/a.height);pas(GA,a)};
 const des=(a,b,s=0)=>{DN.uniforms.t.value=a.texture;DN.uniforms.tx.value.set(.5/b.width*.5,.5/b.height*.5);DN.uniforms.s.value=s;pas(DN,b)};
 return{reglages:CO.uniforms,rendre(s,cam,foc){const ti=Math.tan(cam.fov*Math.PI/360);for(const m of[AO,FL,CO]){m.uniforms.n.value=cam.near;m.uniforms.f.value=cam.far}AO.uniforms.k.value.set(ti*cam.aspect,ti);
  R.setRenderTarget(S);R.render(s,cam);pas(AO,a1);FL.uniforms.t.value=a1.texture;FL.uniforms.dir.value.set(1/w2,0);pas(FL,a2);FL.uniforms.t.value=a2.texture;FL.uniforms.dir.value.set(0,1/h2);pas(FL,a1);
  des(S,b1);des(b1,b2);gau(b2,b2b,1.2);des(S,b3,.95);gau(b3,b3b);gau(b3,b3b,2.2);gau(b3,b3b,3.5);
  const u=CO.uniforms,o=s.image||{};u.foc.value=o.foc||foc;u.flou.value=o.flou??1;u.ex.value=(o.ex??1)*1.14;u.sat.value=o.sat??1.1;u.vig.value=o.vig??.3;u.teinte.value.set(o.teinte||'#ffffff');pas(CO,F);pas(FX,null)}}}
