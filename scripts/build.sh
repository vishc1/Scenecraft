#!/bin/sh
# Assemble one publishable HTML file from the engine and your scene files.
# usage: build.sh <out.html> "<Talk Title>" <scenes1.js> [scenes2.js ...]
# The result is a complete page: open it, host it, or publish it as an artifact. <out>.local.html is the same file, kept for older commands.
set -e
E="$(cd "$(dirname "$0")/../assets/engine" && pwd)"
OUT="$1"; TITLE="$2"; shift 2
[ -n "$OUT" ] && [ -n "$TITLE" ] && [ $# -ge 1 ] || { echo 'usage: build.sh <out.html> "<Talk Title>" <scenes.js>...' >&2; exit 2; }
mkdir -p "$(dirname "$OUT")"
# optional: SEARCH="two plain sentences about the talk" adds a description for search inside Claude
python3 -I - "$E" "$TITLE" "$OUT" "${SEARCH:-}" "$@" <<'PY'
import sys,html,os
E,title,out,search,*scenes=sys.argv[1:]
rd=lambda p:open(p,encoding='utf-8').read()
h=rd(E+'/head.html').replace('{{TITLE}}',html.escape(title)); cut=h.index('</style>')+8
meta='<meta name="claude:search" content="%s">\n'%html.escape(search,quote=True) if search else ''
t=h.index('</title>')+8
head=h[:t]+'\n'+meta+h[t:cut].replace('<style>','<style>[hidden]{display:none!important}\n',1); L=E+'/../library/'
js='\n'.join(rd(p) for p in [E+'/kit.js',E+'/env.js',E+'/music.js',L+'worlds.js',L+'worlds2.js',L+'worlds3.js',L+'worlds4.js',L+'props.js',*[L+f for f in ('worlds5.js','worlds6.js','worlds7.js','worlds8.js','worlds9.js') if os.path.exists(L+f)],*scenes])
open(out,'w',encoding='utf-8').write('<!doctype html>\n<html lang="en"><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'+head+'\n</head><body>'+h[cut:]+'<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>\n<script>\n'+js+'\n</script>\n<script>\n'+rd(E+'/engine.js')+'\n</script>\n</body></html>\n')
PY
LOCAL="${OUT%.html}.local.html"; cp "$OUT" "$LOCAL"
for f in "$@"; do node --check "$f" 2>/dev/null || echo "note: node --check failed or node missing for $f" >&2; done
echo "built $OUT ($(wc -c < "$OUT" | tr -d ' ') bytes) and $LOCAL"
