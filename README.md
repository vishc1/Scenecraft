# Scenecraft

Turns any topic into a cinematic 3D talk: every slide is a live world with a flying camera, an animated ocean and sky, click-through steps and speaker notes, all in one HTML file.

![The word DOWN stands in the sea, then sinks](docs/down-title.gif)

**[See a live talk built with it: The Intelligence Explosion](https://claude.ai/artifact/J4SyaHXBnjDKvprNXqGWYJ)** (14 scenes; right arrow or click to advance, `N` for speaker notes).

Scenecraft is a skill for [Claude Code](https://claude.com/claude-code) that also works in [Codex](https://developers.openai.com/codex/skills). It gives the AI a tested 3D engine, an environment kit and a library of ninety ready-made worlds, so its effort goes into your story instead of the plumbing. You can also use it by hand.

## See what it makes

| | |
|---|---|
| ![A sperm whale swims into a submarine's lamps](docs/down-whale.gif) | ![An anglerfish lights up among jellyfish](docs/down-angler.gif) |
| **Something huge goes past.** Animals are modelled and swim. | **Light that comes from the scene.** The lure lights the fish. |
| ![A submarine's lamps find the bow of the Titanic](docs/down-wreck.gif) | ![Everest is lowered into the Mariana Trench](docs/down-everest.gif) |
| **A place, not a picture.** Rust, rails and a beam through the dark. | **Scale you can check.** Everest and the trench are in the same units. |
| ![A sea floor of 100,000 points lights up](docs/down-map.gif) | ![Nine scenes from Down](docs/down.jpg) |
| **Numbers you can count.** 28,700 of 100,000 points light up for 28.7%. | **One story.** A submarine and a depth meter run through all ten scenes. |

**Down** is the showcase talk: ten scenes from the sea surface to the bottom of the Mariana Trench. Build it yourself:

```sh
scripts/build.sh out/down.html "Down" assets/examples/down.js && open out/down.html
```

## Turn your portfolio into a 3D talk

![A sample portfolio in two styles](docs/portfolio.jpg)

Give Claude your pictures, CV, website or GitHub name and ask for a portfolio, or run it yourself:

```sh
python3 scripts/portfolio.py my-work/ --style japan --out out/me.js      # a folder of pictures, or a portfolio.md
python3 scripts/portfolio.py github:yourname --style space --out out/me.js
scripts/build.sh out/portfolio.html "Your Name" out/me.js
```

Your pictures hang in a gallery the camera walks through, with your experience, skills and contact around it. Eleven styles: `japan` `night` `island` `snow` `home` `nature` `city` `space` `castle` `beach` `autumn`. The result is one file with the pictures inside. The format is in [the sample](assets/examples/portfolio/portfolio.md).

## What it can do

| | |
|---|---|
| ![Towers light up from a list of numbers](docs/values.gif) | ![One tower becomes ten thousand](docs/many.gif) |
| **Numbers become places.** Edit a list of values and the towers follow. Their light strips reflect in the water. | **Scale you can feel.** One becomes a hundred, then ten thousand, as the camera rises. |
| ![A gyroscope spins faster on every click](docs/loop.gif) | ![A staircase out of the sea, then ghost steps ahead](docs/stairs.gif) |
| **Mechanisms that move.** Each click changes the world, not only the text. | **Camera moves per click.** The camera flies to a new position on every step. |

![An eclipse over a night sea with a lighthouse](docs/title.gif)

![The sun rises over the bay](docs/sunrise.gif)

**A sky that changes.** Twenty-seven skies, from sakura morning, snow day and neon night to Mars and the Moon, and blending between them, so a talk can open at night and close at sunrise, or a storm can break into gold.

Built in:

- Sixteen tunes and nine background sounds (rain, waves, fire, birds...) made by the page itself: no files, no licences. `M` turns them off
- Land, trees, grass that moves, houses, people, animals, snow, rain, petals and fire

- An ocean with waves, sun glitter and true reflections of everything standing in it
- Islands, sea stacks, a lighthouse, birds, clouds, stars and a moon
- Light and reflections from each scene's own sky, soft shadows, sun rays
- Under water: caustics, light shafts, drifting particles, colours that fade with depth
- 3D lettering, a meter that counts along your story, camera moves that swing round the subject, a view that leans with the mouse
- Bloom, tone mapping, film grain and six scene transitions
- Text and labels pinned to 3D points, which follow the camera
- Speaker notes, an overview, full screen, keyboard and swipe controls
- Phone layout, reduced-motion support, and automatic resolution scaling on slow GPUs

## Ninety ready-made worlds

| | |
|---|---|
| ![Walking through red shrine gates](docs/torii.gif) | ![Neon signs come on in the rain](docs/tokyo.gif) |
| ![A backyard goes from afternoon to a lantern-lit night](docs/backyard.gif) | ![A snowy cabin as night falls and the northern lights appear](docs/cabin.gif) |
| ![A constellation draws itself under the Milky Way](docs/nightsky.gif) | ![A Ferris wheel lights up](docs/carnival.gif) |
| ![A volcano erupts and its lava reaches the sea](docs/volcano.gif) | ![A pagoda lights up floor by floor, then lanterns float past](docs/pagoda.gif) |
| ![Books slide off the shelves and fly through a library](docs/library.gif) | ![A city lights up and fireworks start](docs/skyline.gif) |
| ![A family of elephants walks past at sunset](docs/savanna.gif) | ![A concert stage lights up](docs/stage.gif) |
| ![A dragon flies in and breathes fire](docs/dragon.gif) | ![A black hole bends the starlight behind it](docs/blackhole.gif) |
| ![Gondolas glide down a canal in Venice](docs/venice.gif) | ![A neon road into a striped sun](docs/synthwave.gif) |
| ![A DNA helix unzips and becomes two](docs/dna.gif) | ![Crystals light up around an underground lake](docs/cave.gif) |

![Sixteen newest: black hole, sky islands, dragon, dinosaurs, neon road, megacity, DNA, chip, Paris, Venice, steam train, stadium, Christmas, pirates, cave, flight](docs/gallery5.jpg)

![Thirty places: Japan, home, nature, landmarks, space](docs/gallery4.jpg)

`torii` · `pagoda` · `tokyo` · `zen` · `backyard` · `suburb` · `bedroom` · `cabin` · `island` · `nightsky` · `forest` · `meadow` · `beach` · `autumn` · `desert` · `savanna` · `volcano` · `campfire` · `waterfall` · `sprout` · `temple` · `castle` · `skyline` · `library` · `stage` · `carnival` · `mars` · `moonbase` · `farm` · `gallery`

And the first forty-four:

![Twelve of the library worlds](docs/gallery.jpg)

`sea` · `pages` · `planet` · `towers` · `monoliths` · `stairs` · `blocks` · `tunnel` · `gyro` · `city` · `scaleTower` · `ribbons` · `pier` · `hangingSun`

![Twelve more worlds: bridge, tree, orbit, network, balance, mountain, lanterns, dominoes, gates, clock, rocket, pyramid](docs/gallery2.jpg)

`bridge` · `tree` · `orbit` · `network` · `balance` · `mountain` · `lanterns` · `dominoes` · `gates` · `clock` · `rocket` · `pyramid`

![Twelve more: windfarm, balloons, maze, northern, tempest, crystals, podium, funnel, voyage, galaxy, hourglass, chain](docs/gallery3.jpg)

`windfarm` · `balloons` · `maze` · `northern` · `tempest` · `crystals` · `podium` · `funnel` · `voyage` · `galaxy` · `hourglass` · `chain`

Under water: `reef` · `whale` · `glow` · `vents` · `wreck` · `survey`

Each is one line to use, and you can add your own. See [references/worlds.md](references/worlds.md).

## Setup

**1. Install the skill**

```sh
git clone https://github.com/vishc1/Scenecraft ~/.claude/skills/scenecraft
```

Using Codex? Clone it here instead, then start your request with `$scenecraft`:

```sh
git clone https://github.com/vishc1/Scenecraft ~/.agents/skills/scenecraft
```

**2. Ask for a talk**

> Make me a cinematic 3D talk about how coral reefs die and recover, about ten scenes.

Claude writes the story as click-through steps, picks or builds a world for each scene, renders stills to check its own work, and hands you one HTML file.

**3. Present it**

Open the file in a browser. Right arrow or click advances, left arrow goes back, `N` shows speaker notes, `A` plays the talk by itself, `O` the overview, `F` full screen, `?` the key list.

### Start from a slideshow you already have

Give Claude a PowerPoint file, a PDF, a Markdown outline or a Google Slides export and ask it to turn the deck into a Scenecraft talk. Or run the importer yourself:

```sh
python3 scripts/slides_in.py deck.pptx --draft out/scenes-draft.js
scripts/build.sh out/talk.html "My talk" out/scenes-draft.js
open out/talk.local.html
```

Every slide becomes a scene. Titles, bullets, tables and speaker notes are carried over; a table or bullets with numbers become towers, a quotation gets the storm of pages, a slide about a loop gets the gyroscope, and so on. At most four short lines stay on screen and the rest moves to the speaker notes. Pictures are counted but not imported. The result is a first draft: the worlds are picked by simple rules, so expect to swap some.

| Input | How |
|---|---|
| `.pptx` | read directly (Google Slides and Keynote can export it) |
| `.pdf` | needs the `pdftotext` command; text only |
| `.md` / `.txt` | `# Title` starts a slide, `- ` lines are bullets, `Notes:` starts speaker notes |
| folder of slide `.html` files | for example a Claude Slides artifact's `project/slides/` |

### Try it without Claude

```sh
cd ~/.claude/skills/scenecraft
scripts/build.sh out/gallery.html "World gallery" assets/examples/gallery.js
open out/gallery.local.html          # every library world, one after another
```

## How it works

```mermaid
flowchart LR
  A[Your scene files<br>text, beats, worlds] --> B[scripts/build.sh]
  E[Engine + environment kit<br>+ world library] --> B
  B --> C[One HTML file]
  C --> D[Browser: three.js draws<br>each scene live]
  C --> F[scripts/shot.sh and gif.sh<br>stills and GIFs for checking]
```

A talk is a list of scenes. A scene has two halves:

- **Text:** a title, up to four *beats* (one click each) with speaker notes, text blocks, and labels.
- **A world:** camera positions (one per beat) and a `build` function that creates the 3D objects and says how they change as each beat plays.

```js
SC.push({...WORLDS.gyro({labels:['Plan','Build','Measure','Learn']}),   // the world, from the library
  id:'cycle', title:'The cycle', kind:4,                                // the text
  beats:[{dur:2.4,note:'Draw the loop.'},{dur:2,note:'Each turn is faster.'}],
  layers:[{b:[0,1],z:'tl',h:'<p class="eb">How we work</p><h2>The cycle</h2>'}]});
```

On every frame the engine eases the camera toward the current beat's position, runs the world's update, renders the scene (twice when there is water, once from a mirrored camera for the reflections), then applies bloom, tone mapping and the transition.

## Making your own scenes

There are three levels, and a talk usually mixes them:

1. **Use a library world** and pass your own labels, as above.
2. **Adapt one:** copy its function out of `assets/library/worlds.js`, `worlds2.js` or `worlds3.js` into your scene file and change the geometry. Each is ten to thirty lines.
3. **Build a new world:** write `cams` and `build` yourself with the helpers in [references/scene-api.md](references/scene-api.md) (instancing, glow, sky, ocean, islands). `assets/examples/starter-any-topic.js` is a working four-scene talk to start from.

To share a world you built, give it the library shape (`WORLDS.name = (options) => ...`) as described in [references/worlds.md](references/worlds.md), and send a pull request.

## What is inside

| Path | What it is |
|---|---|
| `SKILL.md` | The instructions Claude follows: story first, one visual idea per scene, build, look at every scene, publish |
| `assets/engine/` | The engine, the environment kit (ocean, skies, land, under water) and the music |
| `assets/library/` | The ninety ready-made worlds, and `props.js`: ground, trees, houses, people, weather |
| `assets/examples/` | `starter-any-topic.js` (a blank four-scene talk), `gallery.js` (every world), `down.js` (the showcase talk), `example-scenes.js` (three finished scenes) |
| `scripts/build.sh` | Assembles one HTML file from the engine and your scene files |
| `scripts/portfolio.py` | Turns pictures, a portfolio.md or a GitHub name into a talk |
| `scripts/slides_in.py` | Reads an existing slideshow and writes an outline and a first-draft scene file |
| `scripts/shot.sh`, `sheet.sh`, `gif.sh` | Render a still of any scene, tile four stills, or render a scene in motion as a GIF |
| `references/` | The scene format, the world library, the environment options, and lessons learned |

## Requirements

- A browser with WebGL2. The page loads three.js r128 from cdnjs and three typefaces from Google Fonts, so it needs a network connection.
- For the scripts: `python3`; a Chromium build for `shot.sh` and `gif.sh` (Playwright's cache, Google Chrome, or `CHROMIUM_PATH`); `ffmpeg` for `sheet.sh` and `gif.sh`.

## Notes

- The images above were rendered by the scripts in this repository on a software renderer. Frame rate in a real browser depends on your GPU; water scenes draw the world twice.
- The figures in `example-scenes.js` were written from memory for a demonstration talk. Check them before reusing.

## Credits

The engine, shaders, worlds and scripts in this repository were written for this project. It builds on:

- [three.js](https://threejs.org) (MIT), loaded from a CDN and not bundled
- Instrument Serif, Inter and JetBrains Mono (SIL Open Font License), loaded from Google Fonts
- The ACES filmic tone-mapping curve fit published by Krzysztof Narkowicz
- Standard graphics techniques: value noise, Gerstner waves, Schlick's Fresnel approximation and planar reflections

## License

MIT. See [LICENSE](LICENSE).
