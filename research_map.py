"""Original, dependency-free Deep-Math Lab research transformation map.

The graph describes thematic relationships in the already public site content,
not unpublished research details or measured correlations.
"""
from html import escape
from math import hypot

def e(s): return escape(str(s),quote=True)

# x, y are points in the 840 × 664 map canvas. Labels are deliberately short;
# the full research title and scope appear in the corresponding detail panel.
CORE = ("mission", 420, 322, ("Mathematics", "and AI", "for energy"))
PILLARS = [
    ("p-math-ai",420,174,("Mathematics","for AI"),"mathematics-for-ai"),
    ("p-ai-math",565,400,("AI for","mathematics"),"ai-for-mathematics"),
    ("p-simulation",275,400,("Simulation","& modeling"),"simulation-modeling"),
]
FRONTIERS = [
    ("f-numerics",420,53,("Computational","mathematics"),0),
    ("f-ai",671,144,("Scientific AI","& physics-informed"),1),
    ("f-battery",752,344,("Energy","storage"),2),
    ("f-hydrogen",607,563,("Hydrogen","& fuel cells"),3),
    ("f-nuclear",233,563,("Thermal-fluid","& nuclear energy"),4),
    ("f-semiconductor",88,344,("Power","semiconductors"),5),
    ("f-grid",169,144,("Energy networks","& dynamics"),6),
]
# Connections express substantive common methods, not exclusive assignments.
LINKS = [
    ("p-math-ai","f-numerics"),("p-math-ai","f-ai"),("p-math-ai","f-grid"),
    ("p-ai-math","f-numerics"),("p-ai-math","f-ai"),("p-ai-math","f-battery"),
    ("p-ai-math","f-hydrogen"),("p-ai-math","f-semiconductor"),("p-ai-math","f-grid"),
    ("p-simulation","f-numerics"),("p-simulation","f-battery"),("p-simulation","f-hydrogen"),
    ("p-simulation","f-nuclear"),("p-simulation","f-semiconductor"),("p-simulation","f-grid"),
]
COLORS={"p-math-ai":"#71a5ff","p-ai-math":"#7fdfd0","p-simulation":"#c9b0ff"}
def render_map(axes, frontiers, frontier_id):
    byid={a["id"]:a for a in axes}
    nodes={CORE[0]:dict(x=CORE[1],y=CORE[2],label=CORE[3],kind="core",title="Mathematics and AI for energy",href="#research-map",summary="Our lab develops trustworthy computational methods by connecting mathematical foundations, scientific AI and physics-based models with the challenges of energy systems.")}
    for id,x,y,label,key in PILLARS:
        a=byid[key]
        nodes[id]=dict(x=x,y=y,label=label,kind="pillar",title=a["title"],href="#"+key,summary=a["description"],tags=a.get("tags",[])[:3])
    for id,x,y,label,num in FRONTIERS:
        a=frontiers[num]
        nodes[id]=dict(x=x,y=y,label=label,kind="frontier",title=a["title"],href="#"+frontier_id(a["title"]),summary=a.get("significance") or a.get("description"),subtitle=a.get("subtitle"),tags=a.get("tags",[])[:3])
    edges=[("mission",p[0]) for p in PILLARS]+LINKS
    def edge(i,j):
        a,b=nodes[i],nodes[j]
        # Shallow quadratic curves make crossing links readable; no arrows,
        # because these are conceptual relationships rather than flows.
        x,y,u,v=a["x"],a["y"],b["x"],b["y"]
        dx,dy=u-x,v-y
        length=hypot(dx,dy) or 1
        shift=0 if i=="mission" else 22
        cx=(x+u)/2-dy/length*shift
        cy=(y+v)/2+dx/length*shift
        col=COLORS.get(i,COLORS.get(j,"#d4e9ff"))
        return f'<path class="map-edge" data-from="{i}" data-to="{j}" d="M{x},{y} Q{cx:.1f},{cy:.1f} {u},{v}" stroke="{col}" fill="none"/>'
    svg='<svg class="map-connections" viewBox="0 0 840 664" aria-hidden="true"><ellipse class="orbit-ring" cx="420" cy="322" rx="333" ry="272"/><ellipse class="orbit-ring inner" cx="420" cy="322" rx="168" ry="155"/>'+''.join(edge(i,j) for i,j in edges)+'</svg>'
    def node(id,n,mobile=False):
        classes=f'map-node map-{n["kind"]}'+(" is-active" if id=="mission" else "")
        style=f' style="--x:{n["x"]/8.4:.4f}%;--y:{n["y"]/6.64:.4f}%"' if not mobile else ""
        if mobile: classes="map-mobile-node"+(" is-active" if id=="mission" else "")
        label='<span>'+e(' '.join(n["label"]))+'</span>' if not mobile else e(n["title"])
        return f'<a class="{classes}" data-map-select="{id}" href="{e(n["href"])}" aria-label="{e(n["title"])}"{style}>{label}</a>'
    def panel(id,n):
        role={"core":"Research mission","pillar":"Methodological pillar","frontier":"Research frontier"}[n["kind"]]
        related=[j if i==id else i for i,j in edges if id in (i,j) and (j if i==id else i)!="mission"]
        links=''.join(f'<a href="{e(nodes[j]["href"])}" class="map-related" data-map-select="{j}">{e(nodes[j]["title"])} <span aria-hidden="true">↗</span></a>' for j in related)
        tags=''.join('<li>'+e(tag)+'</li>' for tag in n.get("tags",[]))
        brief=f'<p class="map-panel-subtitle">{e(n["subtitle"])}</p>' if n.get("subtitle") else ""
        more=f'<a class="button-primary map-detail-link" href="{e(n["href"])}">Explore this research <span aria-hidden="true">→</span></a>' if id!="mission" else '<a class="text-link" href="#research-methodology">See research foundations <span aria-hidden="true">→</span></a>'
        hint='<p class="map-hint">Select any node to reveal the related methods and research areas.</p>' if id=="mission" else ""
        return f'<article class="map-panel" data-map-panel="{id}"'+(' hidden' if id!="mission" else '')+f'><p class="kicker">{role}</p><h3>{e(n["title"])}</h3>{brief}<p>{e(n["summary"])}</p>{hint}'+(f'<ul class="tags">{tags}</ul>' if tags else '')+(f'<div class="map-related-list"><h4>Connected research</h4>{links}</div>' if links else '')+more+'</article>'
    mobile='<div class="map-mobile-index"><p class="kicker">Methodological pillars</p><div>'+''.join(node(p[0],nodes[p[0]],True) for p in PILLARS)+'</div><p class="kicker">Research frontiers</p><div>'+''.join(node(f[0],nodes[f[0]],True) for f in FRONTIERS)+'</div></div>'
    panels=''.join(panel(id,n) for id,n in nodes.items())
    return '<section id="research-map" class="section map-section"><div class="wrap"><div class="map-intro"><div><p class="kicker">RESEARCH TRANSFORMATION MAP</p><h2>One mission. Three pillars. Seven frontiers.</h2></div><p>From mathematics to scientific AI and energy engineering, explore what connects our research. Select a topic to see the underlying methods and related fields.</p></div><div class="map-shell"><div class="map-visual"><div class="map-toolbar"><div class="map-legend"><span><i class="legend-pillar"></i>Methodological pillars</span><span><i class="legend-frontier"></i>Research frontiers</span></div><a href="#research-map" class="map-reset" data-map-select="mission">Show all connections <span aria-hidden="true">⟲</span></a></div><div class="map-scroll" tabindex="0" aria-label="Interactive research network"><div class="map-canvas">'+svg+''.join(node(id,n) for id,n in nodes.items())+'</div></div><p class="map-mobile-tip">Swipe to explore the circular map, or select a topic below.</p>'+mobile+'<p class="map-credit">Visualization inspired by the <a href="https://initiatives.weforum.org/global-future-council/si-insights" target="_blank" rel="noopener noreferrer">World Economic Forum’s transformation-map format</a>.</p></div><div class="map-information" aria-live="polite">'+panels+'</div></div></div></section>'
