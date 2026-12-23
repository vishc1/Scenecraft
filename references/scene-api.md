# Scene API

Contents: files and load order · theme · scene fields · beats and state · text layers · tags · cameras and framing · the K helpers · colour and brightness · instancing · custom shaders · transitions · presenter controls · the screenshot URL

## Files and load order

`build.sh` concatenates, inside one script tag: `kit.js`, `env.js`, `music.js`, the world library (`worlds.js` to `worlds9.js` and `props.js`), then your scene files in the order given, then `engine.js` in a second tag. Everything shares one global scope. Scene order in the talk is the order of `SC.push` calls.

Your scene files can define their own top-level `const` helpers. Names already taken: `SC, THEME, INK, PAPER, EMBER, ICE, L, hdr, V3, RNG, lerp, clamp01, NZ, K, setI, ext, SKYS, SKY_GL, WAVE_GL, jhash, jnoise, jfbm, W2, W4, W5, W6, TW4, WD, LB, MUSIC, MT, Band, WATER, METER, WORLDS, finish, seaWorld`, and the scratch objects `_m _q _s _p _e _c`.

`ext(id, {...})` merges more fields into a scene already pushed. Useful for keeping text in one file and worlds in another.

## Theme

At the top of `kit.js`:

```js
const THEME={ink:0x08070d,paper:0xf2ede4,accent:0xff6b2c,accent2:0x4fb8ff};
```

To retheme a talk, do not edit the skill's copy. Put this as the first line of your first scene file:

```js
Object.assign(THEME,{ink:0x06121a,paper:0xeef4f2,accent:0x35d0a5,accent2:0xffc857});
```

The engine copies these to the CSS variables at startup and uses `accent` for transition glows. The constants `INK PAPER EMBER ICE` were read before your override, so in your own scene code use `THEME.accent` etc. when you retheme. Sky presets have their own colours (see environment.md).

Typefaces: `Object.assign(THEME,{display:'Barlow Condensed',weight:600,body:'Barlow',mono:'Barlow Semi Condensed'})`. Any Google font; the engine loads it, and headings, numbers and `K.text` use it. `soft:0x...` sets the colour of body text. Without these the talk uses Instrument Serif, Inter and JetBrains Mono.

## The meter

`Object.assign(METER,{max:10935,unit:'m',label:'Depth'})` draws a ruler down the right edge. Give each scene `meter:[v0,v1,...]`, one value per camera pose; the number counts between them. `down:false` puts zero at the bottom (altitude, money). Scenes without `meter` hide it. Keep the right 220px clear of labels in scenes that show it.

## Scene fields

| field | meaning |
|---|---|
| `id` | short unique name; used by the screenshot URL |
| `title` | shown in the corner readout and the overview |
| `kind` | transition INTO this scene: 0 fade, 1 iris, 2 burn-through, 3 falling bars, 4 zoom-through, 5 dive (the next scene rises from below with motion blur; for going down or into something) |
| `meter` | values for the meter, one per camera pose |
| `foot` | dark backing under the bottom-left text and lightly behind the heading; good over bright worlds |
| `rays` | sun rays, default .55; 0 turns them off |
| `ibl` | how strongly lit materials pick up light and reflections from the sky, 0 to about 2; the default follows the sky's brightness |
| `shadows` | `false` turns off shadows from the sun |
| `parallax` | how far the view leans with the mouse, default .028; 0 for none |
| `arc` | `false` makes camera moves straight. By default they swing round the look point, so they never pass through the subject |
| `cut` | length of the transition into this scene in seconds (default 1.7); about .95 for fast cuts |
| `blur` | `0` turns off motion blur for this scene |
| beat `hold`, `stop` | seconds a beat stays up during autoplay; `stop:true` makes autoplay wait there |
| `music`, `ambient` | tune and background sound for this scene, see music.md |
| `near` | camera near plane, default .3 |
| `beats` | array of `{dur, note}`; `dur` is seconds for that beat's animation; max 4 beats |
| `layers` | text blocks (below) |
| `tags` | labels pinned to 3D points (below) |
| `cams` | camera poses: `cams[0]` is the pose on arrival, `cams[i+1]` the pose when beat `i` has finished |
| `build({scene,camera})` | create the world; return `{update(st,dt), env}` (both optional) |
| `shift` | 0 to about .28: slides the picture right by that fraction of the frame so the subject sits right of the text. Ignored on narrow screens |
| `drift` | handheld camera sway in world units (0 to .4). Keep small when framing is tight |
| `bloom` | bloom strength, default 1. Lower for bright daylight scenes |
| `exp` | exposure multiplier, default 1 |
| `far` | camera far plane, default 2500. Use 6000 for ocean scenes with distant islands |
| `bg` | background colour if there is no sky dome, default `INK` |
| `fog` / `fogLin` | `[colour, density]` exponential or `[colour, near, far]` linear. `K.env` sets its own fog |
| `light` | `true` for a light-background scene: text and readout turn dark |
| `scrim`, `scrimL`, `scrimS` | dark backing behind text: centred oval, strong left-to-right, soft left-to-right |

## Beats and state

`update(st, dt)` runs every frame.

- `st.P[i]`: eased progress 0..1 of beat `i`. It rises over `beats[i].dur` once the presenter reaches beat `i`, and falls back if they step backward. Drive everything from these: `mesh.material.opacity = st.P[1]`.
- `st.T`: seconds since the scene was entered. Use for idle motion.
- `st.bi`: current beat index.
- `dt`: frame time in seconds. Integrate speeds with it (`angle += dt * speed`) when the speed itself changes with beats.

Stagger several things inside one beat with `clamp01(st.P[0]*n - i)`.

Make the finished state the default: in screenshot mode all reached beats are at 1.

## Text layers

`{b:[from,to], z:'zone', h:'html', s:'css'}`: visible on beats `from..to` inclusive.

Zones on a 1920x1080 stage that scales to fit: `tl` top-left (eyebrow and heading), `ml` middle-left (big titles and numbers), `bl` bottom-left, `tr`, `br`, `bc` (small source line, bottom-left edge), and `free` with your own `s:'left:120px;top:300px;width:640px'`.

Children of a layer appear staggered. A child with `data-b="2"` waits until beat 2, so one layer can build up a list.

Two layers in the same zone on different beats replace each other in place (for example a big number per beat in `ml`).

Classes: `eb` eyebrow, `h1` 168px, `h2` 88px, `h3` 40px, `lede` 40px, `body` 30px, `lab` 24px mono (add `hi` bright, `em` accent, `ice` second accent), `num` 220px numeral, `fig` 88px figure, `<em>` accent italic, `gap`/`gap2` top margin, `pt` a divider-topped block, `vs` a three-column comparison grid, `six` a three-by-two card grid.

Keep text short. One idea per beat. Nothing under 24px.

## Tags

`{b:[from,to], at:(st)=>[x,y,z], h:'html', c:'l|r|w|w2', d:ms}`

`at` returns a world position each frame, so tags follow moving objects and camera moves. `c`: default centred on the point, `l` text starts at the point, `r` text ends at the point, `w` and `w2` are centred wrapping blocks 236px and 420px wide. `d` delays the tag's entrance on its first beat.

Place tags beside objects, not on them, and check them in a still: a tag whose point is off screen or behind the camera simply does not show.

## Cameras and framing

Pose: `{p:[x,y,z], l:[x,y,z], f:fovDegrees}`. With `n` beats give `n+1` poses.

To frame something of height `h` at distance `d` with vertical fov `f`: it fills `h / (2·d·tan(f/2))` of the frame height. On the 1080px stage one world unit is `1080 / (2·d·tan(f/2))` pixels, so you can check that six labels 236px wide fit before rendering.

On screens narrower than 16:9 the engine widens the fov to keep the horizontal framing, and stacks text at top and bottom.

Good moves: a slow push-in on a title; a track along a row; a crane up and back to reveal scale; swinging to the side to show a profile. One move per beat.

## Light

After `build` returns, the engine lights every `MeshStandardMaterial` from the scene's own sky or water, turns on soft shadows from its sun, and adds sun rays. A scene lit from behind still wants one `PointLight` or `DirectionalLight` near the camera so faces are not black. Metal and glass reflect the sky, so use them. `userData.cast=false` stops a mesh casting a shadow; `userData.far=true` leaves it out of shadows completely.

## Modelling helpers

- `K.loft(sections,{top,belly,square,paint})`: a smooth body along the x axis from cross-sections `[x, halfWidth, heightAbove, heightBelow, centreY]`. Animals, hulls, vehicles, bottles. `top` and `belly` colour it; `square:.35` makes the section boxier; `paint(colour,x,y,z)` adds markings. Use a material with `vertexColors:true` to see the colours.
- `K.fin([[x,y],...],thickness)`: a thin plate from an outline: fins, wings, leaves, sails.
- `K.merge([geo,[geo,0xhex],...])`: joins parts into one geometry with colours, so a whole animal can be instanced.
- `K.swim(material,{amp,wave,speed,len,axis})`: the body bends as it moves. `'z'` for fish, `'y'` for whales.
- `K.detail(material,strength,size)`: fine rock, sand or rust texture in the shader. Use it on anything large and plain.
- `K.boulderGeo(seed,roughness)`: a natural rock. `K.seabed(size,{h,color,detail,grain})`: a ground whose height is your function `h(x,z)`.
- `K.text('WORD',{size,color,side,depth,weight})`: 3D letters standing in the scene, lit, shadowed and reflected. Make one per character to move letters separately.
- `W4`: finished models from the underwater worlds: `sub`, `whale`, `angler`, `diver`, `fishGeo`, `school`, `bubbles`.

## The K helpers

- `K.env(scene, preset, opts)`: sky, ocean, lights, fog, sea stacks, birds. See environment.md.
- `K.island(cx, cz, radius, height, seed)`: low-poly mountain island mesh; add it to the scene yourself.
- `K.stars(n, radius, seed)`: point-sprite star field for space scenes without a sky dome.
- `K.std(hex, opts)`: lit `MeshStandardMaterial` (pass `{roughness, metalness, emissive, flatShading}`).
- `K.glow(hex, k)`: unlit material at `k` times brightness; above about 1.05 it blooms.
- `K.sprite(hex, k, size)`: additive soft glow billboard.
- `K.points(Float32Array, colour, size, opacity)`: additive glowing points; update the array and set `geometry.attributes.position.needsUpdate=true` to animate.
- `K.inst(geometry, material, count)`: `InstancedMesh`; position instances with `setI`.
- `K.floor(size, hex, opts)`, `K.grid(size, divisions, opacity)`: a ground plane and grid, for scenes that are deliberately abstract.
- `setI(mesh, i, x,y,z, sx,sy,sz, rx,ry,rz)`: set one instance's transform. After changing any, set `mesh.instanceMatrix.needsUpdate=true`.
- `RNG(seed)`: returns a deterministic `rand()`; always use it instead of `Math.random()` so stills are repeatable.
- `L(hex)`: sRGB hex to a linear `THREE.Color`. `hdr(hex,k)`: the same, times `k`.
- `NZ`: GLSL source for `hash`, `noise`, `fbm` to prepend to your fragment shaders.
- `jnoise(x,y)`, `jfbm(x,y)`: the same noise in JavaScript.

## Colour and brightness

Rendering is linear HDR with bloom and ACES tone mapping. Always pass colours through `L()` or `hdr()`; raw hex in a `THREE.Color` will look washed out.

Brightness guide for `hdr`/`K.glow`: 1 to 2 reads as lit, 3 to 5 glows clearly, 6 to 10 is a light source. Sprites: .2 to 1. Anything larger floods the frame after bloom. Start low and raise.

An unlit material set to black is a black silhouette, which is visible against a bright sky. For things that "switch on", set `mesh.visible = on > .02` as well as scaling the colour.

## Instancing

Use `K.inst` for anything over about fifty copies. To reveal instances progressively at no cost, sort them once and animate `mesh.count`. Per-instance colour: `mesh.setColorAt(i, color)` then `mesh.instanceColor.needsUpdate=true`.

Updating a few thousand matrices per frame is fine; tens of thousands is not, so use `count` or a shader for those.

## Custom shaders

`THREE.ShaderMaterial` with GLSL1-style code (`varying`, `texture2D`, `gl_FragColor`). Built-ins such as `cameraPosition`, `modelMatrix`, `viewMatrix`, `projectionMatrix` are provided; for `InstancedMesh` multiply by `instanceMatrix` yourself. Scene fog does not apply to shader materials: fade by distance in the shader.

A plane you turn to lie flat by remapping coordinates in the vertex shader will be back-face culled from above. Use `side: THREE.DoubleSide`.

## Presenter controls (built in)

Right arrow, space or click advances; left arrow goes back; N speaker notes with a clock and what comes next; M music on or off; A plays the talk by itself, timed from the length of each note; O overview; F full screen; ? help. Swipe on touch. The address hash `#s5` opens scene 5.

## The screenshot URL

`page.local.html?shot=<id>.<beat>.<time>` jumps to that scene with all beats up to `<beat>` finished and the clock at `<time>` seconds (default 9), hides the controls, and prints any shader or build error on the page in red. `scripts/shot.sh` wraps this with headless Chromium on a software renderer, or on the GPU on a Mac, where a still takes about a second. `SOFT=1` forces the software renderer (10 to 30 seconds a shot). Run them one after another on someone's own computer; in parallel only on a machine you know is idle.

A second form, `?shot=<id>:<beat>:<time>:<fraction>`, uses colons so the time can be fractional, and freezes the current beat part-way (fraction 0 to 1). `scripts/gif.sh <page> <id> <beats> <out.gif>` uses it to render a whole scene in motion: every beat from start to finish while the clock runs. Use it to check camera moves and staged reveals, which stills cannot show.

## An opening that plays by itself

For a trailer, a landing page or a talk that starts before the speaker does:

```js
PLAY.auto=true; PLAY.preload=11; PLAY.title='Name on the loading cover';
```

The first `preload` scenes are built behind a short cover, then the talk runs by itself using each beat's `hold`, until a beat with `stop:true`. Give those scenes `cut:.95`, one short line each, and open on the most striking picture. Browsers keep sound off until a click, so a "Tap for sound" button appears. `assets/examples/gallery.js` starts with a 40-second example.

## Motion, built in

Camera moves settle slowly and get motion blur, a held shot keeps drifting in, and `W5.person` and `W5.beast` take steps when you move them, in time with the distance covered. Move them by changing `position` (or the instance matrix) in `update`; do not animate the legs yourself. The next scene is drawn once in advance, so it does not stutter when it appears.
