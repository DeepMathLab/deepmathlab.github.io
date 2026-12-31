"""Original multilayer research transformation map.

Relationships express public research themes, methods, engineering applications,
industrial contexts and societal benefits. They are thematic links, not data.
"""
from html import escape
from math import hypot, cos, sin, radians, atan2, degrees
from pathlib import Path
import json

def e(s): return escape(str(s),quote=True)
W,H=1600,1180
CX,CY=800,590
TOPICS=json.loads((Path(__file__).parent/'research_map_topics.json').read_text())
CAREERS=json.loads((Path(__file__).parent/'research_map_careers.json').read_text())
QUESTIONS=json.loads((Path(__file__).parent/'research_map_questions.json').read_text())
PUBLISHED={
 'p-math-ai':['10.1016/j.amc.2026.130465'], 'p-ai-math':['10.1016/j.icheatmasstransfer.2024.107999'],
 'p-simulation':['10.1016/j.cnsns.2024.108455','10.1108/HFF-04-2026-0484'],
 'f-numerics':['10.1016/j.cma.2012.09.009','10.1016/j.amc.2026.130465'],
 'f-ai':['10.1016/j.icheatmasstransfer.2024.107999'], 'f-nuclear':['10.1108/HFF-04-2026-0484','10.1063/5.0264031'],
 't-fractional':['10.1016/j.apnum.2021.01.013','10.1016/j.cnsns.2024.108455'], 't-iga':['10.1016/j.cma.2012.09.009','10.1002/nme.4580'],
 't-pde':['10.1016/j.matcom.2023.10.014','10.1016/j.cnsns.2024.108455'], 't-optimization':['10.1016/j.amc.2026.130465'],
 't-cfd':['10.1108/HFF-04-2026-0484','10.1063/5.0264031'], 't-nanofluid':['10.1108/HFF-04-2026-0484','10.1016/j.icheatmasstransfer.2024.107999'],
 'c-numerical-algorithms':['10.1016/j.apnum.2021.01.013','10.1016/j.amc.2026.130465'], 'c-iga':['10.1016/j.cma.2012.09.009','10.1002/nme.4580'],
 'c-scicomp':['10.1016/j.amc.2026.130465'], 'c-sciai':['10.1016/j.icheatmasstransfer.2024.107999'],
 'c-cfd':['10.1108/HFF-04-2026-0484','10.1016/j.icheatmasstransfer.2024.107999'], 'c-heatex':['10.1108/HFF-04-2026-0484']
}
CORE=("mission",CX,CY,("Mathematics","and AI","for energy"))
PILLARS=[
    ("p-math-ai",800,438,("Mathematics","for AI"),"mathematics-for-ai"),
    ("p-ai-math",965,676,("AI for","mathematics"),"ai-for-mathematics"),
    ("p-simulation",635,676,("Simulation","& modeling"),"simulation-modeling"),
]
def pos(angle,rx,ry):
    a=radians(angle)
    return CX+rx*cos(a),CY+ry*sin(a)
FRONTIERS=[
    ("f-numerics",("Computational","mathematics"),0),
    ("f-ai",("Scientific AI","& physics-informed"),1),
    ("f-battery",("Energy","storage"),2),
    ("f-hydrogen",("Hydrogen","& fuel cells"),3),
    ("f-nuclear",("Thermal-fluid","& nuclear energy"),4),
    ("f-semiconductor",("Power","semiconductors"),5),
    ("f-grid",("Energy networks","& dynamics"),6)
]
LINKS=[
    ("p-math-ai","f-numerics"),("p-math-ai","f-ai"),("p-math-ai","f-grid"),
    ("p-ai-math","f-numerics"),("p-ai-math","f-ai"),("p-ai-math","f-battery"),
    ("p-ai-math","f-hydrogen"),("p-ai-math","f-semiconductor"),("p-ai-math","f-grid"),
    ("p-simulation","f-numerics"),("p-simulation","f-battery"),("p-simulation","f-hydrogen"),
    ("p-simulation","f-nuclear"),("p-simulation","f-semiconductor"),("p-simulation","f-grid"),
]
# Additional connections between outer topics and other frontiers describe
# recognizable engineering interdependencies and shared scientific methods.
CROSS=[
    ("f-battery","t-fractional"),("f-grid","t-optimization"),("f-nuclear","t-pinn"),
    ("f-semiconductor","t-operator"),("f-battery","t-inverse"),("f-semiconductor","t-ev"),
    ("f-grid","t-ess"),("f-grid","t-greenh2"),("f-nuclear","t-ammonia"),
    ("f-hydrogen","t-decarbon"),("f-battery","t-cfd"),("f-semiconductor","t-efficient"),
    ("f-grid","t-power"),("f-battery","t-electrify"),("f-hydrogen","t-renewable"),
    ("f-nuclear","t-security"),("f-battery","t-security"),("f-ai","t-resilience"),
]
COLORS={"p-math-ai":"#8ca9c2","p-ai-math":"#87aeb0","p-simulation":"#96a7bd"}
CAREER_COLOR="#9ba8b1"
TOPIC_COLORS={"science":"#a6b8dc","engineering":"#83b6bb","industry":"#bacaaf","society":"#d4bba0"}
CATEGORIES={"science":"Scientific research","engineering":"Engineering application","industry":"Industrial sector","society":"Societal impact"}
SECTOR_COLORS=["#92aace","#8fb4c5","#91b6ad","#aab9a0","#c8b798","#bda8bb","#9cadd0"]

def render_map(axes,frontiers,frontier_id,publications):
    published_by_doi={p.get("doi","").lower():p for p in publications if p.get("doi")}
    byid={a["id"]:a for a in axes}
    nodes={"mission":dict(x=CX,y=CY,label=CORE[3],kind="core",title="Mathematics and AI for energy",href="#research-map",summary="Our lab develops trustworthy computational methods by connecting mathematical foundations, scientific AI and physics-based models with the challenges of energy systems.")}
    for id,x,y,label,key in PILLARS:
        a=byid[key]
        nodes[id]=dict(x=x,y=y,label=label,kind="pillar",title=a["title"],href="#"+key,summary=a["description"],tags=a.get("tags",[])[:3])
    for sector,(id,label,num) in enumerate(FRONTIERS):
        a=frontiers[num]; angle=-90+sector*360/7
        x,y=pos(angle,332,250)
        nodes[id]=dict(x=x,y=y,label=label,kind="frontier",title=a["title"],href="#"+frontier_id(a["title"]),summary=a.get("significance") or a.get("description"),subtitle=a.get("subtitle"),tags=a.get("tags",[])[:3],sector=sector)
        for sub,(tid,title,ko,category,summary,summary_ko) in enumerate(TOPICS[id]):
            # Four equally spaced topics per sector make the outer ring legible.
            xx,yy=pos(angle+(sub-1.5)*360/28,514,365)
            nodes[tid]=dict(x=xx,y=yy,label=({"t-decarbon":"Net-zero emissions","t-pinn":"PINNs / PIML"}.get(tid,title),),kind="topic",title=title,href="#"+frontier_id(a["title"]),summary=summary,category=category,parent=id,sector=sector)
        for sub,(cid,title,ko,summary,summary_ko,connections) in enumerate(CAREERS[id]):
            xx,yy=pos(angle+(sub-1)*360/21,630,437)
            nodes[cid]=dict(x=xx,y=yy,label=(title,),kind="career",title=title,href="#"+frontier_id(a["title"]),summary=summary,parent=id,sector=sector)
    edges=[("mission",p[0]) for p in PILLARS]+LINKS+[(id,t[0]) for id,_,_ in FRONTIERS for t in TOPICS[id]]+CROSS+[(source,c[0]) for id,_,_ in FRONTIERS for c in CAREERS[id] for source in [id]+c[-1]]
    edges=list(dict.fromkeys(edges))
    def edge(i,j):
        a,b=nodes[i],nodes[j]
        x,y,u,v=a["x"],a["y"],b["x"],b["y"]; dx,dy=u-x,v-y
        length=hypot(dx,dy) or 1
        cross=(i,j) in CROSS and (i!=b.get("parent"))
        if b["kind"]=="career":
            level="career" if a["kind"]=="topic" else "career-cross";col=CAREER_COLOR;shift=12 if level=="career" else 30
        elif b["kind"]=="topic":
            level="cross" if cross else "outer"
            col=TOPIC_COLORS[b["category"]]
            shift=44 if cross else 17
        else:
            level="inner";col=COLORS.get(i,COLORS.get(j,"#97a9ba"));shift=0 if i=="mission" else 22
        cx=(x+u)/2-dy/length*shift;cy=(y+v)/2+dx/length*shift
        return f'<path class="map-edge edge-{level}" data-from="{i}" data-to="{j}" d="M{x:.1f},{y:.1f} Q{cx:.1f},{cy:.1f} {u:.1f},{v:.1f}" stroke="{col}" fill="none"/>'
    def arc(angle,rX,rY,col):
        x0,y0=pos(angle-24,rX,rY);x1,y1=pos(angle+24,rX,rY)
        return f'<path class="map-sector-arc" d="M{x0:.1f} {y0:.1f} A{rX} {rY} 0 0 1 {x1:.1f} {y1:.1f}" stroke="{col}" fill="none"/>'
    svg=f'<svg class="map-connections" viewBox="0 0 {W} {H}" aria-hidden="true"><ellipse class="orbit-ring career-ring" cx="{CX}" cy="{CY}" rx="630" ry="437"/><ellipse class="orbit-ring" cx="{CX}" cy="{CY}" rx="514" ry="365"/><ellipse class="orbit-ring" cx="{CX}" cy="{CY}" rx="332" ry="250"/><ellipse class="orbit-ring inner" cx="{CX}" cy="{CY}" rx="172" ry="152"/>'+''.join(arc(-90+i*360/7,460,327,SECTOR_COLORS[i]) for i in range(7))+''.join(edge(i,j) for i,j in edges)+'</svg>'
    def node(id,n,mobile=False):
        classes=f'map-node map-{n["kind"]}'+(" is-active" if id=="mission" else "")
        if mobile: classes="map-mobile-node"+(" is-active" if id=="mission" else "")
        style=f'--x:{n["x"]/W*100:.4f}%;--y:{n["y"]/H*100:.4f}%;' if not mobile else ""
        if n["kind"]=="topic":
            classes+=f' topic-{n["category"]}'
            style+=f'--topic-color:{TOPIC_COLORS[n["category"]]};'
        if n["kind"]=="career":
            classes+=" topic-career";style+=f'--topic-color:{CAREER_COLOR};'
            if not mobile:
                angle=degrees(atan2(n["y"]-CY,n["x"]-CX))
                flip=abs(angle)>90
                if flip:angle=angle-180 if angle>0 else angle+180
                classes+=" label-left" if flip else " label-right"
                style+=f'--label-angle:{angle:.2f}deg;'
        if n["kind"]=="frontier":style+=f'--sector-color:{SECTOR_COLORS[n["sector"]]};'
        label='<span>'+e(' '.join(n["label"]))+'</span>' if not mobile else e(n["title"])
        return f'<a class="{classes}" data-map-select="{id}" href="{e(n["href"])}" aria-label="{e(n["title"])}" style="{style}">{label}</a>'
    def panel(id,n):
        role={"core":"Research mission","pillar":"Methodological pillar","frontier":"Research frontier","topic":CATEGORIES.get(n.get("category"),"Connected topic"),"career":"Specialized career pathway"}[n["kind"]]
        related=list(dict.fromkeys(j if i==id else i for i,j in edges if id in (i,j) and (j if i==id else i)!="mission"))
        if id=="mission":
            related=[p[0] for p in PILLARS]+[f[0] for f in FRONTIERS]
        elif n["kind"]=="frontier":
            related.sort(key=lambda j:0 if nodes[j].get("parent")==id else 1 if nodes[j]["kind"]=="pillar" else 2)
        elif n["kind"] in ("topic","career"):
            related.sort(key=lambda j:0 if j==n["parent"] else 1)
        def link(j):
            return f'<a href="{e(nodes[j]["href"])}" class="map-related" data-map-select="{j}">{e(nodes[j]["title"])} <span aria-hidden="true">↗</span></a>'
        parent=n.get("parent")
        area=f'<div class="map-area"><h4>Connected research area</h4>{link(parent)}</div>' if parent else ""
        questions=QUESTIONS.get(id,[])
        question_list='<div class="map-research-questions"><h4>Specific research topics</h4><ul>'+''.join(f'<li>{e(q[0])}</li>' for q in questions)+'</ul></div>' if questions else ""
        groups=[
            ("Related methods & research fields",[j for j in related if j!=parent and nodes[j]["kind"] in ("pillar","frontier")]),
            ("Connected technical topics",[j for j in related if nodes[j]["kind"]=="topic"]),
            ("Related specialized careers",[j for j in related if nodes[j]["kind"]=="career"]),
        ]
        links=''.join(f'<div class="map-related-list"><h4>{label}</h4>'+''.join(link(j) for j in group)+'</div>' for label,group in groups if group)
        papers=[]
        for doi in PUBLISHED.get(id,[]):
            p=published_by_doi.get(doi.lower())
            if p:papers.append(f'<a class="map-paper" href="https://doi.org/{e(doi)}" target="_blank" rel="noopener noreferrer"><span>{e(p["title"])}</span><small>{e(p.get("journal",""))} · {e(p["year"])}</small></a>')
        paper_list='<div class="map-published"><h4>Related published foundations</h4>'+''.join(papers)+'</div>' if papers else ""
        tags=''.join('<li>'+e(tag)+'</li>' for tag in n.get("tags",[]))
        brief=f'<p class="map-panel-subtitle">{e(n["subtitle"])}</p>' if n.get("subtitle") else ""
        action="Explore related research" if n["kind"]=="career" else "Explore this research"
        more=f'<a class="button-primary map-detail-link" href="{e(n["href"])}">{action} <span aria-hidden="true">→</span></a>' if id!="mission" else '<a class="text-link" href="#research-methodology">See research foundations <span aria-hidden="true">→</span></a>'
        stats='<div class="map-stats"><div><strong>3</strong><span>Core pillars</span></div><div><strong>7</strong><span>Frontiers</span></div><div><strong>28</strong><span>Connected topics</span></div><div><strong>21</strong><span>Careers</span></div></div>' if id=="mission" else ""
        hint='<p class="map-hint">Select any node to reveal the related methods and research areas.</p>' if id=="mission" else ""
        return f'<article class="map-panel" data-map-panel="{id}"'+(' hidden' if id!="mission" else '')+f'><p class="kicker">{role}</p><h3>{e(n["title"])}</h3>{brief}<p>{e(n["summary"])}</p>{stats}{hint}'+(f'<ul class="tags">{tags}</ul>' if tags else '')+area+question_list+links+paper_list+more+'<a href="#research-map" class="map-return">Back to the research map <span aria-hidden="true">↑</span></a></article>'
    mobile='<div class="map-mobile-index"><p class="kicker">Methodological pillars</p><div>'+''.join(node(p[0],nodes[p[0]],True) for p in PILLARS)+'</div><p class="kicker">Research frontiers, topics & career pathways</p>'+''.join(f'<details class="map-mobile-sector"><summary>{e(nodes[f[0]]["title"])}</summary><div>'+node(f[0],nodes[f[0]],True)+''.join(node(t[0],nodes[t[0]],True) for t in TOPICS[f[0]])+''.join(node(c[0],nodes[c[0]],True) for c in CAREERS[f[0]])+'</div></details>' for f in FRONTIERS)+'</div>'
    panels=''.join(panel(id,n) for id,n in nodes.items())
    legend='<span><i class="legend-pillar"></i>Methodological pillars</span><span><i class="legend-frontier"></i>Research frontiers</span>'+''.join(f'<span><i style="background:{TOPIC_COLORS[k]}"></i>{e(label)}</span>' for k,label in CATEGORIES.items())+'<span><i class="legend-career"></i>Career pathways</span>'
    return '<section id="research-map" class="section map-section"><div class="wrap"><div class="map-intro"><div><p class="kicker">RESEARCH TRANSFORMATION MAP</p><h2>One mission. Three pillars. Seven frontiers.</h2></div><p>Explore 28 interdisciplinary topics and 21 specialized career pathways spanning scientific research, engineering, industry and society. Select any node to discover its connections.</p></div><div class="map-shell"><div class="map-visual"><div class="map-toolbar"><div class="map-legend">'+legend+'</div><div class="map-controls"><div class="map-zoom" role="group" aria-label="Map zoom"><button type="button" data-map-zoom="out" aria-label="Zoom out">−</button><button type="button" data-map-zoom="fit">Fit</button><button type="button" data-map-zoom="in" aria-label="Zoom in">+</button></div><a href="#research-map" class="map-reset" data-map-select="mission">Show all connections <span aria-hidden="true">⟲</span></a></div></div><div class="map-scroll" tabindex="0" aria-label="Interactive research network"><div class="map-canvas">'+svg+''.join(node(id,n) for id,n in nodes.items())+'</div></div><p class="map-mobile-tip">Swipe to explore the circular map, or select a topic below.</p>'+mobile+'<p class="map-credit">Visualization inspired by the <a href="https://initiatives.weforum.org/global-future-council/si-insights" target="_blank" rel="noopener noreferrer">World Economic Forum’s transformation-map format</a>.</p></div><div class="map-information" aria-live="polite">'+panels+'</div></div></div></section>'
