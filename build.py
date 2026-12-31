#!/usr/bin/env python3
"""Static, dependency-free Deep-Math Lab site generator.
Curated additions live in content/*.json. Re-run after updating them.
"""
import html, json, re, sys
from pathlib import Path
from urllib.parse import quote
ROOT=Path(__file__).resolve().parent
D=json.loads((ROOT/'site.json').read_text(encoding='utf-8'))
ORIGIN='https://deepmathlab.github.io/'
VERSION='2.3.0'
sys.dont_write_bytecode=True
from localize import bilingual_page
C=D['copy']
SECTIONS={k:[] for k in ['teaching','student_projects','talks','outreach','news','active_research']}
PUBS=[]
for p in sorted((ROOT/'content').glob('*.json')):
    data=json.loads(p.read_text(encoding='utf-8'))
    for k,v in data.items():
        if k in SECTIONS:
            SECTIONS[k].extend(v)
        elif k=='publications':
            PUBS.extend(v)
# Never publish the old unverified catalog if curated manifest is not yet available.
def unique(items, key):
    seen=set(); output=[]
    for it in items:
        ident=key(it)
        if ident in seen: continue
        seen.add(ident); output.append(it)
    return output
PUBS=sorted(unique(PUBS,lambda i:i.get('doi','').lower() or i['title'].lower()),key=lambda i:-int(i['year']))
for key in SECTIONS: SECTIONS[key]=unique(SECTIONS[key],lambda i:(i['title'],i.get('eyebrow','')))
NAV={'research':'Research','publications':'Publications','education':'Education','people':'People','talks':'Talks','news':'News','outreach':'Outreach','join':'Join'}
TITLES={'home':'Mathematical intelligence for energy','research':'Research','publications':'Publications','education':'Education','people':'People','talks':'Talks','news':'News','outreach':'Outreach','join':'Join the lab','contact':'Contact','not-found':'Page not found','resources':'Resources'}
def e(x): return html.escape(str(x or ''),quote=True)
def plain(x): return e(x).replace('\n','<br>')
def href(x):
    x=str(x or '')
    if x.startswith(('https://','http://','mailto:','#')): return x
    if x.startswith('/') or x.startswith('file:') or '..' in Path(x).parts: return ''
    return x
def route(page): return 'index.html' if page=='home' else '404.html' if page=='not-found' else page+'.html'
def a(label,url,cls='text-link'):
    u=href(url)
    if not u:return ''
    ext=u.startswith(('https://','http://'))
    return f'<a class="{cls}" href="{e(u)}"'+(' data-language-intent="en"' if label=='Explore in English' else '')+(' target="_blank" rel="noopener noreferrer"' if ext else '')+f'>{e(label)} <span aria-hidden="true">{"↗" if ext else "→"}</span></a>'
def heading(k,title,sub='',link=None):
    return f'<div class="section-heading"><div><p class="kicker">{e(k)}</p><h2>{e(title)}</h2></div><div class="section-support">{f"<p>{e(sub)}</p>" if sub else ""}{a(*link) if link else ""}</div></div>'
def intro(k,title,sub):
    return f'<section class="page-hero"><div class="wrap"><p class="kicker">{e(k)}</p><h1>{e(title)}</h1><p>{e(sub)}</p></div></section>'
def image(src,alt='',cls=''):
    u=href(src)
    if not u:return ''
    if not u.startswith(('http','https')) and not (ROOT/u).is_file():return ''
    return f'<img class="{cls}" src="{e(u)}" alt="{e(alt)}" loading="lazy" decoding="async">'
def card(it):
    visual=image(it.get('image',''),it.get('alt',it['title']))
    cap='<figcaption>'+e(it['caption'])+'</figcaption>' if it.get('caption') else ''
    im=f'<figure class="card-visual">{visual}{cap}</figure>' if visual else ''
    links=''.join(a(z.get('label','Explore'),z.get('url','')) for z in it.get('links',[]))
    link=a(it.get('link_label','Explore'),it.get('url',''))
    eyebrow=it.get('eyebrow') or it.get('date') or it.get('type') or ''
    ident=f' id="{e(it["id"])}"' if it.get('id') else ''
    return f'<article class="card"{ident}>{im}<div class="card-body"><p class="kicker">{e(eyebrow)}</p><h3>{e(it["title"])}</h3><p>{plain(it.get("description") or it.get("summary") or "")}</p><div class="card-links">{link}{links}</div></div></article>'
def grid(items):return '<div class="card-grid">'+''.join(map(card,items))+'</div>' if items else ''
def section(k,title,items,sub='',link=None,cls='',ident=''):
    if not items:return ''
    return f'<section class="section {cls}"'+(f' id="{e(ident)}"' if ident else '')+f'><div class="wrap">{heading(k,title,sub,link)}{grid(items)}</div></section>'
def paper(item,cite=False):
    doi=item.get('doi')
    url=f'https://doi.org/{doi}' if doi else item.get('url')
    title=a(item['title'],url,'paper-link') if url else e(item['title'])
    cat=item.get('category','other')
    label=("Conference proceedings · " if item.get("bibtype")=="inproceedings" else "")+item.get("topic","Research article")
    data=' '.join([item['title'],item.get('authors',''),item.get('journal',''),doi or '']).lower()
    citation=''
    if cite:
        bib=bibtex(item)
        citation=f'<details class="bibtex-entry"><summary>BibTeX citation</summary><pre tabindex="0"><code>{e(bib)}</code></pre><button type="button" class="copy-citation">Copy citation</button><span class="copy-status" role="status"></span></details>'
    return f'<article class="paper publication" data-year="{e(item["year"])}" data-topic="{e(cat)}" data-search="{e(data)}"><span class="paper-year">{e(item["year"])}</span><div><p class="kicker">{e(label)}</p><h3>{title}</h3><p class="authors">{e(item.get("authors"))}</p><p><strong>{e(item.get("journal"))}</strong> {e(item.get("detail",""))}</p>{citation}</div></article>'
def bibtex(item):
    key='DeepMath-'+re.sub(r'[^a-zA-Z0-9]+','-',item.get('doi') or item['title']).strip('-')
    kind=item.get('bibtype','article'); venue='booktitle' if kind=='inproceedings' else 'journal'
    fields={'title':item['title'],'author':item.get('authors','').replace(', ',' and '),venue:item.get('journal',''),'year':str(item['year'])}
    if item.get('doi'):fields['doi']=item['doi']
    return '@'+kind+'{'+key+',\n'+',\n'.join('  '+k+' = {'+v+'}' for k,v in fields.items())+'\n}'
def paperlist(items,cite=False):return '<div class="paper-list">'+''.join(paper(i,cite) for i in items)+'</div>'
def profile(person):
    photo=image(person.get('photo'),person['name'])
    if not photo: photo='<div class="initials">'+e(person.get('initials'))+'</div>'
    details=''.join('<li>'+e(z)+'</li>' for z in person.get('research_interests',[]))
    links=(a('Profile',person.get('url')) if person.get('url') else '')+(a('Email','mailto:'+person['email']) if person.get('email') else '')
    return f'<article class="profile" id="member-{e(person.get("initials","").lower())}"><div class="profile-photo">{photo}</div><div><p class="kicker">{e(person.get("role"))}</p><h3>{e(person["name"])}</h3><p>{e(person.get("detail"))}</p>{f"<ul class=tags>{details}</ul>" if details else ""}<div class="card-links">{links}</div></div></article>'
def published_feature():
    amc=next((i for i in PUBS if i.get('doi')=='10.1016/j.amc.2026.130465'),None)
    if not amc:return ''
    return '<section class="section feature" id="published-work"><div class="wrap">'+heading('Research spotlight','Fractional optimization and scalable memory','A published contribution to the mathematics of learning.',('Published article','https://doi.org/'+amc['doi']))+'<div class="feature-layout"><figure>'+image('assets/engineering-published/caputo-memory-3d.webp','Three-dimensional rendering of the analytic L1 fractional-memory kernel')+'<figcaption>Analytical Caputo L1 weight field (unit time step), rendered in Blender; not timing or validation data from the paper.</figcaption></figure><div><p class="kicker">APPLIED MATHEMATICS AND COMPUTATION · 2026</p><h3>'+e(amc['title'])+'</h3><p>'+e(amc['authors'])+'</p><p>Long-history fractional optimization creates a computational memory challenge. This work studies a compressed history representation and its numerical behavior.</p>'+a('Read the published paper','https://doi.org/'+amc['doi'],'button-primary')+'</div></div><div class="spotlight-grid"><figure>'+image('assets/engineering-published/beale-objective-3d.webp','Beale objective landscape and contours')+'<figcaption>Original rendering of the exact Beale benchmark objective (logarithmic height), global minimum at (3, 0.5).</figcaption></figure><figure>'+image('assets/research-public/fractional-order-convergence-press.png','Illustration of fixed-order convergence curves')+'<figcaption>Published-study benchmark curves: approximate digitization for fixed orders; not an adaptive schedule.</figcaption></figure></div></div></section>'
def hff_feature():
    hff=next((i for i in PUBS if i.get("doi","").lower()=="10.1108/hff-04-2026-0484"),None)
    if not hff:return ''
    return '<section class="section"><div class="wrap">'+heading("Published research / Thermal transport","Numerical fluid dynamics in porous enclosures","A peer-reviewed study of magnetohydrodynamic free convection and heat transfer.",("Published article","https://doi.org/"+hff["doi"]))+'<div class="feature-layout"><figure>'+image("assets/editorial/mhd.webp","Illustrative glass convection enclosure with copper heating fins")+'<figcaption>Photorealistic concept of a heated enclosure; not the article geometry, experimental photograph or computed CFD field.</figcaption></figure><div><p class="kicker">INTERNATIONAL JOURNAL OF NUMERICAL METHODS FOR HEAT & FLUID FLOW · 2026</p><h3>'+e(hff["title"])+'</h3><p>'+e(hff["authors"])+'</p><p>Finite difference analysis of a coupled heat-transfer and flow problem in a porous enclosure with heated fins.</p>'+a("Read the published article","https://doi.org/"+hff["doi"],"button-primary")+'</div></div></div></section>'
def frontier_id(title):
    return 'frontier-'+re.sub(r'[^a-z0-9]+','-',title.lower()).strip('-')
def frontiers():
    items=SECTIONS['active_research']
    if not items:return ''
    nav=''.join(f'<a href="#{frontier_id(i["title"])}">{e(i["title"])}</a>' for i in items)
    out='<section class="frontiers section tint" id="frontiers"><div class="wrap">'+heading("Research frontiers / Ongoing directions","Engineering intelligence at the frontiers of mathematics","Our research confronts a shared challenge across energy science: how to make predictive computation both powerful and trustworthy when physical processes are tightly coupled, data are incomplete, and conventional numerical methods are expensive. We pursue mathematical foundations, computational methods and scientific AI across these domains. The photorealistic illustrations describe general scientific and engineering concepts; original analytical and numerical figures are labelled separately.")+'<nav class="frontier-nav" aria-label="Research frontiers">'+nav+'</nav>'
    for n,i in enumerate(items):
        link=''.join(a(k.get('label','Explore'),k.get('url','')) for k in i.get('links',[]))
        tags=i.get('tags',[])
        tags_markup='<ul class="tags">'+''.join('<li>'+e(tag)+'</li>' for tag in tags)+'</ul>' if tags else ''
        challenge=i.get('challenge') or i.get('description','')
        significance=i.get('significance') or i.get('why_it_matters','')
        scope=i.get('direction') or i.get('focus','')
        out+=f'<article class="frontier-panel" id="{frontier_id(i["title"])}"><figure class="frontier-media">{image(i.get("image"),i.get("alt"))}<figcaption><span class="figure-tag">PHOTOREALISTIC CONCEPT / ILLUSTRATION</span>{e(i.get("caption"))}</figcaption></figure><div class="frontier-copy"><p class="kicker">RESEARCH FRONTIER {n+1:02d} / 0{len(items)}</p><h3>{e(i["title"])}</h3><p class="frontier-subtitle">{e(i.get("subtitle",""))}</p><dl class="frontier-details"><dt>Scientific challenge</dt><dd>{plain(challenge)}</dd>{f"<dt>Why it matters</dt><dd>{plain(significance)}</dd>" if significance else ""}{f"<dt>Research focus</dt><dd>{plain(scope)}</dd>" if scope else ""}</dl>{tags_markup}<div class="card-links">{link}</div></div></article>'
    return out+'</div></section>'
def mathematical_atlas():
    return section('Published mathematical topics / Visual atlas','Geometry, approximation and evolving interfaces',[
      dict(title='Rational surface geometry',description='A rational cubic surface with its control net and mapped uniform parameter samples. This original illustration connects to the published work on isogeometric analysis and mapping.',eyebrow='BLENDER · ANALYTIC GEOMETRY',image='assets/engineering-published/nurbs-isogeometric-collocation-3d.webp',alt='Computed rational cubic surface and control net',caption='Computed geometric illustration, not simulated collocation results.',url='https://doi.org/10.1016/j.cma.2012.09.009'),
      dict(title='Diffuse interfaces on geometric domains',description='Analytic diffuse-interface field on a cube with highlighted zero-level contours, illustrating the mathematical idea of an evolving interface. Read the related published work on the time-fractional Allen–Cahn equation.',eyebrow='BLENDER · ANALYTIC FIELD',image='assets/engineering-published/allen-cahn-polyhedral-interface-3d.webp',alt='Diffuse field on cube faces with zero-level contours',caption='Analytic diffuse-interface illustration, not a reported PDE solution.',url='https://doi.org/10.1016/j.cnsns.2024.108455')], 'Original mathematical visualizations, related to published topics without reproducing copyrighted publisher figures.',cls='tint')
def operator_showcase():
    return '<section class="section tint"><div class="wrap">'+heading("Numerical foundations / LaTeX · TikZ","From geometry to discrete operators","Two distinct illustrations: a prescribed parameterized surface on one side and a standard Cartesian finite-difference stencil/matrix pattern on the other.")+'<figure class="numerical-feature">'+image("assets/engineering-matlab/mapping-operator.png","LaTeX and TikZ illustration of a parameterized surface and separate standard Cartesian finite-difference operator sparsity pattern")+'<figcaption>Original LaTeX/TikZ/PGFPlots technical diagram. The 4 × 4 Cartesian interior stencil has 16 unknowns and 64 structural nonzeros. The sparse operator is a separate standard Cartesian example, not an operator assembled on the illustrated curved geometry or an unpublished research result.</figcaption></figure></div></section>'
def numerical_showcase():
    return '<section class="section" id="numerical-demos"><div class="wrap">'+heading("Numerical computing laboratory / MATLAB","Heat conduction on a rectangular plate","An independently solved standard dimensionless Poisson example, with synthetic sources rather than laboratory measurements.")+'<figure class="numerical-feature">'+image("assets/engineering-matlab/steady-plate.png","MATLAB finite-difference plate temperature surface, isotherms, and heat-flux directions")+'<figcaption>MATLAB R2024b · Standard dimensionless Poisson heat-conduction test with two synthetic heat sources; 101 × 61 grid, relative linear-system residual 6.98e-14. Numerical temperature field, isotherms and heat-flux directions. Not a device measurement or a result of an unpublished study.</figcaption></figure></div></section>'
def educational_demo():
    return '<section class="section tint"><div class="wrap">'+heading("Interactive learning / Textbook model","Explore a heat-diffusion demonstration","A simple analytical teaching example, independent of ongoing research.")+'<div class="feature-layout"><figure>'+image("assets/engineering/analytic-heat-field-3d.webp","Exact analytical heat-equation field rendered at two dimensionless times")+'<figcaption>MATLAB visualization of a classical analytical heat-equation solution on a dimensionless unit cube at two illustrative times. Textbook example only.</figcaption></figure><div><h3>Change an initial profile, adjust diffusivity and observe the evolution.</h3><p>Use the interactive demonstration to connect mathematical structure to physical intuition. This is not a research benchmark or unpublished experiment.</p>'+a("Launch the heat-diffusion demonstration","assets/research-concepts/demo.html","button-primary")+'</div></div></div></section>'
def research_cards():
    return [dict(title=i['title'],description=i['home_description'],image=i.get('concept',{}).get('src'),alt=i.get('concept',{}).get('alt'),caption=i.get('concept',{}).get('caption','Conceptual illustration'),eyebrow='RESEARCH THEME / '+i['number'],url='research.html#'+i['id']) for i in D['research_axes']]
def social_profiles():
    profiles=[
       ("LinkedIn","https://www.linkedin.com/in/hyunju-kim-99084533/"),
       ("ResearchGate","https://www.researchgate.net/profile/Hyunju-Kim-12"),
       ("Google Scholar","https://scholar.google.com/citations?hl=en&user=d2foKoMAAAAJ"),
       ("Personal GitHub","https://github.com/kentechboy")]
    return '<div class="profile-social"><p class="kicker">Research & professional profiles</p><div class="profile-social-links">'+''.join(a(label,url,'social-link') for label,url in profiles)+'</div></div>'
def leader():
    return f'<div class="leader" id="hyunju-kim"><div class="leader-photo"><img src="hyunju-kim-new.jpg" alt="Professor Hyunju Kim" loading="lazy"></div><div><p class="kicker">Principal investigator</p><h2>Hyunju Kim, Ph.D.</h2><p class="leader-role">{e(C["pi_role"])} · KENTECH</p><p>{plain(C["pi_department"])}</p><p>{e(C["pi_description"])}</p><p>{e(C["pi_education"])}</p><div class="card-links">{a("Official faculty profile",D["profile_url"])}{a("Research profile",D["research_url"])}</div>{social_profiles()}</div></div>'
def render_content(page):
    if page=='home':
        hero='''<section class="hero"><div class="wrap hero-grid"><div class="hero-copy"><p class="kicker">KOREA INSTITUTE OF ENERGY TECHNOLOGY / DEEP-MATH LAB</p><h1>Mathematics<br>for a <span>computable</span><br>energy future.</h1><p class="hero-dek">From rigorous mathematical analysis to scientific AI and energy-system simulation, we explore how computation can make complex physics more understandable.</p><div class="hero-actions">'''+a("Explore our research","research.html","button-primary")+a("Discover our publications","publications.html","button-ghost")+'''</div></div><div class="hero-art"><div class="art-top"><span>SCULPTURAL MATHEMATICS</span><span>PHOTOREALISTIC CONCEPT</span></div><img src="assets/editorial/hero.webp" width="1448" height="1086" alt="Precision-machined mathematical surface with optical grid projections" fetchpriority="high" decoding="async"><div class="art-bottom"><span>CONCEPT ART · NOT RESEARCH DATA</span></div></div></div><div class="wrap hero-fields">'''+''.join(f'<span>{e(i)}</span>' for i in D['application_areas'])+'''<span>Power semiconductors</span></div></section>'''
        themes=section('01 / Research','Three converging research directions',research_cards(),'Mathematics grounds the algorithms; scientific AI expands the tools; physical systems provide the questions.',('All research','research.html'),ident='research')
        pub=f'<section class="section tint" id="publications"><div class="wrap">{heading("02 / Publications","Research in the literature","Peer-reviewed articles with links to the published record.",("Explore bibliography","publications.html"))}{paperlist(PUBS[:4])}</div></section>' if PUBS else ''
        learning=section('03 / Education','Learning by doing',SECTIONS['teaching'][:3]+SECTIONS['student_projects'][:3],'Interactive mathematics and student research connect classroom theory with engineering problems.',('Explore education','education.html'))
        news=section('04 / Lab in the news','Research and community',SECTIONS['news'][:3]+SECTIONS['outreach'][:2],'Discover public research milestones and outreach.',('All news','news.html'),'tint')
        active=section('Research in progress','Explore emerging research themes',[i for i in SECTIONS['active_research'] if i['title'] in ('Electrochemical Energy Storage','Hydrogen Conversion & Fuel Cells','Power Semiconductor Device Physics')],'Original conceptual illustrations. No unpublished numerical results or methods are disclosed.',('All seven research frontiers','research.html#frontiers'))
        frontier_links='<nav class="wrap frontier-nav home-frontier-nav" aria-label="Research frontiers">'+''.join(a(i['title'],'research.html#'+frontier_id(i['title'])) for i in SECTIONS['active_research'])+'</nav>'
        return hero+themes+active+frontier_links+published_feature()+hff_feature()+pub+learning+news+'<section class="section" id="people"><div class="wrap">'+leader()+'</div></section><section class="section invitation"><div class="wrap"><p class="kicker">WORK WITH US</p><h2>Bring an interesting mathematical question.</h2><p>We welcome enquiries about research, study and collaboration.</p>'+a("Join the lab","join.html","button-primary")+'</div></section>'
    if page=='research':
        out=intro('Research / Our approach','From mathematical structure to energy systems.','Our research spans numerical analysis, machine learning, and physically meaningful simulation and modeling.')+'<nav class="wrap section-jump" aria-label="Research sections">'+a('Research foundations','#mathematics-for-ai')+a('Seven ongoing frontiers','#frontiers')+a('Published research','#published-work')+a('Numerical demonstrations','#numerical-demos')+'</nav>'
        for i in D['research_axes']:
            cpt=i.get('concept',{})
            tags=''.join(f'<li>{e(j)}</li>' for j in i['tags'])
            out+=f'<section class="section research-detail" id="{e(i["id"])}"><div class="wrap split"><div><p class="kicker">RESEARCH THEME / {e(i["number"])}</p><h2>{e(i["title"])}</h2><p class="large">{e(i["description"])}</p><p>{e(i.get("detail",""))}</p><ul class="tags">{tags}</ul></div><figure>{image(cpt.get("src"),cpt.get("alt"))}<figcaption>Conceptual illustration · {e(cpt.get("caption"))}</figcaption></figure></div></section>'
        foundations=[dict(id=i['id'],title=i['title'],description=i['description'],eyebrow='MATHEMATICAL FOUNDATION',links=[dict(label='Related paper',url='https://doi.org/'+doi) for doi in i.get('related_dois',[]) if any(p.get('doi')==doi for p in PUBS)]) for i in D['research']]
        out+=frontiers()
        out+=section('Foundations','Numerical methods and mathematical structures',foundations)
        out+=published_feature()+hff_feature()+mathematical_atlas()

        out+=operator_showcase()+numerical_showcase()+educational_demo()
        out+='<section class="section"><div class="wrap">'+heading('Related literature','Explore our published research','Read the record of completed work in the bibliography.',('Publications','publications.html'))+'</div></section>'
        return out
    if page=='publications':
        years=sorted({int(i['year']) for i in PUBS},reverse=True); opts=''.join(f'<option value="{i}">{i}</option>' for i in years)
        cats=sorted({i.get('category','other') for i in PUBS})
        catopts=''.join(f'<option value="{e(i)}">{e(i.replace("-"," ").title())}</option>' for i in cats)
        return intro('Publications / Research record','Published research','Browse the verified published bibliography by title, authors, venue and year. DOI links lead to the official record.')+f'<section class="section"><div class="wrap"><div class="catalog-head"><strong>{len(PUBS)} published works</strong>{a("Download BibTeX","publications.bib")}</div><div class="catalog-controls"><label>Search<input type="search" id="publication-search" placeholder="Title, author, journal, DOI"></label><label>Year<select id="publication-year"><option value="all">All years</option>{opts}</select></label><label>Theme<select id="publication-topic"><option value="all">All themes</option>{catopts}</select></label><button id="clear-search">Reset</button></div><p id="result-status" role="status"></p><div id="publication-list">{paperlist(PUBS,True)}</div></div></section>'
    if page in ('education','resources'):
        course=[i for i in SECTIONS['teaching'] if not i.get('eyebrow','').startswith('VIDEO SERIES')]
        videos=[i for i in SECTIONS['teaching'] if i.get('eyebrow','').startswith('VIDEO SERIES')]
        featured=course[0] if course else None
        feature=''
        if featured:
            feature='<section class="section" id="teaching"><div class="wrap">'+heading("Featured learning platform","Mathematics","Explore self-paced courses, engineering examples, interactive simulations and lesson videos.")+'<div class="feature-layout"><figure>'+image(featured.get("image"),featured.get("alt"))+'<figcaption>'+e(featured.get("caption"))+'</figcaption></figure><div><p class="kicker">'+e(featured.get("eyebrow"))+'</p><h3>'+e(featured["title"])+'</h3><p>'+e(featured["description"])+'</p><div class="card-links">'+''.join(a(i["label"],i["url"],"button-primary" if n==0 else "text-link") for n,i in enumerate(featured.get("links",[])))+'</div></div></div></div></section>'
        return intro('Education / Learning resources','Learn mathematics. Build with it.','Courses, interactive resources, video lectures and student-led projects in applied mathematics, scientific AI and energy.')+'<nav class="wrap section-jump" aria-label="Education sections">'+a("Mathematics portal","#teaching")+a("Course collections","#course-collections")+a("Deep-Math Lab lecture library","#videos")+a("Student projects","#student-projects")+'</nav>'+feature+section('01 / Teaching','Course collections and interactive labs',course[1:],'Explore the lab’s educational materials.',ident='course-collections')+section('02 / Video lectures','Deep-Math Lab lecture library',videos,'Selected public YouTube playlists for mathematical foundations, modeling and scientific AI.',cls='tint',ident='videos')+section('03 / Student projects','Independent research & capstone design',SECTIONS['student_projects'],'Publicly shareable student research and presentation material.',ident='student-projects')+'<section class="section"><div class="wrap">'+heading('Working with students','Discover research opportunities','Independent research and capstone projects connect classroom foundations to open research questions.',('Join the lab','join.html'))+'</div></section>'
    if page=='people':
        return intro('People / Our community','Meet the lab','A research group working across mathematics, scientific computing and energy engineering.')+'<section class="section" id="people"><div class="wrap">'+leader()+'</div></section><section class="section tint" id="researchers"><div class="wrap">'+heading('The group','Lab members','Research interests and individual profiles.')+'<h3 class="member-group-title">Postdoctoral researchers</h3><div class="profile-grid">'+''.join(profile(p) for p in D['members'] if p.get('category')=='postdoctoral')+'</div><h3 class="member-group-title">Student members</h3><div class="profile-grid">'+''.join(profile(p) for p in D['members'] if p.get('category')!='postdoctoral')+'</div></div></section>'
    if page=='talks':
        return intro('Talks / Scientific communication','Conference presentations','Public talks connected to published research; each entry identifies the event and related work where available.')+section('Talk archive','Selected presentations',SECTIONS['talks'])+ '<section class="section"><div class="wrap">'+heading('Published record','Explore related publications','Our complete curated paper archive is available here.',('Publications','publications.html'))+'</div></section>'
    if page=='news':
        return intro('News / Research milestones','Lab news and media','Public announcements, student research recognition and published research stories.')+section('Press & recognition','Latest verified coverage',SECTIONS['news'])+section('Community','Outreach and educational activity',SECTIONS['outreach'],link=('Outreach','outreach.html'),cls='tint')
    if page=='outreach':
        return intro('Outreach / Campus and community','Mathematics beyond the lab','Connecting research, education and hands-on learning through public campus and community activities.')+section('RC–CCP and outreach','Education and service',SECTIONS['outreach'])+section('Media','Public research coverage',SECTIONS['news'],link=('News','news.html'),cls='tint')
    if page=='join':
        return intro('Join / Research enquiries','Research begins with a question.','Tell us what you would like to learn, investigate or build.')+section('Ways to connect','Find your research pathway',[dict(title=i['title'],description=i['description'],eyebrow='ENQUIRY',url='mailto:'+D['email']+'?subject='+quote('Deep-Math Lab inquiry: '+i['title'])) for i in D['join_paths']])+f'<section class="section tint"><div class="wrap split"><div><p class="kicker">BEFORE YOU WRITE</p><h2>Tell us a little about yourself.</h2><ul class="steps">{"".join(f"<li>{e(i)}</li>" for i in D["enquiry_fields"])}</ul></div><div><p>{e(C["join_status"])}</p>{a("Email the lab","mailto:"+D["email"],"button-primary")}</div></div></section>'
    if page=='contact':
        return intro('Contact / KENTECH','Get in touch','Research enquiries, collaboration, visiting, and prospective student questions.')+f'<section class="section"><div class="wrap split"><div><p class="kicker">LAB EMAIL</p><h2>{a(D["email"],"mailto:"+D["email"])}</h2>{a("Official faculty profile",D["profile_url"])}<p>{e(C["visit_note"])}</p>{social_profiles()}</div><div><p class="kicker">CAMPUS</p><h2>Korea Institute of Energy Technology</h2><p>{plain(C["campus_address"])}</p>{a("KENTECH website",D["institution_url"])}</div></div></section>'
    return intro('404 / Not found','This page is unavailable.','Explore the lab or return to the homepage.')+'<div class="wrap">'+a("Return home","index.html","button-primary")+'</div>'
def render(page,alias=None):
    name=TITLES[page]
    url=ORIGIN+(route(page) if page!='home' else '')
    nav=''.join(f'<a href="{route(k)}"'+(' aria-current="page"' if page==k or (page=='resources' and k=='education') else '')+f'>{e(v)}</a>' for k,v in NAV.items())
    footer=''.join(f'<a href="{route(k)}">{e(v)}</a>' for k,v in NAV.items())+'<a href="contact.html">Contact</a>'
    content=render_content(page)
    base='<base href="/">' if page=='not-found' else ''
    old_path_redirect='''<script>(function(){const u=new URL(location.href);if(u.pathname==='/Homepage'||u.pathname.startsWith('/Homepage/')){u.pathname=u.pathname.slice('/Homepage'.length)||'/';location.replace(u.href);}})();</script>''' if page=='not-found' else ''
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">{base}{old_path_redirect}
<title>{e(name)} | Deep-Math Lab · KENTECH</title><meta name="description" content="{e(D["site_description"])}"><meta name="theme-color" content="#111b35">
<meta name="robots" content="{"noindex,follow" if page=="not-found" else "index,follow"}"><link rel="canonical" href="{url}"><meta property="og:type" content="website"><meta property="og:title" content="{e(name)} | Deep-Math Lab"><meta property="og:description" content="{e(D["site_description"])}"><meta property="og:url" content="{ORIGIN+(alias or (route(page) if page!="home" else ""))}"><meta property="og:image" content="{ORIGIN}share-card.png"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="styles.css?v={VERSION}"><script src="app.js?v={VERSION}" defer></script></head>
<body id="top" class="page-{page}"><a class="skip-link" href="#main">Skip to content</a><header class="site-header"><div class="wrap nav-inner"><a class="wordmark" href="index.html" aria-label="Deep-Math Lab homepage"><span class="logo-mark" aria-hidden="true">DM<span>·</span></span><span><strong>DEEP-MATH<span class="brand-lab"> LAB</span></strong><small>KENTECH / COMPUTATIONAL MATHEMATICS</small></span></a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="navigation">Menu</button><nav id="navigation" aria-label="Primary navigation">{nav}</nav></div></header>
<main id="main">{content}</main>
<footer class="site-footer"><div class="wrap"><div class="footer-top"><div><p class="kicker">KENTECH · NAJU, REPUBLIC OF KOREA</p><h2>DEEP-MATH Lab</h2><p>{e(D["brand_full_name"])}</p></div><div>{a("Contact the lab","contact.html")}{a("Back to top","#top")}</div></div><nav aria-label="Footer navigation">{footer}</nav><div class="footer-bottom"><small>© 2026 Deep-Math Lab · Korea Institute of Energy Technology · <a href="https://github.com/DeepMathLab/deepmathlab.github.io/blob/main/ASSET_LICENSES.md">Asset licenses</a></small><small>Conceptual visualizations are illustrative unless identified as published research.</small></div></div></footer></body></html>'''
pages=['home','research','publications','education','people','talks','news','outreach','join','contact','resources','not-found']
(ROOT/'ko').mkdir(exist_ok=True)
for p in pages:
    name=route(p);markup=render(p)
    (ROOT/name).write_text(bilingual_page(markup,name,'en'),encoding='utf-8')
    (ROOT/'ko'/name).write_text(bilingual_page(markup,name,'ko'),encoding='utf-8')
markup=render('home','home.html')
(ROOT/'home.html').write_text(bilingual_page(markup,'home.html','en'),encoding='utf-8')
(ROOT/'ko'/'home.html').write_text(bilingual_page(markup,'home.html','ko'),encoding='utf-8')
(ROOT/'publications.bib').write_text('\n\n'.join(bibtex(i) for i in PUBS)+'\n',encoding='utf-8')
(ROOT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{ORIGIN+prefix+("" if p=="home" else route(p))}</loc></url>\n' for prefix in ('','ko/') for p in pages if p not in ('not-found','resources'))+'</urlset>\n',encoding='utf-8')
# Preserve earlier project-site HTML URLs as same-origin aliases after migration.
from legacy_redirects import build_legacy
build_legacy(ROOT, ORIGIN)
(ROOT/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+ORIGIN+'sitemap.xml\n',encoding='utf-8')
print(f'Built {2*(len(pages)+1)} English/Korean HTML pages, {len(PUBS)} publications; section counts: '+str({k:len(v) for k,v in SECTIONS.items()}))
