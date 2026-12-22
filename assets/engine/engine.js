(()=>{
'use strict';
const $=id=>document.getElementById(id);
const cv=$('gl'), stage=$('stage'), errBox=$('err');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
let SHOT=null; try{ SHOT=new URLSearchParams(location.search).get('shot'); }catch(e){}
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
/* moves within a scene: a soft start and a long, slow settle, like a camera on a crane */
const glide=x=>{ x=1-Math.pow(1-Math.max(0,Math.min(1,x)),1.35); return x*x*x*(x*(x*6-15)+10); };
const fail=m=>{ console.error(m); if(SHOT) errBox.textContent+=m+'\n'; };
addEventListener('error',e=>fail(e.message+' @'+e.lineno));

/* ---------- renderer and post chain: scene (HDR, MSAA) -> bloom -> tone map -> transition ---------- */
let R=null, HF, rtS, rtR, rc, rtH1, rtH2, rtQ1, rtQ2, rtA, rtB, W=2, H=2, FIT=1, q=SHOT?1:4;
try{ R=new THREE.WebGLRenderer({canvas:cv,antialias:false,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:!!SHOT}); R.setPixelRatio(1); R.shadowMap.enabled=true; R.shadowMap.type=THREE.PCFSoftShadowMap; R.shadowMap.autoUpdate=false; }catch(e){ R=null; }
const FSV='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
const mk=(frag,uni)=>new THREE.ShaderMaterial({vertexShader:FSV,fragmentShader:frag,uniforms:uni,depthTest:false,depthWrite:false});
let fsMesh, fsScene, fsCam, mBright, mBlur, mComp, mFinal, mRays, rtG, pmrem;
if(R){ const gl2=R.capabilities.isWebGL2; HF=gl2&&R.extensions.get('EXT_color_buffer_float')?THREE.HalfFloatType:THREE.UnsignedByteType;
  const o={type:HF,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};
  rtS=gl2?new THREE.WebGLMultisampleRenderTarget(2,2,{type:HF,format:THREE.RGBAFormat,stencilBuffer:true}):new THREE.WebGLRenderTarget(2,2,{type:HF});
  rtR=new THREE.WebGLRenderTarget(2,2,{type:HF,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter}); rc=new THREE.PerspectiveCamera();
  rtH1=new THREE.WebGLRenderTarget(2,2,o); rtH2=new THREE.WebGLRenderTarget(2,2,o); rtQ1=new THREE.WebGLRenderTarget(2,2,o); rtQ2=new THREE.WebGLRenderTarget(2,2,o); rtG=new THREE.WebGLRenderTarget(2,2,o);
  try{ pmrem=new THREE.PMREMGenerator(R); }catch(e){ pmrem=null; }
  const lo={minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false}; rtA=new THREE.WebGLRenderTarget(2,2,lo); rtB=new THREE.WebGLRenderTarget(2,2,lo);
  fsCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1); fsScene=new THREE.Scene(); fsMesh=new THREE.Mesh(new THREE.PlaneGeometry(2,2)); fsMesh.frustumCulled=false; fsScene.add(fsMesh);
  mBright=mk('varying vec2 vUv;uniform sampler2D t;uniform float th;void main(){vec3 c=min(texture2D(t,vUv).rgb,vec3(40.));float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(th,th+.7,l),1.);}',{t:{value:null},th:{value:1.05}});
  mBlur=mk('varying vec2 vUv;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new THREE.Vector2()}});
  /* sun rays: bright pixels near the sun, smeared away from it. Anything in front of the sun cuts the rays */
  mRays=mk(NZ+'varying vec2 vUv;uniform sampler2D t;uniform vec2 S;uniform float k,asp;void main(){ vec2 d=(vUv-S)*.86/36.; vec2 p=vUv-d*hash(gl_FragCoord.xy); vec3 c=vec3(0.); float w=1.; for(int i=0;i<36;i++){ vec3 s=min(texture2D(t,clamp(p,.001,.999)).rgb,vec3(5.)); vec2 q=(p-S)*vec2(asp,1.); c+=s*smoothstep(.9,2.6,max(s.r,max(s.g,s.b)))*exp(-dot(q,q)*7.)*w; w*=.968; p-=d; } gl_FragColor=vec4(c/36.*k,1.); }',{t:{value:null},S:{value:new THREE.Vector2()},k:{value:0},asp:{value:1}});
  mComp=mk(NZ+'varying vec2 vUv;uniform sampler2D t,b1,b2,g;uniform float s,ex,gk,mb,mD;uniform mat4 mI,mP;uniform vec3 mC,mF;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}void main(){vec3 c=texture2D(t,vUv).rgb;if(mb>0.){vec4 w=mI*vec4(vUv*2.-1.,.5,1.);vec3 r=normalize(w.xyz/w.w-mC);vec4 o=mP*vec4(mC+r*mD/max(dot(r,mF),.2),1.);vec2 v=(vUv-(o.xy/o.w*.5+.5))*mb;float l=length(v);if(l>.0008){v*=min(1.,.03/l);float j=hash(gl_FragCoord.xy)-.5;c=vec3(0.);for(int i=0;i<10;i++)c+=min(texture2D(t,clamp(vUv+v*((float(i)+.5+j)/10.-.5),.001,.999)).rgb,vec3(30.));c*=.1;}}c+=texture2D(b1,vUv).rgb*.28*s+texture2D(b2,vUv).rgb*.42*s+texture2D(g,vUv).rgb*gk;c=aces(c*ex);float lu=dot(c,vec3(.3,.59,.11));c=mix(vec3(lu),c,1.08);c=mix(c,c*c*(3.-2.*c),.08);gl_FragColor=vec4(pow(c,vec3(1./2.2)),1.);}',{t:{value:null},b1:{value:null},b2:{value:null},s:{value:1},ex:{value:1},g:{value:null},gk:{value:0},mb:{value:0},mD:{value:10},mI:{value:new THREE.Matrix4()},mP:{value:new THREE.Matrix4()},mC:{value:new THREE.Vector3()},mF:{value:new THREE.Vector3()}});
  mFinal=mk(NZ+`varying vec2 vUv;uniform sampler2D tA,tB;uniform float uK,uKind,uT;uniform vec2 uRes;uniform vec3 EM;
   void main(){ vec2 q=vUv; vec2 p=(q-.5)*vec2(uRes.x/uRes.y,1.); vec3 c;
    if(uK>=1.){ vec2 ca=p*dot(p,p)*.0032; c=vec3(texture2D(tA,q-ca).r,texture2D(tA,q).g,texture2D(tA,q+ca).b); } else { float k=uK; vec3 a=texture2D(tA,q).rgb, b=texture2D(tB,q).rgb;
     if(uKind<1.5&&uKind>.5){ float r=length(p), Rr=k*k*1.5; float m=smoothstep(Rr,Rr-.03,r); c=mix(b,a,m)+EM*exp(-abs(r-Rr)*36.)*(1.-k)*1.6; }
     else if(uKind<2.5&&uKind>1.5){ float n=fbm(p*3.+7.)*.8+.1*q.x; float e=k*1.25-.12; float m=smoothstep(e-.015,e+.015,n); c=mix(a,b,m)+EM*smoothstep(.07,0.,abs(n-e))*2.2*sin(3.14159*k); }
     else if(uKind<3.5&&uKind>2.5){ float bars=floor(q.x*28.); float d=fract(sin(bars*127.1)*43758.5453)*.45; float m=smoothstep(d,d+.55,k); float yy=q.y+m*m*1.15; c=yy>1.?a:texture2D(tB,vec2(q.x,yy)).rgb; c+=EM*smoothstep(.03,0.,abs(yy-1.))*.9*step(.001,m); }
     else if(uKind>4.5){ float e=k, v=sin(3.14159*k)*.05; vec3 o=vec3(0.),n=vec3(0.); for(int i=0;i<8;i++){ float j=(float(i)+hash(gl_FragCoord.xy+float(i)))/8.-.5; float y=q.y+j*v; o+=texture2D(tB,vec2(q.x,clamp(y-e,0.,1.))).rgb; n+=texture2D(tA,vec2(q.x,clamp(y-e+1.,0.,1.))).rgb; } float wv=(fbm(vec2(q.x*5.,uT*.8))-.5)*.10; float m=smoothstep(e-.09,e+.09,q.y+wv); c=mix(n,o,m)/8.; float bd=exp(-pow((q.y+wv-e)*13.,2.)); c+=(c+.04)*bd*(.4+1.2*noise(vec2(q.x*40.,q.y*40.-uT*9.)))*sin(3.14159*k); }
     else if(uKind>3.5){ vec2 qb=(q-.5)/(1.+k*k*7.)+.5; float z=1.+(1.-k)*(1.-k)*2.5; vec2 qa=(q-.5)*z+.5; vec3 bb=texture2D(tB,qb).rgb; vec3 aa=texture2D(tA,clamp(qa,0.,1.)).rgb*step(abs(qa.x-.5),.5)*step(abs(qa.y-.5),.5); float m=smoothstep(.35,.65,k); c=mix(bb,aa,m)+mix(EM,vec3(.95,.93,.89),.3)*exp(-pow((k-.5)*5.5,2.))*.7; }
     else c=mix(b,a,smoothstep(0.,1.,k)); }
    c*=1.-.30*dot(p,p); c+=(hash(gl_FragCoord.xy+fract(uT)*91.7)-.5)*.03; gl_FragColor=vec4(c,1.); }`,{tA:{value:null},tB:{value:null},uK:{value:1},uKind:{value:0},uT:{value:0},uRes:{value:new THREE.Vector2()},EM:{value:new THREE.Color(THEME.accent)}}); }
const pass=(mat,target)=>{ fsMesh.material=mat; R.setRenderTarget(target); R.render(fsScene,fsCam); };

{ const hex=n=>'#'+n.toString(16).padStart(6,'0'), rs=document.documentElement.style; rs.setProperty('--ink',hex(THEME.ink)); rs.setProperty('--paper',hex(THEME.paper)); rs.setProperty('--ember',hex(THEME.accent)); if(THEME.soft) rs.setProperty('--soft',hex(THEME.soft)); rs.setProperty('--ice',hex(THEME.accent2));
  const fam=[THEME.display,THEME.body,THEME.mono].filter(Boolean); if(THEME.display){ rs.setProperty('--serif',JSON.stringify(THEME.display)+',Georgia,serif'); rs.setProperty('--dw',THEME.weight||400); } if(THEME.body) rs.setProperty('--sans',JSON.stringify(THEME.body)+',system-ui,sans-serif'); if(THEME.mono) rs.setProperty('--mono',JSON.stringify(THEME.mono)+',ui-monospace,monospace');
  if(fam.length){ const l=document.createElement('link'); l.rel='stylesheet'; l.href='https://fonts.googleapis.com/css2?'+fam.map(f=>'family='+f.replace(/ /g,'+')+(f===THEME.display&&THEME.weight?':wght@'+THEME.weight:f===THEME.body?':wght@400;500;600':'')).join('&')+'&display=swap'; document.head.appendChild(l); l.onload=()=>{ SC.forEach(s=>s.rt&&s.rt.scene.traverse(o=>o.userData.redraw&&o.userData.redraw())); }; } }
/* ---------- stage and text ---------- */
let vw=1,vh=1,ss=1,ox=0,oy=0,narrow=false;
function layout(){ vw=innerWidth; vh=innerHeight; narrow=vw/vh<1.25; const SW=narrow?1100:1920; ss=narrow?vw/SW:Math.min(vw/1920,vh/1080); const SH=narrow?vh/ss:1080;
  ox=(vw-SW*ss)/2; oy=(vh-SH*ss)/2; stage.style.width=SW+'px'; stage.style.height=SH+'px'; stage.style.transform=`translate(${ox}px,${oy}px) scale(${ss})`;
  document.body.classList.toggle('narrow',narrow); FIT=Math.max(1,(16/9)/(vw/vh));
  if(!SHOT) q=Math.min(q,Math.min(window.devicePixelRatio||1,Math.sqrt(5.6e6/(vw*vh)))); resize(); }
function resize(){ W=Math.max(2,Math.floor(vw*q)); H=Math.max(2,Math.floor(vh*q)); if(!R) return; R.setSize(W,H,false); rtS.setSize(W,H); rtA.setSize(W,H); rtB.setSize(W,H);
  const hw=Math.max(2,W>>1), hh=Math.max(2,H>>1), qw=Math.max(2,W>>2), qh=Math.max(2,H>>2); rtR.setSize(hw,hh); rtH1.setSize(hw,hh); rtH2.setSize(hw,hh); rtQ1.setSize(qw,qh); rtQ2.setSize(qw,qh); rtG.setSize(qw,qh); }

const secs=SC.map(sc=>{ const el=document.createElement('section'); el.className='sc'+(sc.light?' light':'')+(sc.scrim?' scrim':'')+(sc.scrimL?' scrimL':'')+(sc.scrimS?' scrimS':'')+(sc.foot?' foot':''); el.hidden=true; el.setAttribute('aria-label',sc.title);
  sc.zel=(sc.layers||[]).map(Lr=>{ const z=document.createElement('div'); z.className='z '+Lr.z; if(Lr.s) z.style.cssText=Lr.s; z.innerHTML=Lr.h; [...z.children].forEach((c,j)=>c.style.setProperty('--i',j)); el.appendChild(z); return z; });
  sc.tel=(sc.tags||[]).map(T=>{ const t=document.createElement('div'); t.className='tag '+(T.c||''); t.innerHTML='<div>'+T.h+'</div>'; el.appendChild(t); return t; });
  stage.appendChild(el); return el; });

/* ---------- dressing: after a scene is built, light it from its own sky, give it shadows, and add swim, detail and water to its materials ---------- */
const TSW={value:0};
/* people breathe and shift their weight; anything with legs steps when it moves. uGa: hip height, phase (from distance walked, so feet do not slide), amount */
const LEG=ph=>`{ float d=max(uGa.x-transformed.y,0.), w=smoothstep(0.,uGa.x*.16,d)*uGa.z*lm, p=${ph}, a=.42*sin(p); transformed.x+=d*sin(a)*w; transformed.y+=d*(1.-cos(a)+.13*max(cos(p),0.))*w; }`;
const IDLE='{ float sd=modelMatrix[3].x*2.1+modelMatrix[3].z*1.3, y=transformed.y; transformed.z+=sin(uTsw*.8+sd)*y*y*.007; transformed.x+=(sin(uTsw*1.7+sd)*.5+sin(uTsw*.53+sd*2.))*y*y*.006; }';
const GAIT=[IDLE,'{ float lm=1.; '+LEG('uGa.y+(transformed.z>0.?3.14159:0.)')+' float ar=smoothstep(.185,.225,abs(position.z))*step(.79,position.y)*step(position.y,1.37)*uGa.z; float ad=1.36-position.y; transformed.x+=ad*sin(.5*sin(uGa.y+(position.z>0.?0.:3.14159)))*ar; }'+IDLE,
 '{ float lm=1.-smoothstep(1.5,1.7,transformed.x)*step(1.29,uGa.x)*step(uGa.x,1.31); '+LEG('uGa.y+(transformed.z>0.?3.14159:0.)+(transformed.x>0.?1.5708:0.)')+' }'];
const _g=new THREE.Vector3(), _gm=new THREE.Matrix4();
function gait(w,dt){ for(const o of w.gait){ if(!o.visible) continue; if(o.isInstancedMesh){ o.getMatrixAt(0,_gm); _gm.premultiply(o.matrixWorld); } else _gm.copy(o.matrixWorld); _g.setFromMatrixPosition(_gm); const u=o.userData.gst||(o.userData.gst={p:_g.clone(),v:0}), s=Math.max(.01,_gm.getMaxScaleOnAxis()), d=Math.hypot(_g.x-u.p.x,_g.z-u.p.z); u.p.copy(_g); if(d>s*1.5||dt<=0) continue; const g=o.material.userData.ga.value; u.v+=(d/dt/s-u.v)*Math.min(1,dt*7); g.y=(g.y+d/s/(g.x*1.75)*6.2832)%6.2832; g.z=Math.min(1,u.v*2.2); } }
function patch(m,env){ const sw=m.userData.swim, wi=m.userData.wind, ga=m.userData.gait, dt=m.userData.detail, wa=env&&env.water&&m.isMeshStandardMaterial; if(!sw&&!dt&&!wa&&!wi&&!ga) return; if(m.userData.patched) return; m.userData.patched=true;
  const key=(ga?'p'+ga[1]:'')+(wi?'g'+wi:'')+(sw?'s'+sw.axis:'')+(dt?'d':'')+(wa?'w':''); m.customProgramCacheKey=()=>key; m.onBeforeCompile=s=>{ s.uniforms.uTsw=TSW; if(ga) s.uniforms.uGa=m.userData.ga; if(sw){ s.uniforms.uSw={value:new THREE.Vector4(sw.amp,sw.wave,sw.speed,sw.len)}; } if(dt) s.uniforms.uDt={value:new THREE.Vector2(dt[0],dt[1])}; if(wa) Object.assign(s.uniforms,env.W);
   s.vertexShader='varying vec3 vCW; uniform float uTsw;'+(sw?'uniform vec4 uSw;':'')+(ga?'uniform vec3 uGa;':'')+'\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+(ga?GAIT[ga[1]]:'')+(sw?`{ float ph=0.; 
#ifdef USE_INSTANCING
 ph=instanceMatrix[3].x*1.7+instanceMatrix[3].z*2.3;
#endif
 float sk=clamp((uSw.w*.32-transformed.x)/uSw.w,0.,1.); sk=.06+sk*sk; transformed.${sw.axis}+=sin(transformed.x*uSw.y+uTsw*uSw.z+ph)*uSw.x*sk; }`:'')+(wi?`{ vec3 wp=(modelMatrix*vec4(transformed,1.)).xyz;
#ifdef USE_INSTANCING
 wp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#endif
 float wh=max(transformed.y,0.); float wv=sin(uTsw*1.5+wp.x*.35+wp.z*.27)+.5*sin(uTsw*3.3+wp.x*1.1+wp.z*.9+wp.y); transformed.x+=wv*wh*${(+wi).toFixed(4)}; transformed.z+=wv*wh*${(wi*.6).toFixed(4)}; }`:'')).replace('#include <project_vertex>',`#include <project_vertex>
 { vec4 wq=vec4(transformed,1.);
#ifdef USE_INSTANCING
 wq=instanceMatrix*wq;
#endif
 vCW=(modelMatrix*wq).xyz; }`);
   let f=s.fragmentShader; f=f.replace('#include <common>','#include <common>\n varying vec3 vCW; uniform float uTsw;\n'+NZ+(wa?WATER_GL:'')+(dt?'uniform vec2 uDt; float dh(vec3 p){ vec2 q=vec2(p.x+p.y*.55,p.z-p.y*.45); return fbm(q)*.7+noise(q*5.1)*.3; }':''));
   if(dt) f=f.replace('#include <color_fragment>','#include <color_fragment>\n float dfar=exp(-length(vCW-cameraPosition)*.0016/max(1./uDt.y*.08,.05)); float d0=dh(vCW*uDt.y); diffuseColor.rgb*=1.+(d0-.48)*.95*uDt.x*(.35+.65*dfar);').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n { float e=.22; vec3 q=vCW*uDt.y; vec3 g=vec3(dh(q+vec3(e,0.,0.))-d0,0.,dh(q+vec3(0.,0.,e))-d0)/e; normal=normalize(normal-(viewMatrix*vec4(g,0.)).xyz*.55*uDt.x*dfar); }');
   if(wa) f=f.replace('#include <fog_fragment>',`{ vec3 wv=vCW-cameraPosition; float wd=length(wv); vec3 wn=inverseTransformDirection(normalize(vNormal)*(gl_FrontFacing?1.:-1.),viewMatrix); if(uWP.z>.001){ float cu=caust(vCW.xz*.34+uWSun.xz*vCW.y*.2,uWT)*max(wn.y*.8+.2,0.); gl_FragColor.rgb+=diffuseColor.rgb*uWTop*cu*uWP.z*1.5; }
     gl_FragColor.rgb*=exp(-wd*uWP.y*vec3(1.,.28,.1)); gl_FragColor.rgb=mix(waterCol(wv/max(wd,1e-4)),gl_FragColor.rgb,exp(-pow(wd*uWP.x,1.35))); }`);
   s.fragmentShader=f; }; m.needsUpdate=true; }
function dress(sc,scene,env){ if(!R) return; const mats=new Set(); scene.traverse(o=>{ if(!o.isMesh) return; const gt=o.geometry.userData&&o.geometry.userData.gait; if(gt&&o.material.isMeshStandardMaterial){ o.material.userData.gait=gt; o.material.userData.ga={value:new THREE.Vector3(gt[0],0,0)}; if(gt[1]) (scene.userData.gait=scene.userData.gait||[]).push(o); } const ms=Array.isArray(o.material)?o.material:[o.material]; ms.forEach(m=>{ mats.add(m); if(m.isMeshStandardMaterial&&!m.transparent&&!o.userData.far&&sc.shadows!==false){ o.castShadow=o.userData.cast!==false; o.receiveShadow=true; } }); });
  if(env&&env.ibl&&pmrem&&sc.ibl!==0){ try{ const s=new THREE.Scene(), d=new THREE.Mesh(new THREE.SphereGeometry(1,32,16),env.ibl()); d.frustumCulled=false; s.add(d); const pm=pmrem.fromScene(s,0,.1,10); scene.environment=pm.texture; scene.userData.pm=pm; d.geometry.dispose(); }catch(e){ fail('sky light: '+e.message); } }
  if(env) env.lit=[]; mats.forEach(m=>{ if(m.isMeshStandardMaterial&&m.envMapIntensity===1) m.envMapIntensity=sc.ibl===undefined?(env&&env.water?.6:Math.max(.6,1.9-1.2*((env&&env.P&&env.P.amb)||0))):sc.ibl; patch(m,env); if(env&&m.isMeshStandardMaterial) env.lit.push([m,m.envMapIntensity]); });
  if(env&&env.dl&&sc.shadows!==false){ const l=env.dl; l.castShadow=true; l.shadow.mapSize.set(2048,2048); l.shadow.bias=-.0004; l.shadow.radius=2.2; scene.add(l.target); } }
function shadowFit(sc,env,cam,look){ const l=env.dl; if(!l||!l.castShadow) return; const d=cam.position.distanceTo(look), e=Math.max(14,Math.min(150,d*.95)), S=env.U.uSun.value; _v.set(S.x,Math.max(S.y,.1),S.z).normalize(); const c=l.shadow.camera; c.left=c.bottom=-e; c.right=c.top=e; c.near=.5; c.far=e*5; c.updateProjectionMatrix(); l.shadow.normalBias=e*.0022; l.target.position.copy(look); l.position.copy(look).addScaledVector(_v,e*2.5); l.target.updateMatrixWorld(); R.shadowMap.needsUpdate=true; }
/* ---------- worlds ---------- */
/* long talks: scenes more than three away from the current one are freed and rebuilt if you come back */
function free(sc){ const w=sc.rt; if(!w) return; const T=new Set(), M=new Set(); w.scene.traverse(o=>{ if(o.geometry) o.geometry.dispose(); if(o.isInstancedMesh&&o.dispose) o.dispose(); if(o.material) (Array.isArray(o.material)?o.material:[o.material]).forEach(m=>M.add(m)); if(o.customDepthMaterial) M.add(o.customDepthMaterial); if(o.shadow&&o.shadow.map){ o.shadow.map.dispose(); o.shadow.map=null; } });
  M.forEach(m=>{ for(const k in m){ const v=m[k]; if(v&&v.isTexture) T.add(v); } m.dispose(); }); T.forEach(t=>{ if(t!==rtR.texture&&t!==w.scene.environment) t.dispose(); }); if(w.pm) w.pm.dispose(); sc.rt=undefined; }
function world(sc){ if(sc.rt!==undefined) return sc.rt; try{ const scene=new THREE.Scene(); scene.background=L(sc.bg===undefined?INK:sc.bg);
    if(sc.fog&&sc.fog[1]) scene.fog=new THREE.FogExp2(L(sc.fog[0]),sc.fog[1]); if(sc.fogLin) scene.fog=new THREE.Fog(L(sc.fogLin[0]),sc.fogLin[1],sc.fogLin[2]);
    const camera=new THREE.PerspectiveCamera(40,1,sc.near||.3,sc.far||2500); const api=sc.build({scene,camera})||{}; dress(sc,scene,api.env); sc.rt={scene,camera,update:api.update,env:api.env,pm:scene.userData.pm,gait:scene.userData.gait||[]}; }
  catch(e){ fail('scene '+sc.id+': '+e.message); sc.rt=null; } return sc.rt; }
/* build a scene and draw it once, small and unseen, so its shaders and textures are ready before it is shown */
function warm(sc){ if(sc.rt!==undefined) return; const w=world(sc); if(!w||!R) return; try{ const s=fresh(sc), r0=roll, off=[]; aim(sc,w,s); roll=r0; if(w.update) w.update(s,0); if(w.env){ w.env.tick(0); shadowFit(sc,w.env,w.camera,_b); if(w.env.ocean) w.env.OU.tRefl.value=rtR.texture; } w.scene.traverse(o=>{ if(o.frustumCulled){ o.frustumCulled=false; off.push(o); } }); R.setRenderTarget(rtQ2); R.render(w.scene,w.camera); R.setRenderTarget(null); off.forEach(o=>o.frustumCulled=true); }catch(e){ fail('warm '+sc.id+': '+e.message); } }
const _a=new THREE.Vector3(), _b=new THREE.Vector3(), _v=new THREE.Vector3(), _o=new THREE.Vector3(), _w=new THREE.Vector3(), _r=new THREE.Vector3(), _pl=new THREE.Vector3(); const _vp=new THREE.Matrix4(), _pp=new THREE.Matrix4(); let roll=0, ptx=0, pty=0, psx=0, psy=0;
function aim(sc,w,s){ const c=sc.cams, cam=w.camera; _a.fromArray(c[0].p); _b.fromArray(c[0].l); let f=c[0].f;
  for(let i=0;i<sc.beats.length&&c[i+1];i++){ const k=s.P[i]; if(k<=0) continue;
    /* moves swing round the look point instead of cutting straight through: direction and distance blend separately */
    _o.subVectors(_a,_b); _w.fromArray(c[i+1].p).sub(_v.fromArray(c[i+1].l)); const la=_o.length(), lb=_w.length(), dot=la&&lb?_o.dot(_w)/(la*lb):-1; _b.lerp(_v,k); f=f+(c[i+1].f-f)*k;
    if(sc.arc===false||dot<-.6) _a.lerp(_v.fromArray(c[i+1].p),k); else { const th=Math.acos(Math.min(1,dot)), sn=Math.sin(th); if(sn<1e-3) _o.divideScalar(la).lerp(_w.divideScalar(lb),k).normalize(); else _o.multiplyScalar(Math.sin((1-k)*th)/sn/la).addScaledVector(_w,Math.sin(k*th)/sn/lb).normalize(); _a.copy(_b).addScaledVector(_o,la+(lb-la)*k); } }
  if(!RM&&!SHOT&&sc.drift) _a.sub(_b).multiplyScalar(1-.045*(1-Math.exp(-s.T/14))).add(_b);
  const d=(sc.drift||0)*(RM?0:1), t=s.T; _a.x+=Math.sin(t*.21)*d*1.4; _a.y+=Math.sin(t*.17+1.3)*d; _a.z+=Math.cos(t*.13)*d*1.2;
  if(!RM&&!SHOT){ const D=_a.distanceTo(_b)*(sc.parallax===undefined?.028:sc.parallax); _r.subVectors(_b,_a).cross(_v.set(0,1,0)).normalize(); _a.addScaledVector(_r,psx*D); _a.y+=-psy*D*.6; }
  cam.position.copy(_a); if(!RM&&!SHOT){ _r.subVectors(_b,_a).cross(_v.set(0,1,0)).normalize(); const vx=s.pv?_v.subVectors(_a,_pl).dot(_r)/Math.max(1,_a.distanceTo(_b)):0; s.pv=1; _pl.copy(_a); roll+=(Math.max(-.035,Math.min(.035,vx*2.4))-roll)*.05; cam.up.set(0,1,0).addScaledVector(_r,roll).normalize(); } else cam.up.set(0,1,0);
  cam.lookAt(_b); cam.aspect=vw/vh; cam.fov=2*Math.atan(Math.tan(f*Math.PI/360)*FIT)*180/Math.PI; cam.filmOffset=narrow?0:-(sc.shift||0)*cam.getFilmWidth(); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }

/* ---------- state ---------- */
let cur=-1, st=null, tr=null, clock=0, last=0, token=0;
const fresh=(sc,full)=>({t0:clock,T:0,bi:full?sc.beats.length-1:0,raw:[0,1,2,3].map(i=>full&&i<sc.beats.length?1:0),P:[0,0,0,0],Q:[0,0,0,0]});
function apply(){ const sc=SC[cur]; if(!sc) return; const bi=st.bi;
  (sc.layers||[]).forEach((Lr,i)=>{ const on=bi>=Lr.b[0]&&bi<=Lr.b[1]; [...sc.zel[i].children].forEach(c=>c.classList.toggle('on',on&&bi>=(+c.dataset.b||0))); });
  (sc.tags||[]).forEach((T,i)=>{ const on=bi>=T.b[0]&&bi<=T.b[1]; const el=sc.tel[i]; el.style.transitionDelay=on&&bi===T.b[0]&&!SHOT?(T.d||0)+'ms':'0ms'; el.classList.toggle('on',on); });
  $('where').textContent=String(cur+1).padStart(2,'0')+' / '+String(SC.length).padStart(2,'0'); $('ttl').textContent=sc.title;
  $('pips').innerHTML=sc.beats.map((b,i)=>'<i'+(i<=bi?' class="on"':'')+'></i>').join('');
  $('hud').classList.toggle('light',!!sc.light);
  const done=SC.slice(0,cur).reduce((n,s)=>n+s.beats.length,0)+bi+1, all=SC.reduce((n,s)=>n+s.beats.length,0);
  $('bar').style.width=(done/all*100)+'%'; $('note').textContent=sc.beats[bi].note||''; $('nxt').textContent=bi<sc.beats.length-1?'Next click: step '+(bi+2)+' of '+sc.beats.length:SC[cur+1]?'Next: '+SC[cur+1].title:'Last scene';
  [...$('over').children].forEach((b,i)=>b.setAttribute('aria-current',i===cur)); }
function clear(i){ const sc=SC[i]; if(!sc) return; sc.zel.forEach(z=>[...z.children].forEach(c=>c.classList.remove('on'))); sc.tel.forEach(t=>t.classList.remove('on')); }
function go(i,back,instant){ if(i<0||i>=SC.length||i===cur) return; const old=cur, my=++token;
  if(R&&old>=0&&!instant){ const t=rtA; rtA=rtB; rtB=t; tr={k:0,dur:RM?.25:back?.7:SC[i].cut||1.7,kind:back?0:SC[i].kind}; } else tr=null;
  if(old>=0){ clear(old); setTimeout(()=>{ if(cur!==old) secs[old].hidden=true; },instant?0:650); }
  cur=i; st=fresh(SC[i],back||instant===2); secs[i].hidden=false; MUSIC.want(SC[i]);
  const wait=instant?0:back?250:RM?100:SC[i].cut?SC[i].cut*420:800; $('ttl').textContent=''; setTimeout(()=>{ if(my===token) apply(); },wait);
  if(R&&SC[i+1]&&!SHOT) setTimeout(()=>{ if(my===token) warm(SC[i+1]); },SC[i].cut?1200:2500);
  if(R&&!SHOT) setTimeout(()=>{ if(!tr) SC.forEach((s,j)=>{ if(s.rt&&Math.abs(j-cur)>3&&!(j<PLAY.preload&&cur<PLAY.preload)) free(s); }); },2300);
  try{ history.replaceState(null,'','#s'+(i+1)); }catch(e){} }
function next(){ const sc=SC[cur]; if(st.bi<sc.beats.length-1){ st.bi++; apply(); } else go(cur+1); }
function prev(){ if(st.bi>0){ st.bi--; apply(); } else go(cur-1,true); }
function positionTags(sc,w){ (sc.tags||[]).forEach((T,i)=>{ const el=sc.tel[i]; if(!w){ return; } _v.fromArray(T.at(st)).project(w.camera); const vis=_v.z<1;
    let tx=((_v.x*.5+.5)*vw-ox)/ss; if(narrow){ const dv=el.firstChild, w=dv._w||(dv._w=dv.offsetWidth), c=T.c==='l'?0:T.c==='r'?1:.5; tx=Math.max(24+w*c,Math.min(1076-w*(1-c),tx)); } el.style.left=tx+'px'; el.style.top=(((-_v.y*.5+.5)*vh-oy)/ss)+'px'; el.style.visibility=vis?'':'hidden'; }); }

/* ---------- loop ---------- */
let ema=.016, slow=0, hold=false;
function frame(now){ if(hold){ last=now; requestAnimationFrame(frame); return; } psx+=(ptx-psx)*.04; psy+=(pty-psy)*.04; const dt=Math.min(.1,(now-last)/1000||0); last=now; if(!SHOT) clock+=dt; const sc=SC[cur];
  st.T=clock-st.t0; for(let i=0;i<4;i++){ const b=sc.beats[i]; if(!SHOT){ if(b&&i<=st.bi) st.raw[i]=Math.min(1,st.raw[i]+dt/(RM?.05:b.dur||1.6)); else st.raw[i]=Math.max(0,st.raw[i]-dt*2.5); } st.P[i]=glide(st.raw[i]); }
  TSW.value=st.T; meter(sc); if(auto&&!SHOT&&(auto-=dt)<=0){ if(cur===SC.length-1&&st.bi===sc.beats.length-1) setAuto(false); else { next(); setAuto(!SC[cur].beats[st.bi].stop); } }
  if(R){ const w=world(sc);
    if(w){ aim(sc,w,st); if(w.update) w.update(st,SHOT?.016:dt); if(w.gait.length&&!SHOT) gait(w,dt); positionTags(sc,w);
      if(w.env){ const E=w.env, cam=w.camera; E.tick(st.T); if(E.iblK!==undefined&&E.iblK!==E.iblL&&E.lit){ E.iblL=E.iblK; E.lit.forEach(q=>q[0].envMapIntensity=q[1]*E.iblK); } shadowFit(sc,E,cam,_b); if(E.ocean){ const lv=E.level; rc.fov=cam.fov; rc.aspect=cam.aspect; rc.near=cam.near; rc.far=cam.far; rc.filmOffset=cam.filmOffset; rc.updateProjectionMatrix();
        rc.position.set(cam.position.x,2*lv-cam.position.y,cam.position.z); rc.up.set(-cam.up.x,cam.up.y,-cam.up.z); rc.lookAt(_b.x,2*lv-_b.y,_b.z); rc.updateMatrixWorld();
        E.ocean.visible=false; R.setRenderTarget(rtR); R.render(w.scene,rc); E.ocean.visible=true; E.OU.tRefl.value=rtR.texture; E.OU.uRes.value.set(W,H); } }
      R.setRenderTarget(rtS); R.render(w.scene,w.camera);
      mBright.uniforms.t.value=rtS.texture; pass(mBright,rtH1);
      mBlur.uniforms.t.value=rtH1.texture; mBlur.uniforms.d.value.set(1/rtH1.width,0); pass(mBlur,rtH2); mBlur.uniforms.t.value=rtH2.texture; mBlur.uniforms.d.value.set(0,1/rtH1.height); pass(mBlur,rtH1);
      mBlur.uniforms.t.value=rtH1.texture; mBlur.uniforms.d.value.set(1.6/rtQ1.width,0); pass(mBlur,rtQ2); mBlur.uniforms.t.value=rtQ2.texture; mBlur.uniforms.d.value.set(0,1.6/rtQ1.height); pass(mBlur,rtQ1);
      mBlur.uniforms.t.value=rtQ1.texture; mBlur.uniforms.d.value.set(3/rtQ1.width,0); pass(mBlur,rtQ2); mBlur.uniforms.t.value=rtQ2.texture; mBlur.uniforms.d.value.set(0,3/rtQ1.height); pass(mBlur,rtQ1);
      let gk=0; if(w.env&&!w.env.P.ecl&&sc.rays!==0){ const S=w.env.U.uSun.value; _v.copy(w.camera.position).addScaledVector(S,900).project(w.camera); const off=Math.max(Math.abs(_v.x),Math.abs(_v.y)); w.camera.getWorldDirection(_w); if(_w.dot(S)>0&&off<1.5){ gk=(sc.rays===undefined?.55:sc.rays)*Math.min(1,(1.5-off)*2); mRays.uniforms.t.value=rtH1.texture; mRays.uniforms.S.value.set(_v.x*.5+.5,_v.y*.5+.5); mRays.uniforms.k.value=1; mRays.uniforms.asp.value=W/H; pass(mRays,rtG); } }
      mComp.uniforms.g.value=rtG.texture; mComp.uniforms.gk.value=gk;
      mComp.uniforms.t.value=rtS.texture; mComp.uniforms.b1.value=rtH1.texture; mComp.uniforms.b2.value=rtQ1.texture; mComp.uniforms.s.value=sc.bloom===undefined?1:sc.bloom; mComp.uniforms.ex.value=sc.exp||1; { const u=mComp.uniforms, c=w.camera; _vp.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse); u.mP.value.copy(st.vp?_pp:_vp); u.mI.value.copy(_vp).invert(); u.mC.value.copy(c.position); c.getWorldDirection(u.mF.value); u.mD.value=Math.max(1,c.position.distanceTo(_b)); u.mb.value=SHOT||RM||!st.vp||sc.blur===0?0:.5*Math.min(4,.0167/Math.max(dt,.004)); _pp.copy(_vp); st.vp=1; }
      pass(mComp,rtA); }
    if(tr){ tr.k+=dt/tr.dur; if(tr.k>=1) tr=null; }
    const u=mFinal.uniforms; u.tA.value=rtA.texture; u.tB.value=rtB.texture; u.uK.value=tr?ease(tr.k):1; u.uKind.value=tr?tr.kind:0; u.uT.value=clock; u.uRes.value.set(W,H); pass(mFinal,null);
    if(!SHOT){ ema+=(dt-ema)*.05; if((ema>.0215&&q*q*vw*vh>2.2e6)||(ema>.036&&q>.45)){ if(++slow>(ema>.036?50:24)){ q*=.8; slow=0; ema=.02; resize(); } } else slow=0; } }
  requestAnimationFrame(frame); }

/* ---------- meter: a ruler down the right edge whose number follows the camera ---------- */
let mv=null, mEl=null; if(METER.max){ mEl=document.createElement('div'); mEl.id='meter'; mEl.innerHTML='<b></b>'+Array.from({length:12},(_,i)=>'<i style="top:'+(i/11*100)+'%"></i>').join('')+'<u><s></s><span></span></u>'; mEl.firstChild.textContent=METER.label; stage.appendChild(mEl); }
function meter(sc){ if(!mEl) return; const m=sc.meter; mEl.classList.toggle('off',!m); if(!m) return; let v=m[0]; for(let i=0;i<sc.beats.length&&m[i+1]!==undefined;i++) v+=(m[i+1]-v)*st.P[i]; mv=mv===null||SHOT?v:mv+(v-mv)*.08; if(Math.abs(mv-v)<.5) mv=v; const k=Math.max(0,Math.min(1,mv/METER.max)); mEl.lastChild.style.top=(METER.down?k:1-k)*100+'%'; mEl.querySelector('span').textContent=Math.round(mv).toLocaleString('en-US')+' '+METER.unit; }
/* ---------- autoplay: A plays the talk by itself, timed from the length of each note ---------- */
let auto=0; const setAuto=on=>{ const b=SC[cur]&&SC[cur].beats[st.bi]; auto=on&&b?b.hold||Math.max((b.dur||1.6)+1.5,(b.note||'').split(/\s+/).length/2.5+1.2):0; document.body.classList.toggle('auto',!!auto); };
addEventListener('pointermove',e=>{ if(e.pointerType==='touch') return; ptx=e.clientX/innerWidth*2-1; pty=e.clientY/innerHeight*2-1; });
/* ---------- controls ---------- */
const panels={notes:$('notes'),over:$('over'),help:$('help')};
const toggle=k=>{ for(const n in panels) panels[n].hidden=n===k?!panels[n].hidden:(n==='notes'?panels[n].hidden:true); };
SC.forEach((sc,i)=>{ const b=document.createElement('button'); b.type='button'; b.innerHTML=String(i+1).padStart(2,'0')+'<b>'+sc.title+'</b>'; b.onclick=()=>{ panels.over.hidden=true; go(i); }; panels.over.appendChild(b); });
const full=()=>{ try{ if(document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(()=>{}); }catch(e){} };
$('bPrev').onclick=prev; $('bNext').onclick=next; $('bNotes').onclick=()=>toggle('notes'); $('bOver').onclick=()=>toggle('over'); $('bFull').onclick=full; $('bHelp').onclick=()=>toggle('help'); MUSIC.used=!!(MUSIC.theme||MUSIC.ambient||SC.some(s=>s.music||s.ambient)); $('bSnd').hidden=!MUSIC.used; $('bSnd').onclick=()=>MUSIC.toggle();
if(MUSIC.used&&!SHOT){ const go1=e=>{ if(e.target&&e.target.id==='bSnd'||e.key==='m'||e.key==='M'||e.key==='Escape'||e.metaKey||e.ctrlKey||e.altKey) return; removeEventListener('keydown',go1); removeEventListener('pointerup',go1); MUSIC.start(); }; addEventListener('keydown',go1); addEventListener('pointerup',go1); }
addEventListener('keydown',e=>{ if(e.metaKey||e.ctrlKey||e.altKey) return; const k=e.key;
  if(k==='Escape'){ panels.over.hidden=true; panels.help.hidden=true; return; }
  if(e.target&&e.target.tagName==='BUTTON'&&(k===' '||k==='Enter')) return;
  if(k==='ArrowRight'||k===' '||k==='PageDown'||k==='Enter'){ e.preventDefault(); setAuto(false); next(); }
  else if(k==='ArrowLeft'||k==='PageUp'||k==='Backspace'){ e.preventDefault(); prev(); }
  else if(k==='Home') go(0,false); else if(k==='End') go(SC.length-1,false);
  else if(k==='m'||k==='M') MUSIC.toggle(); else if(k==='a'||k==='A') setAuto(!auto); else if(k==='n'||k==='N') toggle('notes'); else if(k==='o'||k==='O') toggle('over'); else if(k==='f'||k==='F') full(); else if(k==='?'||k==='h') toggle('help'); });
let down=null;
cv.addEventListener('pointerdown',e=>{ down=[e.clientX,e.clientY]; });
cv.addEventListener('pointerup',e=>{ if(!down) return; const dx=e.clientX-down[0], dy=e.clientY-down[1]; down=null;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)) dx<0?next():prev(); else if(Math.abs(dx)<12&&Math.abs(dy)<12) e.clientX<vw*.22?prev():next(); if(auto) setAuto(!SC[cur].beats[st.bi].stop); });
let idleT=0; const wake=()=>{ document.body.classList.remove('idle'); clearTimeout(idleT); idleT=setTimeout(()=>document.body.classList.add('idle'),2800); };
addEventListener('pointermove',wake); addEventListener('keydown',wake); wake();
addEventListener('resize',layout);
addEventListener('hashchange',()=>{ const m=/^#s(\d+)$/.exec(location.hash); if(m) go(+m[1]-1,false); });

window.scenecraft={renderer:R,scenes:SC,music:MUSIC};
/* ---------- start ---------- */
layout();
let first=0; const m=/^#s(\d+)$/.exec(location.hash); if(m) first=Math.min(SC.length-1,Math.max(0,+m[1]-1));
if(SHOT){ const [id,b,t,fr]=SHOT.indexOf(':')>=0?SHOT.split(':'):SHOT.split('.'); first=Math.max(0,SC.findIndex(s=>s.id===id)); clock=+(t||9); $('ctl').hidden=true; document.body.classList.add('idle');
  go(first,false,2); st.bi=Math.min(+b||0,SC[first].beats.length-1); st.raw=st.raw.map((v,i)=>i<=st.bi?1:0); if(fr!==undefined) st.raw[st.bi]=Math.max(0,Math.min(1,+fr)); st.t0=0; apply(); }
else { go(first,false,1);
  /* PLAY: an opening that runs by itself. The scenes in it are prepared behind a cover first, so nothing stutters */
  if(PLAY.auto&&!first){ const cv0=document.createElement('div'); cv0.id='cover'; cv0.innerHTML='<b>'+(PLAY.title||document.title)+'</b><i><s></s></i>'; document.body.appendChild(cv0); const n=Math.min(PLAY.preload,SC.length); let i=0; hold=true;
    const step=()=>{ if(i<n&&R){ warm(SC[i++]); cv0.querySelector('s').style.width=(i/n*100)+'%'; setTimeout(step,20); } else { hold=false; st=fresh(SC[cur]); apply(); if(!RM) setAuto(true); cv0.classList.add('off'); setTimeout(()=>cv0.remove(),900); } }; setTimeout(step,120);
    if(MUSIC.used){ const s=document.createElement('button'); s.id='sndp'; s.type='button'; s.textContent='Tap for sound'; s.onclick=()=>{ MUSIC.muted=false; MUSIC.start(); s.remove(); }; document.body.appendChild(s); const iv=setInterval(()=>{ if(MUSIC.ctx||!s.isConnected){ s.remove(); clearInterval(iv); } },300); } } }
if(!R) fail('This browser has no WebGL, so the animated scenes are off. The text still works.');
const T00=Date.now(); setInterval(()=>{ const t=Math.floor((Date.now()-T00)/1000); $('clk').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0'); },1000);
requestAnimationFrame(t=>{ last=t; requestAnimationFrame(frame); });
})();
