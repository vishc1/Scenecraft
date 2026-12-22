/* ---------- 3D kit: colours, random, instancing and glow helpers ---------- */
/* Theme: change these four colours (and the CSS variables in head.html follow at startup). */
const THEME={ink:0x08070d,paper:0xf2ede4,accent:0xff6b2c,accent2:0x4fb8ff};
/* Type (optional): Object.assign(THEME,{display:'Barlow Condensed',weight:600,body:'Barlow',mono:'IBM Plex Mono'}). Any Google font; the engine loads it. */
/* Meter (optional): METER.max=10935; METER.unit='m'; METER.label='Depth'; then give scenes meter:[v0,v1,...], one value per camera pose. */
const METER={max:0,unit:'',label:'',down:true};
const PLAY={auto:false,preload:0,title:''};
const INK=THEME.ink, PAPER=THEME.paper, EMBER=THEME.accent, ICE=THEME.accent2;
/* Every scene file pushes its scenes here, in talk order. */
const SC=[];
const L=h=>new THREE.Color(h).convertSRGBToLinear();
const hdr=(h,k)=>L(h).multiplyScalar(k);
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
function RNG(s){ return ()=>{ s|=0; s=s+0x6D2B79F5|0; let t=Math.imul(s^s>>>15,1|s); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const lerp=(a,b,t)=>a+(b-a)*t, clamp01=x=>Math.max(0,Math.min(1,x));
const NZ=`float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}
`;
const K={
 glowTex(){ if(K._g) return K._g; const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'); const gr=g.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.22,'rgba(255,255,255,.55)'); gr.addColorStop(.55,'rgba(255,255,255,.12)'); gr.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=gr; g.fillRect(0,0,64,64); return K._g=new THREE.CanvasTexture(c); },
 points(pos,color,size,opacity){ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const p=new THREE.Points(g,new THREE.PointsMaterial({color,size,map:K.glowTex(),transparent:true,opacity:opacity===undefined?1:opacity,depthWrite:false,blending:THREE.AdditiveBlending})); p.frustumCulled=false; return p; },
 stars(n,R,seed){ const r=RNG(seed||1), a=new Float32Array(n*3); for(let i=0;i<n;i++){ const u=r()*2-1, t=r()*6.283, s=Math.sqrt(1-u*u), d=R*(.75+.25*r()); a[i*3]=s*Math.cos(t)*d; a[i*3+1]=u*d; a[i*3+2]=s*Math.sin(t)*d; } return K.points(a,L(0xffffff),R*.0075,.9); },
 std(color,o){ return new THREE.MeshStandardMaterial(Object.assign({color:L(color),roughness:.6,metalness:.1},o)); },
 glow(color,k,o){ return new THREE.MeshBasicMaterial(Object.assign({color:hdr(color,k)},o)); },
 sprite(color,k,size){ const s=new THREE.Sprite(new THREE.SpriteMaterial({map:K.glowTex(),color:hdr(color,k),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true})); s.scale.setScalar(size); return s; },
 grid(size,div,op){ const g=new THREE.GridHelper(size,div,L(PAPER),L(PAPER)); g.material.transparent=true; g.material.opacity=op; g.material.depthWrite=false; return g; },
 inst(geo,mat,n){ const m=new THREE.InstancedMesh(geo,mat,n); m.frustumCulled=false; return m; },
 floor(size,color,o){ const m=new THREE.Mesh(new THREE.PlaneGeometry(size,size),K.std(color,Object.assign({roughness:.9},o))); m.rotation.x=-Math.PI/2; return m; }
};
const _m=new THREE.Matrix4(), _q=new THREE.Quaternion(), _s=new THREE.Vector3(), _p=new THREE.Vector3(), _e=new THREE.Euler(), _c=new THREE.Color();
const setI=(mesh,i,x,y,z,sx,sy,sz,rx,ry,rz)=>{ _p.set(x,y,z); _s.set(sx,sy===undefined?sx:sy,sz===undefined?sx:sz); _q.setFromEuler(_e.set(rx||0,ry||0,rz||0)); mesh.setMatrixAt(i,_m.compose(_p,_q,_s)); };
const ext=(id,o)=>Object.assign(SC.find(s=>s.id===id),o);

/* ---------- modelling helpers: smooth bodies, fins, merged geometry, swimming, lettering ---------- */
/* join geometries into one (position, normal, colour); each entry is a geometry or [geometry, hexColour] */
K.merge=list=>{ const P=[],N=[],C=[]; for(const e of list){ const g0=Array.isArray(e)?e[0]:e, col=Array.isArray(e)?L(e[1]):null, g=g0.index?g0.toNonIndexed():g0; if(!g.attributes.normal) g.computeVertexNormals();
   const p=g.attributes.position, n=g.attributes.normal, c=g.attributes.color; for(let i=0;i<p.count;i++){ P.push(p.getX(i),p.getY(i),p.getZ(i)); N.push(n.getX(i),n.getY(i),n.getZ(i)); if(c&&!col) C.push(c.getX(i),c.getY(i),c.getZ(i)); else { const q=col||{r:1,g:1,b:1}; C.push(q.r,q.g,q.b); } } }
  const o=new THREE.BufferGeometry(); o.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3)); o.setAttribute('color',new THREE.Float32BufferAttribute(C,3)); return o; };
/* a smooth body along the x axis, head at +x. sections: [x, halfWidth, heightAbove, heightBelow, centreY]. top and belly are hex colours (countershading) */
K.loft=(sec,o)=>{ o=o||{}; const rings=o.rings||48, sides=o.sides||28, A=new THREE.CatmullRomCurve3(sec.map(s=>V3(s[0],s[1],s[2]))), B=new THREE.CatmullRomCurve3(sec.map(s=>V3(s[3],s[4]||0,0))), P=[],C=[],I=[], ct=L(o.top===undefined?0xffffff:o.top), cb=L(o.belly===undefined?(o.top===undefined?0xffffff:o.top):o.belly), a=V3(0,0,0), b=V3(0,0,0);
  for(let i=0;i<=rings;i++){ const t=i/rings; A.getPoint(t,a); B.getPoint(t,b); for(let j=0;j<=sides;j++){ const an=j/sides*6.28318, cs=Math.cos(an), sn=Math.sin(an), sq=o.square||1, zz=Math.sign(cs)*Math.pow(Math.abs(cs),sq)*Math.max(0,a.y), yy=Math.sign(sn)*Math.pow(Math.abs(sn),sq)*Math.max(0,sn>0?a.z:b.x);
     P.push(a.x,b.y+yy,zz); const k=clamp01((sn+.45)/.7); _c.copy(cb).lerp(ct,k*k*(3-2*k)); if(o.paint) o.paint(_c,a.x,yy,zz,t); C.push(_c.r,_c.g,_c.b); } }
  const w=sides+1; for(let i=0;i<rings;i++) for(let j=0;j<sides;j++){ const q=i*w+j; I.push(q,q+w,q+1,q+1,q+w,q+w+1); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(C,3)); g.setIndex(I); g.computeVertexNormals();
  const n=g.attributes.normal; let flip=0; for(let j=0;j<sides;j++){ const q=(rings>>1)*w+j; flip+=n.getY(q)*(P[q*3+1])+n.getZ(q)*P[q*3+2]; } if(flip<0){ for(let i=0;i<I.length;i+=3){ const t=I[i]; I[i]=I[i+1]; I[i+1]=t; } g.setIndex(I); g.computeVertexNormals(); }
  for(let i=0;i<=rings;i++){ const p=i*w, q=p+sides, x=n.getX(p)+n.getX(q), y=n.getY(p)+n.getY(q), z=n.getZ(p)+n.getZ(q), l=Math.hypot(x,y,z)||1; n.setXYZ(p,x/l,y/l,z/l); n.setXYZ(q,x/l,y/l,z/l); }
  return g; };
/* a thin fin or plate from a 2D outline [[x,y],...]; curved outlines come from many points */
K.fin=(pts,thick)=>{ const s=new THREE.Shape(); pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1])); const g=new THREE.ExtrudeGeometry(s,{depth:thick,bevelEnabled:true,bevelThickness:thick*.4,bevelSize:thick*.4,bevelSegments:2,curveSegments:8}); g.translate(0,0,-thick/2); return g; };
/* make a material swim: the body bends along x. axis 'z' side to side (fish), 'y' up and down (whales). len = body length */
K.swim=(mat,o)=>{ mat.userData.swim=Object.assign({amp:.3,wave:1,speed:4,len:4,axis:'z'},o); return mat; };
/* rock and sand materials get fine surface detail in the shader. k = strength, s = detail size in world units */
K.detail=(mat,k,s)=>{ mat.userData.detail=[k===undefined?1:k,1/(s||1.5)]; return mat; };
/* 3D lettering that stands in the world: lit, shadowed, reflected. Uses the page's display font (or o.font). size = letter height in world units */
K.text=(str,o)=>{ o=Object.assign({size:4,color:PAPER,glow:0,depth:.5,layers:9,weight:THEME.weight||400,font:THEME.display||'Instrument Serif',track:0},o); const grp=new THREE.Group(), cv=document.createElement('canvas'), g=cv.getContext('2d'), F=280, tex=new THREE.CanvasTexture(cv); tex.anisotropy=8; tex.generateMipmaps=true; tex.minFilter=THREE.LinearMipmapLinearFilter;
  const front=new THREE.MeshStandardMaterial({map:tex,color:L(o.color),alphaTest:.5,roughness:.45,metalness:.1,side:THREE.DoubleSide,emissive:hdr(o.color,o.glow),emissiveMap:tex}), side=new THREE.MeshStandardMaterial({map:tex,color:L(o.side===undefined?o.color:o.side).multiplyScalar(o.side===undefined?.28:1),alphaTest:.5,roughness:.6,side:THREE.DoubleSide});
  const planes=[]; for(let i=0;i<o.layers;i++){ const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),i?side:front); m.position.z=-i/(o.layers-1||1)*o.depth*o.size*.3; grp.add(m); planes.push(m); }
  const draw=()=>{ const font=o.weight+' '+F+'px '+JSON.stringify(o.font)+',Georgia,serif'; g.font=font; try{ g.letterSpacing=o.track+'px'; }catch(e){} const w=Math.ceil(g.measureText(str).width)+60, h=Math.ceil(F*1.3); cv.width=w; cv.height=h; g.font=font; try{ g.letterSpacing=o.track+'px'; }catch(e){} g.fillStyle='#fff'; g.textBaseline='alphabetic'; g.fillText(str,30,F*1.0); tex.needsUpdate=true; const k=o.size/(F*.7); planes.forEach(m=>{ m.scale.set(w*k,h*k,1); m.position.y=(F*1.0-h/2)*k; }); grp.userData.width=w*k; };
  draw(); try{ document.fonts.load(o.weight+' 40px '+JSON.stringify(o.font),str).then(draw).catch(()=>{}); }catch(e){} grp.userData.front=front; grp.userData.redraw=()=>document.fonts.load(o.weight+' 40px '+JSON.stringify(o.font),str).then(draw).catch(()=>{}); grp.userData.glow=k=>front.emissive.copy(hdr(o.color,k)); return grp; };
