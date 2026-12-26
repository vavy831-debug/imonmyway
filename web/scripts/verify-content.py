"""Compare built static HTML with the source archive. Run after npm run build (beautifulsoup4 required)."""
from bs4 import BeautifulSoup
from pathlib import Path
import hashlib, json, re
WEB=Path(__file__).resolve().parents[1]
ROOT=WEB.parent
BUILD=WEB/'.next/server/app'
def parse(p): return BeautifulSoup(p.read_text(encoding='utf8'),'html.parser')
def norm(s): return re.sub(r'\s+',' ',s).strip()
def text(el):
 for br in el.select("br"): br.replace_with("\n")
 return norm(el.get_text())
def grouped(s,selector): return [(el.name,text(el)) for el in s.select(selector)]
def check(a,b,label):
 if a!=b:
  print(label, 'FAIL', len(a),len(b))
  for i,(x,y) in enumerate(zip(a,b)):
   if x!=y:
    print(f'first difference #{i}:\n{str(x)[:600]}\n{str(y)[:600]}');break
  raise AssertionError(label)
 print(label,'OK',len(a))
old=sorted((ROOT/'poems').glob('*/index.html'))
new=sorted((BUILD/'poems').glob('*.html'))
check(sorted(p.parent.name for p in old),sorted(p.stem for p in new),'Poem route count and slugs')
for p in old:
 slug=p.parent.name
 a=parse(p);b=parse(BUILD/'poems'/f'{slug}.html')
 check([a.h1.get_text()],[b.h1.get_text()],slug+' title')
 def lines(s):
  return [[sp.get_text() for sp in p.select('span')] or [p.get_text()] for p in s.select('main article p')]
 check(lines(a),lines(b),slug+' exact stanza/line text')
oldbook=parse(ROOT/'itaka/index.html');newbook=parse(BUILD/'itaka.html')
check(grouped(oldbook,'main h1, main h2, main h3, main p, main blockquote'),grouped(newbook,'main h1, main h2, main h3, main p, main blockquote'),'Book titles and paragraphs (whitespace normalized)')
check([x['id'] for x in oldbook.select('main [id]')],[x['id'] for x in newbook.select('main [id]')],'Book chapter and note anchor IDs')
check(grouped(parse(ROOT/'articles/creator/index.html'),'main h1, main h2, main h3, main p'),grouped(parse(BUILD/'articles/creator.html'),'main h1, main h2, main h3, main p'),'Article titles and paragraphs (whitespace normalized)')
oldhome=parse(ROOT/'index.html');newhome=parse(BUILD/'index.html')
check([x['id'] for x in oldhome.select('main > section')],[x['id'] for x in newhome.select('main > section')],'Homepage section order')
for a,b in zip(oldhome.select('main > section'),newhome.select('main > section')):
 check([text(x) for x in a.select('h1,h2,h3,h4,p,li')],[text(x) for x in b.select('h1,h2,h3,h4,p,li')],'Homepage headings/paragraphs '+a['id'])
for filename in ['itaka.pdf','itaka.fb2']:
 check([hashlib.sha256((ROOT/'itaka'/filename).read_bytes()).hexdigest()],[hashlib.sha256((WEB/'public/downloads'/filename).read_bytes()).hexdigest()],filename+' bytes')
print('All content checks passed.')
