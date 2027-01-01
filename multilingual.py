"""Build nine localized public-site editions from the canonical English pages.

The original EN/KO curriculum library, citation metadata, official links and
downloadable presentations retain their source language. Static pages and
Atlas UI are localized offline at build time; no external translation service
or visitor tracking is used at runtime.
"""
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit, urlunsplit
import html, json, re
from localize import PAGES, VOID

LANGS={'en':'English','ko':'한국어','zh':'简体中文','ja':'日本語','es':'Español','fr':'Français','hi':'हिन्दी','ar':'العربية','de':'Deutsch'}
EXTRA=list(LANGS)[2:]
OG={'en':'en_US','ko':'ko_KR','zh':'zh_CN','ja':'ja_JP','es':'es_ES','fr':'fr_FR','hi':'hi_IN','ar':'ar_SA','de':'de_DE'}
HERO={
 'zh':'以数学开创<br><span>可计算的<br>能源未来。</span>',
 'ja':'数学で切り拓く<br><span>計算可能な<br>エネルギーの未来。</span>',
 'es':'Matemáticas para un<br><span>futuro energético computable.</span>',
 'fr':'Les mathématiques pour un<br><span>avenir énergétique calculable.</span>',
 'hi':'गणित से बनाएँ<br><span>संगणनीय ऊर्जा का भविष्य।</span>',
 'ar':'الرياضيات من أجل<br><span>مستقبل طاقة قابل للحوسبة.</span>',
 'de':'Mathematik für eine<br><span>berechenbare<br>Energiezukunft.</span>'
}
ATLAS_HERO={'zh':'数学 <span>连接世界。</span>','ja':'数学で <span>世界をつなぐ。</span>','es':'Las matemáticas <span>conectan el mundo.</span>','fr':'Les mathématiques <span>relient le monde.</span>','hi':'गणित <span>दुनिया को जोड़ता है।</span>','ar':'الرياضيات <span>تربط العالم.</span>','de':'Mathematik <span>verbindet die Welt.</span>'}
NOTICE="Original learning materials and linked lectures are available in English and Korean; publications and official documents retain their source language."
ATLAS_NOTICE="Institution and company names may retain their official form. Search also accepts English and Korean names."
KO={'Language':'언어','Language selection':'언어 선택',NOTICE:'원본 학습자료와 연결된 강의는 영어·한국어로 제공됩니다. 논문과 공식 문서는 원문을 유지합니다.',ATLAS_NOTICE:'기관과 기업의 공식 명칭은 원문 표기를 유지할 수 있으며 영어와 한국어 명칭으로도 검색할 수 있습니다.'}
def norm(x):return re.sub(r'\s+',' ',x.strip())
def read_json(path):
    return json.loads(path.read_text(encoding='utf-8')) if path.is_file() else {}
def lang_maps(root):
    ui=read_json(root/'localization'/'atlas-ui.json')
    maps={lang:{norm(k):v for k,v in read_json(root/'localization'/f'site-{lang}.json').items() if isinstance(v,str) and v.strip()} for lang in EXTRA}
    for j,lang in enumerate(EXTRA):
        # Vetted Atlas and common navigation wording supersedes bulk localization.
        maps[lang].update({norm(k):v[j] for k,v in ui.items() if len(v)==len(EXTRA)})
    return maps,ui
def translation(txt, lang, maps):
    if txt is None or not txt.strip():return txt
    key=norm(txt); table=maps.get(lang,{})
    direct=table.get(key)
    if ' | Deep-Math Lab' in key:
        label,suffix=key.split(' | ',1); direct=table.get(label,label)+' | '+suffix
    if direct is None and key.upper()==key:
        direct=table.get(norm(key.title()))
    if direct is None and re.fullmatch(r'\d+ published works',key):
        direct=table.get('{0} publications shown.',key).replace('{0}',key.split()[0])
    if direct is None:direct=key
    return txt[:len(txt)-len(txt.lstrip())]+direct+txt[len(txt.rstrip()):]
def localized_url(url,filename,lang,origin,canonical=False):
    if not url:return url
    if canonical and url.startswith(origin):
        return origin+lang+'/'+url[len(origin):]
    if url.startswith(('#','/','http:','https:','mailto:','data:','javascript:','//')):return url
    parts=urlsplit(url); p=parts.path
    if p.startswith('./'):p=p[2:]
    if p in PAGES:return urlunsplit(('','',p,parts.query,parts.fragment))
    return urlunsplit(('','','../'+p,parts.query,parts.fragment))
class LocalizedHTML(HTMLParser):
    def __init__(self,lang,filename,origin,maps):
        super().__init__(convert_charrefs=True);self.lang=lang;self.filename=filename;self.origin=origin;self.maps=maps;self.out=[];self.stack=[]
    def tr(self,value):return translation(value,self.lang,self.maps)
    def handle_decl(self,decl):self.out.append('<!'+decl+'>')
    def handle_comment(self,data):self.out.append('<!--'+data+'-->')
    def state(self):return self.stack[-1] if self.stack else ('',False,False,False)
    def handle_starttag(self,tag,attrs):
        d=dict(attrs);_,inpaper,protect,raw=self.state();cl=(d.get('class') or '').split()
        inpaper=inpaper or (tag=='article' and 'publication' in cl)
        protect=protect or tag in ('code','pre','script','style') or 'authors' in cl or (inpaper and tag in ('h3','strong'))
        raw=raw or tag in ('script','style')
        if tag=='html':d['lang']=self.lang;d['dir']='rtl' if self.lang=='ar' else 'ltr'
        if tag=='base' and d.get('href')=='/':d['href']='/'+self.lang+'/'
        for key,val in list(d.items()):
            if val is None:continue
            if key in ('alt','placeholder','aria-label','title') and not protect:d[key]=self.tr(val)
            if key in ('href','src') and tag!='base':
                d[key]=localized_url(val,self.filename,self.lang,self.origin,tag=='link' and d.get('rel')=='canonical')
        if tag=='meta' and 'content' in d:
            prop=d.get('property') or d.get('name')
            if prop in ('description','og:description','og:title'):d['content']=self.tr(d['content'])
            elif prop=='og:url':d['content']=localized_url(d['content'],self.filename,self.lang,self.origin,True)
        parts=[f' {k}' if v is None else f' {k}="{html.escape(str(v),quote=True)}"' for k,v in d.items()]
        self.out.append('<'+tag+''.join(parts)+'>')
        if tag not in VOID:self.stack.append((tag,inpaper,protect,raw))
    def handle_startendtag(self,tag,attrs):
        self.handle_starttag(tag,attrs)
        if tag not in VOID:self.handle_endtag(tag)
    def handle_endtag(self,tag):
        self.out.append('</'+tag+'>')
        for i in range(len(self.stack)-1,-1,-1):
            if self.stack[i][0]==tag:
                del self.stack[i:];break
    def handle_data(self,data):
        _,_,protect,raw=self.state()
        self.out.append(data if raw else html.escape(data if protect else self.tr(data),quote=False))
def lang_url(filename,lang,origin=''):
    tail='' if filename in ('index.html','home.html') else filename
    return origin+(lang+'/' if lang!='en' else '')+tail
def lang_picker(filename,lang,maps):
    name=LANGS[lang]
    label=translation('Language selection',lang,maps) if lang in EXTRA else KO['Language selection'] if lang=='ko' else 'Language selection'
    base='' if lang=='en' else '../'
    links=[]
    for code,native in LANGS.items():
        href=base+(code+'/' if code!='en' else '')+filename
        links.append(f'<a href="{href}" hreflang="{code}" lang="{code}" dir="{"rtl" if code=="ar" else "ltr"}"'+(' aria-current="true"' if code==lang else '')+f'>{html.escape(native)}</a>')
    return f'<details class="locale-picker"><summary aria-label="{html.escape(label,quote=True)}"><span aria-hidden="true">🌐</span><span lang="{lang}">{html.escape(name)}</span><span aria-hidden="true" class="locale-caret">▾</span></summary><div class="locale-options" role="group" aria-label="{html.escape(label,quote=True)}">{"".join(links)}</div></details>'
def remove_old_locale(markup):
    markup=re.sub(r'<div class="locale-switch"[^>]*>.*?</div>','',markup,flags=re.S)
    markup=re.sub(r'<link rel="alternate"[^>]*hreflang[^>]*>','',markup)
    markup=re.sub(r'<meta property="og:locale"[^>]*>','',markup)
    return markup
def finalize(markup,filename,lang,origin,maps):
    alt=''.join(f'<link rel="alternate" hreflang="{code}" href="{lang_url(filename,code,origin)}">' for code in LANGS)
    alt+=f'<link rel="alternate" hreflang="x-default" href="{lang_url(filename,"en",origin)}"><meta property="og:locale" content="{OG[lang]}">'
    prefix='' if lang=='en' else '../'
    markup=markup.replace(f'<script src="{prefix}app.js',f'<script src="{prefix}assets/site-ui.js?v=3.1.0" defer></script><script src="{prefix}app.js',1)
    markup=markup.replace('</head>',alt+'</head>',1)
    markup=markup.replace('</nav></div></header>','</nav>'+lang_picker(filename,lang,maps)+'</div></header>',1)
    # Avoid changing publication titles and course materials; communicate the scope of locale editions.
    if filename=='education.html':
        notice=KO[NOTICE] if lang=='ko' else translation(NOTICE,lang,maps) if lang in EXTRA else NOTICE
        markup=markup.replace('</main>',f'<p class="wrap translation-note" role="note">{html.escape(notice)}</p></main>',1)
    if filename=='atlas.html':
        n=KO[ATLAS_NOTICE] if lang=='ko' else translation(ATLAS_NOTICE,lang,maps) if lang in EXTRA else ATLAS_NOTICE
        markup=markup.replace('<div class="atlas-note">',f'<p class="atlas-language-note">{html.escape(n)}</p><div class="atlas-note">',1)
        markup=markup.replace(f'<script src="{prefix}assets/knowledge-atlas/data.js',f'<script src="{prefix}assets/knowledge-atlas/i18n.js?v=3.1.0" defer></script><script src="{prefix}assets/knowledge-atlas/data.js',1)
    return markup
def build_multilingual(root,origin,filenames):
    maps,ui=lang_maps(root)
    for filename in filenames:
        original=remove_old_locale((root/filename).read_text(encoding='utf-8'))
        korean=remove_old_locale((root/'ko'/filename).read_text(encoding='utf-8'))
        for lang,markup in [('en',original),('ko',korean)]:
            p=root/filename if lang=='en' else root/lang/filename
            p.write_text(finalize(markup,filename,lang,origin,maps),encoding='utf-8')
        for lang in EXTRA:
            parser=LocalizedHTML(lang,filename,origin,maps)
            parser.feed(original);markup=''.join(parser.out)
            if filename in ('index.html','home.html'):
                markup=re.sub(r'(<h1[^>]*>).*?(</h1>)',lambda m:m.group(1)+HERO[lang]+m.group(2),markup,count=1,flags=re.S)
            if filename=='atlas.html':
                markup=re.sub(r'(<h1[^>]*>).*?(</h1>)',lambda m:m.group(1)+ATLAS_HERO[lang]+m.group(2),markup,count=1,flags=re.S)
            (root/lang).mkdir(exist_ok=True)
            (root/lang/filename).write_text(finalize(markup,filename,lang,origin,maps),encoding='utf-8')
    # Runtime strings only; all other static translations are pre-rendered.
    runtime={lang:{k:ui[k][i] for k in ('{0} publications shown.','Copied.','Select and copy the citation.') if k in ui} for i,lang in enumerate(EXTRA)}
    (root/'assets'/'site-ui.js').write_text('window.DML_SITE_UI='+json.dumps(runtime,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
    labels=read_json(root/'localization'/'atlas-core-labels.json')
    labels.update(read_json(root/'localization'/'atlas-extra-labels.json'))
    payload={'languages':EXTRA,'ui':ui,'labels':labels}
    (root/'assets'/'knowledge-atlas'/'i18n.js').write_text('window.DML_ATLAS_I18N='+json.dumps(payload,ensure_ascii=False,separators=(',',':'))+';\n',encoding='utf-8')
    print(f'Built {len(LANGS)} locale editions of {len(filenames)} pages')
