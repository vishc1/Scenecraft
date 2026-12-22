# Portfolios

When someone gives you their work (a folder of pictures, a CV, a website, a GitHub name) and wants a portfolio, make one from it.

1. **Collect only what they gave you.** From a PDF, website or CV, copy the facts into a `portfolio.md` in the format shown by `scripts/portfolio.py --help` (or `assets/examples/portfolio/portfolio.md`). Keep their wording. Never invent a project, client, date or number; leave a field out if it is missing, and ask about gaps that matter.
2. **Pick a style with them**: japan, night, island, snow, home, nature, city, space, castle, beach, autumn. Each sets worlds, sky, colours, typefaces and music.
3. **Build**
   ```sh
   python3 scripts/portfolio.py <folder | portfolio.md | portfolio.json | github:name> --style japan --out out/scenes.js
   scripts/build.sh out/portfolio.html "Their Name" out/scenes.js
   ```
   Pictures are shrunk and stored inside the page. Up to three hang in each hall; nine projects by default (`--max`).
4. **Look at every scene**, then improve it: the script gives a sound first version, not a finished one. Swap a world for one that fits the person, write tighter captions, give the best project its own scene. Developers without screenshots get title cards; offer to add pictures.
5. **Before it goes public**, tell them what personal details are on it (email, phone, address) and let them decide.
