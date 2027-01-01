#!/usr/bin/env python3
"""Translate generated static HTML using reviewed exact-string Korean dictionaries.
English is canonical source. Only owned UI/copy is translated; publications and
their citation metadata remain in the original language. Shared assets are not copied.
"""
import html, json, re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

ROOT=Path(__file__).resolve().parent
ORIGIN='https://deepmathlab.github.io/'
PAGES={'index.html','home.html','research.html','publications.html','education.html','atlas.html','people.html','talks.html','news.html','outreach.html','join.html','contact.html','resources.html','404.html'}
VOID={'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
MAP={}
for path in sorted((ROOT/'localization').glob('ko-*.json')):
    MAP.update(json.loads(path.read_text(encoding='utf-8')))
def tr(value):
    if value is None:return value
    txt=value.strip()
    if not txt:return value
    left=value[:len(value)-len(value.lstrip())]
    right=value[len(value.rstrip()):]
    trans=MAP.get(txt)
    if trans is None:
        if ' | Deep-Math Lab · KENTECH' in txt:
            label=txt.split(' | ',1)[0]
            trans=MAP.get(label,label)+' | Deep-Math Lab · KENTECH'
        elif re.fullmatch(r'[0-9]+ published works',txt):
            trans=re.match(r'\d+',txt).group()+'편의 출판 연구'
        elif txt.startswith('RESEARCH FRONTIER '):
            trans='연구 프런티어 '+txt[len('RESEARCH FRONTIER '):]
        elif txt.startswith('RESEARCH THEME / '):
            trans='연구 방향 / '+txt[len('RESEARCH THEME / '):]
        elif txt.startswith('Conceptual illustration · '):
            trans='개념 시각화 · '+tr(txt[len('Conceptual illustration · '):])
        elif txt.startswith('Conference proceedings · '):
            trans='학회 논문집 · '+tr(txt[len('Conference proceedings · '):])
        elif txt.upper()==txt and txt.title() in MAP:
            trans=MAP[txt.title()]
        else:
            trans=txt
    return left+trans+right
def assetpath(url,keep_language=False):
    if not url or url.startswith(('#','/','http:','https:','mailto:','data:','javascript:','//')):return url
    s=urlsplit(url);p=s.path
    if p.startswith('./'):p=p[2:]
    if p in PAGES:return urlunsplit(('', '', p, s.query, s.fragment))
    if p.startswith('education/ef-math/') and not keep_language:
        if p.endswith('/en.html') and (ROOT/p).with_name('index.html').is_file():p=p[:-len('en.html')]+'index.html'
        query=re.sub(r'(^|&)lang=en(?=&|$)',r'\1lang=ko',s.query)
        return urlunsplit(('','','../'+p,query,s.fragment))
    # The interactive demonstration is owned by this site and has a sibling KO page.
    if p=='assets/research-concepts/demo.html':return urlunsplit(('','','../assets/research-concepts/demo-ko.html',s.query,s.fragment))
    return urlunsplit(('','','../'+p,s.query,s.fragment))
def canonical_ko(url):
    if not url.startswith(ORIGIN):return url
    tail=url[len(ORIGIN):]
    return ORIGIN+'ko/'+tail

class KoreanHTML(HTMLParser):
    def __init__(self):super().__init__(convert_charrefs=True);self.out=[];self.stack=[]
    def handle_decl(self,decl):self.out.append('<!'+decl+'>')
    def handle_comment(self,data):self.out.append('<!--'+data+'-->')
    def state(self):
        return self.stack[-1] if self.stack else ('',False,False,False)
    def handle_starttag(self,tag,attrs):
        d=dict(attrs);_,inpaper,protect,raw=self.state()
        cl=d.get('class') or ''
        inpaper=inpaper or (tag=='article' and 'publication' in cl.split())
        protect=protect or tag in ('code','pre','script','style') or ('authors' in cl.split()) or (inpaper and tag in ('h3','strong'))
        raw=raw or tag in ('script','style')
        if tag=='html':d['lang']='ko'
        if tag=='base' and d.get('href')=='/':d['href']='/ko/'
        for key,val in list(d.items()):
            if val is None:continue
            if key in ('alt','placeholder','aria-label','title') and not protect:d[key]=tr(val)
            if key in ('href','src'):
                if tag=='base':pass
                elif tag=='link' and d.get('rel')=='canonical':d[key]=canonical_ko(val)
                else:d[key]=assetpath(val,d.get("data-language-intent")=="en")
        if tag=='meta' and 'content' in d:
            prop=d.get('property') or d.get('name')
            if prop in ('description','og:description','og:title'):d['content']=tr(d['content'])
            elif prop=='og:url':d['content']=canonical_ko(d['content'])
        parts=[f' {key}' if val is None else f' {key}="{html.escape(str(val),quote=True)}"' for key,val in d.items()]
        self.out.append('<'+tag+''.join(parts)+'>')
        if tag not in VOID:self.stack.append((tag,inpaper,protect,raw))
    def handle_startendtag(self,tag,attrs):
        self.handle_starttag(tag,attrs)
        if tag not in VOID:self.handle_endtag(tag)
    def handle_endtag(self,tag):
        self.out.append('</'+tag+'>')
        for j in range(len(self.stack)-1,-1,-1):
            if self.stack[j][0]==tag:
                del self.stack[j:];break
    def handle_data(self,data):
        _,inpaper,protect,raw=self.state()
        self.out.append(data if raw else html.escape(data if protect else tr(data),quote=False))

def switcher(page,lang,alias=None):
    filename=alias or page
    en=filename if lang=='en' else '../'+filename
    ko='ko/'+filename if lang=='en' else filename
    return '<div class="locale-switch" role="group" aria-label="'+('언어 선택' if lang=='ko' else 'Language selection')+'"><a hreflang="ko" lang="ko" href="'+ko+'"'+(' aria-current="true"' if lang=='ko' else '')+'>한국어</a><span aria-hidden="true">|</span><a hreflang="en" lang="en" href="'+en+'"'+(' aria-current="true"' if lang=='en' else '')+'>English</a></div>'
def bilingual_page(markup,filename,lang):
    # English preserves all existing URLs; Korean peers live under /ko/.
    if lang=='ko':
        markup=markup.replace('Mathematics<br>for a <span>computable</span><br>energy future.','수학으로 여는<br><span>에너지의 미래.</span>')
        parser=KoreanHTML();parser.feed(markup);markup=''.join(parser.out)
        if filename=='atlas.html':markup=markup.replace('<h1>수학 <span>으로 세계를 연결하다.</span></h1>','<h1>수학으로 <span>세계를 연결하다.</span></h1>')
    canonical=ORIGIN+('ko/' if lang=='ko' else '')+('' if filename in ('index.html','home.html') else filename)
    alternates='<link rel="alternate" hreflang="en" href="'+ORIGIN+('' if filename in ('index.html','home.html') else filename)+'"><link rel="alternate" hreflang="ko" href="'+ORIGIN+'ko/'+('' if filename in ('index.html','home.html') else filename)+'"><link rel="alternate" hreflang="x-default" href="'+ORIGIN+('' if filename in ('index.html','home.html') else filename)+'"><meta property="og:locale" content="'+('ko_KR' if lang=='ko' else 'en_US')+'">'
    markup=markup.replace('</head>',alternates+'</head>',1)
    markup=markup.replace('</nav></div></header>','</nav>'+switcher(filename,lang)+'</div></header>',1)
    return markup
