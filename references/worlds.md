# The world library

`assets/library/worlds.js` is included in every build. It holds fourteen ready-made worlds, and `assets/library/worlds2.js` (also included in every build) and `worlds3.js` hold twelve more each, `worlds4.js` holds six under water, and `worlds5.js` to `worlds7.js` hold thirty places on land and in space, `worlds8.js` holds eight impossible or very small ones, and `worlds9.js` holds eight famous places and big moments: ninety in all. A world is the 3D half of a scene: camera poses, the `build` function, labels pinned to 3D points, and framing. You supply the other half: id, title, beats, text.

See them all: `scripts/build.sh out/gallery.html "World gallery" assets/examples/gallery.js`, then open `out/gallery.local.html`. `assets/examples/gallery.js` is also the shortest example of using each one.

## Using a world

Spread the world first, then your own fields, so yours win:

```js
SC.push({...WORLDS.gyro({labels:['Plan','Build','Measure','Learn']}),
  id:'cycle', title:'The cycle', kind:4,
  beats:[{dur:2.4,note:'...'},{dur:2,note:'...'},{dur:2,note:'...'},{dur:4,note:'...'}],
  layers:[{b:[0,3],z:'tl',h:'<p class="eb">How we work</p><h2>The cycle</h2>'}]});
```

Options every world takes:

- `labels:[...]`: replace the text of the world's 3D labels, in the order listed below. Plain strings become small labels; strings containing HTML are used as given; `null` hides that label; leaving an entry `undefined` keeps the default.
- `tags:[...]`: replace the labels entirely with your own tag objects.
- `over:{...}`: override any world field, for example `over:{shift:.1, cams:[...]}`.

The default labels come from the talk the worlds were first built for, so always pass `labels` (or `tags:[]`) for worlds that have them.

Give the scene as many beats as the world animates (the "beats" column). Fewer is fine: later stages simply never play.

## The worlds

| world | what happens | beats | labels, in order |
|---|---|---|---|
| `sea` | A bay at night under an eclipse, islands, a lighthouse with a sweeping beam. With `{sunrise:true}` it starts before dawn and the sun comes up | 2 | none |
| `pages` | A storm of loose pages over a moonlit sea; on beat 1 they catch fire outward from the centre. Good behind a quotation (it sets a text scrim) | 3 | none |
| `planet` | A rotating planet. Each beat lights more of its night side: scattered fires, towns, city networks, then everything, plus an orbital ring | 4 | none |
| `towers` | One tower per item in calm water, heights following your numbers. Pass `items:[{label, value, note, show}]` (2 to 8). The only world whose geometry is set by data | 2 | from `items` |
| `monoliths` | Six monoliths of rising height standing in calm water. They light up two per beat while the camera tracks along, then a wide shot | 3 | 6: one under each monolith |
| `stairs` | A stone staircase out of the sea. Beat 0 lights thirteen steps one by one; beat 1 swings to the side; beat 2 shows nine ghost steps ahead and three glowing gates | 3 | 9: six markers on steps 1, 3, 5, 8, 12, 13, then the three gates |
| `blocks` | Three blocks on rock pedestals. Each cycle they split into more cubes (about 5×, 3× and 280× over the loop); one block arrives per beat | 4 | 3: one under each block |
| `tunnel` | A flight through a tunnel of rings on a ground in the accent colour. For a single statement. Set `light:true` on the scene so text turns dark | 2 | none |
| `gyro` | A seven-ring gyroscope with a glowing core over a moonlit sea. It spins faster on every beat; on the last beat the outer ring fades and the core flares | 4 | 4: top, right, bottom, left of the outer ring |
| `city` | One tower on a plain with a street grid and mountains. The camera rises as it becomes a hundred, ten thousand, then a plain of a million lights | 4 | 4: a counter shown on each beat |
| `scaleTower` | A lattice tower rising from a rock in the sea with four marker rings near its base. Beat 1 pulls far back: the tower runs out of sight | 3 | 6: four markers from the bottom, then a label for the whole cluster, then one high on the tower |
| `ribbons` | Three glowing curves over the sea, one per beat: a straight line, an exponential, and one that turns vertical with a column of light | 3 | 3: one at the end of each curve |
| `pier` | A hundred pillars on a wooden pier, eight of them tall beacons. On beat 1 they slide together into a tenth of the length and glow | 3 | 10: the eight beacons, then the two ends |
| `hangingSun` | A small sun hanging by a thread over one person standing on a rock in a dark sea. The camera drifts round over the beats; on the last the thread frays | 4 | none |
| `bridge` | Two rocks and a cable-stayed bridge built between them: towers rise, the deck runs out from both sides until it meets, then cables and lights | 3 | 3: left bank, right bank, the span |
| `tree` | A tree grows from a rock in the sea, two levels of branches per beat, then its tips light. Option `seed` changes its shape | 3 | 3: root, branches, new growth |
| `orbit` | A sun and its planets in space. One planet, then three, then five, then a belt of thousands. Labels follow the planets | 4 | 4: three planets, then the belt |
| `network` | Points of light over a night sea that link up: a handful, half the web, then all of it with signals running along the links | 3 | 3: first node, a hub, the far edge |
| `balance` | A tall scale on a rock. The left pan is loaded and drops, a glowing weight lands on the right and outweighs it, then the beam settles level | 3 | 3: left pan, right pan, the beam |
| `mountain` | A peak in the sea with a trail of lights that climbs it one stretch per beat while night turns to morning | 3 | 4: start, two camps, summit |
| `lanterns` | Paper lanterns rising off a calm night sea: one, then dozens, then about nine hundred | 3 | 3: one caption per beat, shown in turn |
| `dominoes` | A curving line of dominoes on a causeway. A third fall on each beat and the last lights a beacon | 3 | 3: first push, chain reaction, outcome |
| `gates` | A pier that forks to three glowing doorways. The way lights up, the doors open one by one, then one is chosen (`pick:0`, `1` or `2`; default 2) and the camera goes to it | 3 | 3: one over each door |
| `clock` | A great ring standing in the sea. Its rim lights clockwise a third at a time while the hand sweeps; at twelve the ring flares | 3 | 3: at four, eight and twelve o'clock |
| `rocket` | A rocket on a pad on a rock: floodlights and steam, lift-off, then the climb on a column of fire | 3 | 2: the pad, then one that follows the rocket |
| `pyramid` | A stepped pyramid built one tier per beat, blocks dropping in from above, finished with a glowing capstone | 4 | 4: one beside each tier, bottom to top |
| `windfarm` | Wind turbines in a bright sea: one, then seven, then a field of twenty-five, turning faster each time | 3 | 3: one caption per beat |
| `balloons` | Hot-air balloons lifting off at golden hour: one, six, then a sky full | 3 | 3: one caption per beat |
| `maze` | A walled maze seen from above. A glowing trail finds the way through, a stretch per beat, and the exit lights. Option `seed` makes a different maze | 3 | 3: start, halfway, way out |
| `northern` | Icebergs on a still polar sea under an aurora that strengthens every beat, with one small lit tent for scale. Environment-led | 3 | none |
| `tempest` | A small sailing boat in a storm with rain and slow lightning. Beat 1 the sea worsens; beat 2 the storm breaks and the light turns gold | 3 | 2: in the storm, through it (both follow the boat) |
| `crystals` | A crystal cluster growing from a rock under a green sky: a few shards, a cluster, then it glows from inside | 3 | 3 |
| `podium` | Three plinths rising from a pink sea: third place, then second, then the winner under falling sparks | 3 | 3: third, second, first |
| `funnel` | A swarm of lights falls through five narrowing rings; fewer pass each one until a single stream reaches the bottom | 3 | 3: everything, filtered, what matters |
| `voyage` | Five small islands with beacons and a boat sailing a dotted route between them | 3 | 5: one per island, in order |
| `galaxy` | Starts inside a field of stars and pulls back until the whole spiral is in view. Space scene, no ocean | 3 | 3: one caption per beat |
| `hourglass` | A tall hourglass on a rock; a third of the sand falls per beat | 3 | 3: top, waist, bottom |
| `chain` | A chain slung between two pillars. A load is hung from it, one link glows red, then it gives and both halves swing down | 3 | 2: the load, the weakest link |
| `reef` | A sunlit coral reef with schools of fish, light shafts and a diver; then the edge where the reef falls away | 3 | 2: the diver, the drop-off |
| `whale` | Open blue water: a tiny submarine, a sperm whale passing close, then its dive | 3 | 2: the submarine, the whale |
| `glow` | The dark zone: jellies, a chain of lights, an anglerfish lit by its own lure, then the whole dark sparkling | 3 | 1: the anglerfish |
| `vents` | Black smokers with real smoke, tube worms, crabs and a submarine's lamps | 3 | 2: the chimney, the animals |
| `wreck` | The bow of an ocean liner on the sea floor, found by a submarine's lamps, then seen from above the deck | 3 | 1: the bow |
| `survey` | A landscape of exactly 100,000 points. A share lights up (`mapped:.287`), then one single point flares. For "how much of this do we know" with true counts | 3 | 3: lit, unlit, the one point |

### Places: Japan, home, nature, landmarks, space

All have 3 beats unless noted. The last column is the tune `MUSIC.theme='auto'` picks. Any world can be given another sky with `over` only by copying it; most of these change sky by themselves over the beats.

| world | what happens | good for | music |
|---|---|---|---|
| `torii` | A path of red shrine gates among blossom trees, then a snow-capped mountain above them | journeys, Japan, a way in | koto |
| `pagoda` | A five-storey pagoda by a pond lights up floor by floor; lanterns float on the water | levels, stages, Japan | koto |
| `tokyo` | A neon street in the rain; signs come on, people with umbrellas. `signs:[...]` sets the sign texts | city, night, markets | neon |
| `zen` | A raked stone garden with four stones; evening lanterns | focus, one calm idea | koto |
| `backyard` | A family house, lawn, swing, grill and a dog; afternoon, golden hour, then string lights | home, family, community | sunny |
| `suburb` | Five houses on a street light up in turn; a car comes home. 5 labels | neighbours, customers, five items | lullaby |
| `bedroom` | A desk by a rainy window; lamp, laptop, then morning. `screen:[...]` sets the laptop text | working late, students, solo makers | lofi |
| `cabin` | A log cabin in deep snow, a snowman, then northern lights | winter, shelter, holidays | winter |
| `island` | A whole tropical island with palms, a hut and a jetty; sunset and torches | freedom, focus, travel | ocean |
| `nightsky` | Two people and a telescope under the Milky Way; a constellation draws itself. `stars`, `lines` | wonder, connecting dots | night |
| `forest` | A misty forest; sunbeams break through, deer step out | nature, clarity | wonder |
| `meadow` | Thousands of flowers open in a wave below a windmill | growth, spring | sunny |
| `beach` | A palm beach, a walk by the water, a bonfire at sunset | rest, travel, friends | sunny |
| `autumn` | A lake in the fall; a gust brings the leaves down, a boat drifts out | change, letting go | calm |
| `desert` | A sandstorm clears to show three pyramids; a camel caravan | uncertainty, history | tension |
| `savanna` | Elephants walk past, giraffes against a huge sun | legacy, wildlife | adventure |
| `volcano` | A volcano smokes, erupts, and lava reaches the sea | pressure, tipping points | epic |
| `campfire` | Friends, tents and a fire that catches; sparks and stars | stories, teams | calm |
| `waterfall` | A jungle waterfall with mist and a rainbow | flow, energy, a source | wonder |
| `sprout` | A seed breaks the soil, climbs, and flowers. 3 labels | starting small, education | lullaby |
| `temple` | Columns rise one by one, then the roof settles. `pillars:[...]` names up to six | pillars of an argument | adventure |
| `castle` | A drawbridge comes down, torches, then banners by day | defence, strategy, history | adventure |
| `skyline` | A waterfront city lights up from the ground; fireworks | launches, wins, companies | jazz |
| `library` | A hall of books; some slide out, open and fly | research, knowledge | calm |
| `stage` | A concert or keynote stage. `screen:["Big line","small line"]` fills the wall; crowd and beams | reveals, announcements | neon |
| `carnival` | A Ferris wheel lights up, then the whole fair | celebration, cycles | playful |
| `mars` | A rover, then habitat domes, then people and a landing | bold plans, the future | space |
| `moonbase` | A lander, an astronaut plants a flag, the Earth rises | perspective, firsts | space |
| `farm` | Bare soil, rows of crops, then harvest with a tractor | results over time, seasons | sunny |
| `gallery` | An exhibition hall that hangs pictures. `items:[{src,title}]`, 1 to 4, one per beat | portfolios, products, photos | lofi |
| `blackhole` | A black hole that bends the starlight behind it. The disk lights, then a star is pulled in. 1 label | big ideas, points of no return | space |
| `skyislands` | Green islands above the clouds; rope bridges grow between them, then an airship arrives. 3 labels | connecting teams or ideas | adventure |
| `dragon` | A dragon circles over snowy peaks, comes in close, breathes fire. 1 label. `color`, `wing` | risks, rivals, courage | epic |
| `dinosaurs` | Long-necks walk through a warm valley; then a hunter steps out. 2 labels | extinction, giants, old ways | adventure |
| `synthwave` | A neon grid road into a striped sun; the car hits full speed past a glowing skyline. `color`, `color2`, `car` | launches, momentum, the eighties | neon |
| `megacity` | A canyon of towers; flying traffic switches on, then a giant fish of light swims through. `signs:[...]` | AI, scale, the far future | neon |
| `dna` | A double helix turns, unzips, and each half builds its missing side. 3 labels | biology, copying | wonder |
| `chip` | A dark circuit board; signals race along the tracks, then the processor lights. 1 label. `name:'CORE'`, `color` | AI, computing, how it works | neon |
| `paris` | The iron tower over the river turns gold from the ground up, then sparkles | travel, romance, landmarks | jazz |
| `venice` | A canal; gondolas glide through, then evening lights every window | travel, culture | calm |
| `train` | An empty stone viaduct, a steam train crosses, evening with lit windows. `cars`, `color` | journeys, progress | adventure |
| `stadium` | Floodlights come on, then the ball goes in and the crowd erupts. `screen:['GOAL']`, `colors:[a,b]` | winning, teams | epic |
| `christmas` | A snowy square; the tree lights climb to the star, a sleigh crosses the moon | holidays, thanks, year-end | winter |
| `pirates` | A tall ship at anchor, the sails drop and fill, then a broadside | adventure, taking on a rival | adventure |
| `cave` | One lantern on an underground lake; crystals wake up, then daylight falls through the roof. `colors:[a,b,c]` | discovery, hidden value | wonder |
| `flight` | An airliner over the clouds at golden hour, then night with its cabin lit. `color` paints the tail | travel, going global | calm |

Pass `tags:[]` to remove their default labels, or `labels:[...]` to replace them.

Layout notes: most worlds put the subject right of centre and expect text in `tl` and `bl`. `monoliths`, `blocks`, `ribbons` and `pier` fill the width, so keep text to the top-left. `city`, `gyro` and several others already set a scrim. `gates` is centred (no `shift`), so keep its text to the top-left. The places in `worlds5.js` to `worlds9.js` keep their subject right of centre, so text goes bottom-left (they set `foot`, a dark backing there) or top-left. The worlds in `worlds2.js` and `worlds3.js` share small helpers under `W2` (a rock plinth, far islands, a segment placer); copy the ones you need along with a world.

## Changing a world

Options change labels and framing. To change what a world is made of (five monoliths instead of six, different step counts, other colours), copy its function from `assets/library/worlds.js`, `worlds2.js` or `worlds3.js` into your scene file under a new name and edit it there. Each one is self-contained and between ten and thirty lines. Do not edit the library in place: other talks build from it.

`assets/examples/starter-any-topic.js` shows the next step up: a towers world whose heights and labels are driven by a `DATA` array.

## Adding your own world to the library

If a world you built is reusable, give it the same shape so it can be shared:

```js
WORLDS.orchard=(o={})=>finish(Object.assign({
  shift:.15, bloom:1, drift:.25, far:6000,
  cams:[{p:[0,3,40],l:[0,4,0],f:40},{p:[10,8,52],l:[0,5,0],f:40}],
  tags:[{b:[0,1],at:()=>[0,9,0],h:'<p class="lab hi">Label</p>'}],
  build({scene}){ const env=K.env(scene,'dawn',{ocean:false});
    /* geometry */
    return {env,update(st,dt){ /* st.P[i] drives the stages */ }}; }
},o.over||{}),o);
```

`finish` applies `labels` and `tags` and strips any text fields, so a world never carries a title or copy of its own. Put it in your own scene file, or in a `worlds-*.js` file passed to `build.sh` before the scenes that use it. Render it with `shot.sh` at every beat, and with `gif.sh` to see it move, before relying on it.

A good library world: has one clear idea, animates across its beats without any text, keeps its subject inside the frame at every pose at both 16:9 and phone size, and uses `THEME` colours and a sky preset so it follows the talk's look.
