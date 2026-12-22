/* ---------- environment kit: sky with sun, clouds and stars; ocean with waves and true reflections; islands ---------- */
const SKYS={
 predawn:{birds:1,sun:[0,-.05,-1],zen:0x03061a,hor:0x2e2440,sunC:0xff8a4a,cloudC:0x1e1a30,stars:.9,clouds:.7,ecl:0,sunI:.45,sunR:.034,deep:0x01040c,shal:0x0a2a3a,amb:.3},
 eclipse:{sun:[0,.27,-.96],zen:0x01020a,hor:0x0b1022,sunC:0xff9a58,cloudC:0x141a30,stars:1,clouds:.3,ecl:1,sunI:1,sunR:.085,deep:0x01040c,shal:0x0a2a3a,amb:.25},
 night:{sun:[.4,.5,-.77],zen:0x01020a,hor:0x0a1024,sunC:0x9fb4ff,cloudC:0x10162a,stars:1,clouds:.45,ecl:0,sunI:0,sunR:.03,deep:0x01040c,shal:0x08222e,amb:.22},
 blue:{birds:1,sun:[-.55,.03,-.83],zen:0x040a24,hor:0x45365c,sunC:0xff8a4a,cloudC:0x2c2a4a,stars:.6,clouds:.7,ecl:0,sunI:.55,sunR:.03,deep:0x020818,shal:0x0c3044,amb:.5},
 dusk:{birds:1,sun:[.25,.075,-.965],zen:0x0a1440,hor:0xb85c3c,sunC:0xffa252,cloudC:0x4a3248,stars:.1,clouds:.8,ecl:0,sunI:1,sunR:.032,deep:0x03101e,shal:0x124050,amb:.7},
 dawn:{birds:1,sun:[0,.11,-.99],zen:0x1c3a78,hor:0xf0a070,sunC:0xffc890,cloudC:0x8a6878,stars:0,clouds:.75,ecl:0,sunI:1.2,sunR:.034,deep:0x04182a,shal:0x1a5868,amb:1},
 /* nine more: bright day, golden hour, pink sunset, storm, moonlit night, teal lagoon, green twilight, dusty red, and a night with an aurora (aur: strength, aurC: colour) */
 noon:{birds:1,sun:[.3,.55,-.78],zen:0x1a5fc0,hor:0x9ccdf0,sunC:0xfff4e0,cloudC:0xf2f4f8,stars:0,clouds:.6,ecl:0,sunI:1.1,sunR:.03,deep:0x042a48,shal:0x1c8090,amb:1.2},
 golden:{birds:1,sun:[-.35,.13,-.93],zen:0x1c3a6a,hor:0xf2b060,sunC:0xffc070,cloudC:0xb07a58,stars:0,clouds:.7,ecl:0,sunI:1.3,sunR:.036,deep:0x05182a,shal:0x2a5a5c,amb:.95},
 rose:{birds:1,sun:[.1,.06,-.99],zen:0x2a2466,hor:0xf08aa0,sunC:0xffa0a8,cloudC:0x9a5a86,stars:.15,clouds:.8,ecl:0,sunI:1,sunR:.034,deep:0x0a1030,shal:0x3a4a70,amb:.75},
 storm:{sun:[.2,.3,-.93],zen:0x0a0e14,hor:0x39424c,sunC:0xcfd8e6,cloudC:0x2a3038,stars:0,clouds:1,ecl:0,sunI:.25,sunR:.03,deep:0x02070c,shal:0x10323a,amb:.5},
 moonlit:{sun:[.4,.42,-.81],zen:0x020616,hor:0x14204a,sunC:0xc8d6ff,cloudC:0x18203a,stars:1,clouds:.5,ecl:0,sunI:.7,sunR:.03,deep:0x01050e,shal:0x0a2838,amb:.35},
 lagoon:{birds:1,sun:[-.3,.12,-.95],zen:0x06202e,hor:0x2f8f86,sunC:0xffe2b0,cloudC:0x3a6a70,stars:.15,clouds:.7,ecl:0,sunI:.9,sunR:.032,deep:0x021a22,shal:0x16656a,amb:.8},
 emerald:{sun:[.3,.1,-.95],zen:0x021410,hor:0x1f7a4a,sunC:0xc8ffb0,cloudC:0x1c4a3a,stars:.6,clouds:.6,ecl:0,sunI:.7,sunR:.03,deep:0x01100c,shal:0x0c4a34,amb:.55},
 rust:{sun:[-.2,.2,-.96],zen:0x4a2416,hor:0xd88a52,sunC:0xfff0d8,cloudC:0xa86a48,stars:0,clouds:.5,ecl:0,sunI:.9,sunR:.022,deep:0x1a0c08,shal:0x5a3020,amb:.9},
 /* twelve for places on land and beyond */
 bluebird:{birds:1,sun:[-.45,.62,.64],zen:0x2f7fd6,hor:0xbfe0f4,sunC:0xfff3dc,cloudC:0xffffff,stars:0,clouds:.72,ecl:0,sunI:1.15,sunR:.028,deep:0x0a3550,shal:0x2a8a96,amb:0.4},
 sakura:{birds:1,sun:[-.5,.28,-.82],zen:0x7fa8dc,hor:0xf8d4dc,sunC:0xffe6d8,cloudC:0xffeef2,stars:0,clouds:.6,ecl:0,sunI:1,sunR:.03,deep:0x1a3a4c,shal:0x4a8a92,amb:0.36},
 overcast:{sun:[.3,.6,.4],zen:0x8b98a6,hor:0xc3ccd2,sunC:0xf2f4f6,cloudC:0x9aa4ae,stars:0,clouds:1,ecl:0,sunI:.35,sunR:.02,deep:0x17262e,shal:0x4a6a70,amb:0.55},
 neon:{sun:[.4,.35,-.85],zen:0x0a0618,hor:0x3a1848,sunC:0xff7ac8,cloudC:0x2a1638,stars:.15,clouds:.8,ecl:0,sunI:.12,sunR:.01,deep:0x060509,shal:0x0c0a14,amb:.45},
 snowday:{sun:[-.5,.4,.6],zen:0x8fb2d4,hor:0xe6eef4,sunC:0xfff4e6,cloudC:0xf4f7fa,stars:0,clouds:.8,ecl:0,sunI:.8,sunR:.024,deep:0x1c3a4c,shal:0x6aa0ac,amb:0.3},
 dune:{sun:[-.62,.2,-.76],zen:0x3f7ab8,hor:0xf4cf96,sunC:0xffdca0,cloudC:0xf0d8b8,stars:0,clouds:.25,ecl:0,sunI:1.25,sunR:.032,deep:0x1c3a4a,shal:0x3a8a8a,amb:0.4},
 harvest:{birds:1,sun:[.6,.2,-.77],zen:0x4a78b4,hor:0xf6c98a,sunC:0xffc27a,cloudC:0xf2c8a4,stars:0,clouds:.68,ecl:0,sunI:1.15,sunR:.032,deep:0x152c38,shal:0x4a7a74,amb:0.42},
 tropic:{birds:1,sun:[.35,.5,-.79],zen:0x1470c8,hor:0xa8e4f0,sunC:0xfff2d8,cloudC:0xffffff,stars:0,clouds:.62,ecl:0,sunI:1.05,sunR:.028,deep:0x04506e,shal:0x2ad0c4,amb:0.45},
 embers:{sun:[.3,.05,-.95],zen:0x120608,hor:0x8a2410,sunC:0xff6a2a,cloudC:0x3a1a18,stars:.1,clouds:1,ecl:0,sunI:.5,sunR:.03,deep:0x0a0406,shal:0x3a1410,amb:.5},
 mars:{sun:[-.4,.22,-.89],zen:0x8a5a3e,hor:0xe0a67a,sunC:0xdfe9ff,cloudC:0xd09a70,stars:0,clouds:.2,ecl:0,sunI:.9,sunR:.018,deep:0x2a140c,shal:0x6a3a24,amb:0.45},
 candy:{birds:1,sun:[.4,.24,-.88],zen:0x7a6cf0,hor:0xffc4e4,sunC:0xfff0c8,cloudC:0xffd6f0,stars:.2,clouds:.85,ecl:0,sunI:1,sunR:.04,deep:0x3a2a7a,shal:0x8ad8e8,amb:0.42},
 lunar:{sun:[-.7,.3,.64],zen:0x000001,hor:0x010102,sunC:0xffffff,cloudC:0x000000,stars:1.3,clouds:0,ecl:0,sunI:1.15,sunR:.014,deep:0x000000,shal:0x000000,amb:.12},
 aurora:{sun:[.5,.4,-.77],zen:0x01030c,hor:0x0a1a2c,sunC:0xbfd0ff,cloudC:0x0e1626,stars:1,clouds:.2,ecl:0,sunI:0,sunR:.03,deep:0x01060c,shal:0x06262a,amb:.3,aur:1,aurC:0x40ff9a}
};
const SKY_GL=NZ+`uniform vec3 uSun,uZen,uHor,uSunC,uCloudC; uniform vec4 uSkyP; uniform vec4 uAur; uniform float uSunR,uT;
vec3 sky(vec3 d){ float h=max(d.y,0.); vec3 c=mix(uHor,uZen,pow(h,.42)); float sd=max(dot(d,uSun),0.); float R=uSunR;
 c+=uSunC*(pow(sd,6.)*.22+pow(sd,60.)*.45)*uSkyP.w*(1.-.88*uSkyP.z);
 vec3 up=normalize(cross(uSun,vec3(1.,0.,0.))), rt=cross(up,uSun); vec2 q=vec2(dot(d,rt),dot(d,up)); float r=length(q)+step(dot(d,uSun),0.)*9.; vec2 dir=q/max(r,1e-5);
 if(uSkyP.z<.5) c+=uSunC*smoothstep(R,R*.86,r)*26.*uSkyP.w;
 else { float ray=pow(noise(dir*7.+uT*.03),2.)*1.4+pow(noise(dir*31.-uT*.02),3.)*1.2+pow(noise(dir*93.+uT*.01),5.)*1.8; float edge=smoothstep(R*.985,R*1.06,r);
  c+=uSunC*(exp(-max(r-R,0.)*13.)*(.05+ray*.40)+exp(-max(r-R,0.)*80.)*2.4)*edge*uSkyP.w; }
 vec2 sp=vec2(atan(d.z,d.x),asin(clamp(d.y,-1.,1.)))*230.; vec2 si=floor(sp); float st=step(.984,hash(si))*smoothstep(.30,0.,length(fract(sp)-.5-(vec2(hash(si+7.),hash(si+19.))-.5)*.6));
 c+=st*uSkyP.x*smoothstep(.02,.25,d.y)*(.6+.4*sin(uT*1.7+hash(si)*50.))*1.4;
 if(d.y>.005){ vec2 cp=d.xz/(d.y+.14)*1.1+uT*.006; float f=fbm(cp)+.42*fbm(cp*3.1+4.); float cl=smoothstep(1.02-uSkyP.y*.5,1.34-uSkyP.y*.42,f)*smoothstep(.07,.42,d.y);
  vec3 cc=mix(uCloudC*.45,uCloudC*1.5+uSunC*.55*pow(sd,3.)*uSkyP.w,smoothstep(.75,1.5,f)); c=mix(c,cc,cl*.9); }
 if(uSkyP.z>.5) c*=1.-smoothstep(R*1.01,R*.97,r);
 if(uAur.w>.001&&d.y>.02){ float ax=atan(d.x,-d.z)*2.2; float wav=fbm(vec2(ax*1.1+uT*.02,2.7))*1.2+.25*sin(ax*1.7+uT*.07); float base=.16+.2*wav; float hh=(d.y-base)/.42;
  float curt=smoothstep(0.,.08,hh)*exp(-max(hh,0.)*2.4); float rays=.45+.55*pow(noise(vec2(ax*26.+wav*6.,uT*.12)),1.5); float gate=smoothstep(.25,.6,fbm(vec2(ax*.7-uT*.015,9.)));
  c+=mix(uAur.rgb,vec3(.55,.25,1.),smoothstep(.2,1.3,hh))*curt*rays*gate*uAur.w*1.5; }
 return c; }
`;
const WAVE_GL=`uniform float uAmp,uLevel;
float waveH(vec2 p,out vec2 g){ float h=0.; g=vec2(0.); vec2 d; float k,ph;
 d=normalize(vec2(1.,.2)); k=6.2832/46.; ph=k*dot(d,p)+uT*.45*sqrt(9.8*k); h+=.60*sin(ph); g+=.60*k*d*cos(ph);
 d=normalize(vec2(.7,.7)); k=6.2832/27.; ph=k*dot(d,p)+uT*.50*sqrt(9.8*k); h+=.34*sin(ph); g+=.34*k*d*cos(ph);
 d=normalize(vec2(-.3,1.)); k=6.2832/17.; ph=k*dot(d,p)+uT*.55*sqrt(9.8*k); h+=.22*sin(ph); g+=.22*k*d*cos(ph);
 d=normalize(vec2(.9,-.4)); k=6.2832/10.; ph=k*dot(d,p)+uT*.60*sqrt(9.8*k); h+=.12*sin(ph); g+=.12*k*d*cos(ph);
 d=normalize(vec2(.2,1.)); k=6.2832/6.; ph=k*dot(d,p)+uT*.70*sqrt(9.8*k); h+=.07*sin(ph); g+=.07*k*d*cos(ph);
 d=normalize(vec2(-.8,.5)); k=6.2832/3.4; ph=k*dot(d,p)+uT*.80*sqrt(9.8*k); h+=.035*sin(ph); g+=.035*k*d*cos(ph);
 return h; }
`;
/* small value noise in JS for terrain */
const jhash=(x,y)=>{ let n=Math.sin(x*127.1+y*311.7)*43758.5453; return n-Math.floor(n); };
const jnoise=(x,y)=>{ const i=Math.floor(x), j=Math.floor(y), f=x-i, g=y-j, u=f*f*(3-2*f), v=g*g*(3-2*g); return lerp(lerp(jhash(i,j),jhash(i+1,j),u),lerp(jhash(i,j+1),jhash(i+1,j+1),u),v); };
const jfbm=(x,y)=>{ let a=.5,s=0; for(let i=0;i<5;i++){ s+=a*jnoise(x,y); x=x*2.03+17; y=y*2.03+9; a*=.5; } return s; };
K.island=(cx,cz,rad,height,seed)=>{ const n=72, geo=new THREE.PlaneGeometry(rad*2,rad*2,n,n); geo.rotateX(-Math.PI/2); const p=geo.attributes.position, col=new Float32Array(p.count*3);
  for(let i=0;i<p.count;i++){ const x=p.getX(i), z=p.getZ(i), d=Math.sqrt(x*x+z*z)/rad, f=jfbm(x/rad*2.4+seed,z/rad*2.4+seed*1.7), ridge=1-Math.abs(jnoise(x/rad*5+seed,z/rad*5)*2-1);
    const hgt=Math.max(-2,(1-d*d)*(f*1.5+ridge*.45-.38))*height*Math.max(0,1-d*d*d)-1.2; p.setY(i,hgt);
    const t=clamp01(hgt/height*1.5); _c.copy(L(0x1c2420)).lerp(L(0x4a443c),clamp01(t*2.4)).lerp(L(0xd8d6da),clamp01((t-.62)*4)); col[i*3]=_c.r; col[i*3+1]=_c.g; col[i*3+2]=_c.b; }
  geo.setAttribute('color',new THREE.BufferAttribute(col,3)); geo.computeVertexNormals();
  const m=new THREE.Mesh(geo,K.detail(new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:0}),1.1,rad*.05)); m.position.set(cx,0,cz); m.userData.far=true; return m; };
K.env=(scene,name,o)=>{ o=o||{}; const P=Object.assign({},SKYS[name],o), sun=V3(...P.sun).normalize();
  const U={uSun:{value:sun},uZen:{value:L(P.zen)},uHor:{value:L(P.hor)},uSunC:{value:L(P.sunC)},uCloudC:{value:L(P.cloudC)},uSkyP:{value:new THREE.Vector4(P.stars,P.clouds,P.ecl,P.sunI)},uAur:{value:(c=>new THREE.Vector4(c.r,c.g,c.b,P.aur||0))(L(P.aurC||0x40ff9a))},uSunR:{value:P.sunR},uT:{value:0}};
  const dome=new THREE.Mesh(new THREE.SphereGeometry(1,48,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthTest:false,depthWrite:false,uniforms:U,fog:false,
   vertexShader:'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }',
   fragmentShader:SKY_GL+'varying vec3 vD; void main(){ gl_FragColor=vec4(sky(normalize(vD)),1.); }'}));
  dome.frustumCulled=false; dome.renderOrder=-1000; scene.add(dome);
  const hemi=new THREE.HemisphereLight(L(P.zen).lerp(L(P.hor),.5).multiplyScalar(3),L(P.deep),P.amb); scene.add(hemi);
  const dl=new THREE.DirectionalLight(L(P.sunC),P.ecl?.5:P.sunI*1.6); dl.position.copy(sun).multiplyScalar(300); scene.add(dl);
  scene.fog=new THREE.FogExp2(L(P.hor).multiplyScalar(.8),o.fog===undefined?.0016:o.fog);
  const env={U,P,sun,dome,dl,hemi,level:o.level||0,ocean:null};
  env.ibl=()=>{ const u={}; for(const k in U) u[k]={value:U[k].value&&U[k].value.clone?U[k].value.clone():U[k].value}; u.uSunR.value=.0001; u.uSkyP.value.z=0; if(P.ecl) u.uSkyP.value.w*=.5; u.uDp={value:L(P.deep)}; return new THREE.ShaderMaterial({side:THREE.BackSide,depthTest:false,depthWrite:false,uniforms:u,fog:false,vertexShader:dome.material.vertexShader,
    fragmentShader:SKY_GL+'uniform vec3 uDp; varying vec3 vD; void main(){ vec3 d=normalize(vD); vec3 c=min(sky(vec3(d.x,abs(d.y),d.z)),vec3(6.)); gl_FragColor=vec4(mix(c,uDp*1.5+uHor*.12,smoothstep(.02,-.22,d.y)),1.);\n#include <encodings_fragment>\n }'}); };
  if(o.ocean!==false){ const OU=Object.assign({uAmp:{value:o.amp===undefined?1:o.amp},uLevel:{value:env.level},tRefl:{value:null},uRes:{value:new THREE.Vector2(1,1)},uDeep:{value:L(P.deep)},uShal:{value:L(P.shal)},uFog:{value:o.haze===undefined?.0005:o.haze}},U);
   const om=new THREE.ShaderMaterial({uniforms:OU,fog:false,side:THREE.DoubleSide,
    vertexShader:'uniform float uT;'+WAVE_GL+`varying vec3 vW; varying float vH; void main(){ vec2 u=position.xy; vec2 q=sign(u)*pow(abs(u),vec2(2.6))*3800.; vec3 w=vec3(q.x+cameraPosition.x,uLevel,q.y+cameraPosition.z);
      vec2 g; float h=waveH(w.xz,g)*uAmp*exp(-length(q)*.0022); w.y+=h; vW=w; vH=h; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }`,
    fragmentShader:SKY_GL+WAVE_GL+`uniform sampler2D tRefl; uniform vec2 uRes; uniform vec3 uDeep,uShal; uniform float uFog; varying vec3 vW; varying float vH;
     void main(){ vec2 p=vW.xz; float dist=length(vW-cameraPosition); float near=exp(-dist*.004); vec2 g; waveH(p,g); g*=uAmp*exp(-dist*.0022);
      vec2 mp=p*.9+vec2(uT*.35,uT*.22); float e=.35; float n0=fbm(mp), nx=fbm(mp+vec2(e,0.)), nz=fbm(mp+vec2(0.,e));
      vec2 mp2=p*3.1-vec2(uT*.5,uT*.31); float m0=noise(mp2), mx=noise(mp2+vec2(.3,0.)), mz=noise(mp2+vec2(0.,.3));
      vec2 mg=(vec2(nx-n0,nz-n0)*2.6+vec2(mx-m0,mz-m0)*1.2)*(.35+.65*min(uAmp,1.))*(.45+.55*near);
      vec3 N=normalize(vec3(-g.x-mg.x,1.,-g.y-mg.y)); vec3 V=normalize(cameraPosition-vW);
      float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);
      vec2 suv=gl_FragCoord.xy/uRes; vec2 ruv=vec2(suv.x,1.-suv.y)+N.xz*vec2(.045,.10)*(.3+.7*near);
      vec3 refl=min(texture2D(tRefl,clamp(ruv,.002,.998)).rgb,vec3(30.));
      vec3 Rr=reflect(-V,N); Rr.y=abs(Rr.y); vec3 Rf=reflect(-V,vec3(0.,1.,0.)); refl=max(sky(Rr)+(refl-sky(Rf)),vec3(0.));
      float sdn=max(dot(Rr,uSun),0.); vec3 spec=uSunC*(pow(sdn,700.)*40.+pow(sdn,70.)*.5)*uSkyP.w*(1.-uSkyP.z);
      vec3 body=mix(uDeep,uShal,clamp(vH/(uAmp+.001)*.35+.25,0.,1.)*pow(max(dot(N,V),0.),1.5))*(.25+length(uHor)*1.2);
      float crest=smoothstep(.62,1.05,vH/(uAmp*1.05+.001))*smoothstep(.35,.7,fbm(p*.8+uT*.2))*near;
      vec3 c=mix(body,refl,F)+spec; c=mix(c,vec3(.75,.8,.85)*(.25+length(uHor)*1.4),crest*.28);
      c=mix(c,uHor*.9,1.-exp(-dist*uFog));
      gl_FragColor=vec4(c,1.); }`});
   const mesh=new THREE.Mesh(new THREE.PlaneGeometry(2,2,260,260),om); mesh.frustumCulled=false; mesh.renderOrder=-500; scene.add(mesh); env.ocean=mesh; env.OU=OU; }
  let birds=null, bd=null;
  if(env.ocean&&o.life!==false){ const r=RNG(o.seed||77), lv=env.level, st=K.inst(K.boulderGeo(4,.7),K.detail(K.std(0x3a3840,{roughness:1}),1.3,3),26); st.userData.far=true;
    for(let i=0;i<26;i++){ const a=r()*6.283, d=150+r()*420, s=3+Math.pow(r(),2)*11; setI(st,i,Math.cos(a)*d,lv+s*(.6+r()*1.2),Math.sin(a)*d-80,s,s*(1.6+r()*2.6),s*(.7+r()*.6),r()*.3,r()*6,r()*.3); } scene.add(st);
    if(P.birds){ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,0,.25, 0,0,-.2, 0,0,.3, 1,0,.25, 0,0,.3, 0,0,-.2]),3));
      birds=K.inst(g,new THREE.MeshBasicMaterial({color:L(0x08080c),side:THREE.DoubleSide}),46); bd=[]; for(let i=0;i<46;i++) bd.push([40+r()*120,r()*6.283,26+r()*40,.5+r()*.6,r()*6.283,(o.birdAt||[60,0,-160])]); scene.add(birds); } }
  env.tick=t=>{ U.uT.value=t; if(birds){ for(let i=0;i<46;i++){ const b=bd[i], a=b[1]+t*.09*b[3], c=b[5]; const fl=.35+.65*Math.abs(Math.sin(t*5.5*b[3]+b[4]));
      setI(birds,i,c[0]+Math.cos(a)*b[0],env.level+b[2]+Math.sin(t*.4+b[4])*3,c[2]+Math.sin(a)*b[0]*.6,1.5*fl,1,1.5,0,-a,Math.sin(t*5.5*b[3]+b[4])*.3); } birds.instanceMatrix.needsUpdate=true; } };
  /* blend the sky toward another preset (used for the sunrise) */
  const sun0=sun.clone(), amb0=P.amb; env.iblK=1;
  /* run through several skies in order: k goes 0 .. names.length-1 */
  env.seq=(names,k)=>{ const i=Math.min(names.length-2,Math.max(0,Math.floor(k))), A=SKYS[names[i]]; if(env._sq!==i){ env._sq=i; Object.assign(P,{aur:0},A); sun0.copy(V3(...A.sun)).normalize(); } env.blend(names[i+1],clamp01(k-i),SKYS[names[i+1]].sun); };
  env.blend=(to,k,sunTo)=>{ const B=SKYS[to]; U.uZen.value.copy(L(P.zen)).lerp(L(B.zen),k); U.uHor.value.copy(L(P.hor)).lerp(L(B.hor),k); U.uSunC.value.copy(L(P.sunC)).lerp(L(B.sunC),k); U.uCloudC.value.copy(L(P.cloudC)).lerp(L(B.cloudC),k);
    U.uSkyP.value.set(lerp(P.stars,B.stars,k),lerp(P.clouds,B.clouds,k),P.ecl,lerp(P.sunI,B.sunI,k)); U.uAur.value.w=lerp(P.aur||0,B.aur||0,k); U.uSunR.value=lerp(P.sunR,B.sunR,k); if(sunTo) U.uSun.value.copy(sun0).lerp(V3(...sunTo),k).normalize();
    if(env.OU){ env.OU.uDeep.value.copy(L(P.deep)).lerp(L(B.deep),k); env.OU.uShal.value.copy(L(P.shal)).lerp(L(B.shal),k); }
    scene.fog.color.copy(U.uHor.value).multiplyScalar(.8); dl.color.copy(U.uSunC.value); dl.intensity=lerp(P.ecl?.5:P.sunI*1.6,B.sunI*1.6,k); dl.position.copy(U.uSun.value).multiplyScalar(300); hemi.intensity=lerp(P.amb,B.amb,k); hemi.color.copy(U.uZen.value).lerp(U.uHor.value,.5).multiplyScalar(3); env.iblK=Math.max(.05,hemi.intensity/Math.max(.05,amb0)); };
  return env; };

/* ---------- underwater kit: K.under(scene, preset, opts) gives a scene water instead of sky and sea ----------
   Coloured water that fades with distance and takes the red out of things, light from above, moving caustics on every surface,
   shafts of light, drifting marine snow. Returns env like K.env, so `return {env, update}` is all a scene needs. */
const WATER={
 reef:{top:0x7fe0ee,mid:0x1b86ad,bot:0x07405c,fog:.012,red:.009,ca:.85,shaft:.8,amb:.42,sunI:1.15,snow:.25,win:1},
 twilight:{top:0x2a78a8,mid:0x0b3a63,bot:0x03142a,fog:.012,red:.03,ca:.12,shaft:.4,amb:.75,sunI:.7,snow:.4,win:.12},
 midnight:{top:0x061626,mid:0x030b18,bot:0x01040a,fog:.013,red:.02,ca:0,shaft:0,amb:.35,sunI:.12,snow:.35,win:0},
 abyss:{top:0x0a2030,mid:0x05131f,bot:0x02070d,fog:.011,red:.018,ca:0,shaft:0,amb:.5,sunI:.2,snow:.45,win:0}
};
const WATER_GL=`uniform vec3 uWTop,uWMid,uWBot,uWSun; uniform vec4 uWP; uniform float uWT;
 vec3 waterCol(vec3 d){ vec3 c=d.y>0.?mix(uWMid,uWTop,pow(d.y,1.4)):mix(uWMid,uWBot,pow(-d.y,.6)); float s=clamp(dot(d,uWSun),0.,1.); return c+uWTop*(pow(s,8.)*.35+pow(s,40.)*.6)*uWP.w; }
 float caust(vec2 p,float t){ float a=noise(p+vec2(t*.6,t*.35)), b=noise(p*1.37-vec2(t*.45,-t*.5)+7.); float r=1.-abs(sin((a-b)*5.2)); float a2=noise(p*2.1-t*.5), b2=noise(p*2.7+t*.4+3.); float r2=1.-abs(sin((a2-b2)*5.)); return pow(r,7.)*1.3+pow(r2,9.)*.6; }
`;
K.under=(scene,name,o)=>{ o=o||{}; const P=Object.assign({},WATER[name],o), sun=V3(...(P.sun||[.25,.92,-.3])).normalize();
  const U={uWTop:{value:L(P.top)},uWMid:{value:L(P.mid)},uWBot:{value:L(P.bot)},uWSun:{value:sun},uWP:{value:new THREE.Vector4(P.fog,P.red,P.ca,P.win)},uWT:{value:0},uLamp:{value:new THREE.Vector4(0,-9999,0,14)},uLampC:{value:new THREE.Vector4(1,.95,.85,0)}};
  scene.fog=new THREE.FogExp2(L(P.mid),P.fog);
  const dome=new THREE.Mesh(new THREE.SphereGeometry(1,48,32),new THREE.ShaderMaterial({side:THREE.BackSide,depthTest:false,depthWrite:false,uniforms:U,fog:false,
   vertexShader:'varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }',
   fragmentShader:NZ+WATER_GL+`varying vec3 vD; void main(){ vec3 d=normalize(vD); vec3 c=waterCol(d); if(uWP.w>.2&&d.y>.12){ vec2 q=d.xz/d.y*5.; float w=smoothstep(.12,.62,d.y); float n=caust(q*.9,uWT*.8)+caust(q*.37+4.,uWT*.5); c+=uWTop*w*n*.75*uWP.w; c+=vec3(1.,.98,.9)*uWP.w*w*pow(max(dot(d,uWSun),0.),24.)*(.6+n)*1.6; } gl_FragColor=vec4(min(c,vec3(12.)),1.);
#include <encodings_fragment>
 }`}));
  dome.frustumCulled=false; dome.renderOrder=-1000; scene.add(dome);
  const hemi=new THREE.HemisphereLight(L(P.top).multiplyScalar(1.6),L(P.bot).multiplyScalar(1.4),P.amb); scene.add(hemi); const dl=new THREE.DirectionalLight(L(P.top).lerp(L(0xffffff),.5),P.sunI); dl.position.copy(sun).multiplyScalar(200); scene.add(dl);
  const env={U:{uSun:{value:sun}},P:{ecl:0,sunI:P.sunI},W:U,water:true,sun,dome,dl,hemi,level:0,ocean:null}; env.ibl=()=>dome.material;
  if(P.shaft>0){ const n=o.shafts||16, r=RNG(o.seed||17), g=new THREE.PlaneGeometry(1,1,1,1), A=new Float32Array(n*4), im=new THREE.InstancedMesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:Object.assign({uK:{value:P.shaft}},U),
    vertexShader:`attribute vec4 aS; uniform vec3 uWSun; uniform float uWT; varying vec2 vUv; varying float vS; void main(){ vUv=uv; vS=aS.w; vec3 base=vec3(aS.x,0.,aS.y); vec3 c=base+uWSun*(position.y*130.+40.); vec3 v=normalize(cameraPosition-c); vec3 sd=normalize(cross(uWSun,v)); c+=sd*position.x*aS.z*(1.35-uv.y*.7); gl_Position=projectionMatrix*viewMatrix*vec4(c,1.); }`,
    fragmentShader:NZ+`uniform float uWT,uK; uniform vec3 uWTop; varying vec2 vUv; varying float vS; void main(){ float x=abs(vUv.x-.5)*2.; float e=pow(clamp(1.-x,0.,1.),1.6)*(.55+.45*noise(vec2(vUv.x*7.+vS*40.,uWT*.35))); float f=smoothstep(0.,.45,vUv.y)*smoothstep(1.,.82,vUv.y); float fl=.45+.55*noise(vec2(vS*50.,uWT*.22)); gl_FragColor=vec4(uWTop*e*f*fl*uK*.12,1.); }`}),n);
    for(let i=0;i<n;i++){ A[i*4]=(r()-.5)*(o.spread||110); A[i*4+1]=-r()*(o.spread||110)*.9+12; A[i*4+2]=3+r()*9; A[i*4+3]=r(); im.setMatrixAt(i,_m.identity()); } g.setAttribute('aS',new THREE.InstancedBufferAttribute(A,4)); im.frustumCulled=false; im.renderOrder=50; scene.add(im); env.shafts=im; }
  if(P.snow>0){ const n=o.snowN||2600, r=RNG(23), a=new Float32Array(n*3), g=new THREE.BufferGeometry(); for(let i=0;i<n*3;i++) a[i]=r(); g.setAttribute('position',new THREE.BufferAttribute(a,3));
    const m=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:Object.assign({uK:{value:P.snow},uBox:{value:o.snowBox||46},uV:{value:new THREE.Vector3(.25,-.35,.12)}},U),
     vertexShader:`uniform float uWT,uBox,uK; uniform vec3 uV,uWTop; uniform vec4 uLamp,uLampC; varying vec3 vC; void main(){ vec3 s=position*uBox+uV*uWT*(.5+position.z)+vec3(sin(uWT*.4+position.x*60.),0.,cos(uWT*.3+position.y*60.))*.4; vec3 p=mod(s-cameraPosition,uBox)-uBox*.5+cameraPosition; vec4 v=viewMatrix*vec4(p,1.); float d=-v.z; float dl=distance(p,uLamp.xyz); vC=(uWTop*uK*1.2+uLampC.rgb*uLampC.w*exp(-dl*dl/(uLamp.w*uLamp.w))*.9)*smoothstep(uBox*.5,uBox*.2,d)*smoothstep(.6,2.5,d); gl_PointSize=clamp((.7+1.7*fract(position.x*37.))*110./max(d,.1)*.35,1.,26.); gl_Position=projectionMatrix*v; }`,
     fragmentShader:`varying vec3 vC; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vC*exp(-r*r*4.)*smoothstep(1.,.7,r),1.); }`})); m.frustumCulled=false; m.renderOrder=60; scene.add(m); env.snow=m; }
  /* a lamp that lights the snow around it: env.lamp([x,y,z], strength, radius) */
  env.lamp=(p,k,rad)=>{ U.uLamp.value.set(p[0],p[1],p[2],rad||14); U.uLampC.value.w=k; };
  env.tick=t=>{ U.uWT.value=t; };
  return env; };
/* seabed: a large sandy or rocky ground. h(x,z) gives the height, or use amp/scale noise */
K.seabed=(size,o)=>{ o=Object.assign({amp:2,scale:22,color:0xcdbb92,seed:3,n:200,detail:1},o); const g=new THREE.PlaneGeometry(size,size,o.n,o.n); g.rotateX(-Math.PI/2); const p=g.attributes.position, h=o.h||((x,z)=>(jfbm(x/o.scale+o.seed*3.1+50,z/o.scale+o.seed*1.7+50)-.48)*2*o.amp);
  for(let i=0;i<p.count;i++) p.setY(i,h(p.getX(i),p.getZ(i))); g.computeVertexNormals(); const m=new THREE.Mesh(g,K.detail(K.std(o.color,{roughness:.95,metalness:0}),o.detail,o.grain||1.2)); m.position.y=o.y||0; m.userData.h=h; return m; };
/* an irregular boulder with fine detail; use as a mesh or as geometry for K.inst */
K.boulderGeo=(seed,rough)=>{ const g=new THREE.SphereGeometry(1,30,22), p=g.attributes.position, s=seed||1, k=rough===undefined?.55:rough; for(let i=0;i<p.count;i++){ const x=p.getX(i), y=p.getY(i), z=p.getZ(i), n=(jnoise(x*1.3+s*7.3+y+20,z*1.3+s*3.1-y+20)-.5)*1.3+(jnoise(x*3.1+s+y*2+40,z*3.1+y*1.7+40)-.5)*.5, q=1+n*k; p.setXYZ(i,x*q,y*q*.85,z*q); } g.computeVertexNormals(); return g; };

