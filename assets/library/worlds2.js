/* ---------- world library, part two ----------
   Twelve more worlds, same shape and options as worlds.js (labels, tags, over). Loaded right after it by build.sh.
   bridge · tree · orbit · network · balance · mountain · lanterns · dominoes · gates · clock · rocket · pyramid */
const W2={ up:new THREE.Vector3(0,1,0), d:new THREE.Vector3(),
 lab:s=>'<p class="lab hi">'+s+'</p>',
 /* place instance i of a unit-height mesh between points a and b, grown to fraction g, cross-section rx by rz */
 seg(mesh,i,a,b,rx,g,rz){ W2.d.subVectors(b,a); const len=W2.d.length()*(g===undefined?1:g); W2.d.normalize(); _q.setFromUnitVectors(W2.up,W2.d); _p.copy(a).addScaledVector(W2.d,len/2); _s.set(rx,Math.max(len,1e-4),rz===undefined?rx:rz); if(len<1e-3) _s.set(1e-4,1e-4,1e-4); mesh.setMatrixAt(i,_m.compose(_p,_q,_s)); },
 isles(scene,seed,lv){ [[-230,-560,170,66,3],[300,-760,240,104,8],[60,-1400,320,128,5],[-650,-1100,260,78,11]].forEach(a=>{ const m=K.island(a[0],a[1],a[2],a[3],a[4]+(seed||0)); if(lv) m.position.y=lv; scene.add(m); }); },
 /* a flat-topped rock plinth whose top is at height h, with boulders round its foot */
 rock(scene,x,z,r,h,seed){ const pg=new THREE.CylinderGeometry(r*.88,r*1.2,h+3,64,10), pp=pg.attributes.position; for(let i=0;i<pp.count;i++){ const px=pp.getX(i), py=pp.getY(i), pz=pp.getZ(i), a=Math.atan2(pz,px), top=py>(h+3)/2-.01, k=1+(jnoise(Math.cos(a)*2.4+9,Math.sin(a)*2.4+py*.25+(seed||1)*3)-.5)*.34*(top?.5:1); if(Math.hypot(px,pz)>r*.5) pp.setXYZ(i,px*k,py,pz*k); } pg.computeVertexNormals(); const m=new THREE.Mesh(pg,K.detail(K.std(0x3a3740,{roughness:1}),1.2,2.2)); m.position.set(x,h/2-1.5,z); m.rotation.y=(seed||1)*.7; scene.add(m);
  const rr=RNG(seed||5), n=14, b=K.inst(K.boulderGeo(seed||5),K.detail(K.std(0x3e3b45,{roughness:1}),1.2,1.2),n); for(let i=0;i<n;i++){ const a=rr()*6.283, d=r*(1.05+rr()*.5), s=r*(.08+rr()*.14); setI(b,i,x+Math.cos(a)*d,-s*.2,z+Math.sin(a)*d,s*1.3,s*.7,s,rr()*3,rr()*3,rr()*3); } scene.add(b); return m; }
};

/* bridge: two rocks and a bridge built between them. Beat 0 raises the towers, beat 1 runs the deck out from both sides until it meets, beat 2 strings the cables and lights. 3 beats, 3 labels (left bank, right bank, the span). */
WORLDS.bridge=(o={})=>finish(Object.assign({shift:.12,bloom:1,drift:.25,far:6000,scrimS:true,
 cams:[{p:[-10,6,92],l:[0,10,0],f:40},{p:[-22,9,84],l:[0,10,0],f:40},{p:[16,8,80],l:[0,10,0],f:40},{p:[0,17,88],l:[0,9,0],f:40}],
 tags:[{b:[0,2],at:()=>[-32,-2.6,8],h:W2.lab('Where we are')},{b:[0,2],at:()=>[32,-2.6,8],h:W2.lab('Where we want to be')},{b:[2,2],at:()=>[0,25,0],h:W2.lab('The bridge')}],
 build({scene}){ const env=K.env(scene,'dusk',{amp:.6}); W2.isles(scene);
  W2.rock(scene,-34,0,11,6.2,3); W2.rock(scene,34,0,11,6.2,8);
  const steel=K.std(0x1c1a22,{roughness:.4,metalness:.6}), towers=[];
  for(const s of [-1,1]){ const g=new THREE.Group(); g.position.x=s*13; for(const z of [-2.4,2.4]){ const leg=new THREE.Mesh(new THREE.BoxGeometry(1.3,22,1.3),steel); leg.position.set(0,11,z); g.add(leg); }
    for(const y of [12,21.4]){ const bar=new THREE.Mesh(new THREE.BoxGeometry(1,1,6.1),steel); bar.position.y=y; g.add(bar); } const foot=new THREE.Mesh(new THREE.CylinderGeometry(3,3.6,2.4,10),K.std(0x2a2830,{roughness:1,flatShading:true})); foot.position.y=.6; g.add(foot); scene.add(g); towers.push(g); }
  const N=34, w=68/N, deck=K.inst(new THREE.BoxGeometry(w*.94,.6,5.4),K.std(0x24222b,{roughness:.6,metalness:.3}),N), lamps=K.inst(new THREE.BoxGeometry(w*.5,.12,.16),new THREE.MeshBasicMaterial({color:0x000000}),N*2);
  const ord=[...Array(N).keys()].sort((a,b)=>Math.min(a,N-1-a)-Math.min(b,N-1-b)); ord.forEach((k,i)=>{ const x=-34+w*(k+.5); setI(deck,i,x,6.5,0,1); setI(lamps,i*2,x,6.95,2.6,1); setI(lamps,i*2+1,x,6.95,-2.6,1); }); deck.count=0; lamps.count=0; scene.add(deck); scene.add(lamps);
  const CB=[]; for(const s of [-1,1]) for(const z of [-2.4,2.4]) for(let k=1;k<=7;k++) for(const dir of [-1,1]){ const x=s*13+dir*k*2.9; if(Math.abs(x)>33) continue; CB.push([V3(s*13,21.6,z),V3(x,6.8,z),k]); }
  const cab=K.inst(new THREE.CylinderGeometry(1,1,1,5),K.glow(PAPER,.9),CB.length); scene.add(cab);
  const tops=towers.map(g=>{ const s=K.sprite(EMBER,0,10); s.position.set(g.position.x,23,0); scene.add(s); return s; });
  return {env,update(st){ const a=st.P[0], b=st.P[1], c=st.P[2]; towers.forEach(g=>{ g.scale.y=Math.max(.001,a); }); const n=Math.round(b*N); deck.count=n; lamps.count=n*2; lamps.material.color.copy(hdr(EMBER,4*c));
    CB.forEach((q,i)=>W2.seg(cab,i,q[0],q[1],.07,clamp01(c*8-q[2]))); cab.instanceMatrix.needsUpdate=true; cab.visible=c>.01; tops.forEach(s=>s.material.color.copy(hdr(EMBER,.9*c))); }}; }},o.over||{}),o);

/* tree: a tree grows from a rock in the sea, two levels of branches per beat, then its tips light. 3 beats, 3 labels (root, branches, new growth). */
WORLDS.tree=(o={})=>finish(Object.assign({shift:.16,bloom:1,drift:.25,far:6000,scrimS:true,
 cams:[{p:[-4,3.4,30],l:[0,7,0],f:40},{p:[-9,6,36],l:[0,10.5,0],f:40},{p:[9,9,40],l:[0,12.5,0],f:40},{p:[0,12,46],l:[0,12.5,0],f:40}],
 tags:[{b:[0,2],c:'l',at:()=>[4.5,4.6,0],h:W2.lab('One idea')},{b:[1,2],c:'r',at:()=>[-9,13.5,0],h:W2.lab('It branches')},{b:[2,2],c:'l',at:()=>[9.5,23,0],h:W2.lab('New growth')}],
 build({scene}){ const env=K.env(scene,'blue',{amp:.35,fog:.002,sun:[-.5,.1,-.86]}); W2.isles(scene,2); W2.rock(scene,0,0,8,2.6,4);
  const rr=RNG(o.seed||19), segs=[], tips=[]; const grow=(a,dir,len,r,lv)=>{ const b=a.clone().addScaledVector(dir,len); segs.push({a,b,r,lv}); if(lv>=5){ tips.push(b); return; }
    const n=lv<1?3:2; for(let k=0;k<n;k++){ const nd=dir.clone(), ang=(k/n)*6.283+rr()*2.2, sp=.55+rr()*.35; nd.x+=Math.cos(ang)*sp; nd.z+=Math.sin(ang)*sp*.8; nd.y+=.12-lv*.03; nd.normalize(); grow(b,nd,len*(.7+rr()*.1),r*.64,lv+1); } };
  grow(V3(0,2.4,0),V3(0,1,0),7,.62,0);
  const wood=K.inst(new THREE.CylinderGeometry(.72,1,1,7),K.std(0x6a5648,{roughness:.9}),segs.length); scene.add(wood);
  const LP=new Float32Array(tips.length*6*3); tips.forEach((t,i)=>{ for(let k=0;k<6;k++){ const j=(i*6+k)*3; LP[j]=t.x+(rr()-.5)*2.4; LP[j+1]=t.y+(rr()-.3)*2.2; LP[j+2]=t.z+(rr()-.5)*2.4; } });
  const leaves=K.points(LP,hdr(THEME.accent,2.6),1.1,0); scene.add(leaves); const glow=K.sprite(THEME.accent,0,40); glow.position.set(0,18,0); scene.add(glow);
  const pl=new THREE.PointLight(L(THEME.accent),0,60,1.6); pl.position.set(0,17,6); scene.add(pl); const key=new THREE.PointLight(L(0xcfdcff),2.2,90,1.3); key.position.set(-12,12,24); scene.add(key);
  return {env,update(st){ const G=st.P[0]*2+st.P[1]*2+st.P[2]*2; segs.forEach((s,i)=>W2.seg(wood,i,s.a,s.b,s.r,clamp01(G-s.lv))); wood.instanceMatrix.needsUpdate=true;
    leaves.material.opacity=st.P[2]*(.8+.2*Math.sin(st.T*1.7)); leaves.rotation.y=Math.sin(st.T*.4)*.01; glow.material.color.copy(hdr(THEME.accent,.16*st.P[2])); pl.intensity=1.6*st.P[2]; }}; }},o.over||{}),o);

/* orbit: a sun and its planets seen from above the plane. Beat 0 one planet, beat 1 three, beat 2 five, beat 3 a belt of thousands. 4 beats, 4 labels (three planets that the labels follow, then the belt). */
WORLDS.orbit=(o={})=>{ const R=[8,13,19,27,36], PP=R.map(()=>[0,0,0]);
return finish(Object.assign({shift:.14,bloom:1.1,drift:.3,far:4000,
 cams:[{p:[0,9,30],l:[0,0,0],f:40},{p:[0,12,36],l:[0,0,0],f:40},{p:[-8,24,58],l:[0,-1,0],f:40},{p:[10,34,84],l:[0,-2,0],f:40},{p:[0,54,104],l:[0,-4,0],f:40}],
 tags:[{b:[0,3],c:'l',at:()=>[PP[0][0]+1.6,PP[0][1]+1.4,PP[0][2]],h:W2.lab('First')},{b:[1,3],c:'l',at:()=>[PP[2][0]+2.2,PP[2][1]+2,PP[2][2]],h:W2.lab('Then a few')},{b:[2,3],at:()=>[PP[4][0],PP[4][1]+4.4,PP[4][2]],h:W2.lab('Then a system')},{b:[3,3],at:()=>[0,3,-31.5],h:W2.lab('Then thousands')}],
 build({scene}){ scene.add(K.stars(2200,1400,9)); const n1=K.sprite(EMBER,.1,900); n1.position.set(-500,-160,-900); scene.add(n1); const n2=K.sprite(ICE,.07,1000); n2.position.set(560,140,-1000); scene.add(n2); const n3=K.sprite(0x7a4cff,.05,800); n3.position.set(80,-380,-700); scene.add(n3);
  const sun=new THREE.Mesh(new THREE.SphereGeometry(3,40,28),K.glow(0xffc070,5)); scene.add(sun); const halo=K.sprite(0xffb060,.9,34); scene.add(halo); scene.add(new THREE.PointLight(L(0xffe2c0),2.4,0,0)); scene.add(new THREE.AmbientLight(L(0x223050),.5));
  const SZ=[.8,1.1,1.5,2.6,2], COL=[0x9a8f86,0xd9a066,0x4f86c6,0xd8b48a,0x7fb7c9], SH=[1,1,1,3,3], r=RNG(4);
  const pl=R.map((d,i)=>{ const g=new THREE.Group(), m=new THREE.Mesh(new THREE.SphereGeometry(SZ[i],32,22),K.std(COL[i],{roughness:.85})); g.add(m);
    if(i===3){ const rp=new Float32Array(900*3); for(let k=0;k<900;k++){ const a=r()*6.283, q=SZ[i]*(1.5+r()*.9); rp[k*3]=Math.cos(a)*q; rp[k*3+1]=(r()-.5)*.05; rp[k*3+2]=Math.sin(a)*q; } const rg=K.points(rp,hdr(0xffe0b0,1.2),.16,.8); rg.rotation.set(.4,0,.25); g.add(rg); }
    const ring=new THREE.Mesh(new THREE.TorusGeometry(d,.035,6,180),new THREE.MeshBasicMaterial({color:hdr(PAPER,.5),transparent:true,opacity:0,depthWrite:false})); ring.rotation.x=Math.PI/2; scene.add(ring); scene.add(g); return {g,ring,d,ph:r()*6.283,sp:Math.pow(8/d,1.5)*.5,show:SH[i]>1?(i<3?1:2):(i===0?0:1)}; });
  pl[1].show=1; pl[2].show=1; pl[3].show=2; pl[4].show=2;
  const NB=2600, bp=new Float32Array(NB*3), bs=new Float32Array(NB*3); for(let i=0;i<NB;i++){ bs[i*3]=r()*6.283; bs[i*3+1]=30.4+(r()-.5)*2.6+(r()-.5)*1.6; bs[i*3+2]=(r()-.5)*.9; } const belt=K.points(bp,hdr(0xffd0a0,1.4),.3,0); scene.add(belt);
  return {update(st){ pl.forEach((p,i)=>{ const on=p.show===0?1:clamp01(st.P[p.show]*1.6-(i%2)*.5), a=p.ph+st.T*p.sp*.22; p.g.position.set(Math.cos(a)*p.d,0,Math.sin(a)*p.d); p.g.scale.setScalar(Math.max(.001,on)); p.g.rotation.y=st.T*.3; p.ring.material.opacity=.5*on; PP[i][0]=p.g.position.x; PP[i][2]=p.g.position.z; });
    belt.material.opacity=st.P[3]*.85; for(let i=0;i<NB;i++){ const a=bs[i*3]+st.T*.035; bp[i*3]=Math.cos(a)*bs[i*3+1]; bp[i*3+1]=bs[i*3+2]; bp[i*3+2]=Math.sin(a)*bs[i*3+1]; } belt.geometry.attributes.position.needsUpdate=true; halo.scale.setScalar(34+Math.sin(st.T*1.3)*1.5); }}; }},o.over||{}),o); };

/* network: points of light over a night sea that link up. Beat 0 a handful, beat 1 half the web, beat 2 all of it with signals running along the links. 3 beats, 3 labels (first node, a hub, the far edge). */
WORLDS.network=(o={})=>{ const HUB=[[0,0,0],[0,0,0],[0,0,0]];
return finish(Object.assign({shift:.15,bloom:1.1,drift:.3,far:6000,scrimS:true,
 cams:[{p:[-3,5,30],l:[0,11,0],f:40},{p:[-12,8,46],l:[0,12,0],f:40},{p:[10,10,56],l:[0,12,0],f:40},{p:[0,15,70],l:[0,12,0],f:40}],
 tags:[{b:[0,2],c:'l',at:()=>[HUB[0][0]+1.4,HUB[0][1]+1.2,HUB[0][2]],h:W2.lab('One')},{b:[1,2],c:'l',at:()=>[HUB[1][0]+1.4,HUB[1][1]+1.2,HUB[1][2]],h:W2.lab('Connected')},{b:[2,2],c:'l',at:()=>[HUB[2][0]+1.4,HUB[2][1]+1.2,HUB[2][2]],h:W2.lab('Everywhere')}],
 build({scene}){ const env=K.env(scene,'night',{amp:.3,fog:.0012,sun:[-.42,.3,-.86],sunI:.6,sunC:0xc8d6ff,sunR:.028}); W2.isles(scene,5);
  const r=RNG(o.seed||31), N=90, P=[[0,11,2]]; for(let i=1;i<N;i++) P.push([(r()-.5)*62,3+r()*21,-18+r()*30]);
  P.sort((a,b)=>Math.hypot(a[0],a[1]-11,a[2]-2)-Math.hypot(b[0],b[1]-11,b[2]-2));
  const E=[]; for(let i=1;i<N;i++){ const near=[...Array(i).keys()].sort((a,b)=>Math.hypot(P[a][0]-P[i][0],P[a][1]-P[i][1],P[a][2]-P[i][2])-Math.hypot(P[b][0]-P[i][0],P[b][1]-P[i][1],P[b][2]-P[i][2])); for(const j of near.slice(0,i<3?1:2)) E.push([j,i]); }
  const np=new Float32Array(N*3); P.forEach((p,i)=>np.set(p,i*3)); const nodes=K.points(np,hdr(PAPER,2.2),1.5,1); scene.add(nodes); const cores=K.points(np.slice(),hdr(ICE,3),.6,1); scene.add(cores);
  const lp=new Float32Array(E.length*6); E.forEach((e,i)=>{ lp.set(P[e[0]],i*6); lp.set(P[e[1]],i*6+3); }); const lg=new THREE.BufferGeometry(); lg.setAttribute('position',new THREE.BufferAttribute(lp,3));
  const lines=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:hdr(ICE,1.1),transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false})); lines.frustumCulled=false; scene.add(lines);
  const M=140, sp=new Float32Array(M*3), ss=new Float32Array(M*2); for(let i=0;i<M;i++){ ss[i*2]=r(); ss[i*2+1]=r(); } const sig=K.points(sp,hdr(EMBER,4),.8,0); scene.add(sig);
  [0,Math.floor(N*.38),N-1].forEach((k,i)=>{ HUB[i][0]=P[k][0]; HUB[i][1]=P[k][1]; HUB[i][2]=P[k][2]; });
  return {env,update(st){ const G=.07+st.P[0]*.1+st.P[1]*.38+st.P[2]*.45, n=Math.max(1,Math.round(G*N)); nodes.geometry.setDrawRange(0,n); cores.geometry.setDrawRange(0,n); let ne=0; while(ne<E.length&&E[ne][1]<n) ne++; lg.setDrawRange(0,ne*2);
    sig.material.opacity=clamp01(st.P[1]*.5+st.P[2]); for(let i=0;i<M;i++){ const e=E[Math.min(E.length-1,Math.floor(ss[i*2]*Math.max(1,ne)))], k=(ss[i*2+1]+st.T*(.25+ss[i*2]*.3))%1, a=P[e[0]], b=P[e[1]]; sp[i*3]=lerp(a[0],b[0],k); sp[i*3+1]=lerp(a[1],b[1],k); sp[i*3+2]=lerp(a[2],b[2],k); } sig.geometry.attributes.position.needsUpdate=true; sig.geometry.setDrawRange(0,ne?M:0); }}; }},o.over||{}),o); };

/* balance: a tall scale on a rock. Beat 0 loads the left pan and it drops, beat 1 a glowing weight lands on the right and outweighs it, beat 2 the beam settles level. 3 beats, 3 labels (left pan, right pan, the beam). */
WORLDS.balance=(o={})=>{ const PN=[[0,0,0],[0,0,0]];
return finish(Object.assign({shift:.15,bloom:1,drift:.2,far:6000,scrimS:true,
 cams:[{p:[-4,7,42],l:[0,11,0],f:40},{p:[-9,8,38],l:[-2,10.5,0],f:40},{p:[9,9,38],l:[2,10.5,0],f:40},{p:[0,10,46],l:[0,11,0],f:40}],
 tags:[{b:[0,2],at:()=>[PN[0][0],PN[0][1]-2,PN[0][2]+3],h:W2.lab('What it costs')},{b:[1,2],at:()=>[PN[1][0],PN[1][1]-2,PN[1][2]+3],h:W2.lab('What it is worth')},{b:[2,2],at:()=>[0,20.5,0],h:W2.lab('In balance')}],
 build({scene}){ const env=K.env(scene,'dusk',{amp:.5,sun:[.55,.09,-.83]}); W2.isles(scene,7); W2.rock(scene,0,0,8,2.2,6);
  const brass=K.std(0x8a6a3a,{roughness:.35,metalness:.8}), dark=K.std(0x1c1a22,{roughness:.4,metalness:.6});
  const base=new THREE.Mesh(new THREE.CylinderGeometry(2.6,3.4,1,16),dark); base.position.y=2.7; scene.add(base); const post=new THREE.Mesh(new THREE.CylinderGeometry(.42,.6,14.4,12),brass); post.position.y=10.2; scene.add(post);
  const hub=new THREE.Mesh(new THREE.SphereGeometry(.9,20,14),brass); hub.position.y=17.4; scene.add(hub);
  const beam=new THREE.Group(); beam.position.set(0,17.4,0); const bar=new THREE.Mesh(new THREE.BoxGeometry(23,.5,.7),brass); beam.add(bar); const needle=new THREE.Mesh(new THREE.ConeGeometry(.22,3,8),K.glow(EMBER,3)); needle.position.y=1.9; beam.add(needle); scene.add(beam);
  const pans=[-1,1].map(s=>{ const g=new THREE.Group(), dish=new THREE.Mesh(new THREE.CylinderGeometry(3.3,2.5,.45,28),brass); dish.position.y=-7; g.add(dish);
    const ch=K.inst(new THREE.CylinderGeometry(1,1,1,5),dark,3); for(let k=0;k<3;k++){ const a=k/3*6.283+.5; W2.seg(ch,k,V3(0,0,0),V3(Math.cos(a)*3,-6.8,Math.sin(a)*3),.05,1); } g.add(ch); scene.add(g); return g; });
  const r=RNG(13), crates=[0,1,2,3].map(i=>{ const m=new THREE.Mesh(new THREE.BoxGeometry(1.5,1.5,1.5),K.std(0x3a3640,{roughness:.8})); m.position.set(i<3?(i-1)*1.65:0,i<3?-6:-4.5,(r()-.5)*.6); m.rotation.y=r(); pans[0].add(m); return m; });
  const orb=new THREE.Mesh(new THREE.SphereGeometry(1.5,28,20),K.glow(EMBER,3.2)); orb.position.y=-5.3; pans[1].add(orb); const og=K.sprite(EMBER,0,13); og.position.y=-5.3; pans[1].add(og); const ol=new THREE.PointLight(L(EMBER),0,40,1.6); ol.position.y=-4; pans[1].add(ol);
  return {env,update(st){ const a=st.P[0], b=st.P[1], c=st.P[2], ang=.2*a-.42*b+.22*c+Math.sin(st.T*.9)*.008*(1+c); beam.rotation.z=ang;
    pans.forEach((g,i)=>{ const s=i?1:-1; g.position.set(Math.cos(ang)*11*s,17.4+Math.sin(ang)*11*s,0); PN[i][0]=g.position.x; PN[i][1]=g.position.y-7; });
    crates.forEach((m,i)=>m.scale.setScalar(Math.max(.001,clamp01(a*4-i*.8)))); const k=clamp01(b*1.5); orb.scale.setScalar(Math.max(.001,k)); og.material.color.copy(hdr(EMBER,.5*k)); ol.intensity=1.4*k; }}; }},o.over||{}),o); };

/* mountain: a peak in the sea with a trail of lights that climbs it, one stretch per beat, as the night turns to morning. 3 beats, 4 labels (start, two camps, summit). */
WORLDS.mountain=(o={})=>{ const MR=27, MH=31, at=t=>{ const y=.8+t*(MH-1.4), rad=MR*(1-y/MH)*1.03+.5, a=-1.25+t*5.6; return [Math.sin(a)*rad,y,Math.cos(a)*rad]; }, camp=[0,.36,.7,1];
return finish(Object.assign({shift:.15,bloom:1,drift:.25,far:6000,scrimS:true,
 cams:[{p:[-12,4,80],l:[0,11,0],f:40},{p:[-24,10,72],l:[0,13,0],f:40},{p:[18,17,68],l:[0,17,0],f:40},{p:[0,25,86],l:[0,18,0],f:40}],
 tags:camp.map((t,i)=>({b:[Math.max(0,i-1),2],c:i===3?'':'l',at:()=>{ const p=at(t); return i===3?[0,MH+3.4,0]:[p[0]+2,p[1]+1.4,p[2]+1]; },h:W2.lab(['Start','First camp','Second camp','Summit'][i])})),
 build({scene}){ const env=K.env(scene,'predawn',{amp:.55,fog:.0011}); W2.isles(scene,9);
  const geo=new THREE.ConeGeometry(MR,MH,14,9), p=geo.attributes.position; for(let i=0;i<p.count;i++){ const x=p.getX(i), y=p.getY(i), z=p.getZ(i), a=Math.atan2(z,x), k=1+(jnoise(Math.cos(a)*2.2+y*.21+5,Math.sin(a)*2.2+y*.13+9)-.5)*.5*(y<MH/2-.2?1:0); p.setX(i,x*k); p.setZ(i,z*k); if(y<MH/2-.2&&y>-MH/2+.2) p.setY(i,y+(jnoise(x*.3+3,z*.3+7)-.5)*1.6); }
  geo.computeVertexNormals(); const mt=new THREE.Mesh(geo,K.std(0x57525f,{roughness:1,flatShading:true})); mt.position.y=MH/2-.6; scene.add(mt); const fillL=new THREE.DirectionalLight(L(0x9fb0e0),.55); fillL.position.set(-30,40,60); scene.add(fillL);
  const snow=new THREE.Mesh(new THREE.ConeGeometry(MR*.265,MH*.25,14,2),K.std(0xe9e6ef,{roughness:.9,flatShading:true})); snow.position.y=MH-MH*.125-.45; scene.add(snow);
  const M=64, bp=new Float32Array(M*3), lp=new Float32Array(M*3); for(let i=0;i<M;i++){ const q=at(i/(M-1)); bp.set(q,i*3); lp.set([q[0],q[1]+.25,q[2]],i*3); }
  const beac=K.points(bp,hdr(EMBER,3),1.3,1); scene.add(beac); const lg=new THREE.BufferGeometry(); lg.setAttribute('position',new THREE.BufferAttribute(lp,3)); const trail=new THREE.Line(lg,new THREE.LineBasicMaterial({color:hdr(EMBER,1.6)})); trail.frustumCulled=false; scene.add(trail);
  const fires=camp.map(t=>{ const s=K.sprite(0xffc080,0,7); s.position.set(...at(t)); s.position.y+=.6; scene.add(s); return s; }); const flare=K.sprite(0xfff0d0,0,26); flare.position.set(0,MH+.6,0); scene.add(flare);
  return {env,update(st){ const G=.02+st.P[0]*.34+st.P[1]*.34+st.P[2]*.30, n=Math.max(1,Math.round(G*M)); beac.geometry.setDrawRange(0,n); lg.setDrawRange(0,n);
    fires.forEach((s,i)=>s.material.color.copy(hdr(0xffc080,.9*clamp01((G-camp[i])*12+1)*(.85+.15*Math.sin(st.T*6+i))))); flare.material.color.copy(hdr(0xfff0d0,1.3*clamp01(st.P[2]*2-1))); env.blend('dawn',clamp01(st.P[1]*.25+st.P[2]*.75),[.35,.12,-.93]); }}; }},o.over||{}),o); };

/* lanterns: paper lanterns rising off a calm night sea. One, then dozens, then nearly a thousand. 3 beats, 3 labels (one caption per beat, shown in turn). */
WORLDS.lanterns=(o={})=>finish(Object.assign({shift:.12,bloom:1,drift:.2,far:6000,scrimS:true,
 cams:[{p:[2.4,2.2,21],l:[0,3.4,10],f:38},{p:[4,2.6,26],l:[0,5,6],f:38},{p:[0,5,40],l:[0,13,-20],f:40},{p:[0,8,54],l:[0,22,-40],f:42}],
 tags:['One','Dozens','Hundreds'].map((s,i)=>({b:[i,i],at:()=>[0,.5,15],h:W2.lab(s)})),
 build({scene}){ const env=K.env(scene,'night',{amp:.25,fog:.0012,sun:[.45,.34,-.82],sunI:.5,sunC:0xc8d6ff,sunR:.026}); W2.isles(scene,11);
  const r=RNG(o.seed||47), N=900, S=[]; for(let i=0;i<N;i++) S.push(i?[(r()-.5)*150,r(),-150+r()*172,.5+r(),r()*6.283,.7+r()*.7]:[0,0,10,1,0,1.25]); S.sort((a,b)=>Math.hypot(a[0],a[2]-10)-Math.hypot(b[0],b[2]-10));
  const body=K.inst(new THREE.CylinderGeometry(.42,.3,.9,8),new THREE.MeshBasicMaterial({color:0xffffff}),N), top=K.inst(new THREE.CylinderGeometry(.44,.44,.07,8),K.std(0x2a1c14,{roughness:1}),N);
  S.forEach((s,i)=>{ _c.copy(hdr(r()<.82?0xffa040:0xffd9a0,1.5+r()*1.6)); body.setColorAt(i,_c); }); body.count=top.count=1; scene.add(body); scene.add(top);
  const gp=new Float32Array(N*3), glows=K.points(gp,hdr(0xff9a40,.9),3.4,.5); scene.add(glows); const near=new THREE.PointLight(L(0xffa860),1.1,30,1.6); scene.add(near);
  const counts=[1,48,N]; let cur=1;
  return {env,update(st){ let n=1; for(let i=1;i<3;i++) n=Math.exp(lerp(Math.log(n),Math.log(counts[i]),st.P[i])); n=Math.round(n); cur=n; body.count=top.count=n; glows.geometry.setDrawRange(0,n);
    for(let i=0;i<n;i++){ const s=S[i], k=i?(s[1]+st.T*.011*s[3])%1:0, y=i?1.2+k*46:3.3+Math.sin(st.T*.7)*.25, x=s[0]+Math.sin(st.T*.3+s[4])*1.2, z=s[2]+Math.cos(st.T*.23+s[4])*1.2, sc=s[5]; setI(body,i,x,y,z,sc,sc,sc,0,s[4],Math.sin(st.T*.5+s[4])*.06); setI(top,i,x,y+.5*sc,z,sc); gp[i*3]=x; gp[i*3+1]=y; gp[i*3+2]=z; if(!i) near.position.set(x,y,z); }
    body.instanceMatrix.needsUpdate=true; top.instanceMatrix.needsUpdate=true; glows.geometry.attributes.position.needsUpdate=true; }}; }},o.over||{}),o);

/* dominoes: a curving line of dominoes on a causeway. A third of them fall on each beat, and the last one lights a beacon. 3 beats, 3 labels (first push, chain reaction, outcome). */
WORLDS.dominoes=(o={})=>{ const N=46, cv=u=>[-27+54*u,Math.sin(u*6.283)*7.5], pt=i=>cv(i/(N-1));
return finish(Object.assign({shift:.1,bloom:1,drift:.2,far:6000,scrimS:true,
 cams:[{p:[-34,3,13],l:[-22,1.8,1],f:40},{p:[-17,5.5,24],l:[-8,1.5,3],f:40},{p:[9,6.5,25],l:[9,1.5,-3],f:40},{p:[9,19,58],l:[6,2,0],f:40}],
 tags:[{b:[0,2],at:()=>[cv(0)[0]+2,-1.6,cv(0)[1]+6],h:W2.lab('One push')},{b:[1,2],at:()=>[cv(.5)[0],-1.6,cv(.5)[1]+6],h:W2.lab('A chain reaction')},{b:[2,2],at:()=>[cv(1)[0]+4,10.5,cv(1)[1]],h:W2.lab('The outcome')}],
 build({scene}){ const env=K.env(scene,'blue',{amp:.2,fog:.003}); W2.isles(scene,13);
  const slab=K.inst(new THREE.BoxGeometry(1.5,.7,4.2),K.std(0x2a2830,{roughness:.9,flatShading:true}),N+8), hd=[];
  for(let i=-4;i<N+4;i++){ const u=i/(N-1), a=cv(u), b=cv(u+.004), ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]); setI(slab,i+4,a[0],.12,a[1],1,1,1,0,ry,0); if(i>=0&&i<N) hd.push(ry); } scene.add(slab);
  const body=K.inst(new THREE.BoxGeometry(.3,2.6,1.5).translate(0,1.3,0),K.std(0xd8d2c8,{roughness:.5}),N), face=K.inst(new THREE.BoxGeometry(.05,2.2,1.1).translate(-.18,1.3,0),new THREE.MeshBasicMaterial({color:0xffffff}),N); scene.add(body); scene.add(face);
  const e=cv(1), eh=hd[N-1], bx=e[0]+Math.cos(eh)*3.2, bz=e[1]-Math.sin(eh)*3.2; W2.rock(scene,bx,bz,2.2,.5,3);
  const pil=new THREE.Mesh(new THREE.CylinderGeometry(.5,.7,8,10),K.std(0x1c1a22,{roughness:.4,metalness:.6})); pil.position.set(bx,4.4,bz); scene.add(pil); const lampM=K.glow(EMBER,0); const lamp=new THREE.Mesh(new THREE.SphereGeometry(.95,20,14),lampM); lamp.position.set(bx,8.9,bz); scene.add(lamp);
  const fl=K.sprite(EMBER,0,18); fl.position.copy(lamp.position); scene.add(fl); const pl=new THREE.PointLight(L(EMBER),0,50,1.6); pl.position.copy(lamp.position); scene.add(pl); const fill=new THREE.PointLight(L(0xbfd0ff),.8,80,1.4); fill.position.set(0,12,24); scene.add(fill);
  return {env,update(st){ const F=(st.P[0]+st.P[1]+st.P[2])/3*(N+4)-.6; for(let i=0;i<N;i++){ const k=clamp01((F-i)/3.2), an=1.27*k*k*(3-2*k), q=pt(i); setI(body,i,q[0],.47,q[1],1,1,1,0,hd[i],-an); setI(face,i,q[0],.47,q[1],1,1,1,0,hd[i],-an); _c.copy(hdr(EMBER,.05+3.4*k)); face.setColorAt(i,_c); }
    body.instanceMatrix.needsUpdate=true; face.instanceMatrix.needsUpdate=true; face.instanceColor.needsUpdate=true; const z=clamp01(st.P[2]*5-4); lampM.color.copy(hdr(EMBER,.15+5*z)); fl.material.color.copy(hdr(EMBER,.9*z)); pl.intensity=2*z; }}; }},o.over||{}),o); };

/* gates: a pier that forks to three glowing doorways. Beat 0 lights the way, beat 1 opens the doors one by one, beat 2 picks one (option pick: 0, 1 or 2; default 2) and the camera goes to it. 3 beats, 3 labels (one over each door). */
WORLDS.gates=(o={})=>{ const D=[[-15,-14],[0,-21],[15,-14]], pick=o.pick===undefined?2:o.pick, pk=D[pick];
return finish(Object.assign({shift:0,bloom:1,drift:.2,far:6000,scrimS:true,
 cams:[{p:[0,3,50],l:[0,3.4,0],f:40},{p:[0,4.2,38],l:[0,4,-10],f:40},{p:[0,7.5,34],l:[0,4,-14],f:42},{p:[pk[0]*.45,4.6,pk[1]+26],l:[pk[0],4.6,pk[1]],f:40}],
 tags:D.map((d,i)=>({b:[1,i===pick?2:1],d:i*250,at:()=>[d[0],10.6,d[1]],h:W2.lab(['Option A','Option B','Option C'][i])})),
 build({scene}){ const env=K.env(scene,'blue',{amp:.25,fog:.003,sun:[-.6,.08,-.8]}); W2.isles(scene,15);
  const wood=K.std(0x3a302a,{roughness:.9}), stone=K.std(0x2a2830,{roughness:1,flatShading:true}), COL=[THEME.accent2,THEME.paper,THEME.accent];
  const paths=[[V3(0,.5,46),V3(0,.5,6)],...D.map(d=>[V3(0,.5,6),V3(d[0],.5,d[1]+1)])], pm=K.inst(new THREE.BoxGeometry(1,1,1),wood,4); paths.forEach((q,i)=>W2.seg(pm,i,q[0],q[1],3.2,1,.5)); scene.add(pm);
  const posts=[]; paths.forEach(q=>{ const n=Math.round(q[0].distanceTo(q[1])/4); for(let k=0;k<=n;k++){ const c=q[0].clone().lerp(q[1],k/n); posts.push(c); } }); const pile=K.inst(new THREE.CylinderGeometry(.28,.28,3,6),wood,posts.length*2), LP=new Float32Array(posts.length*3);
  posts.forEach((c,i)=>{ setI(pile,i*2,c.x-1.5,-.6,c.z,1); setI(pile,i*2+1,c.x+1.5,-.6,c.z,1); LP.set([c.x,1.15,c.z],i*3); }); scene.add(pile); const lamps=K.points(LP,hdr(0xffd9a0,2.4),1.1,1); scene.add(lamps);
  const doors=D.map((d,i)=>{ const g=new THREE.Group(); g.position.set(d[0],0,d[1]); g.rotation.y=Math.atan2(-d[0],6-d[1]);
    const pad=new THREE.Mesh(new THREE.CylinderGeometry(4.2,4.9,1.6,9),stone); pad.position.y=-.1; g.add(pad); for(const s of [-1,1]){ const p=new THREE.Mesh(new THREE.BoxGeometry(.8,8,.9),stone); p.position.set(s*2.3,4.6,0); g.add(p); } const lt=new THREE.Mesh(new THREE.BoxGeometry(6.2,.9,1.1),stone); lt.position.y=9; g.add(lt);
    const mat=new THREE.MeshBasicMaterial({color:0x000000,side:THREE.DoubleSide}), pane=new THREE.Mesh(new THREE.PlaneGeometry(3.8,7.9),mat); pane.position.y=4.6; g.add(pane); const sp=K.sprite(COL[i],0,20); sp.position.y=4.6; g.add(sp); const pl=new THREE.PointLight(L(COL[i]),0,34,1.6); pl.position.set(0,4.6,2.5); g.add(pl); scene.add(g); return {mat,sp,pl,c:COL[i]}; });
  return {env,update(st){ lamps.geometry.setDrawRange(0,Math.round(st.P[0]*posts.length)); doors.forEach((d,i)=>{ const on=clamp01(st.P[1]*3-i*.9), k=on*(i===pick?1+st.P[2]*1.4:1-st.P[2]*.8)*(.92+.08*Math.sin(st.T*2+i)); d.mat.color.copy(hdr(d.c,2.6*k)); d.sp.material.color.copy(hdr(d.c,.3*k)); d.pl.intensity=1.5*k; }); }}; }},o.over||{}),o); };

/* clock: a great ring standing in the sea. Its rim lights clockwise a third at a time while the hand sweeps round; at twelve the whole ring flares. 3 beats, 3 labels (at four, eight and twelve o'clock). */
WORLDS.clock=(o={})=>{ const CR=11.5, CY=15.6, at=(h,k)=>[Math.sin(h/12*6.283)*CR*k,CY+Math.cos(h/12*6.283)*CR*k,0];
return finish(Object.assign({shift:.17,bloom:1,drift:.25,far:6000,scrimS:true,
 cams:[{p:[-7,6,50],l:[0,14,0],f:40},{p:[9,8,46],l:[0,14.5,0],f:40},{p:[-9,10,48],l:[0,14.5,0],f:40},{p:[0,12,58],l:[0,15,0],f:40}],
 tags:[{b:[0,2],c:'l',at:()=>at(4,1.2),h:W2.lab('A third gone')},{b:[1,2],c:'r',at:()=>at(8,1.2),h:W2.lab('Two thirds')},{b:[2,2],at:()=>at(0,1.24),h:W2.lab('Time')}],
 build({scene}){ const env=K.env(scene,'predawn',{amp:.5,fog:.0012,sun:[-.3,.02,-.95]}); W2.isles(scene,17); W2.rock(scene,0,0,7,2.4,9);
  const metal=K.std(0x1c1a22,{roughness:.35,metalness:.7}); const ring=new THREE.Mesh(new THREE.TorusGeometry(CR,.55,12,120),metal); ring.position.y=CY; scene.add(ring);
  for(const s of [-1,1]){ const leg=new THREE.Mesh(new THREE.BoxGeometry(.9,4.4,.9),metal); leg.position.set(s*3.2,3.6,0); leg.rotation.z=-s*.28; scene.add(leg); }
  const tk=K.inst(new THREE.BoxGeometry(.16,1,.2),K.glow(PAPER,1.2),60); for(let i=0;i<60;i++){ const a=i/60*6.283, big=i%5===0, rr=CR-(big?1.5:1.05); setI(tk,i,Math.sin(a)*rr,CY+Math.cos(a)*rr,.3,1,big?1.5:.6,1,0,0,-a); } scene.add(tk);
  const M=150, arc=K.inst(new THREE.BoxGeometry(.62,.36,.2),new THREE.MeshBasicMaterial({color:0xffffff}),M); for(let i=0;i<M;i++){ const a=(i+.5)/M*6.283; setI(arc,i,Math.sin(a)*CR,CY+Math.cos(a)*CR,.62,1,1,1,0,0,-a); arc.setColorAt(i,_c.setRGB(0,0,0)); } scene.add(arc);
  const hand=new THREE.Group(); hand.position.set(0,CY,.4); const hb=new THREE.Mesh(new THREE.BoxGeometry(.3,CR-2.2,.2).translate(0,(CR-2.2)/2,0),K.glow(PAPER,2.4)); hand.add(hb); scene.add(hand); const hub=new THREE.Mesh(new THREE.SphereGeometry(.7,18,12),K.glow(EMBER,3)); hub.position.set(0,CY,.4); scene.add(hub);
  const tip=K.sprite(EMBER,.8,7); scene.add(tip); const flare=K.sprite(EMBER,0,70); flare.position.set(0,CY,0); scene.add(flare); const pl=new THREE.PointLight(L(EMBER),0,70,1.5); pl.position.set(0,CY,8); scene.add(pl);
  return {env,update(st){ const G=(st.P[0]+st.P[1]+st.P[2])/3, A=G*6.283, n=G*M, z=clamp01(st.P[2]*4-3); hand.rotation.z=-A; tip.position.set(Math.sin(A)*CR,CY+Math.cos(A)*CR,.8);
    for(let i=0;i<M;i++){ const k=clamp01(n-i); arc.setColorAt(i,_c.copy(hdr(EMBER,k*(2.6+2.4*z)))); } arc.instanceColor.needsUpdate=true; flare.material.color.copy(hdr(EMBER,.28*z)); pl.intensity=.5+2*z; }}; }},o.over||{}),o); };

/* rocket: a rocket on a pad on a rock. Beat 0 floods the pad with light and steam, beat 1 it lifts off, beat 2 it climbs out of sight on a column of fire. 3 beats, 2 labels (the pad, then one that follows the rocket). */
WORLDS.rocket=(o={})=>{ const RK=[0];
return finish(Object.assign({shift:.16,bloom:1,drift:.2,far:9000,scrimS:true,
 cams:[{p:[-9,3,42],l:[0,9,0],f:40},{p:[-13,3.4,38],l:[0,10,0],f:40},{p:[-24,4,62],l:[0,52,0],f:44},{p:[-30,5,84],l:[0,112,0],f:46}],
 tags:[{b:[0,0],c:'l',at:()=>[7,4.4,0],h:W2.lab('Ready')},{b:[1,2],c:'l',at:()=>[5,RK[0]+11,0],h:W2.lab('Launch')}],
 build({scene}){ const env=K.env(scene,'dusk',{amp:.5,sun:[-.62,.07,-.78]}); W2.isles(scene,19); W2.rock(scene,0,0,11,2.6,5);
  const steel=K.std(0x1c1a22,{roughness:.5,metalness:.5}), white=K.std(0xe8e4dc,{roughness:.45,metalness:.1});
  const tw=K.inst(new THREE.BoxGeometry(1,1,1),steel,22); let ti=0; for(const x of [-5.2,-3.4]) for(const z of [-.9,.9]) setI(tw,ti++,x,10.6,z,.24,16,.24); for(let k=0;k<9;k++){ setI(tw,ti++,-4.3,3.6+k*1.9,.9,2,.16,.16); setI(tw,ti++,-4.3,3.6+k*1.9,-.9,2,.16,.16); } scene.add(tw);
  const arm=new THREE.Mesh(new THREE.BoxGeometry(3,.3,.5),steel); arm.position.set(-2.2,12,0); scene.add(arm); const pad=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.8,.7,16),steel); pad.position.y=2.9; scene.add(pad);
  const rk=new THREE.Group(); const body=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.05,10,20),white); body.position.y=5; rk.add(body); const nose=new THREE.Mesh(new THREE.ConeGeometry(1.05,3.2,20),white); nose.position.y=11.6; rk.add(nose);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(1.08,1.08,1.1,20),K.std(THEME.accent,{roughness:.5})); band.position.y=8.4; rk.add(band); const noz=new THREE.Mesh(new THREE.CylinderGeometry(.6,.95,1,14),steel); noz.position.y=-.4; rk.add(noz);
  for(let k=0;k<3;k++){ const f=new THREE.Mesh(new THREE.BoxGeometry(.12,2.6,1.7),K.std(THEME.accent,{roughness:.5})); const a=k/3*6.283+.5; f.position.set(Math.cos(a)*1.5,1.3,Math.sin(a)*1.5); f.rotation.y=-a+Math.PI/2; rk.add(f); }
  const flame=K.sprite(0xffb050,0,10); flame.position.y=-2.4; rk.add(flame); const core=K.sprite(0xfff4e0,0,4); core.position.y=-1.6; rk.add(core); const fl=new THREE.PointLight(L(0xffa050),0,120,1.4); fl.position.y=-3; rk.add(fl); scene.add(rk);
  const r=RNG(23), N=700, tp=new Float32Array(N*3), ts=new Float32Array(N*3); for(let i=0;i<N*3;i++) ts[i]=r(); const trail=K.points(tp,hdr(0xffc890,1.1),3.2,0); scene.add(trail);
  const SN=260, sp=new Float32Array(SN*3), sd=new Float32Array(SN*3); for(let i=0;i<SN*3;i++) sd[i]=r(); const steam=K.points(sp,hdr(0xd8dcec,.5),4.2,0); scene.add(steam);
  const fls=[-1,1].map(s=>{ const q=K.sprite(0xdfe8ff,0,6); q.position.set(s*8,3.6,5); scene.add(q); return q; }); const key=new THREE.PointLight(L(0xdfe8ff),0,60,1.4); key.position.set(4,9,16); scene.add(key);
  return {env,update(st){ const a=st.P[0], b=st.P[1], c=st.P[2], Y=58*b*b+70*c, th=clamp01(b*6); rk.position.y=3.2+Y+Math.sin(st.T*40)*.03*th; RK[0]=rk.position.y; arm.scale.x=Math.max(.01,1-clamp01(b*8)); arm.position.x=-3.7+1.5*arm.scale.x;
    const fk=th*(.85+.15*Math.sin(st.T*31)); flame.material.color.copy(hdr(0xffb050,1.6*fk)); flame.scale.set(9+c*8,(16+c*20)*(.9+.1*Math.sin(st.T*23)),1); flame.position.y=-3-flame.scale.y*.32; core.material.color.copy(hdr(0xfff4e0,4*fk)); fl.intensity=4*fk;
    fls.forEach(q=>q.material.color.copy(hdr(0xdfe8ff,1.2*a))); key.intensity=1.6*a;
    steam.material.opacity=.22*a*(1-c*.6)+.25*th*(1-c); for(let i=0;i<SN;i++){ const k=(sd[i*3]+st.T*.07*(1+th*3))%1, an=sd[i*3+1]*6.283, d=2+k*(9+th*26); sp[i*3]=Math.cos(an)*d; sp[i*3+1]=3+k*(2.5+th*5)*sd[i*3+2]*2; sp[i*3+2]=Math.sin(an)*d*.8; } steam.geometry.attributes.position.needsUpdate=true;
    trail.material.opacity=.5*clamp01(Y/14); for(let i=0;i<N;i++){ const u=ts[i*3], y=3+u*Y, back=(1-u)*Y, w=.6+Math.min(9,back*.07); tp[i*3]=(ts[i*3+1]-.5)*w+Math.sin(u*9+st.T*.3)*back*.012; tp[i*3+1]=y; tp[i*3+2]=(ts[i*3+2]-.5)*w; } trail.geometry.attributes.position.needsUpdate=true; }}; }},o.over||{}),o); };

/* pyramid: a stepped pyramid built on a rock, one tier per beat dropping in from above, finished with a glowing capstone. 4 beats, 4 labels (one beside each tier, bottom to top). */
WORLDS.pyramid=(o={})=>{ const B=4.1, T=[5,4,3,2], top=T.length*B+2.4;
return finish(Object.assign({shift:.17,bloom:1,drift:.25,far:6000,scrimS:true,
 cams:[{p:[-12,5,58],l:[0,7,0],f:40},{p:[-19,8,54],l:[0,8,0],f:40},{p:[14,11,52],l:[0,10,0],f:40},{p:[-8,14,50],l:[0,12,0],f:40},{p:[0,16,64],l:[0,11.5,0],f:40}],
 tags:T.map((n,k)=>({b:[k,3],c:'r',at:()=>[-n*B/2-1.6,2.4+k*B+B*.55,n*B/2],h:W2.lab(['Foundation','Structure','Skill','Purpose'][k])})),
 build({scene}){ const env=K.env(scene,'dusk',{amp:.55,sun:[.6,.1,-.79]}); W2.isles(scene,21); W2.rock(scene,0,0,17,2.4,7);
  const r=RNG(29), blk=[]; T.forEach((n,k)=>{ for(let x=0;x<n;x++) for(let z=0;z<n;z++) blk.push({k,x:(x-(n-1)/2)*B,z:(z-(n-1)/2)*B,y:2.4+k*B+B/2,d:r()}); });
  const mesh=K.inst(new THREE.BoxGeometry(B*.96,B*.96,B*.96),K.std(0xb7a68c,{roughness:.85}),blk.length); blk.forEach((b,i)=>mesh.setColorAt(i,_c.copy(L(0xffffff)).multiplyScalar(.78+b.d*.3))); scene.add(mesh);
  const capM=K.glow(EMBER,0), cap=new THREE.Mesh(new THREE.ConeGeometry(B*1.35,B*1.5,4),capM); cap.rotation.y=Math.PI/4; cap.position.y=top+B*.75; scene.add(cap);
  const fl=K.sprite(EMBER,0,34); fl.position.y=top+B; scene.add(fl); const pl=new THREE.PointLight(L(EMBER),0,90,1.5); pl.position.set(0,top+B+2,6); scene.add(pl);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.4,2.6,240,20,1,true),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})); beam.position.y=top+B*1.5+120; scene.add(beam);
  return {env,update(st){ blk.forEach((b,i)=>{ const k=clamp01(st.P[b.k]*1.7-b.d*.7), e=1-Math.pow(1-k,3); setI(mesh,i,b.x,b.y+(1-e)*34,b.z,k>0?1:.0001); }); mesh.instanceMatrix.needsUpdate=true;
    const z=clamp01(st.P[3]*2.2-1.1); cap.visible=st.P[3]>.3; cap.position.y=top+B*.75+(1-clamp01(st.P[3]*2-.6))*30; capM.color.copy(hdr(EMBER,.6+3.6*z)); fl.material.color.copy(hdr(EMBER,.6*z)); pl.intensity=2.2*z; beam.material.color.copy(hdr(EMBER,.03*z*(.85+.15*Math.sin(st.T*1.4)))); }}; }},o.over||{}),o); };
