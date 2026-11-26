/* ---------- world library, part three ----------
   Twelve more worlds, built on the nine newer skies. Same shape and options as the others (labels, tags, over); uses the W2 helpers.
   windfarm · balloons · maze · northern · tempest · crystals · podium · funnel · voyage · galaxy · hourglass · chain */

/* windfarm: wind turbines standing in a bright sea. One, then a handful, then a whole field, turning faster each time. 3 beats, 3 labels (one caption per beat). */
WORLDS.windfarm=(o={})=>finish(Object.assign({shift:.14,bloom:.7,drift:.2,far:6000,scrimS:true,
 cams:[{p:[10,5,46],l:[0,11,0],f:40},{p:[13,7,50],l:[0,11,-6],f:40},{p:[4,14,66],l:[0,9,-26],f:40},{p:[0,24,92],l:[0,6,-36],f:42}],
 tags:['One','A handful','A whole field'].map((s,i)=>({b:[i,i],at:()=>[0,-2.2,9],h:W2.lab(s)})),
 build({scene}){ const env=K.env(scene,'noon',{amp:.55,fog:.0011}); W2.isles(scene,23);
  const white=K.std(0xf1efe9,{roughness:.5}), grey=K.std(0x8a8f98,{roughness:.6}), T=[];
  for(let r=0;r<5;r++) for(let c=0;c<5;c++) T.push([(c-2)*18+(r%2)*9,-r*25]); T.sort((a,b)=>Math.hypot(a[0],a[1])-Math.hypot(b[0],b[1]));
  const rr=RNG(3), tur=T.map((p,i)=>{ const g=new THREE.Group(); g.position.set(p[0],0,p[1]); const tw=new THREE.Mesh(new THREE.CylinderGeometry(.34,.62,19,12),white); tw.position.y=9.5; g.add(tw);
    const foot=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.7,1.6,10),K.std(0xd9a441,{roughness:.7})); foot.position.y=.5; g.add(foot); const nac=new THREE.Mesh(new THREE.BoxGeometry(1,1,2.6),grey); nac.position.set(0,19.2,.4); g.add(nac);
    const rot=new THREE.Group(); rot.position.set(0,19.2,1.9); for(let k=0;k<3;k++){ const bl=new THREE.Mesh(new THREE.BoxGeometry(.62,8.6,.1).translate(0,4.5,0),white); bl.rotation.z=k*2.094; rot.add(bl); } const hubM=new THREE.Mesh(new THREE.SphereGeometry(.55,12,8),grey); rot.add(hubM); g.add(rot); rot.rotation.z=rr()*6; scene.add(g); return {g,rot,ph:rr()}; });
  const counts=[1,7,T.length]; let ang=0;
  return {env,update(st,dt){ let n=1; for(let i=1;i<3;i++) n=lerp(n,counts[i],st.P[i]); ang+=dt*(.7+st.P[0]*.5+st.P[1]*1+st.P[2]*1.3);
    tur.forEach((t,i)=>{ const on=clamp01(n-i); t.g.scale.set(1,Math.max(.001,on),1); t.g.visible=on>.01; t.rot.rotation.z=ang*(.85+t.ph*.3)+t.ph*6; }); }}; }},o.over||{}),o);

/* balloons: hot-air balloons lifting off a golden sea. One, then six, then a sky full. 3 beats, 3 labels (one caption per beat). */
WORLDS.balloons=(o={})=>finish(Object.assign({shift:.14,bloom:.8,drift:.25,far:6000,scrimS:true,
 cams:[{p:[5,3,32],l:[0,7.5,5],f:40},{p:[6,5,32],l:[0,11,0],f:40},{p:[0,8,46],l:[0,19,-30],f:40},{p:[0,10,60],l:[0,26,-50],f:42}],
 tags:['One','A few more','A sky full'].map((s,i)=>({b:[i,i],at:()=>[0,.4,16],h:W2.lab(s)})),
 build({scene}){ const env=K.env(scene,'golden',{amp:.45,fog:.0011}); W2.isles(scene,25);
  const r=RNG(o.seed||61), COL=[THEME.accent,0xf2ede4,THEME.accent2,0xffc857,0xd9534f,0x6fd08c], N=34, B=[];
  for(let i=0;i<N;i++) B.push(i?[(r()-.5)*150,10+r()*46,-150+r()*150,.8+r()*.7,r()*6.283]:[0,7.5,5,1.15,0]); B.sort((a,b)=>Math.hypot(a[0],a[2]-5)-Math.hypot(b[0],b[2]-5));
  const bal=B.map((b,i)=>{ const g=new THREE.Group(), c=COL[i%COL.length]; const env1=new THREE.Mesh(new THREE.SphereGeometry(3,20,16),K.std(c,{roughness:.7})); env1.scale.y=1.18; env1.position.y=4.4; g.add(env1);
    const band=new THREE.Mesh(new THREE.CylinderGeometry(3.03,3.03,.9,20,1,true),K.std(COL[(i+1)%COL.length],{roughness:.7,side:THREE.DoubleSide})); band.position.y=4.5; g.add(band);
    const sk=new THREE.Mesh(new THREE.ConeGeometry(2.1,2.6,16,1,true),K.std(c,{roughness:.7,side:THREE.DoubleSide})); sk.rotation.x=Math.PI; sk.position.y=1.15; g.add(sk);
    const bk=new THREE.Mesh(new THREE.BoxGeometry(1,.8,1),K.std(0x4a3626,{roughness:.9})); bk.position.y=-1.3; g.add(bk); const fl=K.sprite(0xffb050,.9,2.6); fl.position.y=.2; g.add(fl); g.scale.setScalar(b[3]); scene.add(g); return {g,fl,b}; });
  const counts=[1,6,N];
  return {env,update(st){ let n=1; for(let i=1;i<3;i++) n=lerp(n,counts[i],st.P[i]); bal.forEach((q,i)=>{ const on=i?clamp01(n-i):1, b=q.b, e=1-Math.pow(1-on,2); q.g.visible=on>.01;
    q.g.position.set(b[0]+Math.sin(st.T*.12+b[4])*2,(i?2+(b[1]-2)*e:b[1]-2.5+st.P[0]*2.5)+Math.sin(st.T*.5+b[4])*.35,b[2]+Math.cos(st.T*.1+b[4])*2); q.g.rotation.y=st.T*.05+b[4]; q.fl.material.color.copy(hdr(0xffb050,.5+.5*Math.max(0,Math.sin(st.T*1.3+b[4]*3)))); }); }}; }},o.over||{}),o);

/* maze: a walled maze on a slab, seen from above. A glowing trail finds the way through, a stretch per beat, and the exit lights. 3 beats, 3 labels (start, halfway, way out). */
WORLDS.maze=(o={})=>{ const R=7, G=R*2+1, C=2, wx=g=>(g-R)*C, r=RNG(o.seed||5), wall=[]; for(let i=0;i<G*G;i++) wall.push(1);
 const open=(x,y)=>{ wall[y*G+x]=0; }, seen=new Set(), stack=[[0,0]]; open(1,1); seen.add('0,0');
 while(stack.length){ const [cx,cy]=stack[stack.length-1], nb=[[1,0],[-1,0],[0,1],[0,-1]].map(d=>[cx+d[0],cy+d[1],d]).filter(q=>q[0]>=0&&q[1]>=0&&q[0]<R&&q[1]<R&&!seen.has(q[0]+','+q[1]));
  if(!nb.length){ stack.pop(); continue; } const q=nb[Math.floor(r()*nb.length)]; open(cx*2+1+q[2][0],cy*2+1+q[2][1]); open(q[0]*2+1,q[1]*2+1); seen.add(q[0]+','+q[1]); stack.push([q[0],q[1]]); }
 const S=[1,1], E=[G-2,G-2], prev={}, qu=[S]; prev[S]=null; while(qu.length){ const c=qu.shift(); if(c[0]===E[0]&&c[1]===E[1]) break; for(const d of [[1,0],[-1,0],[0,1],[0,-1]]){ const n=[c[0]+d[0],c[1]+d[1]]; if(!wall[n[1]*G+n[0]]&&!(n in prev)){ prev[n]=c; qu.push(n); } } }
 const path=[]; for(let c=E;c;c=prev[c]) path.unshift(c); const mid=path[Math.floor(path.length*.5)];
return finish(Object.assign({shift:.13,bloom:1,drift:.2,far:6000,scrimS:true,
 cams:[{p:[-14,26,40],l:[-3,0,2],f:40},{p:[-18,34,40],l:[-1,0,0],f:40},{p:[15,38,38],l:[1,0,0],f:40},{p:[0,58,38],l:[0,0,-1],f:40}],
 tags:[{b:[0,2],c:'r',at:()=>[wx(S[0])-2.4,3,wx(S[1])],h:W2.lab('Start')},{b:[1,2],at:()=>[wx(mid[0]),5,wx(mid[1])],h:W2.lab('Halfway')},{b:[2,2],c:'l',at:()=>[wx(E[0])+2.6,4,wx(E[1])],h:W2.lab('The way out')}],
 build({scene}){ const env=K.env(scene,'moonlit',{amp:.3,fog:.0012}); W2.isles(scene,27);
  const slab=new THREE.Mesh(new THREE.BoxGeometry(G*C+3,3,G*C+3),K.std(0x24222b,{roughness:.9})); slab.position.y=-.7; scene.add(slab); W2.rock(scene,0,0,19,.4,3);
  const ws=wall.map((w,i)=>w?i:-1).filter(i=>i>=0), wm=K.inst(new THREE.BoxGeometry(C,2.4,C),K.std(0x4a4656,{roughness:.8}),ws.length); ws.forEach((k,i)=>setI(wm,i,wx(k%G),2,wx(Math.floor(k/G)),1)); scene.add(wm);
  const tiles=K.inst(new THREE.BoxGeometry(C*.74,.16,C*.74),K.glow(THEME.accent,3.2),path.length); path.forEach((c,i)=>setI(tiles,i,wx(c[0]),.92,wx(c[1]),1)); tiles.count=1; scene.add(tiles);
  const head=K.sprite(THEME.accent,1,6); scene.add(head); const hl=new THREE.PointLight(L(THEME.accent),2,22,1.5); scene.add(hl);
  const gate=K.sprite(0xfff0d0,0,22); gate.position.set(wx(E[0]),3,wx(E[1])); scene.add(gate); const moon=new THREE.DirectionalLight(L(0xc8d6ff),.7); moon.position.set(20,40,10); scene.add(moon);
  return {env,update(st){ const g=.04+st.P[0]*.26+st.P[1]*.38+st.P[2]*.32, n=Math.max(1,Math.round(g*path.length)), c=path[n-1]; tiles.count=n; head.position.set(wx(c[0]),1.8,wx(c[1])); hl.position.copy(head.position).setY(3);
    gate.material.color.copy(hdr(0xfff0d0,1.2*clamp01(st.P[2]*4-3)*(.9+.1*Math.sin(st.T*3)))); }}; }},o.over||{}),o); };

/* northern: icebergs on a still polar sea under an aurora that strengthens with every beat, with one small lit tent for scale. 3 beats, no labels. */
WORLDS.northern=(o={})=>finish(Object.assign({shift:.16,bloom:1,drift:.25,far:6000,scrimS:true,
 cams:[{p:[0,2.4,64],l:[0,12,0],f:42},{p:[-6,3,56],l:[0,16,0],f:42},{p:[5,3,50],l:[0,20,0],f:44},{p:[0,3.6,46],l:[0,24,0],f:48}],
 build({scene}){ const env=K.env(scene,'aurora',{amp:.22,fog:.0009,aur:.12}); W2.isles(scene,29);
  const ice=K.std(0xdfeaf2,{roughness:.55,flatShading:true,emissive:L(0x0c2430)}), r=RNG(o.seed||71);
  const berg=(x,z,s,h)=>{ const g=new THREE.IcosahedronGeometry(1,1), p=g.attributes.position; for(let i=0;i<p.count;i++){ const k=1+(jnoise(p.getX(i)*2.3+x,p.getZ(i)*2.3+z+p.getY(i))-.5)*.7; p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k); } const m=new THREE.Mesh(g,ice); m.scale.set(s,h,s*.8); m.position.set(x,h*.25,z); m.rotation.y=r()*6; scene.add(m); return m; };
  berg(14,-10,10,15); berg(-30,-60,14,10); berg(48,-90,18,22); berg(-70,-150,22,16); berg(-12,12,4,2.2); for(let i=0;i<16;i++) berg((r()-.5)*220,-20-r()*240,2+r()*5,.8+r()*1.6);
  const floe=new THREE.Mesh(new THREE.CylinderGeometry(7,7.6,1.2,9),ice); floe.position.set(-9,.1,14); scene.add(floe);
  const tent=new THREE.Mesh(new THREE.ConeGeometry(1.5,1.9,4),K.glow(0xffb060,2.2)); tent.position.set(-9,1.6,14); tent.rotation.y=.6; scene.add(tent); const tg=K.sprite(0xffb060,.5,9); tg.position.copy(tent.position); scene.add(tg); const tl=new THREE.PointLight(L(0xffb060),1.6,26,1.6); tl.position.set(-9,3,15); scene.add(tl);
  const gl=new THREE.HemisphereLight(L(0x40ff9a),L(0x061018),0); scene.add(gl);
  return {env,update(st){ const a=.12+st.P[0]*.5+st.P[1]*.6+st.P[2]*.7; env.U.uAur.value.w=a*(.9+.1*Math.sin(st.T*.6)); gl.intensity=a*.22; tg.material.color.copy(hdr(0xffb060,.45+.08*Math.sin(st.T*2.2))); }}; }},o.over||{}),o);

/* tempest: a small sailing boat in a storm, rain and slow lightning. Beat 1 the sea gets worse; beat 2 the storm breaks, the water calms and the light turns gold. 3 beats, 2 labels (in the storm, through it), both follow the boat. */
WORLDS.tempest=(o={})=>{ const BP=[0,0,0];
return finish(Object.assign({shift:.14,bloom:1,drift:.3,far:6000,scrimS:true,
 cams:[{p:[-7,4,36],l:[0,5,0],f:40},{p:[-13,5,32],l:[0,5,0],f:40},{p:[11,4,32],l:[0,6,0],f:40},{p:[0,6,42],l:[0,6,0],f:40}],
 tags:[{b:[0,1],c:'l',at:()=>[BP[0]+5,BP[1]+10,BP[2]],h:W2.lab('Rough water')},{b:[2,2],c:'l',at:()=>[BP[0]+5,BP[1]+10,BP[2]],h:W2.lab('Through it')}],
 build({scene}){ const env=K.env(scene,'storm',{amp:1.15,fog:.003,life:false}); W2.isles(scene,31);
  const boat=new THREE.Group(), wood=K.std(0x6a4a34,{roughness:.8}); const hull=new THREE.Mesh(new THREE.CylinderGeometry(1.5,.9,6.4,10,1),wood); hull.rotation.z=Math.PI/2; hull.scale.set(1,1,.62); hull.position.y=.5; boat.add(hull);
  for(const s of [-1,1]){ const bow=new THREE.Mesh(new THREE.ConeGeometry(1.5,2.6,10),wood); bow.rotation.z=-s*Math.PI/2; bow.scale.z=.62; bow.position.set(s*4.5,.5,0); if(s>0) boat.add(bow); }
  const mast=new THREE.Mesh(new THREE.CylinderGeometry(.11,.14,10,8),wood); mast.position.y=6; boat.add(mast);
  const tri=(a,b,c)=>{ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([...a,...b,...c]),3)); g.computeVertexNormals(); return new THREE.Mesh(g,K.std(0xeee8dc,{roughness:.9,side:THREE.DoubleSide,emissive:L(0x2a2824)})); };
  boat.add(tri([.2,10.6,0],[.2,2,0],[4.6,2,0])); boat.add(tri([-.2,9.4,0],[-.2,2.4,0],[-3.4,2.4,0])); const lamp=K.sprite(0xffc070,.8,4); lamp.position.set(0,2.2,.9); boat.add(lamp); const ll=new THREE.PointLight(L(0xffc070),1.2,24,1.6); ll.position.set(0,3,1.5); boat.add(ll); scene.add(boat);
  const r=RNG(83), N=2200, rp=new Float32Array(N*3), rs=new Float32Array(N*3); for(let i=0;i<N*3;i++) rs[i]=r(); const rain=K.points(rp,hdr(0xbcc8dc,.9),.34,.5); scene.add(rain);
  const bolt=new THREE.Line(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(14*3),3)),new THREE.LineBasicMaterial({color:hdr(0xdfe8ff,6)})); bolt.frustumCulled=false; bolt.visible=false; scene.add(bolt);
  const flash=K.sprite(0xcfdcff,0,420); scene.add(flash); const fl=new THREE.HemisphereLight(L(0xcfdcff),L(0x101820),0); scene.add(fl); let last=-1;
  return {env,update(st){ const a=st.P[1], c=st.P[2], amp=1.15+.45*a-1.1*c; env.OU.uAmp.value=amp; env.blend('golden',c,[-.35,.13,-.93]);
    const t=st.T, bob=Math.sin(t*.9)*.55*amp+Math.sin(t*1.7+1)*.2*amp; boat.position.set(Math.sin(t*.25)*1.2,-.1+bob,0); boat.rotation.z=Math.sin(t*.8+.6)*.2*amp; boat.rotation.x=Math.sin(t*1.1)*.09*amp; boat.rotation.y=.25+Math.sin(t*.2)*.1; BP[0]=boat.position.x; BP[1]=boat.position.y;
    rain.material.opacity=.5*(1-c); for(let i=0;i<N;i++){ const k=(rs[i*3+1]+t*(.9+rs[i*3]*.5))%1; rp[i*3]=(rs[i*3]-.5)*120+k*-9; rp[i*3+1]=44-k*46; rp[i*3+2]=-70+rs[i*3+2]*110; } rain.geometry.attributes.position.needsUpdate=true;
    const per=4.2-1.4*a, idx=Math.floor(t/per), ph=(t-idx*per), on=c<.5&&ph<.26?1-ph/.26:0; if(on>0&&idx!==last){ last=idx; const q=RNG(idx*7+3), p=bolt.geometry.attributes.position; let x=(q()-.5)*150, z=-90-q()*120; for(let k=0;k<14;k++){ p.setXYZ(k,x,92-k*7,z); x+=(q()-.5)*13; } p.needsUpdate=true; flash.position.set(x,60,z); }
    bolt.visible=on>.35; flash.material.color.copy(hdr(0xcfdcff,.5*on)); fl.intensity=1.5*on; }}; }},o.over||{}),o); };

/* crystals: a cluster of crystals growing out of a rock under a green sky. A few shards, then a cluster, then the whole thing glows from inside. 3 beats, 3 labels. */
WORLDS.crystals=(o={})=>finish(Object.assign({shift:.16,bloom:1,drift:.25,far:6000,scrimS:true,
 cams:[{p:[-4,3,30],l:[0,5,0],f:40},{p:[-10,5,34],l:[0,7,0],f:40},{p:[10,7,36],l:[0,8,0],f:40},{p:[0,9,44],l:[0,8.5,0],f:40}],
 tags:[{b:[0,2],c:'l',at:()=>[5.5,3.4,2],h:W2.lab('It starts small')},{b:[1,2],c:'r',at:()=>[-8,11,0],h:W2.lab('It compounds')},{b:[2,2],at:()=>[0,20.5,0],h:W2.lab('It shines')}],
 build({scene}){ const env=K.env(scene,'emerald',{amp:.35,fog:.0014}); W2.isles(scene,33); W2.rock(scene,0,0,8,1.8,5);
  const r=RNG(o.seed||91), N=46, X=[]; for(let i=0;i<N;i++){ const a=r()*6.283, tilt=Math.pow(r(),1.4)*1.05, len=i<3?10+r()*6:3+Math.pow(r(),1.6)*11, rad=.35+len*.07+r()*.25, d=r()*3.4; X.push({a:V3(Math.cos(a)*d,1.6,Math.sin(a)*d*.8),dir:V3(Math.sin(tilt)*Math.cos(a),Math.cos(tilt),Math.sin(tilt)*Math.sin(a)),len,rad,lv:i<3?0:r()*3}); }
  X.sort((p,q)=>p.lv-q.lv); const mat=new THREE.MeshStandardMaterial({color:L(0x9ff5dc),roughness:.18,metalness:.25,emissive:L(0x18b582),emissiveIntensity:.25,flatShading:true});
  const body=K.inst(new THREE.CylinderGeometry(1,1,1,6),mat,N), tip=K.inst(new THREE.ConeGeometry(1,1,6),mat,N); scene.add(body); scene.add(tip);
  const core=K.sprite(0x40ffb0,0,46); core.position.y=8; scene.add(core); const pl=new THREE.PointLight(L(0x40ffb0),.4,70,1.5); pl.position.set(0,9,5); scene.add(pl); const key=new THREE.PointLight(L(0xdfffe8),1.5,80,1.3); key.position.set(-14,14,24); scene.add(key);
  const M=260, sp=new Float32Array(M*3), ss=new Float32Array(M*3); for(let i=0;i<M*3;i++) ss[i]=r(); const dust=K.points(sp,hdr(0x9fffd8,2),.5,0); scene.add(dust); const e=new THREE.Vector3(), e2=new THREE.Vector3();
  return {env,update(st){ const G=.25+st.P[0]*.75+st.P[1]*1+st.P[2]*1.2; X.forEach((x,i)=>{ const g=clamp01((G-x.lv)*1.2), ge=1-Math.pow(1-g,3); e.copy(x.a).addScaledVector(x.dir,x.len*ge); W2.seg(body,i,x.a,e,x.rad,1); e2.copy(e).addScaledVector(x.dir,x.rad*2.2*Math.min(1,ge*4)); W2.seg(tip,i,e,e2,x.rad,1); });
    body.instanceMatrix.needsUpdate=true; tip.instanceMatrix.needsUpdate=true; const z=st.P[2]; mat.emissiveIntensity=.25+1.5*z*(.9+.1*Math.sin(st.T*1.6)); core.material.color.copy(hdr(0x40ffb0,.22*z)); pl.intensity=.4+2.4*z;
    dust.material.opacity=z*.9; for(let i=0;i<M;i++){ const k=(ss[i*3+1]+st.T*.04*(.5+ss[i*3]))%1, a=ss[i*3]*6.283+st.T*.1; sp[i*3]=Math.cos(a)*(3+ss[i*3+2]*9); sp[i*3+1]=2+k*20; sp[i*3+2]=Math.sin(a)*(3+ss[i*3+2]*9); } dust.geometry.attributes.position.needsUpdate=true; }}; }},o.over||{}),o);

/* podium: three plinths rising out of a pink sea, third place first, then second, then the winner under a shower of sparks. 3 beats, 3 labels (third, second, first). */
WORLDS.podium=(o={})=>{ const PD=[[8.2,5.2,2],[-8.2,7.6,1],[0,10.6,0]];
return finish(Object.assign({shift:.15,bloom:.7,drift:.25,far:6000,scrimS:true,
 cams:[{p:[12,3.4,36],l:[7,5,0],f:40},{p:[16,5,38],l:[6,5.5,0],f:40},{p:[-14,6,38],l:[-3,6.5,0],f:40},{p:[0,8,46],l:[0,7.5,0],f:40}],
 tags:PD.map((p,i)=>({b:[i,2],at:()=>[p[0],-2.4,5],h:W2.lab(['Third','Second','First'][i])})),
 build({scene}){ const env=K.env(scene,'rose',{amp:.25,fog:.0022,sun:[-.62,.07,-.78],sunI:.8}); W2.isles(scene,35);
  const stone=K.std(0x2a2634,{roughness:.35,metalness:.5}), COL=[0xc98a5a,0xdfe3ea,0xffd36a];
  const it=PD.map((p,i)=>{ const g=new THREE.Group(); g.position.x=p[0]; const b=new THREE.Mesh(new THREE.BoxGeometry(7.6,p[1],7),stone); b.position.y=p[1]/2; g.add(b);
    const sm=new THREE.MeshBasicMaterial({color:0x000000}), strip=new THREE.Mesh(new THREE.BoxGeometry(6.6,.22,.08),sm); strip.position.set(0,p[1]-.5,3.54); g.add(strip); const cap=new THREE.Mesh(new THREE.BoxGeometry(7.7,.1,7.1),sm); cap.position.y=p[1]+.05; g.add(cap);
    const om=K.glow(COL[i],0), orb=new THREE.Mesh(new THREE.SphereGeometry(1.25+.2*i,24,18),om); orb.position.y=p[1]+1.9+.2*i; g.add(orb); const gl=K.sprite(COL[i],0,13); gl.position.copy(orb.position); g.add(gl);
    const cone=new THREE.Mesh(new THREE.CylinderGeometry(.5,3.6,70,28,1,true),new THREE.MeshBasicMaterial({color:0x000000,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})); cone.scale.y=-1; cone.position.y=p[1]+37; g.add(cone);
    const pl=new THREE.PointLight(L(COL[i]),0,36,1.6); pl.position.set(0,p[1]+3,5); g.add(pl); scene.add(g); return {g,sm,om,gl,cone,pl,c:COL[i],h:p[1]}; });
  const r=RNG(97), M=500, cp=new Float32Array(M*3), cs=new Float32Array(M*3); for(let i=0;i<M*3;i++) cs[i]=r(); const conf=K.points(cp,hdr(0xffd36a,2.4),.42,0); scene.add(conf);
  return {env,update(st){ it.forEach((q,i)=>{ const on=st.P[i], e=1-Math.pow(1-clamp01(on*1.4),3), k=clamp01(on*2-1); q.g.position.y=-(q.h+4)*(1-e); q.g.visible=on>.01; q.sm.color.copy(hdr(q.c,3.2*k)); q.om.color.copy(hdr(q.c,.2+2.2*k)); q.gl.material.color.copy(hdr(q.c,.25*k)); q.cone.material.color.copy(hdr(q.c,.02*k)); q.pl.intensity=1.2*k; });
    const z=clamp01(st.P[2]*2-1); conf.material.opacity=z; for(let i=0;i<M;i++){ const k=(cs[i*3+1]+st.T*.09*(.6+cs[i*3]))%1; cp[i*3]=(cs[i*3]-.5)*20+Math.sin(st.T+i)*.4; cp[i*3+1]=30-k*30; cp[i*3+2]=(cs[i*3+2]-.5)*10; } conf.geometry.attributes.position.needsUpdate=true; }}; }},o.over||{}),o); };

/* funnel: a swarm of lights falls through five narrowing rings and fewer get through each one, until a single bright stream reaches the bottom. 3 beats, 3 labels (everything, filtered, what matters). */
WORLDS.funnel=(o={})=>{ const RY=[25,20,15,10.5,7], RR=[13,9.4,6.4,3.8,1.9], KEEP=[1,.5,.22,.08,.03];
return finish(Object.assign({shift:.16,bloom:1,drift:.25,far:6000,scrimS:true,
 cams:[{p:[-4,22,44],l:[0,20,0],f:40},{p:[-9,18,48],l:[0,16,0],f:40},{p:[9,11,46],l:[0,12,0],f:40},{p:[0,13,56],l:[0,14,0],f:40}],
 tags:[{b:[0,2],c:'l',at:()=>[14.5,26,0],h:W2.lab('Everything')},{b:[1,2],c:'l',at:()=>[8,15.5,0],h:W2.lab('Filtered')},{b:[2,2],c:'l',at:()=>[4,4.2,0],h:W2.lab('What matters')}],
 build({scene}){ const env=K.env(scene,'lagoon',{amp:.3,fog:.0016,sun:[.5,.1,-.86]}); W2.isles(scene,37); W2.rock(scene,0,0,5,1.6,7);
  const rings=RY.map((y,i)=>{ const m=new THREE.Mesh(new THREE.TorusGeometry(RR[i],.16,8,96),K.glow(PAPER,0)); m.rotation.x=Math.PI/2; m.position.y=y; scene.add(m); return m; });
  const r=RNG(101), N=2600, pp=new Float32Array(N*3), ps=new Float32Array(N*4); for(let i=0;i<N*4;i++) ps[i]=r(); const pts=K.points(pp,hdr(THEME.accent,2.2),.55,.9); scene.add(pts);
  const pool=K.sprite(THEME.accent,0,16); pool.position.y=2.6; scene.add(pool); const orb=new THREE.Mesh(new THREE.SphereGeometry(1.1,20,14),K.glow(THEME.accent,0)); orb.position.y=2.9; scene.add(orb); const pl=new THREE.PointLight(L(THEME.accent),0,50,1.5); pl.position.set(0,4,4); scene.add(pl);
  const prof=y=>{ if(y>=RY[0]) return RR[0]*(1+(y-RY[0])*.05); for(let i=0;i<4;i++) if(y>=RY[i+1]) return lerp(RR[i+1],RR[i],(y-RY[i+1])/(RY[i]-RY[i+1])); return RR[4]*.8; };
  return {env,update(st){ const D=1+st.P[0]*1.4+st.P[1]*1.3+st.P[2]*1.3; rings.forEach((m,i)=>{ const on=clamp01(D-i); m.material.color.copy(hdr(i===4?THEME.accent:PAPER,(i===4?3:1.4)*on)); m.visible=on>.02; });
    const floorY=D>=5?2.6:RY[Math.min(4,Math.floor(D))]-1.2;
    for(let i=0;i<N;i++){ const s=ps[i*4], k=(ps[i*4+1]+st.T*.07*(.7+ps[i*4+2]*.6))%1, y=31-k*29; let ok=y>floorY; for(let j=0;j<5&&ok;j++) if(y<RY[j]&&s>KEEP[j]) ok=false;
      if(!ok){ pp[i*3+1]=-90; continue; } const a=ps[i*4+3]*6.283+st.T*(.3+s)+y*.12, rd=prof(y)*(.15+.8*Math.sqrt(ps[i*4+2])); pp[i*3]=Math.cos(a)*rd; pp[i*3+1]=y; pp[i*3+2]=Math.sin(a)*rd; }
    pts.geometry.attributes.position.needsUpdate=true; const z=clamp01(st.P[2]*2-1); pool.material.color.copy(hdr(THEME.accent,.7*z)); orb.material.color.copy(hdr(THEME.accent,4*z)); orb.visible=z>.02; pl.intensity=2*z; }}; }},o.over||{}),o); };

/* voyage: five small islands with a beacon each, and a boat that sails a dotted route between them: two stops, then four, then home with every beacon lit. 3 beats, 5 labels (one per island, in order). */
WORLDS.voyage=(o={})=>{ const IS=[[-36,7],[-18,-9],[0,5],[18,-11],[37,3]], BT=[0,0,0];
 const leg=(i,u)=>{ const a=IS[i], b=IS[i+1], mx=(a[0]+b[0])/2, mz=(a[1]+b[1])/2+(i%2?7:-7), v=1-u; return [v*v*a[0]+2*v*u*mx+u*u*b[0],v*v*a[1]+2*v*u*mz+u*u*b[1]]; }, at=g=>{ const i=Math.min(3,Math.floor(g)); return leg(i,g-i); };
return finish(Object.assign({shift:.16,bloom:.9,drift:.25,far:6000,scrimS:true,
 cams:[{p:[-40,6,30],l:[-27,2,0],f:40},{p:[-20,11,40],l:[-8,1,-2],f:40},{p:[12,12,40],l:[12,1,-4],f:40},{p:[2,32,74],l:[2,0,-2],f:40}],
 tags:IS.map((p,i)=>({b:[i<2?0:i<4?1:2,2],at:()=>[p[0],8.6,p[1]],h:W2.lab(['Start','First stop','Second stop','Third stop','Arrival'][i])})),
 build({scene}){ const env=K.env(scene,'noon',{amp:.5,fog:.0011,sun:[-.4,.5,-.76]}); W2.isles(scene,39);
  const post=K.std(0xf1efe9,{roughness:.6}), lamps=IS.map((p,i)=>{ W2.rock(scene,p[0],p[1],4.2+(i%2),1.8,i+2); const m=new THREE.Mesh(new THREE.CylinderGeometry(.3,.45,4.4,10),post); m.position.set(p[0],4,p[1]); scene.add(m);
    const band=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.7,10),K.std(THEME.accent,{roughness:.6})); band.position.set(p[0],3.6,p[1]); scene.add(band); const lm=K.glow(THEME.accent,0), l=new THREE.Mesh(new THREE.SphereGeometry(.6,16,12),lm); l.position.set(p[0],6.6,p[1]); scene.add(l); const s=K.sprite(THEME.accent,0,9); s.position.copy(l.position); scene.add(s); return {lm,s}; });
  const M=160, rp=new Float32Array(M*3); for(let i=0;i<M;i++){ const q=at(i/(M-1)*4*.9999); rp.set([q[0],.9,q[1]],i*3); } const route=K.points(rp,hdr(0xffffff,2.4),1.15,1); scene.add(route);
  const boat=new THREE.Group(), hull=new THREE.Mesh(new THREE.CylinderGeometry(.8,.45,3.4,8),K.std(0x7a3a24,{roughness:.8})); hull.rotation.z=Math.PI/2; hull.scale.z=.6; hull.position.y=.4; boat.add(hull); const mast=new THREE.Mesh(new THREE.CylinderGeometry(.06,.08,4.4,6),post); mast.position.y=2.8; boat.add(mast);
  const sg=new THREE.BufferGeometry(); sg.setAttribute('position',new THREE.BufferAttribute(new Float32Array([.1,4.8,0,.1,1.1,0,2.3,1.1,0]),3)); sg.computeVertexNormals(); boat.add(new THREE.Mesh(sg,K.std(0xffffff,{roughness:.9,side:THREE.DoubleSide}))); scene.add(boat);
  return {env,update(st){ const g=Math.min(3.999,st.P[0]*1.33+st.P[1]*1.34+st.P[2]*1.33), q=at(g), q2=at(Math.min(3.9999,g+.02)); boat.position.set(q[0],.25+Math.sin(st.T*1.6)*.12,q[1]); boat.rotation.y=Math.atan2(-(q2[1]-q[1]),q2[0]-q[0]); boat.rotation.z=Math.sin(st.T*1.2)*.05; BT[0]=q[0]; BT[2]=q[1];
    route.geometry.setDrawRange(0,Math.max(1,Math.round(g/4*M))); lamps.forEach((l,i)=>{ const on=clamp01((g-i)*6+1)*(i===4?clamp01(st.P[2]*8-7):1)*(i===0?1:1); l.lm.color.copy(hdr(THEME.accent,.1+4*on)); l.s.material.color.copy(hdr(THEME.accent,.6*on)); }); }}; }},o.over||{}),o); };

/* galaxy: starts inside a field of stars and pulls back, beat by beat, until the whole spiral is in view. 3 beats, 3 labels (one caption per beat). */
WORLDS.galaxy=(o={})=>finish(Object.assign({shift:.12,bloom:1.1,drift:.3,far:5000,
 cams:[{p:[16,1.2,13],l:[10,0,4],f:44},{p:[22,5,26],l:[6,0,2],f:42},{p:[14,24,62],l:[0,-1,0],f:40},{p:[0,64,104],l:[0,-6,0],f:40}],
 tags:['A few stars','A neighbourhood','A galaxy'].map((s,i)=>({b:[i,i],c:'l',at:()=>[i<2?14:0,i<2?2.4:6,i<2?6:-44],h:W2.lab(s)})),
 build({scene}){ scene.add(K.stars(2600,1800,13)); const n1=K.sprite(0x7a4cff,.06,1400); n1.position.set(-700,-500,-1200); scene.add(n1); const n2=K.sprite(ICE,.05,1200); n2.position.set(800,-300,-1100); scene.add(n2);
  const r=RNG(o.seed||113), mk=(N,col,k,size,arm)=>{ const a=new Float32Array(N*3); for(let i=0;i<N;i++){ const d=arm?4+Math.pow(r(),.75)*44:Math.pow(r(),1.8)*10, t=arm?(i%3)*2.094+d*.165+(r()-.5)*(.5+6/d):r()*6.283, th=arm?(r()-.5)*1.4*Math.exp(-d*.03):(r()-.5)*5*(1-d/11); a[i*3]=Math.cos(t)*d+(r()-.5)*.8; a[i*3+1]=th; a[i*3+2]=Math.sin(t)*d+(r()-.5)*.8; } return K.points(a,hdr(col,k),size,.9); };
  const g=new THREE.Group(); g.add(mk(9000,0x9fc4ff,1.5,.42,1)); g.add(mk(5000,0xffffff,1.3,.3,1)); g.add(mk(2400,0xff9a6a,1.6,.5,1)); g.add(mk(3500,0xffd9a0,1.7,.5,0)); g.rotation.x=.12; scene.add(g);
  const core=K.sprite(0xffe2b0,1.1,26); scene.add(core); const halo=K.sprite(0xffb070,.25,90); scene.add(halo);
  return {update(st){ g.rotation.y=st.T*.012; core.scale.setScalar(26+Math.sin(st.T*.8)); }}; }},o.over||{}),o);

/* hourglass: a tall hourglass on a rock. A third of the sand falls on each beat; on the last the top bulb is empty. 3 beats, 3 labels (top, waist, bottom). */
WORLDS.hourglass=(o={})=>{ const Y0=3.2, HW=13.2, Y1=23.2, BR=5.2;
return finish(Object.assign({shift:.16,bloom:1,drift:.25,far:6000,scrimS:true,
 cams:[{p:[-5,9,40],l:[0,14,0],f:40},{p:[-10,13,38],l:[0,15,0],f:40},{p:[10,11,38],l:[0,12.5,0],f:40},{p:[0,9,42],l:[0,11.5,0],f:40}],
 tags:[{b:[0,2],c:'l',at:()=>[7.4,19.5,0],h:W2.lab('Plenty of time')},{b:[1,2],c:'l',at:()=>[3.4,HW,0],h:W2.lab('Going')},{b:[2,2],c:'l',at:()=>[7.4,6,0],h:W2.lab('Gone')}],
 build({scene}){ const env=K.env(scene,'rust',{amp:.45,fog:.0014}); W2.isles(scene,41); W2.rock(scene,0,0,8,2.2,9);
  const brass=K.std(0x9a7440,{roughness:.35,metalness:.8}); for(const y of [Y0-.5,Y1+.5]){ const d=new THREE.Mesh(new THREE.CylinderGeometry(6.4,6.4,.8,28),brass); d.position.y=y; scene.add(d); }
  for(let k=0;k<4;k++){ const a=k/4*6.283+.785, p=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,Y1-Y0+.4,8),brass); p.position.set(Math.cos(a)*5.9,(Y0+Y1)/2,Math.sin(a)*5.9); scene.add(p); }
  const pr=[]; for(let i=0;i<=24;i++){ const u=i/24, y=lerp(Y0,Y1,u), v=Math.abs(u-.5)*2; pr.push(new THREE.Vector2(.55+(BR-.55)*Math.sin(Math.min(1,v*1.15)*1.5708),y)); }
  const glass=new THREE.Mesh(new THREE.LatheGeometry(pr,40),new THREE.MeshBasicMaterial({color:hdr(0xdff0ff,.5),transparent:true,opacity:.09,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide})); scene.add(glass);
  const sandM=K.glow(0xffb866,1.25), top=new THREE.Mesh(new THREE.ConeGeometry(BR*.86,7.4,32),sandM); top.rotation.x=Math.PI; scene.add(top); const bot=new THREE.Mesh(new THREE.ConeGeometry(BR*.9,6.2,32),sandM); scene.add(bot);
  const stream=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,1,8),K.glow(0xffd9a0,3)); scene.add(stream); const r=RNG(127), M=140, gp=new Float32Array(M*3), gs=new Float32Array(M*2); for(let i=0;i<M*2;i++) gs[i]=r(); const grains=K.points(gp,hdr(0xffd9a0,2.4),.3,1); scene.add(grains);
  const pl=new THREE.PointLight(L(0xffb866),1.4,50,1.5); pl.position.set(0,10,8); scene.add(pl);
  return {env,update(st){ const G=clamp01((st.P[0]+st.P[1]+st.P[2])/3), a=Math.cbrt(Math.max(.0005,1-G)), b=Math.cbrt(Math.max(.0005,G)); top.scale.setScalar(a); top.position.y=HW+.5+3.7*a; top.visible=G<.995; bot.scale.setScalar(b); bot.position.y=Y0+3.1*b; bot.visible=G>.01;
    const flow=G>.004&&G<.995, by=Y0+6.2*b; stream.visible=flow; stream.scale.y=Math.max(.01,HW-by); stream.position.y=(HW+by)/2; grains.visible=flow; for(let i=0;i<M;i++){ const k=(gs[i*2]+st.T*.9)%1; gp[i*3]=(gs[i*2+1]-.5)*.5*(1+k*2); gp[i*3+1]=HW-k*(HW-by); gp[i*3+2]=(gs[i*2]-.5)*.5*(1+k*2); } grains.geometry.attributes.position.needsUpdate=true; }}; }},o.over||{}),o); };

/* chain: a chain slung between two pillars under a storm sky. Beat 0 a heavy load is hung from it, beat 1 one link glows red, beat 2 that link gives and both halves swing down. 3 beats, 2 labels (the load, the weakest link). */
WORLDS.chain=(o={})=>{ const N=25, W=17, TOP=15, WK=8, LD=12, LP=[0,0,0], WP=[0,0,0];
return finish(Object.assign({shift:.13,bloom:1,drift:.25,far:6000,scrimS:true,
 cams:[{p:[-4,8,46],l:[0,9,0],f:40},{p:[-8,8,42],l:[0,8,0],f:40},{p:[-13,9,30],l:[-5,9,0],f:40},{p:[0,9,48],l:[0,7,0],f:40}],
 tags:[{b:[0,1],c:'l',at:()=>[LP[0]+3,LP[1]-1,0],h:W2.lab('The load')},{b:[1,2],c:'r',at:()=>[WP[0]-1.6,WP[1]+2,0],h:W2.lab('The weakest link')}],
 build({scene}){ const env=K.env(scene,'storm',{amp:.8,fog:.0022,sun:[-.4,.25,-.88],sunI:.5,clouds:.9}); W2.isles(scene,43);
  const stone=K.std(0x34323c,{roughness:1,flatShading:true}); for(const s of [-1,1]){ W2.rock(scene,s*W,0,5,1.4,s+4); const p=new THREE.Mesh(new THREE.CylinderGeometry(1.5,2,TOP,7),stone); p.position.set(s*W,TOP/2+.6,0); scene.add(p); const c=new THREE.Mesh(new THREE.CylinderGeometry(2,1.6,.9,7),stone); c.position.set(s*W,TOP+1,0); scene.add(c); }
  const links=K.inst(new THREE.TorusGeometry(.62,.17,8,18),K.std(0x8a8f9c,{roughness:.35,metalness:.85}),N); scene.add(links);
  const hot=new THREE.Mesh(new THREE.TorusGeometry(.64,.2,8,18),K.glow(0xff3a14,0)); scene.add(hot); const hs=K.sprite(0xff5a20,0,9); scene.add(hs);
  const load=new THREE.Group(), blk=new THREE.Mesh(new THREE.BoxGeometry(3.6,3.6,3.6),K.std(0x1c1a22,{roughness:.5,metalness:.5})); blk.position.y=-4.4; load.add(blk); const rope=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,2.6,6),K.std(0x8a8f9c,{roughness:.4,metalness:.8})); rope.position.y=-1.3; load.add(rope); scene.add(load);
  const key=new THREE.PointLight(L(0xdfe8ff),1.6,90,1.3); key.position.set(-6,14,26); scene.add(key); const splash=K.sprite(0xdfe8ff,0,16); splash.position.set(0,.6,0); scene.add(splash);
  const X=new THREE.Vector3(1,0,0), P=[...Array(N)].map(()=>new THREE.Vector3()), qr=new THREE.Quaternion().setFromAxisAngle(X,Math.PI/2), tn=new THREE.Vector3();
  return {env,update(st){ const a=st.P[0], b=st.P[1], c=st.P[2], br=c*c*(3-2*c), sag=2.4+3.6*(1-Math.pow(1-a,2))+.5*b, sw=Math.sin(st.T*.7)*.12, sp=2*W/(N-1)*1.04;
    for(let i=0;i<N;i++){ const u=i/(N-1), x=-W+2*W*u, dip=1-Math.pow(u*2-1,2), v=Math.abs(u-LD/(N-1)), y=TOP+1.2-sag*dip-(1.6*a)*Math.max(0,1-v*5); const left=i<=WK, n=left?i:N-1-i, hx=(left?-W:W)+(left?1:-1)*(1.7+Math.sin(st.T*1.1+n*.25)*.5*(1-br*.5))*Math.min(1,n*.3), hy=TOP+1.2-n*sp*.98;
      P[i].set(lerp(x,hx,br),lerp(y,hy,br),sw*dip*(1-br)); }
    for(let i=0;i<N;i++){ tn.subVectors(P[Math.min(N-1,i+1)],P[Math.max(0,i-1)]).normalize(); _q.setFromUnitVectors(X,tn); if(i%2) _q.multiply(qr); _s.set(1.25,1,1); links.setMatrixAt(i,_m.compose(P[i],_q,_s)); if(i===WK){ hot.position.copy(P[i]); hot.quaternion.copy(_q); hot.scale.set(1.25+.5*b*(1-br),1,1); } }
    links.instanceMatrix.needsUpdate=true; const heat=b*(1-br*.7)*(.85+.15*Math.sin(st.T*5)); hot.material.color.copy(hdr(0xff3a14,4*heat)); hot.visible=b>.02; hs.position.copy(hot.position); hs.material.color.copy(hdr(0xff5a20,.7*heat)); WP[0]=hot.position.x; WP[1]=hot.position.y;
    const e=clamp01(a*1.3), drop=(1-(1-Math.pow(1-e,3)))*26; load.position.set(P[LD].x*(1-br),(br>0?lerp(P[LD].y,TOP+1.2-sag,0):P[LD].y)+drop-br*br*44,0); if(br>0) load.position.y=TOP+1.2-sag-1.6-br*br*44; load.visible=load.position.y>-12; load.rotation.z=br*.6; LP[0]=load.position.x; LP[1]=load.position.y-4;
    const s=clamp01(1-Math.abs(br-.62)*5); splash.material.color.copy(hdr(0xdfe8ff,.8*s)); splash.scale.setScalar(10+br*22); }}; }},o.over||{}),o); };
