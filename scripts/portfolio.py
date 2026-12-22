#!/usr/bin/env python3
"""Turn somebody's work into a 3D portfolio talk.

usage: portfolio.py <source> --out scenes.js [--style japan] [--name "Your Name"] [--role "What you do"]
       scripts/build.sh out/portfolio.html "Your Name" scenes.js

<source> can be:
  portfolio.md       the simple text format below (pictures are paths next to the file)
  portfolio.json     {name, role, about, projects:[{title, image, text, year, link}], experience:[{when, role, place}],
                      skills:[...], contact:[...]}
  a folder           with a portfolio.md / portfolio.json in it, or only pictures: every picture becomes a project,
                     named after its file (01-my-poster.jpg -> "My poster")
  github:<username>  public repositories, most starred first (uses GitHub's public API; needs a network connection)

portfolio.md:
  # Ada Lovelace
  Mathematician and writer
  > One or two sentences about you.
  ## Projects
  ### The Analytical Engine notes
  ![](engine.jpg)
  What it is, in a sentence or two.
  Year: 1843
  Link: example.com/notes
  ## Experience
  - 1842 - 1843 | Translator | Scientific Memoirs
  ## Skills
  - Mathematics, Writing, Music
  ## Contact
  - ada@example.com

--style  japan, night, island, snow, home, nature, city, space, castle, beach, autumn (default: night)
--max    at most this many projects (default 9)
Only facts in the source are used: nothing is invented. Pictures are shrunk and stored inside the page, so the
result is one file. Shrinking uses `sips` (macOS), Pillow or ImageMagick, whichever is there.
"""
import sys, os, re, json, base64, subprocess, shutil, tempfile, argparse, mimetypes, urllib.request

STYLES = {
    # open, about, close, sky of the gallery, music, ambient, palette, typefaces
    'japan':  dict(open='torii', about='zen', close='pagoda', sky='sakura', music='koto', amb='river', ink='160d10', accent='e8503a', accent2='f6b4c8', display='Shippori Mincho', weight=600, body='Zen Kaku Gothic New'),
    'night':  dict(open='nightsky', about='campfire', close='lanterns', sky='golden', music='night', amb='crickets', ink='070b16', accent='ffb45e', accent2='8ab8ff', display='Fraunces', weight=500, body='Figtree'),
    'island': dict(open='island', about='beach', close='voyage', sky='tropic', music='ocean', amb='waves', ink='06222c', accent='ff8a4a', accent2='3ad0c4', display='Josefin Sans', weight=600, body='Karla'),
    'snow':   dict(open='cabin', about='bedroom', close='northern', sky='snowday', music='winter', amb='wind', ink='0c1826', accent='e8604a', accent2='a8d8ff', display='Young Serif', weight=400, body='Nunito Sans'),
    'home':   dict(open='backyard', about='bedroom', close='suburb', sky='bluebird', music='sunny', amb='birds', ink='14201a', accent='f08a3a', accent2='7ac8a0', display='Bricolage Grotesque', weight=600, body='Nunito Sans'),
    'nature': dict(open='forest', about='meadow', close='waterfall', sky='harvest', music='wonder', amb='birds', ink='0e1a10', accent='f0b03a', accent2='8ad07a', display='Gloock', weight=400, body='Figtree'),
    'city':   dict(open='tokyo', about='bedroom', close='skyline', sky='bluebird', music='neon', amb='rain', ink='0a0816', accent='ff4a8a', accent2='3ad8ff', display='Space Grotesk', weight=600, body='Space Grotesk'),
    'space':  dict(open='moonbase', about='orbit', close='mars', sky='bluebird', music='space', amb='deep', ink='05070c', accent='ff9a4a', accent2='7ab0ff', display='Chakra Petch', weight=600, body='Exo 2'),
    'castle': dict(open='castle', about='library', close='temple', sky='golden', music='adventure', amb='wind', ink='16100c', accent='e0a03a', accent2='c8483a', display='Cormorant', weight=600, body='Alegreya Sans'),
    'beach':  dict(open='beach', about='island', close='balloons', sky='tropic', music='sunny', amb='waves', ink='0a2430', accent='ff7a5a', accent2='4ad0d8', display='Outfit', weight=600, body='Outfit'),
    'autumn': dict(open='autumn', about='campfire', close='mountain', sky='harvest', music='calm', amb='wind', ink='1c1008', accent='f0923a', accent2='e8c45a', display='Lora', weight=600, body='Source Sans 3'),
}
PICS = ('.jpg', '.jpeg', '.png', '.webp', '.gif', '.heic', '.tif', '.tiff', '.bmp')
BEATS = {'orbit': 4, 'lanterns': 3, 'northern': 3, 'voyage': 3, 'balloons': 3, 'mountain': 3}


def die(m):
    print('portfolio: ' + m, file=sys.stderr); sys.exit(2)


def esc(s):
    return (str(s or '').replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;'))


def nice(fn):
    s = re.sub(r'^[\d\s_.-]+', '', os.path.splitext(os.path.basename(fn))[0]) or os.path.splitext(os.path.basename(fn))[0]
    s = re.sub(r'[_-]+', ' ', s).strip()
    return s[:1].upper() + s[1:]


# ---------- readers ----------
def read_md(path):
    d = dict(name='', role='', about='', projects=[], experience=[], skills=[], contact=[])
    sec, cur = 'top', None
    for raw in open(path, encoding='utf-8-sig'):
        t = raw.strip()
        if not t:
            continue
        if re.match(r'^#\s+', t):
            d['name'] = t.lstrip('# ').strip(); continue
        if re.match(r'^##\s+', t):
            h = t.lstrip('# ').strip().lower(); cur = None
            sec = ('projects' if re.search(r'project|work|portfolio|case', h) and not re.search(r'experience|history', h) else
                   'experience' if re.search(r'experience|history|job|education|career', h) else
                   'skills' if re.search(r'skill|tool|stack', h) else 'contact' if re.search(r'contact|link|find|reach', h) else
                   'about' if re.search(r'about|bio|profile', h) else 'other')
            continue
        if re.match(r'^###\s+', t):
            if sec == 'projects':
                cur = dict(title=t.lstrip('# ').strip(), text=''); d['projects'].append(cur)
            continue
        m = re.match(r'^!\[([^\]]*)\]\(([^)\s]+)[^)]*\)', t)
        if m:
            if cur is not None and not cur.get('image'):
                cur['image'] = m[2]
            elif sec == 'projects':
                d['projects'].append(dict(title=m[1] or nice(m[2]), image=m[2], text=''))
            continue
        item = re.sub(r'^[-*+]\s+', '', t)
        if sec == 'top':
            if t.startswith('>'):
                d['about'] = (d['about'] + ' ' + t.lstrip('> ')).strip()
            elif not d['role']:
                d['role'] = item
            else:
                d['about'] = (d['about'] + ' ' + item).strip()
        elif sec == 'about':
            d['about'] = (d['about'] + ' ' + t.lstrip('> ')).strip()
        elif sec == 'projects' and cur is not None:
            k = re.match(r'^(year|date|link|url|role)\s*:\s*(.+)$', item, re.I)
            if k:
                cur[{'date': 'year', 'url': 'link'}.get(k[1].lower(), k[1].lower())] = k[2].strip()
            else:
                cur['text'] = (cur['text'] + ' ' + item).strip()
        elif sec == 'experience':
            p = [x.strip() for x in item.split('|')]
            d['experience'].append(dict(when=p[0] if len(p) > 1 else '', role=p[1] if len(p) > 1 else p[0], place=p[2] if len(p) > 2 else ''))
        elif sec == 'skills':
            d['skills'] += [x.strip() for x in re.split(r'[,;]', item) if x.strip()]
        elif sec == 'contact':
            d['contact'].append(re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'\1: \2', item))
    return d


def read_folder(p):
    for f in ('portfolio.json', 'portfolio.md', 'Portfolio.md', 'README.md'):
        q = os.path.join(p, f)
        if os.path.exists(q):
            return read_any(q)
    pics = sorted(f for f in os.listdir(p) if f.lower().endswith(PICS) and not f.startswith('.'))
    if not pics:
        die('no portfolio.md, portfolio.json or pictures in ' + p)
    return dict(name='', role='', about='', experience=[], skills=[], contact=[],
                projects=[dict(title=nice(f), image=f, text='') for f in pics]), p


def read_github(user):
    if not re.fullmatch(r'[A-Za-z0-9-]{1,39}', user):
        die('that is not a GitHub username: ' + user)

    def get(u):
        r = urllib.request.Request('https://api.github.com' + u, headers={'User-Agent': 'scenecraft', 'Accept': 'application/vnd.github+json'})
        with urllib.request.urlopen(r, timeout=20) as f:
            return json.load(f)
    try:
        u, rs = get('/users/' + user), get('/users/%s/repos?per_page=100&sort=pushed' % user)
    except Exception as e:
        die('GitHub did not answer: %s' % e)
    rs = sorted([r for r in rs if not r['fork'] and not r['archived']], key=lambda r: (r['stargazers_count'], bool(r['description']), r['pushed_at']), reverse=True)
    langs = {}
    for r in rs:
        if r['language']:
            langs[r['language']] = langs.get(r['language'], 0) + 1
    pr = [dict(title=r['name'].replace('-', ' ').replace('_', ' '), text=r['description'] or '', year=r['pushed_at'][:4], link='github.com/' + r['full_name'],
               role=' · '.join(x for x in [r['language'] or '', ('%d stars' % r['stargazers_count']) if r['stargazers_count'] else ''] if x)) for r in rs]
    return dict(name=u.get('name') or user, role=u.get('bio') or '', about='', projects=pr, experience=[],
                skills=sorted(langs, key=lambda k: -langs[k])[:8], contact=['github.com/' + user] + ([u['blog']] if u.get('blog') else []))


def read_any(src):
    if src.startswith('github:'):
        return read_github(src[7:]), '.'
    if os.path.isdir(src):
        return read_folder(src)
    if not os.path.exists(src):
        die('not found: ' + src)
    base = os.path.dirname(os.path.abspath(src))
    if src.lower().endswith('.json'):
        d = json.load(open(src, encoding='utf-8'))
        for k, v in dict(name='', role='', about='', projects=[], experience=[], skills=[], contact=[]).items():
            d.setdefault(k, v)
        return d, base
    if src.lower().endswith(('.md', '.txt', '.markdown')):
        return read_md(src), base
    die('give a .md, .json, a folder or github:<username>. For a PDF or website, copy the facts into portfolio.md first (Claude can do that for you).')


# ---------- pictures ----------
def picture(path, side=1400):
    """return a data: URI no larger than `side` pixels, or None with a warning"""
    tmp = tempfile.mkdtemp(); out = os.path.join(tmp, 'p.jpg'); ok = False
    try:
        import PIL.Image as I, PIL.ImageOps as O
        im = O.exif_transpose(I.open(path)); im.thumbnail((side, side))
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA'); bg = I.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
        im.convert('RGB').save(out, quality=84); ok = True
    except Exception:
        for cmd in (['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '84', '-Z', str(side), path, '--out', out],
                    ['magick', path, '-auto-orient', '-background', 'white', '-flatten', '-resize', '%dx%d>' % (side, side), '-quality', '84', out]):
            if shutil.which(cmd[0]) and subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).returncode == 0 and os.path.exists(out):
                ok = True; break
    if not ok:
        mt = mimetypes.guess_type(path)[0] or ''
        if mt in ('image/jpeg', 'image/png', 'image/webp', 'image/gif') and os.path.getsize(path) < 1500000:
            out = path
        else:
            print('note: could not shrink %s; left out' % path, file=sys.stderr); shutil.rmtree(tmp, ignore_errors=True); return None
    else:
        mt = 'image/jpeg'
    b = base64.b64encode(open(out, 'rb').read()).decode(); shutil.rmtree(tmp, ignore_errors=True)
    return 'data:%s;base64,%s' % (mt, b)


# ---------- writer ----------
def scene(world, opts, fields):
    return 'SC.push({...WORLDS.%s(%s),%s});\n' % (world, json.dumps(opts, ensure_ascii=False).replace('</', '<\\/'), ','.join('%s:%s' % (k, v if k == 'raw' else json.dumps(v, ensure_ascii=False).replace('</', '<\\/')) for k, v in fields.items()))


def beats(notes, dur=3):
    return [dict(dur=dur, note=n) for n in notes]


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('source'); a.add_argument('--out', required=True); a.add_argument('--style', default='night', choices=sorted(STYLES))
    a.add_argument('--name'); a.add_argument('--role'); a.add_argument('--max', type=int, default=9); a.add_argument('--no-music', action='store_true')
    o = a.parse_args(); d, base = read_any(o.source); s = STYLES[o.style]
    name = o.name or d['name'] or 'Portfolio'; role = o.role or d['role']
    w = ['/* Made by portfolio.py. Style: %s. Edit freely, then: scripts/build.sh out/portfolio.html "%s" <this file> */\n' % (o.style, name.replace('*/', '')),
         'Object.assign(THEME,{ink:0x%s,paper:0xfbf8f2,accent:0x%s,accent2:0x%s,soft:0xf0ece4,display:%s,weight:%d,body:%s});\n' % (s['ink'], s['accent'], s['accent2'], json.dumps(s['display']), s['weight'], json.dumps(s['body']))]
    if not o.no_music:
        w.append("MUSIC.theme='%s'; MUSIC.ambient='%s'; MUSIC.volume=.32;\n" % (s['music'], s['amb']))
    size = 168 if len(name) < 13 else 130 if len(name) < 20 else 100
    w.append(scene(s['open'], dict(tags=[]), dict(id='open', title=name, kind=0, foot=True, beats=beats(['Say hello. ' + (role or ''), 'What you do, in one sentence.', 'Move on to the work when you are ready.']),
             layers=[dict(b=[0, 2], z='bl', h='<h1 style="font-size:%dpx;max-width:1300px">%s</h1>%s' % (size, esc(name), '<p class="lede" style="margin-top:22px;max-width:900px" data-b="0">%s</p>' % esc(role) if role else ''))])))
    if d['about'] or d['skills']:
        n = BEATS.get(s['about'], 3); sk = ''.join('<span style="display:inline-block;border:1px solid var(--line);background:rgba(0,0,0,.28);border-radius:999px;padding:10px 24px;margin:0 12px 14px 0">%s</span>' % esc(x) for x in d['skills'][:12])
        lay = [dict(b=[0, n - 1], z='bl', h=(('<p class="lede" style="max-width:860px;color:var(--paper)">%s</p>' % esc(d['about'][:330])) if d['about'] else '') + (('<div class="body" style="margin-top:30px;max-width:980px;color:var(--paper)" data-b="%d">%s</div>' % (1 if d['about'] else 0, sk)) if sk else ''))]
        w.append(scene(s['about'], dict(tags=[]), dict(id='about', title='About', kind=1, foot=True, beats=beats([d['about'] or 'About you.', 'Skills: ' + ', '.join(d['skills']) if d['skills'] else 'More about you.', 'Next, the work.', ''][:n]), layers=lay)))
    pr = d['projects'][:o.max]; dropped = len(d['projects']) - len(pr); miss = 0; sizes = 0
    if not pr:
        print('note: no projects found in the source', file=sys.stderr)
    groups = [pr[i:i + 3] for i in range(0, len(pr), 3)]
    if len(groups) > 1 and len(groups[-1]) == 1 and len(groups[-2]) == 3:
        groups[-2:] = [groups[-2][:2], [groups[-2][2], groups[-1][0]]]
    for gi, g in enumerate(groups):
        it = []; lay = []; nt = []
        for i, p in enumerate(g):
            src = None
            if p.get('image'):
                q = p['image'] if os.path.isabs(p['image']) else os.path.join(base, p['image'])
                if p['image'].startswith('data:'):
                    src = p['image']
                elif os.path.exists(q):
                    src = picture(q)
                else:
                    print('note: picture not found: %s' % p['image'], file=sys.stderr)
            miss += src is None; sizes += len(src or '')
            it.append(dict(title=p.get('title', ''), **({'src': src} if src else {})))
            meta = ' · '.join(esc(x) for x in [p.get('year'), p.get('role'), p.get('link')] if x)
            lay.append(dict(b=[i, i], z='bl', h='<h2 style="font-size:76px;max-width:640px">%s</h2>%s%s' % (esc(p.get('title', '')), '<p class="body" style="margin-top:16px;max-width:560px;color:var(--paper)">%s</p>' % esc((p.get('text') or '')[:240]) if p.get('text') else '', '<p class="lab hi" style="margin-top:16px">%s</p>' % meta if meta else '')))
            nt.append('%s. %s%s' % (p.get('title', ''), p.get('text') or '', ' Link: ' + p['link'] if p.get('link') else ''))
        w.append(scene('gallery', dict(items=it, sky=s['sky'], visitors=False), dict(id='work%d' % (gi + 1), title='Work' if len(groups) == 1 else 'Work %d' % (gi + 1), kind=[4, 3, 2][gi % 3], foot=False, scrimS=True, beats=beats(nt), layers=lay)))
    ex = d['experience'][:6]
    if 2 <= len(ex) < 5:
        it = [dict(label=e.get('role', ''), value=3 + i, show=e.get('when', ''), note=e.get('place', '')) for i, e in enumerate(reversed(ex))]
        w.append(scene('towers', dict(items=it), dict(id='path', title='Experience', kind=3, beats=beats(['; '.join('%s %s %s' % (e.get('when', ''), e.get('role', ''), e.get('place', '')) for e in reversed(ex)), '']), layers=[dict(b=[0, 1], z='tl', h='<h2>How I got here</h2>')])))
    elif len(ex) >= 5:
        lab = ['<h3>%s</h3><p class="lab hi" style="margin:6px 0 8px">%s</p><p class="lab" style="letter-spacing:0">%s</p>' % (esc(e.get('when')), esc(e.get('role')), esc(e.get('place'))) for e in reversed(ex)]
        w.append(scene('monoliths', dict(labels=lab + [None] * (6 - len(lab))), dict(id='path', title='Experience', kind=3, beats=beats(['; '.join('%s %s %s' % (e.get('when', ''), e.get('role', ''), e.get('place', '')) for e in reversed(ex)), '', '']), layers=[dict(b=[0, 2], z='tl', h='<h2>How I got here</h2>')])))
    elif ex:
        print('note: one line of experience is not enough for its own scene; left out', file=sys.stderr)
    n = BEATS.get(s['close'], 3)
    w.append(scene(s['close'], dict(tags=[]), dict(id='contact', title='Contact', kind=1, foot=True, beats=beats(['Leave this up for questions.'] + [''] * (n - 1)),
             layers=[dict(b=[0, n - 1], z='bl', h='<h1 style="font-size:130px">%s</h1>%s' % ('Let&rsquo;s talk.' if d['contact'] else 'Thank you.', ''.join('<p class="lede" style="margin-top:14px;color:var(--paper)">%s</p>' % esc(c) for c in d['contact'][:4])))])))
    os.makedirs(os.path.dirname(os.path.abspath(o.out)), exist_ok=True); open(o.out, 'w', encoding='utf-8').write('\n'.join(w))
    print('wrote %s: %d scenes, %d projects, style %s, pictures %.1f MB' % (o.out, sum(x.startswith('SC.push') for x in w), len(pr), o.style, sizes / 1e6))
    if miss:
        print('note: %d project(s) have no picture; a coloured card with the title hangs there instead' % miss)
    if dropped > 0:
        print('note: %d more project(s) left out; raise --max to include them' % dropped)


if __name__ == '__main__':
    main()
