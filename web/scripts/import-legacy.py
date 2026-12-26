"""One-time import from the original archive. Requires beautifulsoup4; no old file is modified."""
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString, Tag
import json, re, base64, shutil
from collections import defaultdict
ROOT=Path(__file__).resolve().parents[2]
WEB=ROOT/'web'
def parse(p): return BeautifulSoup((ROOT/p).read_text(encoding='utf8'),'html.parser')
def save(p,data): (WEB/p).write_text(data,encoding='utf8')
def dump(p,data): save(p,json.dumps(data,ensure_ascii=False,indent=2)+'\n')
def txt(el): return el.get_text()
def meta(s,key):
    el=s.find('meta',attrs={'property':key}) or s.find('meta',attrs={'name':key})
    return el.get('content','') if el else ''
def seo(s): return dict(title=txt(s.title),description=meta(s,'description') or meta(s,'og:description'),ogTitle=meta(s,'og:title'),ogDescription=meta(s,'og:description'))
def stanza(el): return '\n'.join(txt(t) for t in el.select('span')) or txt(el)
def body(el): return '\n\n'.join(stanza(p) for p in el.select('p'))
def link(t): return dict(label=txt(t),href=t['href'].replace('/itaka/itaka.','/downloads/itaka.').rstrip('/') or '/',**({'download':t.get('download')} if t.has_attr('download') else {}),**({'ariaLabel':t['aria-label']} if t.has_attr('aria-label') else {}),**({'external':True} if t.get('target')=='_blank' else {}))
s=parse('index.html')
poems=[]
for a in s.select('.pcard'):
    slug=a['data-id']; p=parse(f'poems/{slug}/index.html')
    data=dict(title=txt(p.h1),slug=slug,description=meta(p,'og:description'),body=body(p.article),cycle=a['data-cycle'],cardLabel=txt(a.select_one('span.mono')),tags=a['data-tags'].split('|'),illustration=dict(scene=a['data-scene'],seed=int(a['data-seed']),options=json.loads(a['data-opts'])),partMarkers=[i for i,t in enumerate(p.article.select('p')) if t.get('class')==['num']],navigation=[link(x) for x in p.main.select('nav')[-1].select('a')],seo=seo(p))
    assert data['body']==body(s.select_one('#src-'+slug)),slug
    dump(f'content/poems/{slug}.json',data); poems.append(slug)
def heading(el):
    em=el.em
    return dict(before=''.join(str(t) for t in el.children if isinstance(t,NavigableString)),em=txt(em) if em else '',breakBefore=bool(el.br))
sections={}
for sec in s.select('section.sec'):
    sections[sec['id']]=dict(number=txt(sec.select_one('.label b')),label=txt(sec.select_one('.label span')),heading=heading(sec.h2))
def rows(id):
    return [dict(label=txt(x.select_one('.k')),text=txt(x.select_one('.v'))) for x in s.select(f'#{id} .rows li')]
def cells(id):
    result=[]
    for x in s.select(f'#{id} .cell'):
        result.append(dict(labels=[txt(t) for t in x.select('.n span')] or [txt(x.select_one('.mono'))],title=txt(x.h3),text=txt(x.p),**({'quote':txt(x.q)} if x.q else {})))
    return result
for id in ['view','science','philosophy']: sections[id]['rows']=rows(id)
for id in ['craft','projects','philosophy']: sections[id]['cards']=cells(id)
for id in ['view','craft','science','inner-work']:
    el=s.select_one(f'#{id} .lede')
    if el: sections[id]['lead']=txt(el)
lit=s.select_one('#literature')
book=lit.select_one('.book')
sections['literature'].update(book=dict(kicker=txt(book.select_one('.mono')),title=txt(book.h3),description=txt(book.p),coverAlt=book.img['alt'],coverLabel=book.select_one('.cover')['aria-label'],actions=[link(a) for a in book.select('.book-actions a')],more=link(book.select_one('.more-poems'))),article=dict(kicker=txt(lit.select('.rv')[-1].select_one('.mono')),title=txt(lit.select('.rv')[-1].h3),description=txt(lit.select('.rv')[-1].p),action=link(lit.select('.rv')[-1].a)))
iw=s.select_one('#inner-work')
sections['inner-work'].update(course=link(iw.select('.lede')[1].a),overview=dict(title=txt(iw.select_one('.inner-overview summary')).strip(),paragraphs=[txt(p) for p in iw.select('.inner-overview p')]),spaces=[dict(kicker=txt(d.select_one('summary .mono')),title=txt(d.h3),text=txt(d.p),tags=[txt(t) for t in d.select('.inner-tags span')],tagLabel=d.select_one('.inner-tags')['aria-label'],actions=[link(a) for a in d.select('.project-body a')]) for d in iw.select('[data-project]')])
quotes=json.loads(re.search(r'var QUOTES = (\[.*?\]);',str(s),re.S)[1])
sections['philosophy'].update(readingLabel=txt(s.select_one('#philosophy .sub')),quotes=quotes,quoteLabel=txt(s.select_one('.thought-bar span:nth-child(2)')),quoteButton=txt(s.select_one('#next')))
preface=s.select_one('.preface')
preface_ids=['noyabr','chai','slova']
for id,a in zip(preface_ids,preface.select('article')): dump(f'content/preface/{id}.json',dict(title=txt(a.h3),slug=id,description=stanza(a.select_one('p')),body=body(a)))
sections['poems'].update(prefaceLabel=txt(preface.select_one('.mono')),preface=preface_ids,notes=[dict(label=txt(x.span),text=txt(x.p)) for x in s.select('#poems .notes > div')],cycles=[dict(number=txt(x.select_one('.cycle-head span')),title=txt(x.h3),description=txt(x.select_one('.cycle-head p')),poems=[a['data-id'] for a in x.select('.pcard')]) for x in s.select('.cycle')])
sections['contact'].update(email=txt(s.select_one('#mail')),copy=txt(s.select_one('#copy')))
hero=s.select_one('#home')
site=dict(author='Юрий Ефименко',baseUrl='https://imonmyway.vercel.app',seo=seo(s),verification=meta(s,'google-site-verification'),brand=txt(s.select_one('.brand')),nav=[dict(id=a['href'][1:],number=txt(a.span),label=''.join(str(t) for t in a.children if isinstance(t,NavigableString))) for a in s.select('.links a')],hero=dict(kicker=txt(hero.select_one('.mono')),name=[txt(x) for x in hero.h1.select('span')],manifest=txt(hero.select_one('.manifest')),cue=txt(hero.select_one('.cue')),portraitAlt=hero.img['alt']),sections=sections,poemOrder=poems,footer=dict(author='Юрий Ефименко / Yurii Yefimenko',top=txt(s.footer.a)))
dump('content/site.json',site)
portrait=hero.img['src']; mime,raw=portrait.split(',',1)
ext='jpg' if 'jpeg' in mime else 'png' if 'png' in mime else 'webp'
(WEB/f'public/images/portrait.{ext}').write_bytes(base64.b64decode(raw))
for orig,dest in [('aegean.png','public/images/aegean.png'),('itaka/cover.jpg','public/images/itaka-cover.jpg'),('itaka/serif.ttf','public/fonts/itaka-serif.ttf'),('itaka/OFL.txt','public/fonts/itaka-OFL.txt'),('itaka/itaka.pdf','public/downloads/itaka.pdf'),('itaka/itaka.fb2','public/downloads/itaka.fb2'),('yandex_b8f0297ff8c3d947.html','public/yandex_b8f0297ff8c3d947.html')]: shutil.copyfile(ROOT/orig,WEB/dest)
# Markdown: ordinary headings, paragraphs, links and emphasis. Comments carry only reader anchors/layout roles.
def esc(st): return st.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;').replace('\\','\\\\').replace('*','\\*').replace('_','\\_').replace('[','\\[').replace(']','\\]').replace('`','\\`')
def inline(el):
    if isinstance(el,NavigableString): return esc(str(el))
    children=''.join(inline(c) for c in el.children)
    if el.name=='br': return '\n'
    if el.name in ['i','em']: return '*'+children+'*'
    if el.name in ['b','strong']: return '**'+children+'**'
    if el.name=='sup': return '[^'+el['id'].removeprefix('ref')+']'
    if el.name=='a': return '['+children+'](<'+link(el)['href']+'>)'
    return children
def block(el,extras=None):
    info=dict(extras or {})
    if el.get('id'): info['id']=el['id']
    if el.get('class'): info['role']=' '.join(el['class'])
    if el.get('style'): info['role']='attribution'
    raw=inline(el)
    if el.name in ['h1','h2','h3','h4']: raw='#'*int(el.name[1])+' '+raw
    if el.name=='blockquote': raw='\n'.join('> '+x for x in raw.splitlines())
    if info: raw='<!-- '+json.dumps(info,ensure_ascii=False)+' -->\n'+raw
    return raw
def md(p,metadata,blocks): save(p,'---\n'+json.dumps(metadata,ensure_ascii=False,indent=2)+'\n---\n\n'+'\n\n'.join(blocks)+'\n')
ar=parse('articles/creator/index.html')
md('content/articles/creator.md',dict(slug='creator',title=txt(ar.h1),date='2026-12-22',description=meta(ar,'og:description'),seo=seo(ar),back=link(ar.main.nav.a)),[block(x) for x in ar.main.find_all(recursive=False) if x.name not in ['nav','h1']])
bk=parse('itaka/index.html')
start=bk.select_one('#start'); credits=bk.select_one('#credits')
blocks=[block(x) for x in bk.main.find_all(recursive=False) if x.name!='div']
blocks += [block(x,{'section':'credits'} if i==0 else {}) for i,x in enumerate(credits.find_all('p',recursive=False))]
md('content/book/itaka.md',dict(slug='itaka',title=txt(start.h1),author=txt(start.p),description=meta(bk,'description'),seo=seo(bk),coverAlt=start.img['alt'],back=link(bk.select_one('header nav > a')),tocLabel=txt(bk.select_one('summary')),toc=[dict(label=txt(x),href=x['href']) for x in bk.select('header details a')],controls=dict(less=txt(bk.select_one('#less')),more=txt(bk.select_one('#more')),theme=txt(bk.select_one('#theme')),day='День'),creditLinks=[link(a) for a in credits.find_all('a',recursive=False)]),blocks)
# Pure drawing routines, moved to a JavaScript module and called by a React canvas component.
source=(ROOT/'index.html').read_text()
noir=source[source.index('var NOIR = '):source.index('\n(function () {\n  "use strict";',source.index('var NOIR = '))]
# Keep the procedural source in an isolated graphics module; type the public interface and internals below.
save('lib/noir-legacy.js',noir.replace('var NOIR =','const NOIR =',1)+'\nexport const renderNoir = NOIR.render;\n')
# CSS keeps the original rules; scoped to each React route via CSS Modules.
save('styles/home-source.css',s.style.get_text())
save('styles/poem-source.css',parse('poems/aegean/index.html').style.get_text())
save('styles/article-source.css',ar.style.get_text())
save('styles/book-source.css',(ROOT/'itaka/read.css').read_text().replace('url(serif.ttf)','url(/fonts/itaka-serif.ttf)'))
