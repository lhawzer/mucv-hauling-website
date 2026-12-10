"""Build the 6-page version (multi/) from the single-page index.html.
Run from the repo root:  python3 tools/build_multi.py
The single-page site stays the source of truth for shared design and content."""
import re, json, os, html as H
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
OUT = os.path.join(ROOT, 'multi'); os.makedirs(os.path.join(OUT, 'assets'), exist_ok=True)
SITE = 'https://www.mucv-haulingservices.com/'

def cut(a, b, s=src, inclusive=True):
    i = s.index(a); j = s.index(b, i) + (len(b) if inclusive else 0)
    return s[i:j]

def section(cls):
    m = re.search(r'<section class="%s"[^>]*>.*?</section>' % re.escape(cls), src, re.S)
    return m.group(0)

LINKS = {'#services': 'services.html', '#projects': 'projects.html', '#about': 'about.html',
         '#faq': 'faq.html', '#quote': 'contact.html', '#top': 'index.html'}
def relink(s):
    for a, b in LINKS.items():
        s = s.replace('href="%s"' % a, 'href="%s"' % b)
    return s.replace('src="img/', 'src="../img/')

# ---------- shared CSS ----------
css = cut('<style>', '</style>')[len('<style>'):-len('</style>')]
css += '''
/* multi-page additions */
.nav a.cur{color:#fff}.nav a.cur::after{transform:scaleX(1)}
.phero{position:relative;background:var(--ink);color:#fff;background-size:cover;background-position:center}
.phero .wrap{padding:clamp(48px,7vw,104px) 0 clamp(44px,5vw,72px)}
.phero>.wrap{margin-inline:max(5vw,16px)}
@media(min-width:1340px){.phero>.wrap{margin-inline:auto}}
.phero h1{font-size:clamp(44px,6.4vw,84px);font-stretch:68%;max-width:14ch;margin:14px 0 18px}
.phero p{font-size:clamp(17px,1.5vw,20px);color:#d6d3ca;max-width:56ch;margin:0}
.crumbs{font-size:14px;color:#a9a69c}.crumbs a{text-decoration:none;color:#d6d3ca;transition:color .2s}.crumbs a:hover{color:var(--y)}
.crumbs span{color:var(--y);font-weight:600}
.more{display:flex;justify-content:center;margin-top:40px}
.ctab{background:var(--y)}
.ctab .wrap{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px}
.ctab h2{font-size:clamp(32px,4.4vw,52px)}.ctab p{margin:10px 0 0;font-size:18px;max-width:46ch}
.btn.dark{background:var(--ink);color:var(--y)}.btn.dark::before{background:#fff}.btn.dark:hover{color:var(--ink)}
.btn.line{background:transparent}
.about.teaser .vals,.about.teaser .vm{display:none}
@media(max-width:600px){.phero{background-position:70% center}}
'''
open(os.path.join(OUT, 'assets', 'site.css'), 'w', encoding='utf-8').write(css)

# ---------- shared JS ----------
js = cut('<script>\n{', '\n}\n</script>')
js = js[len('<script>\n{'):-len('\n}\n</script>')]
FAQS = [
 ['Where is MUCV Hauling Services based?','Our head office is in Dasmariñas City, Cavite. We serve industrial clients across Luzon, including Metro Manila, and take on projects in Visayas and Mindanao.'],
 ['What services do you offer?','Crane lifting, rigging, hauling, crating and barrier packing, machine loading and unloading, machine relocation, transport, and heavy equipment rental.'],
 ['How do I get a quote?','Send the quote form on our contact page with your scope of work and start date, call +63 956 165 0877 or (046) 840 1690, or email mel.mucv@gmail.com.'],
 ['What are your office hours?','Monday to Friday, 8:00 AM to 5:30 PM, and Saturday, 8:00 AM to 12:00 PM.'],
 ['Do you rent heavy equipment short-term and long-term?','Yes. We rent well-maintained heavy equipment for construction, landscaping, demolition and industrial projects, on short-term or long-term hire.'],
 ['Do you take projects outside Luzon?','Yes. Our crews have completed projects across Luzon, Visayas and Mindanao for industrial clients.'],
 ['Can you build crates for export shipping?','Yes. We build durable, custom wooden crates for transport, storage and international shipping, and can add barrier packing to protect against moisture and dust.'],
 ['Can you move machinery within the same site?','Yes. Our machine relocation service covers moves within a site or across the country, from disassembly and lifting to transport and reinstallation.'],
]
js = re.sub(r"const faqs=\[.*?\]\];", 'const faqs=' + json.dumps(FAQS, ensure_ascii=False) + ';', js, flags=re.S)
R = [
 ("const $=s=>document.querySelector(s);", "const $=s=>document.querySelector(s);const IMG=document.documentElement.dataset.img||'img/';"),
 ("$('#svcs').innerHTML=svcs.map(", "const sv=$('#svcs');if(sv)sv.innerHTML=svcs.slice(0,+(sv.dataset.limit||8)).map("),
 ("img src=\"img/client-", "img src=\"${IMG}client-"),
 ("$('#track').innerHTML=", "if($('#track'))$('#track').innerHTML="),
 ("$('#gal').innerHTML=gal.map(", "const gl=$('#gal');if(gl)gl.innerHTML=gal.slice(0,+(gl.dataset.limit||99)).map("),
 ("<img src=\"img/${g[0]}\"", "<img src=\"${IMG}${g[0]}\""),
 ("$('#faqs').innerHTML=", "if($('#faqs'))$('#faqs').innerHTML="),
 ("  const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navs.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});\n  document.querySelectorAll('main section[id]').forEach(s=>so.observe(s));\n", ""),
 ("/* lightbox */", "/* lightbox */\nif($('#gal')&&$('#lb')){"),
 ("lbi.src='img/'+", "lbi.src=IMG+"),
 ("/* quote form */", "}\n/* quote form */\nif($('#qf')){"),
]
for a, b in R:
    assert js.count(a) == 1, a[:50]
    js = js.replace(a, b)
js = '{\n' + js + '\n}\n}\n'
open(os.path.join(OUT, 'assets', 'site.js'), 'w', encoding='utf-8').write(js)

# ---------- shared pieces ----------
header = relink(cut('<header class="hd"', '</header>'))
footer = relink(cut('<footer class="ft">', '</footer>'))
dialog = cut('<dialog id="lb"', '</dialog>')
ld_full = json.loads(cut('<script type="application/ld+json">', '</script>')[len('<script type="application/ld+json">'):-len('</script>')])
biz = ld_full['@graph'][0]
BIZREF = {'@id': biz['@id']}

hero = relink(section('hero'))
clients = section('clients')
services = relink(section('band svc'))
stats = section('band stats')
projects = relink(section('band'))  # first plain band = projects
assert 'id="projects"' in projects
about = relink(section('band about'))
areas = section('band areas')
faq = section('band faq')
quote = relink(section('band quote'))
mapb = section('mapb')

CTA = '''<section class="band ctab" aria-label="Get a quote">
  <div class="wrap">
    <div class="rv"><h2>Have a heavy load to move?</h2><p>Tell us what needs lifting, hauling or rigging and our team will prepare a quote.</p></div>
    <div class="cta rv"><a class="btn dark" href="contact.html">Request a quote <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a><a class="btn line" href="tel:+639561650877">Call +63 956 165 0877</a></div>
  </div>
</section>'''

def more(href, label):
    return '<div class="more rv"><a class="btn" href="%s">%s <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>' % (href, label)

def add_before_end(sec, extra):
    k = sec.rindex('  </div>\n</section>')
    return sec[:k] + '    ' + extra + '\n' + sec[k:]

def phero(name, h1, lede, img):
    return ('<section class="phero" style="background-image:linear-gradient(90deg,#111 30%%,rgba(17,17,17,.72) 60%%,rgba(17,17,17,.45)),url(../img/%s)">\n'
            '  <div class="wrap rv"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <span aria-current="page">%s</span></nav>'
            '<h1>%s</h1><p>%s</p></div>\n  <div class="stripe move" aria-hidden="true"></div>\n</section>') % (img, name, h1, lede)

def crumbs(name, slug):
    items = [{'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE}]
    if slug:
        items.append({'@type': 'ListItem', 'position': 2, 'name': name, 'item': SITE + slug + '/'})
    return {'@type': 'BreadcrumbList', 'itemListElement': items}

def page(fn, nav, title, desc, slug, body, graph):
    hd = header
    if nav:
        hd = hd.replace('href="%s">' % nav, 'href="%s" class="cur" aria-current="page">' % nav, 1)
    url = SITE + (slug + '/' if slug else '')
    ld = json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False, indent=1)
    doc = f'''<!DOCTYPE html>
<html lang="en-PH" data-img="../img/">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{H.escape(title)}</title>
<meta name="description" content="{H.escape(desc)}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="MUCV Hauling Services">
<meta property="og:title" content="{H.escape(title)}">
<meta property="og:description" content="{H.escape(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE}img/crane-lift.webp">
<meta name="theme-color" content="#111111">
<link rel="icon" href="../img/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,500..900&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">
<script type="application/ld+json">
{ld}
</script>
</head>
<body>
{hd}

<main id="top">
{body}
</main>

{footer}

{dialog}
<script src="assets/site.js"></script>
</body>
</html>
'''
    open(os.path.join(OUT, fn), 'w', encoding='utf-8').write(doc)

# ---------- pages ----------
home_svc = add_before_end(services.replace('class="grid" id="svcs"', 'class="grid" id="svcs" data-limit="4"'), more('services.html', 'See all 8 services'))
home_prj = projects[:projects.index('    <article class="spot')] + '    ' + more('projects.html', 'View all projects') + '\n  </div>\n</section>'
home_prj = home_prj.replace('id="gal"', 'id="gal" data-limit="4"')
home_about = about.replace('class="band about"', 'class="band about teaser"')
home_about = home_about.replace("we exceed expectations.</p>", "we exceed expectations.</p>\n      <a class=\"btn\" href=\"about.html\" style=\"margin-top:8px\">More about us <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\"><path d=\"M5 12h14M13 6l6 6-6 6\"/></svg></a>", 1)
page('index.html', '', 'MUCV Hauling Services | Rigging, Lifting and Hauling in Cavite',
     'MUCV Hauling Services: crane lifting, rigging, hauling, crating, machine relocation and heavy equipment rental in Cavite, serving Luzon, Visayas and Mindanao since 2016.',
     '', '\n'.join([hero, clients, home_svc, stats, home_prj, home_about, CTA]),
     [biz, {'@type': 'WebSite', 'name': 'MUCV Hauling Services', 'url': SITE}])

svc_list = {'@type': 'ItemList', 'name': 'Services', 'itemListElement': [
    {'@type': 'ListItem', 'position': i + 1, 'item': {'@type': 'Service', 'name': o['itemOffered']['name'], 'provider': BIZREF, 'areaServed': biz['areaServed']}}
    for i, o in enumerate(biz['hasOfferCatalog']['itemListElement'])]}
page('services.html', 'services.html', 'Services | Crane Lifting, Rigging and Hauling | MUCV Hauling Services',
     'Crane lifting, rigging, hauling, crating and barrier packing, machine loading, machine relocation, transport and heavy equipment rental in Cavite and across the Philippines.',
     'services', '\n'.join([phero('Services', 'Heavy lifting, rigging and hauling services', 'Eight services under one team, so your load is planned, lifted, packed, moved and set in place without handoffs.', 'apollo-rigging.webp'), services, areas, CTA]),
     [svc_list, crumbs('Services', 'services')])

page('projects.html', 'projects.html', 'Projects | MUCV Hauling Services',
     'Recent crane lifts, rigging, crating and machine moves by MUCV Hauling Services for clients including Amkor Technology Philippines and Nippon Sanso Ingasco.',
     'projects', '\n'.join([phero('Projects', 'Recent lifts, hauls and rigging jobs', 'Photos from the job site: crane lifts, tank hauls, crating and machine moves for industrial clients.', 'tank-transport.webp'), projects, clients, stats, CTA]),
     [{'@type': 'CollectionPage', 'name': 'Projects', 'about': BIZREF}, crumbs('Projects', 'projects')])

page('about.html', 'about.html', 'About Us | MUCV Hauling Services',
     'Since 2016, MUCV Hauling Services has provided rigging and hauling solutions to industrial clients from its head office in Dasmariñas City, Cavite.',
     'about-us', '\n'.join([phero('About us', 'Built on trust, powered by excellence', 'A Cavite-based rigging and hauling company serving demanding industrial clients since 2016.', 'crane-lift.webp'), about, stats, areas, CTA]),
     [{'@type': 'AboutPage', 'name': 'About MUCV Hauling Services', 'about': BIZREF}, crumbs('About us', 'about-us')])

faq_ld = {'@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in FAQS]}
page('faq.html', 'faq.html', 'FAQ | MUCV Hauling Services',
     'Answers about MUCV Hauling Services: service areas, services offered, quotes, office hours, equipment rental, crating and machine relocation.',
     'faq', '\n'.join([phero('FAQ', 'Your questions, answered', 'Quick answers about our services, coverage and how to get a quote.', 'warehouse-crating.webp'), faq, CTA]),
     [faq_ld, crumbs('FAQ', 'faq')])

page('contact.html', 'contact.html', 'Contact and Get a Quote | MUCV Hauling Services',
     'Request a quote for crane lifting, rigging, hauling or machine relocation. Call +63 956 165 0877 or visit our head office in Dasmariñas City, Cavite.',
     'get-a-quote', '\n'.join([phero('Contact', 'Get a quote for your next project', 'Send the form below or call us during office hours. Our head office is in Dasmariñas City, Cavite.', 'truck-loading.webp'), quote, mapb]),
     [{'@type': 'ContactPage', 'name': 'Contact MUCV Hauling Services', 'about': BIZREF}, biz, crumbs('Contact', 'get-a-quote')])
print('built', sorted(os.listdir(OUT)))
