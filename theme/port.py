import re,json,sys
src=open('/home/claude/protein-and-prayers-preview/index.html',encoding='utf-8').read()
L=src.split('\n')
head='\n'.join(L[:8]); 
# ---------- CSS
css='\n'.join(re.findall(r'<style>(.*?)</style>',src,flags=re.S))
css+='\n.soon{font-size:8px;letter-spacing:.12em;margin-left:5px;padding:2px 5px;border:1px solid currentColor;vertical-align:top;opacity:.75}\n.grid .joinbig{grid-column:1/-1}\n'
open('/home/claude/pp-theme/assets/pp.css','w',encoding='utf-8').write(css)
# ---------- JS (file lines 451..714 inclusive, 1-indexed)
J=L[450:714]
def setlines(a,b,new):  # 1-indexed file lines a..b
    J[a-451]=new
    for k in range(a+1,b+1): J[k-451]=None
setlines(458,476,r'''const CC={sage:['Sage','#8C9A80'],hunter:['Hunter','#162417'],oxblood:['Oxblood','#370101'],stone:['Stone','#C9BBA6'],bone:['Bone','#D7D0C0'],charcoal:['Charcoal','#3a3d3a'],olive:['Olive','#5b5f3a'],black:['Black','#111111'],white:['White','#ffffff']};
const C=new Proxy({},{get:(_,k)=>CC[String(k).toLowerCase()]||[String(k),'#9a9a9a']});
const AP={'everyday-legging':['50% 60%'],'seamless-short':['58% 50%'],'steady-bra':['50% 40%'],'studio-short':['45% 55%'],'sculpt-crop-tee':['24% 30%'],'flow-legging':['50% 50%'],'seamless-set':['55% 40%'],'summit-tee':['50% 40%'],'heavy-day-tee':['50% 40%'],'step-quarter-zip':['50% 35%','55% 30%'],'training-jogger':['50% 50%'],'lifting-tank':['72% 60%'],'summit-short':['50% 75%']};
const FILES={'pp-back':'pp-back.jpg','mark-cream':'pp-mark-cream.png','mark-hunter':'pp-mark-hunter.png','horizontal-cream':'pp-logo-cream.png','horizontal-hunter':'pp-logo-hunter.png','stacked-cream':'pp-logo-stacked-cream.png',mailer:'pp-summit-valley.jpg'};
const PPF=window.PPF||'';
const I=(n,w)=>{n=String(n).replace(/\.(jpg|png)$/,'');const u=PPF.replace('__N__',FILES[n]||('pp-'+n+'.jpg'));return u+(u.includes('?')?'&':'?')+'width='+(w||1600)};
const R=window.PPR||{t:'index'};
const P=(window.PPP||[]).map(p=>{const cI=p.on.findIndex(n=>/colou?r/i.test(n)),sI=p.on.findIndex(n=>/size/i.test(n)),u=i=>i<0?[]:[...new Set(p.vars.map(v=>v.o[i]))];
  return {...p,cI,sI,hasCol:cI>=0,hasSz:sI>=0,col:u(cI),sz:u(sI),ap:(AP[p.id]||[])[0]||'50% 40%',bp:(AP[p.id]||[])[1]||'50% 40%'}});
const vOf=(p,ci,sz)=>p.vars.find(v=>(!p.hasCol||v.o[p.cI]===p.col[ci])&&(!p.hasSz||v.o[p.sI]===sz));
const byId=id=>P.find(p=>p.id===id);''')
J[480-451]='const SZ=p=>p.sz;'
setlines(488,488,r'''function joinWire(root){[...(root||document).querySelectorAll('form[data-join]')].forEach(f=>{if(f.dataset.w)return;f.dataset.w=1;f.method='post';f.action='/contact#contact_form';f.acceptCharset='UTF-8';f.insertAdjacentHTML('afterbegin','<input type="hidden" name="form_type" value="customer"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="contact[tags]" value="newsletter">');const e=f.querySelector('input[type=email]');if(e)e.name='contact[email]';f.addEventListener('submit',()=>store.set('pp-wel',1))})}
joinWire();
if(/customer_posted=true/.test(location.search))setTimeout(()=>toast('Welcome in'),600);
if(/contact_posted=true/.test(location.search))setTimeout(()=>toast('Message sent'),600);''')
setlines(491,502,r'''let cart={items:[],item_count:0,total_price:0,original_total_price:0,total_discount:0};
const cj=(u,b)=>fetch(u,b?{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(b)}:{headers:{Accept:'application/json'}}).then(r=>r.json());
const loadCart=()=>cj('/cart.js').then(c=>{cart=c;drawBag()}).catch(()=>{});
function addItems(items){if(!items.length){toast('That option is unavailable');return}
  cj('/cart/add.js',{items}).then(r=>{if(r.status){toast(r.description||'Could not add that');return}return loadCart().then(()=>open($('#drawer')))}).catch(()=>toast('Could not add that'))}
function addBag(id,size,ci){const p=byId(id),v=p&&vOf(p,ci||0,size);if(!v){toast('That option is unavailable');return}if(!v.ok){toast('Sold out in that size');return}addItems([{id:v.id,quantity:1}])}
function drawBag(){
  const n=cart.item_count,tot=cart.total_price/100,sub=cart.original_total_price/100,save=cart.total_discount/100;
  $('#bagN').textContent=n;
  $('#ship').innerHTML=(!n?'Free shipping over <b>$100</b>':tot>=100?'<b>Free shipping unlocked</b>':`<b>${money(100-tot)}</b> away from free shipping`)+`<div class="bar"><i style="width:${Math.min(100,tot)}%"></i></div>`;
  $('#items').innerHTML=n?cart.items.map((i,k)=>`<div class="it"><img src="${i.image||''}" alt=""><div><b>${i.product_title}</b><span>${i.variant_title||''}</span><div class="q"><button data-k="${k}" data-d="-1">−</button>${i.quantity}<button data-k="${k}" data-d="1">+</button></div></div><b>${money(i.final_line_price/100)}</b></div>`).join(''):`<div class="empty-bag">Your bag is empty.<br><a class="btn dk" href="/collections/new-in">Shop New In</a></div>`;
  $('#dSub').textContent=money(sub);$('#dSaveRow').style.display=save?'':'none';$('#dSave').textContent='−'+money(save);$('#dTot').textContent=money(tot);
}
$('#items').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const i=cart.items[+b.dataset.k];cj('/cart/change.js',{id:i.key,quantity:i.quantity+ +b.dataset.d}).then(c=>{if(c.items){cart=c;drawBag()}})};
$('#bagBtn').onclick=()=>open($('#drawer'));$('#dX').onclick=close;$('#coBtn').onclick=()=>{location.href='/checkout'};
drawBag();loadCart();''')
setlines(504,509,r'''function optsHTML(p,ci){return (p.hasCol?`<div class="opt"><span class="lbl">Colour · <span data-cn>${C[p.col[ci]][0]}</span></span><div class="sw" data-sw>${p.col.map((c,i)=>`<button class="${i===ci?'on':''}" style="background:${C[c][1]}" data-i="${i}" aria-label="${C[c][0]}"></button>`).join('')}</div></div>`:'')+(p.hasSz?`<div class="opt"><span class="lbl">Size</span><div class="sz" data-sz>${p.sz.map(s=>`<button>${s}</button>`).join('')}</div></div>`:'')}
function wire(root,p,onAdd){let ci=0,sz=p.hasSz?'':'-';const sw=root.querySelector('[data-sw]'),sg=root.querySelector('[data-sz]');
  if(sw)sw.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;ci=+b.dataset.i;[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b));root.querySelector('[data-cn]').textContent=C[p.col[ci]][0]};
  if(sg)sg.onclick=e=>{const b=e.target.closest('button');if(!b)return;sz=b.textContent;[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b))};
  return ()=>{if(!sz){toast('Pick a size');return}onAdd(ci,sz)}}''')
setlines(518,519,r'''const route=R.t==='index'?'':R.t==='collection'?R.h:R.t==='product'?'product-'+R.h:({'our-story':'story','shipping-returns':'shipping'}[R.h]||R.h);''')
js='\n'.join(x for x in J if x is not None)
def rep(old,new,n=1):
    global js
    c=js.count(old)
    if c!=n: print('!! count',c,'expected',n,':',old[:70]); sys.exit(1)
    js=js.replace(old,new)
# images
for a,b in [('img/${p.a}.jpg','${p.a}'),('img/${p.b}.jpg','${p.b}'),('img/${x.a}.jpg','${x.a}'),('img/${same[0].a}.jpg','${(same[0]||p).a}'),('${same[0].ap}','${(same[0]||p).ap}')]:
    js=js.replace(a,b)
js=re.sub(r'img/\$\{([^}]+)\}\.jpg',r'${I(\1)}',js)
js=js.replace('img/${img}','${I(img)}')
js=re.sub(r"img/([a-z-]+)\.(jpg|png)",r"${I('\1')}",js)
# links
LK={'women':'/collections/women','men':'/collections/men','new-in':'/collections/new-in','home':'/','story':'/pages/our-story','community':'/pages/community','fit-finder':'/pages/fit-finder','size-guide':'/pages/size-guide','shipping':'/pages/shipping-returns','faq':'/pages/faq','contact':'/pages/contact'}
def links(t):
    for k,v in LK.items(): t=t.replace('href="#%s"'%k,'href="%s"'%v)
    return t
js=links(js)
js=js.replace('href="#product-${p.id}"','href="/products/${p.id}"').replace('href="#product-${x.id}"','href="/products/${x.id}"')
rep('href="#${V.other[0]}"','href="/collections/${V.other[0]}"')
rep('''href="#${p.g==='W'?'women':'men'}"''','''href="/collections/${p.g==='W'?'women':'men'}"''')
# ratings / fake social proof out
rep('<div class="cl">${p.col.length} colours · ★ ${p.r}</div>','<div class="cl">${p.col.length} colour${p.col.length===1?"":"s"}</div>',2)
rep('<div class="st"><b>★★★★★</b> ${p.r} (${p.rv})</div>','',2)
rep('<p class="perk">Free exchanges · 4 payments of ${money(p.p/4)}</p>','<p class="perk">Free exchanges for 30 days</p>',2)
i=js.index('<div class="st"><b>★★★★★</b> ${p.r} · ');j=js.index('reviews</a></div>',i)+len('reviews</a></div>');js=js[:i]+js[j:]
rep('<div>4 interest-free payments of ${money(p.p/4)}</div>','')
i=js.index('<section class="reviews" id="rv">');j=js.index('</section>',i)+len('</section>');js=js[:i]+js[j:]
rep("const wc=L=>L.map(([i,h])=>`<figure class=\"wc\"><img src=\"${I(i)}\" alt=\"\"><figcaption>${h}</figcaption></figure>`).join('');","const wc=L=>L.map(([i,h])=>`<figure class=\"wc\"><img src=\"${I(i,900)}\" alt=\"\"></figure>`).join('');",2)
i=js.index('<section class="evs">');j=js.index('</section>',i)+len('</section>');js=js[:i]+js[j:]
i=js.index('<section class="qt"><img src="${I(\'mark-cream\')}" alt=""><q>Nobody cared');j=js.index('</section>',i)+len('</section>');js=js[:i]+js[j:]
rep("document.querySelector('.evs').scrollIntoView","document.querySelector('.joinbig').scrollIntoView")
rep(">Save my spot</a></div></section>",">Join the club</a></div></section>")
rep("['Can I pay in instalments?','Yes, 4 interest-free payments at checkout (sample).'],","")
# collection
rep("if(['women','men','new-in'].includes(route)){","if(R.t==='collection'){")
rep("other:['women','Women','squat-rack']}}[route];","other:['women','Women','squat-rack']}}[route]||{t:R.title,im:'group',ip:'50% 30%',line:R.desc||'',band:'summit-valley',bt:'Strong in body',bs:'Calm in spirit',other:['women','Women','squat-rack']};V.f=p=>R.ids.includes(p.id);const EMPTY=!P.some(V.f);")
rep('${P.filter(V.f).length} styles</span>','${EMPTY?"Coming soon":P.filter(V.f).length+" styles"}</span>')
rep('data-qv="w-set"','data-qv="seamless-set"')
rep('<h1 class="serif">${V.t}</h1><p>${V.line}</p>','<h1 class="serif"${V.t.length>7?\' style="font-size:clamp(40px,6.2vw,100px)"\':\'\'}>${V.t}</h1><p>${V.line}</p>')
rep("""$('#grid').innerHTML=h.length?h.join(''):'<p class="empty">Nothing here yet.</p>';""","""$('#grid').innerHTML=h.length?h.join(''):EMPTY?`<section class="joinbig" style="background:var(--hunter)"><span class="lbl" style="color:var(--bone)">Coming soon</span><h2 class="serif">${V.t}<br>on the way.</h2><form data-join><input type="email" placeholder="Email address" required><button>Tell me first</button></form></section>`:'<p class="empty">Nothing here yet.</p>';if(EMPTY){$('.tb').style.display='none';joinWire($('#grid'))}""")
# pages / product
rep("}else if(['story','community','fit-finder','size-guide','shipping','faq','contact'].includes(route)||(route.startsWith('product-')&&byId(route.slice(8)))){","}else if(R.t==='page'||(R.t==='product'&&byId(R.h))){")
rep("}else PG[route]();","}else if(PG[route])PG[route]();else{const t=$('#pgContent');box.innerHTML=dh('Protein &amp; Prayers',R.title||'','summit-valley','50% 50%')+`<div class=\"doc\">${t?t.innerHTML:''}</div>`}")
rep("$$('#coll [data-join]').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.reset();toast('Welcome in · 15% unlocked')});","joinWire($('#coll'));")
rep('<details open><summary>Details</summary><p>${d[0]}</p></details>','<details open><summary>Details</summary><p>${p.d||d[0]}</p></details>')
rep("$('#setAdd').onclick=()=>{set.forEach(x=>{const f=bag.find(i=>i.id===x.id&&i.s==='M');f?f.q++:bag.push({id:x.id,s:'M',c:0,q:1})});store.set('pp-bag',bag);drawBag();open($('#drawer'))};","$('#setAdd').onclick=()=>addItems(set.map(x=>vOf(x,0,x.sz.includes('M')?'M':x.sz[0])).filter(v=>v&&v.ok).map(v=>({id:v.id,quantity:1})));")
rep('<form class="form" id="cForm" style="margin-top:22px"><input placeholder="Name" required><input type="email" placeholder="Email" required><select class="full">','<form class="form" id="cForm" style="margin-top:22px" method="post" action="/contact#contact_form" accept-charset="UTF-8"><input type="hidden" name="form_type" value="contact"><input type="hidden" name="utf8" value="✓"><input name="contact[name]" placeholder="Name" required><input type="email" name="contact[email]" placeholder="Email" required><select class="full" name="contact[topic]">')
rep('<textarea placeholder="Message" required>','<textarea name="contact[body]" placeholder="Message" required>')
rep("hello@proteinandprayers.com · @proteinandprayers","shop@proteinandprayers.fit")
rep("$('#cForm').onsubmit=e=>{e.preventDefault();e.target.reset();toast('Message sent (preview)')}}","}")
# home ids
rep("const HS=[{x:.377,y:.32,id:'w-crop'},{x:.37,y:.50,id:'w-olive'},{x:.565,y:.27,id:'m-tank'},{x:.769,y:.47,id:'w-short'}];","const HS=[{x:.377,y:.32,id:'sculpt-crop-tee'},{x:.37,y:.50,id:'everyday-legging'},{x:.565,y:.27,id:'lifting-tank'},{x:.769,y:.47,id:'seamless-short'}].filter(h=>byId(h.id));")
rep("const LU=['w-legging','m-summit','w-short','m-zip','w-bra','m-heavy','w-studio'];","let LU=(window.PPLU||[]).filter(byId);if(LU.length<2)LU=P.slice(0,7).map(p=>p.id);")
rep("const G=['m-heavy','w-set','m-zip','w-crop','m-summit','w-flow','w-olive'];","let G=(window.PPNEW||[]).filter(byId);P.forEach(p=>{if(G.length<7&&!G.includes(p.id))G.push(p.id)});G=G.slice(0,7);")
if 'img/' in js or "href=\"#" in js: 
    for m in re.finditer(r'img/|href="#',js): print('LEFT:',js[max(0,m.start()-60):m.start()+60])
open('/home/claude/pp-theme/assets/pp.js','w',encoding='utf-8').write(js)
# ---------- HTML body
body='\n'.join(L[28:447])  # from <body> to toast
body=re.sub(r'<style>.*?</style>\n?','',body,flags=re.S)
FM={'pp-back':'pp-back.jpg','mark-cream':'pp-mark-cream.png','mark-hunter':'pp-mark-hunter.png','horizontal-cream':'pp-logo-cream.png','horizontal-hunter':'pp-logo-hunter.png','stacked-cream':'pp-logo-stacked-cream.png'}
def im(m):
    n=m.group(1);f=FM.get(n,'pp-%s.%s'%(n,m.group(2)));sz='600x' if 'logo' in f or 'mark' in f else '2000x'
    return "src=\"{{ '%s' | file_img_url: '%s' }}\""%(f,sz)
body=re.sub(r'src="img/([a-z-]+)\.(jpg|png)"',im,body)
body=links(body)
def r1(old,new):
    global body
    assert body.count(old)==1,(body.count(old),old[:60]); body=body.replace(old,new)
r1('<body>','<body class="{% unless template.name == \'index\' %}coll-view{% endunless %}">')
r1('<a href="/pages/our-story" data-r="story">Our Story</a></nav>','<a href="/collections/accessories" data-r="accessories">Accessories<span class="soon">Soon</span></a><a href="/pages/our-story" data-r="story">Our Story</a></nav>')
r1('<a href="/collections/new-in">New In</a><a href="/pages/our-story">Our Story</a>','<a href="/collections/new-in">New In</a><a href="/collections/accessories">Accessories <span class="soon">Soon</span></a><a href="/pages/our-story">Our Story</a>')
r1('<li><a href="/collections/new-in">New In</a></li></ul>','<li><a href="/collections/new-in">New In</a></li><li><a href="/collections/accessories">Accessories</a></li></ul>')
r1('<span>Concept preview · sample names and prices</span>','<span>Strong in body. Calm in spirit.</span>')
r1('<li>Instagram</li>','')
r1('<span>Set saving · 15%</span>','<span>Discount</span>')
r1('<main id="home">','{% if template.name == \'index\' %}<main id="home">')
r1('</main>','</main>{% endif %}')
r1('<div id="coll"></div>','<div id="coll"></div>\n{{ content_for_layout }}')
assert 'img/' not in body and 'href="#' not in body, [body[m.start()-50:m.start()+50] for m in re.finditer(r'img/|href="#',body)]
pre=body.index('<div class="pre" id="pre">');e=body.index('\n',pre)
body=body[:pre]+'<div class="pre{% unless template.name == \'index\' %} gone{% endunless %}" id="pre">'+body[pre+len('<div class="pre" id="pre">'):]
layout='''<!doctype html>
<html lang="{{ request.locale.iso_code }}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{% if template.name == 'index' %}Protein &amp; Prayers · Strong in body. Calm in spirit.{% else %}{{ page_title | escape }} · Protein &amp; Prayers{% endif %}</title>
{% if page_description %}<meta name="description" content="{{ page_description | escape }}">{% endif %}
<link rel="canonical" href="{{ canonical_url }}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&display=swap" rel="stylesheet">
{{ 'pp.css' | asset_url | stylesheet_tag }}
{{ content_for_header }}
</head>
'''+body+'''
<script>
window.PPF={{ '__N__' | file_url | json }};
window.PPP=[{% for p in collections.all.products limit: 50 %}{id:{{ p.handle | json }},n:{{ p.title | json }},p:{{ p.price | divided_by: 100.0 }},g:{% if p.tags contains 'Men' %}'M'{% else %}'W'{% endif %},c:{{ p.type | json }},a:{% if p.featured_image %}{{ p.featured_image | image_url: width: 1400 | json }}{% else %}""{% endif %},b:{% if p.images.size > 1 %}{{ p.images[1] | image_url: width: 1400 | json }}{% elsif p.featured_image %}{{ p.featured_image | image_url: width: 1400 | json }}{% else %}""{% endif %},tag:{% if p.tags contains 'Best seller' %}'Best seller'{% elsif p.tags contains 'New' %}'New'{% else %}''{% endif %},isNew:{% if p.tags contains 'New' %}1{% else %}0{% endif %},d:{{ p.description | strip_html | strip | json }},on:{{ p.options | json }},vars:[{% for v in p.variants %}{id:{{ v.id }},o:{{ v.options | json }},ok:{{ v.available }},p:{{ v.price | divided_by: 100.0 }}}{% unless forloop.last %},{% endunless %}{% endfor %}]}{% unless forloop.last %},{% endunless %}{% endfor %}];
window.PPLU={{ collections['line-up'].products | map: 'handle' | json }};
window.PPNEW={{ collections['new-in'].products | map: 'handle' | json }};
</script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="{{ 'pp.js' | asset_url }}" defer></script>
</body>
</html>
'''
open('/home/claude/pp-theme/layout/pp.liquid','w',encoding='utf-8').write(layout)
open('/home/claude/pp-theme/sections/pp-main.liquid','w',encoding='utf-8').write('''<script>
window.PPR={t:{{ template.name | json }}{% if template.name == 'collection' %},h:{{ collection.handle | json }},title:{{ collection.title | json }},desc:{{ collection.description | strip_html | strip | json }},ids:{{ collection.products | map: 'handle' | json }}{% elsif template.name == 'product' %},h:{{ product.handle | json }},title:{{ product.title | json }}{% elsif template.name == 'page' %},h:{{ page.handle | json }},title:{{ page.title | json }}{% endif %}};
</script>
{% if template.name == 'page' %}<template id="pgContent">{{ page.content }}</template>{% endif %}
<noscript>
{% if template.name == 'product' %}<h1>{{ product.title }}</h1><p>{{ product.price | money }}</p>{{ product.description }}
{% elsif template.name == 'collection' %}<h1>{{ collection.title }}</h1><ul>{% for p in collection.products %}<li><a href="{{ p.url }}">{{ p.title }}</a> {{ p.price | money }}</li>{% endfor %}</ul>
{% elsif template.name == 'page' %}<h1>{{ page.title }}</h1>{{ page.content }}{% endif %}
</noscript>
{% schema %}
{"name":"Protein & Prayers page","settings":[]}
{% endschema %}
''')
for t in ['index','collection','product','page']:
    open('/home/claude/pp-theme/templates/%s.json'%t,'w').write(json.dumps({"layout":"pp","sections":{"main":{"type":"pp-main","settings":{}}},"order":["main"]},indent=2))
print('ok',len(css),len(js),len(layout))
