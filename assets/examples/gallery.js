/* Gallery: every world in the library, with placeholder text. Build it to see what each one does:
     scripts/build.sh out/gallery.html "World gallery" assets/examples/gallery.js
   Each entry is the whole pattern for using a world: spread WORLDS.name(options) first, then your text. */
MUSIC.theme='auto'; MUSIC.volume=.32;
let part='';
const show=(world,title,n,opts,extra)=>SC.push(Object.assign({},WORLDS[world](opts||{}),{
  id:world, title, kind:[0,2,1,3,4][SC.length%5],
  beats:Array.from({length:n},(_,i)=>({dur:2.6,note:'Step '+(i+1)+' of '+n+' in the '+world+' world.'})),
  layers:[{b:[0,n-1],z:'tl',h:'<p class="eb">'+part+' · '+world+'</p><h2>'+title+'</h2>'}]},extra||{}));
const big=(a,b,c)=>'<h3>'+a+'</h3><p class="lab hi" style="margin:6px 0 8px">'+b+'</p>'+(c?'<p class="lab" style="letter-spacing:0">'+c+'</p>':'');
const fig=(a,b,c)=>'<p class="fig">'+a+'</p><p class="lab hi" style="letter-spacing:3px;margin:2px 0 6px">'+b+'</p><p class="body">'+c+'</p>';


/* every sky over the same view, one click each */
const skies=(list,mus)=>{ const n=list.length, ids=list.map(q=>q[0]); SC.push({id:'sky_'+ids[0],title:list[0][1]+' to '+list[n-1][1],kind:SC.length%2?0:1,music:mus[0],ambient:mus[1],foot:true,shift:.12,far:6000,bloom:.8,drift:.25,
  beats:list.map(q=>({dur:2.4,note:'Sky preset: '+q[0]})), cams:[{p:[-9,3.4,31],l:[1,6,0],f:46},...list.map((_,i)=>({p:[-9+i*4.5,3.2+i*.3,29-(i%2)*2],l:[1,6.2,0],f:46}))],
  layers:list.map((q,i)=>({b:[i,i],z:'bl',h:'<p class="lab hi">Sky · '+q[0]+'</p><h1 style="font-size:150px">'+q[1]+'</h1>'})),
  build({scene}){ const env=K.env(scene,ids[0],{amp:.45,fog:.0012}); W2.isles(scene,SC.length); W2.rock(scene,3,-1,7,2.2,5); W5.plant(scene,'oak',[[4.4,2.1,-2,1.25,.4]]); const p=W5.person({sit:true,top:0xd8584a}); p.position.set(1.2,2.55,1.6); p.rotation.y=-.6; scene.add(p); const f=new THREE.PointLight(L(0xffe2c0),.9,40,1.2); f.position.set(-8,9,18); scene.add(f);
   return {env,update(st){ W5.T.value=st.T; let k=0; for(let i=1;i<n;i++) k+=st.P[i]; if(k>0||env._sq!==undefined) env.seq(ids,Math.min(n-1,k)); }}; }}); };
/* the advert: the best scenes first, playing by itself, then a title card that waits for a click */
const ad=(world,lines,holds,opts,extra)=>SC.push(Object.assign({},WORLDS[world](Object.assign({tags:[]},opts)),{id:'ad_'+world,title:lines.filter(Boolean)[0].replace(/<[^>]+>/g,' '),kind:[4,1,3,2][SC.length%4],cut:.95,music:'adventure',ambient:null,foot:true,
  beats:holds.map((s,i)=>({dur:Math.min(2.6,s+.5),hold:s,note:'The opening plays by itself. Press A to pause or continue.'})),
  layers:lines.map((h,i)=>h&&{b:[i,(n=>n<0?holds.length-1:i+n)(lines.slice(i+1).findIndex(Boolean))],z:'bl',h:'<h1 style="font-size:132px;max-width:1250px">'+h+'</h1>'}).filter(Boolean)},extra||{}));
ad('torii',['This is a slide.',null],[1.3,2.9]);
ad('blackhole',['So is this.',null,null],[1.1,1.7,2.4]);
ad('dragon',['And this.',null,null],[.9,1.5,2.7]);
ad('volcano',['Every click<br>sets something off.',null,null],[1.2,1.9,2.6]);
ad('pagoda',['Your points light up,<br>one by one.',null,null],[1.2,1.9,2.6]);
ad('dna',['Explain anything.',null,null],[.9,1.6,2.7]);
ad('venice',['Go anywhere.',null,null],[.9,1.8,2.6]);
ad('synthwave',['Set any mood.',null,null],[.9,1.7,2.6]);
ad('skyline',['Launch it.',null,null],[.8,1.7,3]);
ad('stadium',['Win the room.',null,null],[.8,1.5,2.7]);
ad('stage',['Just ask Claude.',null],[.9,3.6],{screen:['Your talk','made by describing it']});
PLAY.auto=true; PLAY.preload=SC.length+1; PLAY.title='Scenecraft';
SC.push({...WORLDS.sea({tags:[]}),id:'hello',title:'Scenecraft',kind:0,foot:true,scrimS:false,music:'adventure',ambient:null,beats:[{dur:3,stop:true,note:'Click or press the right arrow to see every world, then every sky. O shows the full list. M turns the music on or off. A plays by itself.'}],
  layers:[{b:[0,0],z:'bl',h:'<h1>Scenecraft</h1><p class="lede" style="margin-top:20px;color:var(--paper);max-width:980px">90 worlds, 27 skies, 16 tunes. Free and open source, for Claude Code.</p><p class="body" style="margin-top:18px;color:var(--paper)">Click to walk through all of them, or press O to jump.</p>'}]});

part='Japan';
show('torii','A path through the gates',3);
show('pagoda','Light, floor by floor',3);
show('tokyo','A street in the rain',3);
show('zen','One calm idea',3);

part='Impossible places';
show('blackhole','No way back',3);
show('skyislands','Islands in the sky',3);
show('dragon','Something to face',3);
show('dinosaurs','The old giants',3);
show('synthwave','Full speed ahead',3);
show('megacity','A city of the future',3);
show('cave','What was hidden',3);

part='Famous places and big moments';
show('paris','The tower lights up',3);
show('venice','A slower way',3);
show('train','On the way',3);
show('stadium','The winning moment',3);
show('christmas','A holiday square',3);
show('pirates','Under full sail',3);
show('flight','Above the clouds',3);

part='How things work';
show('dna','One becomes two',3);
show('chip','Inside the machine',3);

part='Nature';
show('island','A place of your own',3);
show('beach','A day by the water',3);
show('forest','Light through the trees',3);
show('meadow','Everything in bloom',3);
show('waterfall','A source of power',3);
show('autumn','Leaves coming down',3);
show('desert','When the dust clears',3);
show('savanna','The long walk',3);
show('volcano','Pressure released',3);
show('sprout','From a seed',3);
show('nightsky','Under the stars',3);

part='Home and town';
show('backyard','A family evening',3);
show('suburb','A street comes home',3);
show('bedroom','Working late',3);
show('cabin','Deep snow',3);
show('campfire','Around the fire',3);
show('farm','Sow, grow, harvest',3);
show('carnival','A night out',3);
show('skyline','A city lights up',3);
show('stage','The big reveal',3);
show('library','Everything we know',3);
show('gallery','Your work on the wall',3);

part='Space and data';
show('planet','A whole world changing',4);
show('orbit','Things that revolve around one centre',4);
show('galaxy','Zooming out',3);
show('moonbase','Looking back',3);
show('mars','The next home',3);
show('city','One becomes a million',4,{labels:['1','100','10,000','1,000,000']});
show('survey','How much we know',3);
show('tunnel','One statement',2,{},{light:true});

part='Under water';
show('reef','A place full of life',3);
show('whale','Something much bigger',3);
show('glow','Light in the dark',3);
show('vents','Energy from below',3);
show('wreck','What was left behind',3);

part='History';
show('temple','Built on pillars',3);
show('castle','Behind strong walls',3);

part='On the sea';
show('sea','A place to open',2);
show('monoliths','Six things in order',3,{labels:['One','Two','Three','Four','Five','Six'].map((s,i)=>big(String(i+1),s,'what it is'))});
show('towers','Your numbers, standing up',2,{items:[{label:'First',value:12,note:'what it is'},{label:'Second',value:19,note:'what it is'},{label:'Third',value:31,note:'what it is'},{label:'Fourth',value:48,note:'what it is'}]});
show('stairs','Steps that keep going',3,{labels:['Start',null,'Step 5','Step 8',null,'Now','Soon','Later','Far ahead']});
show('blocks','Three things multiplying',4,{labels:[fig('5×','FIRST','what multiplies'),fig('3×','SECOND','what multiplies'),fig('<em>280×</em>','THIRD','what multiplies')]});
show('bridge','Getting from here to there',3);
show('balance','A trade-off',3);
show('mountain','A climb',3);
show('clock','Time running',3);
show('pyramid','Built in layers',4);
show('pier','A long time, compressed',3,{labels:['First','Second','Third','Fourth','Fifth','Sixth','Seventh','Eighth','start','end']});
show('ribbons','Three possible curves',3,{labels:['Steady','Faster','Runaway']});
show('scaleTower','A scale with no top',3,{labels:['Small','Medium','Large','Largest we know','Everything so far','?']});
show('hangingSun','Something hanging by a thread',4);
show('gates','A choice of three',3);
show('dominoes','A chain reaction',3);
show('lanterns','Many small lights',3);
show('network','Points that connect',3);
show('gyro','A loop that speeds up',4,{labels:['Plan','Build','Measure','Learn']});
show('pages','A quotation',3);
show('tempest','Getting through it',3);
show('voyage','A route with stops',3);
show('windfarm','More of the same thing',3);
show('balloons','Taking off',3);
show('podium','A ranking',3);
show('funnel','Narrowing down',3);
show('crystals','Growth that compounds',3);
show('hourglass','Time running out',3);
show('chain','The weakest link',3);
show('maze','Finding the way',3);
show('northern','A moment of wonder',3);
show('rocket','A launch',3);
show('tree','One idea that branches',3);

/* skies */
skies([["eclipse", "Eclipse"], ["night", "Night"], ["moonlit", "Moonlit"], ["aurora", "Aurora"]],["night", "waves"]);
skies([["predawn", "Before dawn"], ["dawn", "Dawn"], ["bluebird", "Clear day"], ["noon", "Noon"]],["calm", "waves"]);
skies([["golden", "Golden hour"], ["harvest", "Harvest"], ["dusk", "Dusk"], ["blue", "Blue hour"]],["sunny", "waves"]);
skies([["rose", "Rose"], ["sakura", "Sakura"], ["candy", "Candy"], ["neon", "Neon"]],["wonder", "waves"]);
skies([["tropic", "Tropic"], ["lagoon", "Lagoon"], ["emerald", "Emerald"], ["overcast", "Overcast"]],["ocean", "waves"]);
skies([["storm", "Storm"], ["snowday", "Snow day"], ["dune", "Dune"], ["rust", "Rust"]],["tension", "wind"]);
skies([["mars", "Mars"], ["embers", "Embers"], ["lunar", "Lunar"]],["space", "wind"]);

part='The end';
show('sea','A place to close',2,{sunrise:true},{id:'sunrise'});
Object.assign(SC[SC.length-1],{foot:true,scrimS:false,layers:[{b:[0,1],z:'bl',h:'<h1 style="font-size:130px">Now make yours.</h1><p class="lede" style="margin-top:18px;color:var(--paper)">github.com/vishc1/Scenecraft</p>'}]});
