# Music and sound

The page makes its own music with the browser's audio engine. There are no sound files, so nothing to license and nothing to download.

```js
MUSIC.theme='auto';          // each library world picks a tune and a background sound that suit it
MUSIC.theme='koto';          // or one tune for the whole talk
MUSIC.volume=.32;            // 0 to 1, default .4
SC.push({..., music:'lofi', ambient:'rain'});   // per scene; music:null is silence
```

Put the `MUSIC` lines at the top of the first scene file. Scenes cross-fade when they open; neighbours with the same tune play on without a break. Leave `MUSIC` alone and the talk is silent.

| theme | feel | theme | feel |
|---|---|---|---|
| `calm` | slow, warm keys | `winter` | bells in three-time |
| `koto` | plucked, Japanese scale, flute | `jazz` | walking bass, brushes |
| `lofi` | relaxed beat, soft keys | `space` | very slow, wide |
| `ocean` | pads and flute, waves | `adventure` | strings, horn, drums |
| `night` | quiet, crickets | `neon` | synth pulse |
| `wonder` | plucked arpeggios, bells | `lullaby` | music box |
| `epic` | strings and big drums | `playful` | bouncy mallets |
| `sunny` | strummed, birds | `tension` | low pulse, heartbeat |

Background sounds: `waves wind rain fire birds crickets river city deep`.

Browsers only allow sound after a click or key press, so it starts on the presenter's first step. `M` or the Sound button turns it off and on. Keep it quiet under a speaker: .25 to .35. Tell the user that the talk has sound, and offer a silent version for formal settings.

`MUSIC.render(name, seconds)` returns the samples of a theme, for checking loudness without playing it. To add a theme, copy an entry in `MT` in `assets/engine/music.js`: tempo, key (`root` as a MIDI note), scale, chord steps, and which instruments play. Notes always come from the scale and the bar's chord.
