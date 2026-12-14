import re,sys,json
D='/home/claude/pp-theme/'
js=open(D+'assets/pp.js',encoding='utf-8').read()
ly=open(D+'layout/pp.liquid',encoding='utf-8').read()
def R(t,old,new,n=1):
    c=t.count(old)
    if c!=n: print('!! count',c,'expected',n,':',old[:80]); sys.exit(1)
    return t.replace(old,new)
# ---------------- JS
js=R(js,"const HAS=!!(window.gsap&&window.ScrollTrigger);if(HAS)gsap.registerPlugin(ScrollTrigger);","const HAS=!!(window.gsap&&window.ScrollTrigger);if(HAS)gsap.registerPlugin(ScrollTrigger);\nconst PS=window.PPS||{};const FS=+PS.freeShip||0,BP=+PS.bundle||0;")
js=R(js,"const C=new Proxy(","(PS.coloursRaw||'').split('\\n').forEach(l=>{const m=l.match(/^\\s*(.+?)\\s*[:=]\\s*(#[0-9a-fA-F]{3,8})\\s*$/);if(m)CC[m[1].toLowerCase()]=[m[1],m[2]]});\nconst C=new Proxy(")
js=R(js,"const u=PPF.replace('__N__'","const O=(PS.img||{})[n];if(O)return O.replace(/([?&])width=\\d+/,'$1width='+(w||1600));const u=PPF.replace('__N__'")
js=R(js,"""$('#ship').innerHTML=(!n?'Free shipping over <b>$100</b>':tot>=100?'<b>Free shipping unlocked</b>':`<b>${money(100-tot)}</b> away from free shipping`)+`<div class="bar"><i style="width:${Math.min(100,tot)}%"></i></div>`;""","""$('#ship').style.display=FS?'':'none';$('#ship').innerHTML=(!n?`Free shipping over <b>${money(FS)}</b>`:tot>=FS?'<b>Free shipping unlocked</b>':`<b>${money(FS-tot)}</b> away from free shipping`)+`<div class="bar"><i style="width:${FS?Math.min(100,tot/FS*100):0}%"></i></div>`;""")
js=R(js,'<p class="perk">Free exchanges for 30 days</p>','${PS.perk2?`<p class="perk">${PS.perk2}</p>`:""}',2)
js=R(js,'<div class="perks"><div>Free shipping over $100</div><div>Free exchanges for 30 days</div></div>','<div class="perks">${[PS.perk1,PS.perk2].filter(Boolean).map(x=>`<div>${x}</div>`).join("")}</div>')
js=R(js,"bt:'Build your set',bs:'Any 3 styles · save 15%'","bt:BP?'Build your set':'Made to move',bs:BP?`Any 3 styles · save ${BP}%`:'New season'")
js=R(js,'<h3 class="serif">Any 3 styles.<br>Save 15%.</h3>','<h3 class="serif">Any 3 styles.<br>Save ${BP}%.</h3>')
js=R(js,"if(h.length>=4)h.splice(4,0,tile1);if(h.length>=8)h.push(tile2);","if(BP&&h.length>=4)h.splice(4,0,tile1);if(PS.exch&&h.length>=8)h.push(tile2);")
js=R(js,'<span class="lbl" style="color:var(--mute)">Any 3 styles · save 15%</span></div><div class="cts-g">','<span class="lbl" style="color:var(--mute)">${BP?`Any 3 styles · save ${BP}%`:""}</span></div><div class="cts-g">')
js=R(js,'${money(full*.85)}</div><s style="opacity:.6">${money(full)}</s>','${money(full*(1-BP/100))}</div>${BP?`<s style="opacity:.6">${money(full)}</s>`:""}')
js=R(js,"Matching bra and short in seamless sculpting knit. Buy together, save 15%.","Matching bra and short in seamless sculpting knit.")
js=R(js,"const fs=$$('#fan figure'),fst={trigger:'#set',start:'top 80%',end:'center center',scrub:true};","const fs=$$('#fan figure'),fst={trigger:'#set',start:'top 80%',end:'center center',scrub:true};if(fs.length>2){")
js=R(js,"gsap.fromTo(fs[1],{y:80},{y:-20,ease:'none',scrollTrigger:fst});","gsap.fromTo(fs[1],{y:80},{y:-20,ease:'none',scrollTrigger:fst});}")
js=R(js,"const p=byId(id);if(!p)return;","const p=byId(id);if(!p){location.href='/collections/new-in';return}")
js=R(js,"{const s=$$('#promo span');let k=0;setInterval(","{const s=$$('#promo span');let k=0;if(s[0])s[0].classList.add('on');else $('#promo').style.display='none';if(s.length>1)setInterval(")
js=R(js,"if(!store.get('pp-wel'))setTimeout(","if(PS.welcome&&!store.get('pp-wel'))setTimeout(")
js=R(js,"  if(route.startsWith('product-')){","  delete PG.faq;delete PG['size-guide'];delete PG.shipping;\n  if(route.startsWith('product-')){")
old="else{const t=$('#pgContent');box.innerHTML=dh('Protein &amp; Prayers',R.title||'','summit-valley','50% 50%')+`<div class=\"doc\">${t?t.innerHTML:''}</div>`}"
new=r"""else{const t=$('#pgContent'),help=['faq','size-guide','shipping'].includes(route);box.innerHTML=dh(help?'Help':'Protein &amp; Prayers',R.title||'','summit-valley','50% 50%')+`<div class="doc">${t?t.innerHTML:''}</div>`;const doc=$('#coll .doc');
    if(route==='faq'){doc.classList.add('faq');[...doc.querySelectorAll('h2,h3,h4')].forEach(h=>{const d=document.createElement('details'),s=document.createElement('summary');s.textContent=h.textContent;d.appendChild(s);let n=h.nextSibling;while(n&&!(n.nodeType===1&&/^H[234]$/.test(n.tagName))){const x=n.nextSibling;d.appendChild(n);n=x}h.replaceWith(d)});doc.insertAdjacentHTML('beforeend','<p style="margin-top:36px"><a class="btn dk" href="/pages/contact">Contact us</a></p>')}
    if(route==='size-guide'&&doc.querySelector('table')){doc.insertAdjacentHTML('afterbegin','<div class="units" id="units"><button class="on" data-u="in">Inches</button><button data-u="cm">Centimetres</button></div>');const rx=/^\s*\d+(\.\d+)?\s*[–-]\s*\d+(\.\d+)?\s*$/;doc.querySelectorAll('td').forEach(td=>{if(rx.test(td.textContent))td.dataset.inch=td.textContent.trim()});$('#units').onclick=e=>{const b=e.target.closest('[data-u]');if(!b)return;$$('#units button').forEach(x=>x.classList.toggle('on',x===b));$$('td[data-inch]').forEach(td=>td.textContent=b.dataset.u==='in'?td.dataset.inch:td.dataset.inch.split(/[–-]/).map(v=>Math.round(v*2.54)).join('–'))};doc.insertAdjacentHTML('beforeend','<p style="margin-top:30px"><a class="btn dk" href="/pages/fit-finder">Take the Fit Finder</a></p>')}}"""
js=R(js,old,new)
js=R(js,"""    box.innerHTML=`<section class="sh-hero"><img src="${I('summit')}\"""","""    (PS.story||[]).forEach((c,i)=>{if(CH[i])c.forEach((v,k)=>{if(v)CH[i][k+1]=v})});
    box.innerHTML=`<section class="sh-hero"><img src="${I('summit')}\"""")
js=R(js,'<h1 class="serif">Everyone<br>starts somewhere.</h1></div></section>','<h1 class="serif">${PS.storyH||"Everyone starts somewhere."}</h1></div></section>')
i=js.index('<section class="qt"><img src="${I(\'mark-cream\')}" alt=""><q>I couldn');j=js.index('</section>',i)+len('</section>')
js=js[:i]+'${PS.quote?`<section class="qt"><img src="${I(\'mark-cream\')}" alt=""><q>${PS.quote}</q><span class="lbl">${PS.quoteBy||""}</span></section>`:""}'+js[j:]
js=R(js,'<span class="lbl">Saturday Training Club</span><h1 class="serif">Rise together.</h1>','<span class="lbl">${PS.comLbl||""}</span><h1 class="serif">${PS.comH||"Rise together."}</h1>')
js=R(js,'<p style="font-size:17px">Real people reply, usually within a day.</p>','<p style="font-size:17px">${PS.contactIntro||""}</p>')
js=R(js,'shop@proteinandprayers.fit','${PS.email||""}')
open(D+'assets/pp.js','w',encoding='utf-8').write(js)
# ---------------- CSS
css=open(D+'assets/pp.css',encoding='utf-8').read()
css+="\n.doc tr:first-child td{font-size:10px;letter-spacing:.16em;text-transform:uppercase;background:var(--stone);font-weight:600}\n.doc ol,.doc ul{padding-left:20px;margin-bottom:14px}\n.doc h3{font-weight:600;font-size:17px;margin:26px 0 8px}\n.doc a{text-decoration:underline}.doc a.btn{text-decoration:none}\n"
open(D+'assets/pp.css','w',encoding='utf-8').write(css)
# ---------------- LAYOUT
ly=R(ly,'<div class="promo" id="promo"><span class="on">Free shipping over $100</span><span>Buy any 3 styles, <b>save 15%</b></span><span>Free exchanges for 30 days</span></div>','<div class="promo" id="promo">{% if settings.pp_promo_1 != blank %}<span>{{ settings.pp_promo_1 | escape }}</span>{% endif %}{% if settings.pp_promo_2 != blank %}<span>{{ settings.pp_promo_2 | escape }}</span>{% endif %}{% if settings.pp_promo_3 != blank %}<span>{{ settings.pp_promo_3 | escape }}</span>{% endif %}</div>')
ly=R(ly,'<span class="soon">Soon</span>','{% if settings.pp_soon %}<span class="soon">Soon</span>{% endif %}',2)
ly=R(ly,'<section class="trust"><div>Free shipping over $100</div><div>Free exchanges</div><div>Shot on real people</div><div>XS–4XL</div></section>','<section class="trust">{% if settings.pp_trust_1 != blank %}<div>{{ settings.pp_trust_1 | escape }}</div>{% endif %}{% if settings.pp_trust_2 != blank %}<div>{{ settings.pp_trust_2 | escape }}</div>{% endif %}{% if settings.pp_trust_3 != blank %}<div>{{ settings.pp_trust_3 | escape }}</div>{% endif %}{% if settings.pp_trust_4 != blank %}<div>{{ settings.pp_trust_4 | escape }}</div>{% endif %}</section>')
ly=R(ly,'<h3 class="serif">15% off your<br>first set.</h3><p style="color:var(--mute)">Join the club for early drops and Saturday sessions.</p>','<h3 class="serif">{{ settings.pp_wel_h | escape }}</h3><p style="color:var(--mute)">{{ settings.pp_wel_p | escape }}</p>')
ly=R(ly,'<button class="btn dk">Unlock 15%</button>','<button class="btn dk">Join</button>')
ly=R(ly,'placeholder="Email for 15% off your first set"','placeholder="{{ settings.pp_join_ph | default: \'Email address\' | escape }}"')
ly=R(ly,'<section class="set" id="set">','{% if settings.pp_bundle > 0 %}<section class="set" id="set">')
i=ly.index('<section class="set" id="set">');j=ly.index('</section>',i)+len('</section>');ly=ly[:j]+'{% endif %}'+ly[j:]
ly=R(ly,'Build your<br>set. Save 15%.','Build your<br>set. Save {{ settings.pp_bundle }}%.')
for a,b in [('w-bra','steady-bra'),('w-legging','everyday-legging'),('m-summit','summit-tee'),('w-short','seamless-short')]:
    ly=R(ly,'data-qv="%s"'%a,'data-qv="%s"'%b)
ly=R(ly,'<span class="lbl">Seamless Short · Sage · $64</span>','<span class="lbl">New season</span>')
PICK={'group':'hero','back':'made','squat-window':'women','hoodie-ball':'men','squat-rack':'women_tile','summit-valley':'mountain','summit':'story','bench-pair':'community'}
def im(m):
    f=m.group(1);n=f[3:-4] if f!='pp-back.jpg' else 'back'
    if n in PICK: return "{%% if settings.pp_img_%s %%}{{ settings.pp_img_%s | image_url: width: 2000 }}{%% else %%}%s{%% endif %%}"%(PICK[n],PICK[n],m.group(0))
    return m.group(0)
ly=re.sub(r"\{\{ '(pp-[a-z-]+\.jpg)' \| file_img_url: '2000x' \}\}",im,ly)
pps="window.PPS={freeShip:{{ settings.pp_free_ship | default: 0 | json }},bundle:{{ settings.pp_bundle | default: 0 | json }},exch:{{ settings.pp_exchanges | json }},welcome:{{ settings.pp_welcome | json }},perk1:{{ settings.pp_perk_1 | json }},perk2:{{ settings.pp_perk_2 | json }},email:{{ settings.pp_email | json }},contactIntro:{{ settings.pp_contact_intro | json }},storyH:{{ settings.pp_story_h | json }},quote:{{ settings.pp_quote | json }},quoteBy:{{ settings.pp_quote_by | json }},comLbl:{{ settings.pp_com_lbl | json }},comH:{{ settings.pp_com_h | json }},coloursRaw:{{ settings.pp_colours | json }},story:[[{{ settings.pp_s1_l | json }},{{ settings.pp_s1_h | json }},{{ settings.pp_s1_t | json }}],[{{ settings.pp_s2_l | json }},{{ settings.pp_s2_h | json }},{{ settings.pp_s2_t | json }}],[{{ settings.pp_s3_l | json }},{{ settings.pp_s3_h | json }},{{ settings.pp_s3_t | json }}]],img:{ "
names={'hero':'group','made':'pp-back','women':'squat-window','men':'hoodie-ball','women_tile':'squat-rack','mountain':'summit-valley','story':'summit','community':'bench-pair'}
pps+=''.join("{%% if settings.pp_img_%s %%}'%s':{{ settings.pp_img_%s | image_url: width: 1600 | json }},{%% endif %%}"%(k,v,k) for k,v in names.items())+"}};\n"
ly=R(ly,"<script>\nwindow.PPF=","<script>\n"+pps+"window.PPF=")
open(D+'layout/pp.liquid','w',encoding='utf-8').write(ly)
# ---------------- settings group
T=lambda i,l,d=None,t='text',**k:dict(type=t,id=i,label=l,**({'default':d} if d is not None else {}),**k)
Hd=lambda c:dict(type='header',content=c)
G={"name":"Protein & Prayers","settings":[
 Hd('Top banner'),T('pp_promo_1','Message 1','Free shipping over $100'),T('pp_promo_2','Message 2','Buy any 3 styles, save 15%'),T('pp_promo_3','Message 3','Free exchanges for 30 days',info='Leave a message empty to remove it.'),
 Hd('Offers shown on the site'),T('pp_free_ship','Free shipping over this amount ($)',100,'number',info='Used in the bag. Set to 0 to hide it. This only changes the wording. Set the real rate in Settings > Shipping and delivery.'),
 dict(type='range',id='pp_bundle',label='Bundle offer: save this much on any 3 styles',min=0,max=50,step=5,unit='%',default=15,info='Set to 0 to hide the bundle banners. This only changes the wording. Create the real discount in Discounts.'),
 T('pp_exchanges','Show the "free exchanges" banner in the shop',True,'checkbox'),
 Hd('Menu'),T('pp_soon','Show the "Soon" label next to Accessories',True,'checkbox'),
 Hd('Welcome pop-up and sign-up'),T('pp_welcome','Show the welcome pop-up to new visitors',True,'checkbox'),T('pp_wel_h','Pop-up headline','15% off your first set.'),T('pp_wel_p','Pop-up text','Join the club for early drops and Saturday sessions.'),T('pp_join_ph','Footer sign-up box text','Email for 15% off your first set'),
 Hd('Promise strip above the footer'),T('pp_trust_1','Promise 1','Free shipping over $100'),T('pp_trust_2','Promise 2','Free exchanges'),T('pp_trust_3','Promise 3','Shot on real people'),T('pp_trust_4','Promise 4','XS–4XL'),
 Hd('Notes under the Add to bag button'),T('pp_perk_1','Note 1','Free shipping over $100'),T('pp_perk_2','Note 2','Free exchanges for 30 days'),
 Hd('Colour dots'),T('pp_colours','Extra colours',None,'textarea',info='One per line, like  Clay: #B5651D  Use the same name as the colour on your products.'),
 Hd('Contact page'),T('pp_contact_intro','Intro line','Real people reply, usually within a day.'),T('pp_email','Email shown to customers','shop@proteinandprayers.fit'),
 Hd('Our Story page'),T('pp_story_h','Headline','Everyone starts somewhere.'),
 T('pp_s1_l','Part 1 small label','Three years ago'),T('pp_s1_h','Part 1 heading','One nervous class.'),T('pp_s1_t','Part 1 text','Leah almost cancelled her first boxing class. She made one promise instead: show up once a week.','textarea'),
 T('pp_s2_l','Part 2 small label','The wrong clothes'),T('pp_s2_h','Part 2 heading','Tight. Plasticky. Nothing fit.'),T('pp_s2_t','Part 2 text','So she trained in her son’s XL tees, just to feel okay walking in.','textarea'),
 T('pp_s3_l','Part 3 small label','At 40'),T('pp_s3_h','Part 3 heading','Her first stage.'),T('pp_s3_t','Part 3 text','She still couldn’t find activewear made for the body she’d built. So she made it, and shot it on real people.','textarea'),
 T('pp_quote','Quote','I couldn’t find activewear that made me feel good. So I made it.','textarea',info='Leave empty to remove the quote.'),T('pp_quote_by','Quote name','Leah · Founder'),
 Hd('Community page'),T('pp_com_lbl','Small label','Saturday Training Club'),T('pp_com_h','Headline','Rise together.'),
 Hd('Site photos'),dict(type='paragraph',content='Choose a photo to replace the one built into the design. Remove it to go back to the original.'),
 T('pp_img_hero','Home page main photo',None,'image_picker'),T('pp_img_made','Home "Made to move" photo and top of New In',None,'image_picker'),T('pp_img_women','Top of the Women shop',None,'image_picker'),T('pp_img_men','Top of the Men shop',None,'image_picker'),T('pp_img_women_tile','Women tile on the home page',None,'image_picker'),T('pp_img_mountain','Mountain photo on the home page',None,'image_picker'),T('pp_img_story','Top of Our Story',None,'image_picker'),T('pp_img_community','Top of Community',None,'image_picker')]}
json.dump(G,open('/home/claude/pp-group.json','w'),ensure_ascii=False)
print('ok',len(js),len(ly),len(json.dumps(G)))
