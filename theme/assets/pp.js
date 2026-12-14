{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const HAS=!!(window.gsap&&window.ScrollTrigger);if(HAS)gsap.registerPlugin(ScrollTrigger);
const PS=window.PPS||{};const FS=+PS.freeShip||0,BP=+PS.bundle||0;
const store={get(k){try{return JSON.parse(sessionStorage.getItem(k))}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const money=n=>'$'+(Math.round(n*100)/100).toFixed(n%1?2:0);

const CC={sage:['Sage','#8C9A80'],hunter:['Hunter','#162417'],oxblood:['Oxblood','#370101'],stone:['Stone','#C9BBA6'],bone:['Bone','#D7D0C0'],charcoal:['Charcoal','#3a3d3a'],olive:['Olive','#5b5f3a'],black:['Black','#111111'],white:['White','#ffffff']};
(PS.coloursRaw||'').split('\n').forEach(l=>{const m=l.match(/^\s*(.+?)\s*[:=]\s*(#[0-9a-fA-F]{3,8})\s*$/);if(m)CC[m[1].toLowerCase()]=[m[1],m[2]]});
const C=new Proxy({},{get:(_,k)=>CC[String(k).toLowerCase()]||[String(k),'#9a9a9a']});
const AP={'everyday-legging':['50% 60%'],'seamless-short':['58% 50%'],'steady-bra':['50% 40%'],'studio-short':['45% 55%'],'sculpt-crop-tee':['24% 30%'],'flow-legging':['50% 50%'],'seamless-set':['55% 40%'],'summit-tee':['50% 40%'],'heavy-day-tee':['50% 40%'],'step-quarter-zip':['50% 35%','55% 30%'],'training-jogger':['50% 50%'],'lifting-tank':['72% 60%'],'summit-short':['50% 75%']};
const FILES={'pp-back':'pp-back.jpg','mark-cream':'pp-mark-cream.png','mark-hunter':'pp-mark-hunter.png','horizontal-cream':'pp-logo-cream.png','horizontal-hunter':'pp-logo-hunter.png','stacked-cream':'pp-logo-stacked-cream.png',mailer:'pp-summit-valley.jpg'};
const PPF=window.PPF||'';
const I=(n,w)=>{n=String(n).replace(/\.(jpg|png)$/,'');const O=(PS.img||{})[n];if(O)return O.replace(/([?&])width=\d+/,'$1width='+(w||1600));const u=PPF.replace('__N__',FILES[n]||('pp-'+n+'.jpg'));return u+(u.includes('?')?'&':'?')+'width='+(w||1600)};
const R=window.PPR||{t:'index'};
const P=(window.PPP||[]).map(p=>{const cI=p.on.findIndex(n=>/colou?r/i.test(n)),sI=p.on.findIndex(n=>/size/i.test(n)),u=i=>i<0?[]:[...new Set(p.vars.map(v=>v.o[i]))];
  return {...p,cI,sI,hasCol:cI>=0,hasSz:sI>=0,col:u(cI),sz:u(sI),ap:(AP[p.id]||[])[0]||'50% 40%',bp:(AP[p.id]||[])[1]||'50% 40%'}});
const vOf=(p,ci,sz)=>p.vars.find(v=>(!p.hasCol||v.o[p.cI]===p.col[ci])&&(!p.hasSz||v.o[p.sI]===sz));
const byId=id=>P.find(p=>p.id===id);
const DESC={Leggings:['Brushed, breathable knit with a high, flat waistband that stays put through squats and lunges.','High rise. Squat-proof. True to size. Two lengths.'],Shorts:['Seamless sculpting knit with a contour seam and a no-dig waistband.','High rise. 5 inch inseam. True to size.'],Bras:['Soft, supportive knit that holds through heavy lifts without squeezing.','Medium support. Fuller-bust options in every size.'],Tops:['Midweight cotton blend, cut with room in the shoulders. Still soft at month six.','Relaxed fit. True to size.'],Sets:['Matching bra and short in seamless sculpting knit.','Medium support. High rise.'],Layers:['Brushed midweight jersey with a clean quarter zip and thumb loops.','Regular fit. True to size.'],Bottoms:['Heavyweight brushed fabric with a tapered leg and deep pockets.','Regular fit. True to size.']};
const pcard=p=>`<a class="pc" href="/products/${p.id}"><div class="ims">${p.tag?`<span class="tag">${p.tag}</span>`:''}<img src="${p.a}" style="object-position:${p.ap}" alt="${p.n}"><img class="b" src="${p.b}" style="object-position:${p.bp||'50% 40%'}" alt=""><div class="qa"><span>Quick add</span><div>${SZ(p).slice(0,5).map(s=>`<button data-qa="${p.id}">${s}</button>`).join('')}</div></div></div><div class="nm"><span>${p.n}</span><span>${money(p.p)}</span></div><div class="cl">${p.col.length} colour${p.col.length===1?"":"s"}</div><div class="dots">${p.col.map(c=>`<i style="background:${C[c][1]}"></i>`).join('')}</div></a>`;
document.addEventListener('click',e=>{const q=e.target.closest('[data-qa]');if(q){e.preventDefault();e.stopPropagation();addBag(q.dataset.qa,q.textContent,0)}},true);
const SZ=p=>p.sz;

const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),2200)};
const scrim=$('#scrim');let openEl=null;
function open(el){close();openEl=el;el.classList.add('on');scrim.classList.add('on')}
function close(){if(openEl){openEl.classList.remove('on');openEl=null}scrim.classList.remove('on')}
scrim.onclick=close;addEventListener('keydown',e=>{if(e.key==='Escape')close()});
document.addEventListener('click',e=>{if(e.target.closest('[data-close]'))close();const q=e.target.closest('[data-qv]');if(q&&!e.target.closest('[data-qa]')){e.preventDefault();quick(q.dataset.qv)}});
function joinWire(root){[...(root||document).querySelectorAll('form[data-join]')].forEach(f=>{if(f.dataset.w)return;f.dataset.w=1;f.method='post';f.action='/contact#contact_form';f.acceptCharset='UTF-8';f.insertAdjacentHTML('afterbegin','<input type="hidden" name="form_type" value="customer"><input type="hidden" name="utf8" value="✓"><input type="hidden" name="contact[tags]" value="newsletter">');const e=f.querySelector('input[type=email]');if(e)e.name='contact[email]';f.addEventListener('submit',()=>store.set('pp-wel',1))})}
joinWire();
if(/customer_posted=true/.test(location.search))setTimeout(()=>toast('Welcome in'),600);
if(/contact_posted=true/.test(location.search))setTimeout(()=>toast('Message sent'),600);
$('#joinBtn').onclick=()=>open($('#wel'));

let cart={items:[],item_count:0,total_price:0,original_total_price:0,total_discount:0};
const cj=(u,b)=>fetch(u,b?{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(b)}:{headers:{Accept:'application/json'}}).then(r=>r.json());
const loadCart=()=>cj('/cart.js').then(c=>{cart=c;drawBag()}).catch(()=>{});
function addItems(items){if(!items.length){toast('That option is unavailable');return}
  cj('/cart/add.js',{items}).then(r=>{if(r.status){toast(r.description||'Could not add that');return}return loadCart().then(()=>open($('#drawer')))}).catch(()=>toast('Could not add that'))}
function addBag(id,size,ci){const p=byId(id),v=p&&vOf(p,ci||0,size);if(!v){toast('That option is unavailable');return}if(!v.ok){toast('Sold out in that size');return}addItems([{id:v.id,quantity:1}])}
function drawBag(){
  const n=cart.item_count,tot=cart.total_price/100,sub=cart.original_total_price/100,save=cart.total_discount/100;
  $('#bagN').textContent=n;
  $('#ship').style.display=FS?'':'none';$('#ship').innerHTML=(!n?`Free shipping over <b>${money(FS)}</b>`:tot>=FS?'<b>Free shipping unlocked</b>':`<b>${money(FS-tot)}</b> away from free shipping`)+`<div class="bar"><i style="width:${FS?Math.min(100,tot/FS*100):0}%"></i></div>`;
  $('#items').innerHTML=n?cart.items.map((i,k)=>`<div class="it"><img src="${i.image||''}" alt=""><div><b>${i.product_title}</b><span>${i.variant_title||''}</span><div class="q"><button data-k="${k}" data-d="-1">−</button>${i.quantity}<button data-k="${k}" data-d="1">+</button></div></div><b>${money(i.final_line_price/100)}</b></div>`).join(''):`<div class="empty-bag">Your bag is empty.<br><a class="btn dk" href="/collections/new-in">Shop New In</a></div>`;
  $('#dSub').textContent=money(sub);$('#dSaveRow').style.display=save?'':'none';$('#dSave').textContent='−'+money(save);$('#dTot').textContent=money(tot);
}
$('#items').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;const i=cart.items[+b.dataset.k];cj('/cart/change.js',{id:i.key,quantity:i.quantity+ +b.dataset.d}).then(c=>{if(c.items){cart=c;drawBag()}})};
$('#bagBtn').onclick=()=>open($('#drawer'));$('#dX').onclick=close;$('#coBtn').onclick=()=>{location.href='/checkout'};
drawBag();loadCart();

function optsHTML(p,ci){return (p.hasCol?`<div class="opt"><span class="lbl">Colour · <span data-cn>${C[p.col[ci]][0]}</span></span><div class="sw" data-sw>${p.col.map((c,i)=>`<button class="${i===ci?'on':''}" style="background:${C[c][1]}" data-i="${i}" aria-label="${C[c][0]}"></button>`).join('')}</div></div>`:'')+(p.hasSz?`<div class="opt"><span class="lbl">Size</span><div class="sz" data-sz>${p.sz.map(s=>`<button>${s}</button>`).join('')}</div></div>`:'')}
function wire(root,p,onAdd){let ci=0,sz=p.hasSz?'':'-';const sw=root.querySelector('[data-sw]'),sg=root.querySelector('[data-sz]');
  if(sw)sw.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;ci=+b.dataset.i;[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b));root.querySelector('[data-cn]').textContent=C[p.col[ci]][0]};
  if(sg)sg.onclick=e=>{const b=e.target.closest('button');if(!b)return;sz=b.textContent;[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b))};
  return ()=>{if(!sz){toast('Pick a size');return}onAdd(ci,sz)}}
function quick(id){const p=byId(id);if(!p){location.href='/collections/new-in';return}$('#qvImg').src=`${p.a}`;$('#qvImg').style.objectPosition=p.ap;
  $('#qvTx').innerHTML=`<span class="lbl" style="color:var(--mute)">${p.g==='W'?'Women':'Men'} · ${p.c}</span><h3 class="serif">${p.n}</h3><div class="pr">${money(p.p)}</div>${optsHTML(p,0)}${PS.perk2?`<p class="perk">${PS.perk2}</p>`:""}<button class="btn dk full" data-add>Add to bag · ${money(p.p)}</button><a href="/products/${p.id}" class="lbl" style="margin-top:16px;border-bottom:1px solid;align-self:flex-start" data-close>View full details</a>`;
  const go=wire($('#qvTx'),p,(ci,sz)=>addBag(p.id,sz,ci));$('#qvTx').querySelector('[data-add]').onclick=go;open($('#qv'))}

{const s=$$('#promo span');let k=0;if(s[0])s[0].classList.add('on');else $('#promo').style.display='none';if(s.length>1)setInterval(()=>{s[k].classList.remove('on');k=(k+1)%s.length;s[k].classList.add('on')},3800)}
if(PS.welcome&&!store.get('pp-wel'))setTimeout(()=>{if(!openEl){open($('#wel'));store.set('pp-wel',1)}},9000);
$('#mBtn').onclick=()=>$('#mnav').classList.toggle('on');$$('#mnav a').forEach(a=>a.onclick=()=>$('#mnav').classList.remove('on'));

const route=R.t==='index'?'':R.t==='collection'?R.h:R.t==='product'?'product-'+R.h:({'our-story':'story','shipping-returns':'shipping'}[R.h]||R.h);
$$('.nav nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===route));
const marq=(a,b,img)=>Array(4).fill(`<span>${a}</span><img src="${I(img)}" alt=""><span class="o">${b}</span><img src="${I(img)}" alt="">`).join('');
const reveal=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');reveal.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});

if(R.t==='collection'){
  document.body.classList.add('coll-view');$('#pre').classList.add('gone');
  const V={women:{t:'Women',im:'squat-window',ip:'50% 50%',f:p=>p.g==='W',line:'Leggings, shorts, bras and sets for every body. Sizes XS–3XL.',band:'bar-back',bt:BP?'Build your set':'Made to move',bs:BP?`Any 3 styles · save ${BP}%`:'New season',other:['men','Men','hoodie-ball']},
           men:{t:'Men',im:'hoodie-ball',ip:'50% 12%',f:p=>p.g==='M',line:'Tees, tanks, joggers and layers cut with room to lift. Sizes S–4XL.',band:'deadlift',bt:'Heavy days',bs:'Built for them',other:['women','Women','squat-rack']},
           'new-in':{t:'New In',im:'pp-back',ip:'58% 50%',f:p=>p.isNew,line:'Just dropped. Seamless sage, new crops and tanks.',band:'group',bt:'The new season',bs:'Just dropped',other:['women','Women','squat-rack']}}[route]||{t:R.title,im:'group',ip:'50% 30%',line:R.desc||'',band:'summit-valley',bt:'Strong in body',bs:'Calm in spirit',other:['women','Women','squat-rack']};V.f=p=>R.ids.includes(p.id);const EMPTY=!P.some(V.f);
  const cats=['All',...new Set(P.filter(V.f).map(p=>p.c))];
  $('#coll').innerHTML=`<section class="ch"><div class="ghost serif">${V.t}</div><div class="tx"><span class="lbl" style="color:var(--mute)">${EMPTY?"Coming soon":P.filter(V.f).length+" styles"}</span><h1 class="serif"${V.t.length>7?' style="font-size:clamp(40px,6.2vw,100px)"':''}>${V.t}</h1><p>${V.line}</p></div><div class="im"><img src="${I(V.im)}" style="object-position:${V.ip}" alt="" data-py="8"></div></section>
   <div class="tb"><div class="chips" id="chips">${cats.map((c,i)=>`<button class="chip${i?'':' on'}" data-c="${c}">${c}</button>`).join('')}</div><select id="sort" aria-label="Sort"><option value="f">Featured</option><option value="n">Newest</option><option value="lo">Price, low to high</option><option value="hi">Price, high to low</option></select></div>
   <div class="grid" id="grid"></div>
   <section class="band"><img src="${I(V.band)}" alt="" data-py="10"><div class="in"><span class="lbl">${V.bs}</span><h2 class="serif">${V.bt}</h2><a class="btn" href="/collections/new-in">Shop New In</a></div></section>
   <section class="cross"><a class="arch rvl" href="/collections/${V.other[0]}"><img src="${I(V.other[2])}" alt="" data-py="8"><div class="t"><h3 class="serif">${V.other[1]}</h3><span class="btn">Shop ${V.other[1]}</span></div></a><a class="arch rvl" href="/"><img src="${I('group')}" style="object-position:50% 30%" alt="" data-py="8"><div class="t"><h3 class="serif">The Line-Up</h3><span class="btn">Back home</span></div></a></section>`;
  let cat='All';
  const card=pcard,_old=p=>`<div class="pc" data-qv="${p.id}"><div class="ims">${p.tag?`<span class="tag">${p.tag}</span>`:''}<img src="${p.a}" style="object-position:${p.ap}" alt="${p.n}"><img class="b" src="${p.b}" style="object-position:${p.bp||'50% 40%'}" alt=""><div class="qa"><span>Quick add</span><div>${SZ(p).slice(0,5).map(s=>`<button data-qa="${p.id}">${s}</button>`).join('')}</div></div></div><div class="nm"><span>${p.n}</span><span>${money(p.p)}</span></div><div class="cl">${p.col.length} colour${p.col.length===1?"":"s"}</div><div class="dots">${p.col.map(c=>`<i style="background:${C[c][1]}"></i>`).join('')}</div></div>`;
  const tile1=`<div class="ptile" data-qv="seamless-set"><img src="${I('squat-close')}" alt=""><span class="lbl">Bundle</span><h3 class="serif">Any 3 styles.<br>Save ${BP}%.</h3><span class="btn" style="align-self:flex-start">Build your set</span></div>`;
  const tile2=`<div class="ptile ox"><img src="${I('summit')}" alt=""><span class="lbl">Free exchanges</span><h3 class="serif">Not the fit?<br>Swap it free.</h3><span class="btn" style="align-self:flex-start">How it works</span></div>`;
  function draw(){let L=P.filter(V.f).filter(p=>cat==='All'||p.c===cat);const s=$('#sort').value;
    if(s==='n')L.sort((a,b)=>b.isNew-a.isNew);if(s==='lo')L.sort((a,b)=>a.p-b.p);if(s==='hi')L.sort((a,b)=>b.p-a.p);
    let h=L.map(card);if(BP&&h.length>=4)h.splice(4,0,tile1);if(PS.exch&&h.length>=8)h.push(tile2);
    $('#grid').innerHTML=h.length?h.join(''):EMPTY?`<section class="joinbig" style="background:var(--hunter)"><span class="lbl" style="color:var(--bone)">Coming soon</span><h2 class="serif">${V.t}<br>on the way.</h2><form data-join><input type="email" placeholder="Email address" required><button>Tell me first</button></form></section>`:'<p class="empty">Nothing here yet.</p>';if(EMPTY){$('.tb').style.display='none';joinWire($('#grid'))}$$('#grid .pc').forEach(c=>RM?c.classList.add('in'):reveal.observe(c))}
  $('#chips').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;$$('#chips .chip').forEach(x=>x.classList.toggle('on',x===b));draw()};
  $('#sort').onchange=draw;
  draw();$$('.rvl').forEach(el=>RM?el.classList.add('in'):reveal.observe(el));
  if(HAS&&!RM){$$('#coll [data-py]').forEach(el=>{const v=+el.dataset.py,sec=el.closest('section');gsap.fromTo(el,{yPercent:-v},{yPercent:v,ease:'none',scrollTrigger:{trigger:sec,start:'top bottom',end:'bottom top',scrub:true}})});
    gsap.from('.ch h1',{yPercent:60,opacity:0,duration:1.3,ease:'power4.out'});gsap.to('.ch .ghost',{xPercent:-18,ease:'none',scrollTrigger:{trigger:'.ch',start:'top top',end:'bottom top',scrub:true}});
    gsap.fromTo('.ch .im',{clipPath:'polygon(0% 100%,30% 100%,42% 100%,68% 100%,100% 100%,100% 100%,0% 100%)'},{clipPath:'polygon(0% 0%,30% 0%,42% 0%,68% 0%,100% 0%,100% 100%,0% 100%)',duration:1.6,ease:'power3.inOut'})}
}else if(R.t==='page'||(R.t==='product'&&byId(R.h))){
  document.body.classList.add('coll-view');$('#pre').classList.add('gone');
  const box=$('#coll'),T=t=>document.title=t+' · Protein & Prayers';
  const dh=(lbl,t,img,pos)=>`<section class="dh"><div><span class="lbl">${lbl}</span><h1 class="serif">${t}</h1></div><div class="pk"><img src="${I(img)}" style="object-position:${pos||'50% 40%'}" alt="" data-py="8"></div></section>`;
  const REV=[['Finally, leggings that don’t feel like plastic','Soft, thick, and they stay put when I squat.','Danielle R.','L'],['The fit is right','Room where I need it. Still soft after a month of washing.','Marcus T.','XL'],['Looks exactly like the photos','Same colour, same fit. That almost never happens.','Jen K.','M']];
  const PG={
  story(){T('Our story');
    const CH=[['path','Three years ago','One nervous class.','Leah almost cancelled her first boxing class. She made one promise instead: show up once a week.','50% 50%'],['stretch','The wrong clothes','Tight. Plasticky. Nothing fit.','So she trained in her son’s XL tees, just to feel okay walking in.','50% 40%'],['squat-close','At 40','Her first stage.','She still couldn’t find activewear made for the body she’d built. So she made it, and shot it on real people.','55% 40%']];
    const VL=[['Belonging','Every body, every level. Welcome.','bench-pair'],['Strength','Effort and progress over appearance.','deadlift'],['Calm','Quiet confidence, even on heavy days.','summit-valley'],['Kindness','Real people who reply, and care.','group']];
    (PS.story||[]).forEach((c,i)=>{if(CH[i])c.forEach((v,k)=>{if(v)CH[i][k+1]=v})});
    box.innerHTML=`<section class="sh-hero"><img src="${I('summit')}" alt="A lone hiker on a summit" data-py="10"><div class="in"><span class="lbl">Our story</span><h1 class="serif">${PS.storyH||"Everyone starts somewhere."}</h1></div></section>
    <section class="chap">${CH.map((c,i)=>`<div class="ch-row${i%2?' rev':''}"><div class="ch-im rvl"><img src="${I(c[0])}" style="object-position:${c[4]}" alt="" data-py="8"></div><div class="ch-tx"><span class="lbl">${c[1]}</span><h2 class="serif">${c[2]}</h2><p>${c[3]}</p></div></div>`).join('')}</section>
    ${PS.quote?`<section class="qt"><img src="${I('mark-cream')}" alt=""><q>${PS.quote}</q><span class="lbl">${PS.quoteBy||""}</span></section>`:""}
    <section class="vals"><div class="sec-h2"><h2 class="serif">What we stand for</h2></div><div class="vg">${VL.map(v=>`<div class="vc"><div class="vi"><img src="${I(v[2])}" alt=""></div><h3 class="serif">${v[0]}</h3><p>${v[1]}</p></div>`).join('')}</div></section>
    <section class="band"><img src="${I('group')}" alt="" data-py="10"><div class="in"><span class="lbl">Made for every body</span><h2 class="serif">Strong in body.<br>Calm in spirit.</h2><a class="btn" href="/collections/women">Shop Women</a> <a class="btn ln" href="/collections/men">Shop Men</a></div></section>`},
  community(){T('Community');
    const EV=[['14 Dec','Strength basics','Saturday · 8:00am',12,20],['21 Dec','Mobility & breath','Saturday · 8:00am',8,20],['04 Jan','New Year, day one','Saturday · 9:00am',15,30]];
    const WL=[['deadlift','@marcus.lifts'],['squat-window','@dani.moves'],['bench-pair','@studio.saturday'],['hoodie-ball','@jay.trains'],['stretch','@ama.flows'],['group','@pp.club'],['bar-back','@sasha.squats'],['lunge-db','@dre.strong']];
    const wc=L=>L.map(([i,h])=>`<figure class="wc"><img src="${I(i,900)}" alt=""></figure>`).join('');
    box.innerHTML=`<section class="sh-hero"><img src="${I('bench-pair')}" style="object-position:50% 30%" alt="Two members training" data-py="10"><div class="in"><span class="lbl">${PS.comLbl||""}</span><h1 class="serif">${PS.comH||"Rise together."}</h1><a class="btn" href="/pages/community" onclick="event.preventDefault();document.querySelector('.joinbig').scrollIntoView({behavior:'smooth'})" style="margin-top:24px">Join the club</a></div></section>
    
    <section class="wall"><div class="wall-h"><h2 class="serif">Real people. Real reps.</h2><p class="lbl">#ProteinAndPrayers</p></div><div class="wrow" data-wall="-1">${wc(WL)+wc(WL)}</div><div class="wrow" data-wall="1">${wc(WL.slice().reverse())+wc(WL.slice().reverse())}</div></section>
    
    <section class="joinbig" style="background:var(--hunter)"><span class="lbl" style="color:var(--bone)">Free to join</span><h2 class="serif">Your first<br>step is here.</h2><form data-join><input type="email" placeholder="Email address" required><button>Join the club</button></form></section>`;
    box.addEventListener('click',e=>{const b=e.target.closest('[data-spot]');if(b){b.textContent='Spot saved';b.disabled=true;toast('See you Saturday')}});
    if(!RM){let off=0;const ws=$$('#coll [data-wall]');(function t(){off+=.5;ws.forEach(r=>{const w=r.scrollWidth/2,x=off%w;r.style.transform=`translateX(${+r.dataset.wall<0?-x:x-w}px)`});requestAnimationFrame(t)})()}},
  'fit-finder'(){T('Fit Finder');
    const Q=[['Who are you shopping for?',['Women','Men'],'group'],['What do you train?',['Lifting','Mobility & yoga','Cardio','A bit of everything'],'deadlift'],['Your usual size?',['XS–S','M–L','XL–2XL','3XL+'],'squat-rack'],['How do you like it to fit?',['Close','Relaxed'],'stretch']];
    box.innerHTML=`<section class="ff"><div class="vis"><img id="ffImg" src="${I('group')}" alt=""></div><div class="q" id="ffQ"></div></section>`;
    const A=[];let i=0;
    const draw=()=>{if(i>=Q.length)return done();const [t,o,img]=Q[i];$('#ffImg').src=`${I(img)}`;
      $('#ffQ').innerHTML=`<div class="prog">${Q.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div><span class="lbl" style="color:var(--mute)">Fit Finder · ${i+1} of ${Q.length}</span><h2 class="serif">${t}</h2><div class="opts">${o.map(x=>`<button class="ob">${x}</button>`).join('')}</div>${i?'<button class="lbl" id="ffBack" style="margin-top:26px;align-self:flex-start;border-bottom:1px solid">Back</button>':''}`;
      if(HAS&&!RM)gsap.from('#ffQ > *',{opacity:0,y:16,duration:.5,stagger:.05})};
    const done=()=>{const s={'XS–S':'S','M–L':'M','XL–2XL':'XL','3XL+':'3XL'}[A[2]]||'M',g=A[0]==='Men'?'M':'W';$('#ffImg').src=`${I(g==='M'?'hoodie-ball':'squat-window')}`;
      $('#ffQ').innerHTML=`<span class="lbl" style="color:var(--mute)">Your fit</span><h2 class="serif">Size ${s}${A[3]==='Relaxed'?', relaxed':''}.</h2><p style="color:var(--mute);margin:-10px 0 20px">Your picks. Tap to shop, or add in size ${s}.</p><div class="res">${P.filter(p=>p.g===g).slice(0,3).map(pcard).join('')}</div><button class="lbl" id="ffAgain" style="margin-top:24px;align-self:flex-start;border-bottom:1px solid">Start again</button>`;
      $$('#ffQ .pc').forEach(c=>c.classList.add('in'))};
    $('#ffQ').onclick=e=>{const b=e.target.closest('.ob');if(b){A[i]=b.textContent;i++;draw()}if(e.target.id==='ffBack'){i--;draw()}if(e.target.id==='ffAgain'){i=0;A.length=0;draw()}};draw()},
  'size-guide'(){T('Size guide');
    const W=[['XS','30–32','24–26','34–36'],['S','32–34','26–28','36–38'],['M','34–36','28–30','38–40'],['L','36–39','30–33','40–43'],['XL','39–42','33–36','43–46'],['2XL','42–46','36–40','46–50'],['3XL','46–50','40–44','50–54']];
    const M=[['S','34–36','28–30','34–36'],['M','38–40','31–33','37–39'],['L','41–43','34–36','40–42'],['XL','44–46','37–39','43–45'],['2XL','47–49','40–42','46–48'],['3XL','50–52','43–45','49–51'],['4XL','53–55','46–48','52–54']];
    const tb=R=>`<table><tr><th>Size</th><th>Bust / chest</th><th>Waist</th><th>Hip</th></tr>${R.map(r=>`<tr><td><b>${r[0]}</b></td>${r.slice(1).map(c=>`<td data-in="${c}">${c}</td>`).join('')}</tr>`).join('')}</table>`;
    box.innerHTML=dh('Help','Size guide','squat-window','50% 50%')+`<div class="doc"><div class="units" id="units"><button class="on" data-u="in">Inches</button><button data-u="cm">Centimetres</button></div><h2>Women</h2>${tb(W)}<h2>Men</h2>${tb(M)}<div class="boxdk"><b class="lbl">Between sizes?</b><p style="margin-top:8px">Size up for relaxed, down for close. Exchanges are free.</p></div><a class="btn dk" href="/pages/fit-finder">Take the Fit Finder</a><p style="margin-top:20px;font-size:12px">Sample measurements for this preview.</p></div>`;
    $('#units').onclick=e=>{const b=e.target.closest('[data-u]');if(!b)return;$$('#units button').forEach(x=>x.classList.toggle('on',x===b));$$('td[data-in]').forEach(td=>td.textContent=b.dataset.u==='in'?td.dataset.in:td.dataset.in.split('–').map(v=>Math.round(v*2.54)).join('–'))}},
  shipping(){T('Shipping & returns');
    box.innerHTML=dh('Help','Shipping &amp; returns','mailer','50% 50%')+`<div class="doc"><h2>Shipping</h2><table><tr><th>Option</th><th>Time</th><th>Cost</th></tr><tr><td>Standard</td><td>3–5 business days</td><td>$8 · free over $100</td></tr><tr><td>Express</td><td>1–2 business days</td><td>$18</td></tr><tr><td>International</td><td>7–12 business days</td><td>From $20</td></tr></table>
    <div class="boxdk"><b class="lbl">Free exchanges</b><p style="margin-top:8px">Within 30 days, even if you trained in it. Unworn returns refunded within 30 days.</p></div>
    <h2>How to return</h2><div class="steps3"><div><b>Tell us</b>Start from your order email.</div><div><b>Pack it</b>Use the original mailer. Label included.</div><div><b>Done</b>Exchanges ship once yours is scanned.</div></div><p style="margin-top:20px;font-size:12px">Sample policy. Leah confirms final terms before launch.</p></div>`},
  faq(){T('FAQ');
    const F=[['How do I find my size?','Take the Fit Finder or check the size guide. Still unsure? Message us. A real person replies within a day.'],['What if it doesn’t fit?','Free exchanges within 30 days, even if you trained in it.'],['What sizes do you make?','Women XS–3XL, men S–4XL. Fuller-bust options on every bra.'],['Will it feel like plastic?','No. Every fabric is brushed, breathable and tested on real training days.'],['How much is shipping?','Free over $100. Otherwise a flat $8 (sample).'],['Is this a religious brand?','Faith sits quietly under how we treat people. It’s never printed or preached. Everyone is welcome.']];
    box.innerHTML=dh('Help','FAQ','bench-pair','70% 40%')+`<div class="doc faq">${F.map(f=>`<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}<p style="margin-top:36px"><a class="btn dk" href="/pages/contact">Contact us</a></p></div>`},
  contact(){T('Contact');
    box.innerHTML=dh('Help','Contact','hoodie-ball','50% 35%')+`<div class="doc"><p style="font-size:17px">${PS.contactIntro||""}</p><form class="form" id="cForm" style="margin-top:22px" method="post" action="/contact#contact_form" accept-charset="UTF-8"><input type="hidden" name="form_type" value="contact"><input type="hidden" name="utf8" value="✓"><input name="contact[name]" placeholder="Name" required><input type="email" name="contact[email]" placeholder="Email" required><select class="full" name="contact[topic]"><option>Fit &amp; sizing</option><option>An order</option><option>Community</option><option>Something else</option></select><textarea name="contact[body]" placeholder="Message" required></textarea><button class="btn dk full">Send message</button></form><p style="margin-top:28px">${PS.email||""}</p></div>`;
    }
  };
  delete PG.faq;delete PG['size-guide'];delete PG.shipping;
  if(route.startsWith('product-')){
    const p=byId(route.slice(8)),same=P.filter(x=>x.g===p.g&&x.id!==p.id),d=DESC[p.c]||DESC.Tops,set=[p,...same.slice(0,2)],full=set.reduce((a,x)=>a+x.p,0);T(p.n);
    box.innerHTML=`<section class="pdp"><div class="pgal"><div class="g main"><img src="${p.a}" style="object-position:${p.ap};top:0;height:100%" alt="${p.n}"></div><div class="g rvl"><img src="${p.b}" style="object-position:${p.bp||'50% 40%'}" alt=""></div><div class="g rvl"><img src="${(same[0]||p).a}" style="object-position:${(same[0]||p).ap}" alt=""></div></div>
      <div class="panel"><div class="crumbs"><a href="/collections/${p.g==='W'?'women':'men'}">${p.g==='W'?'Women':'Men'}</a> / ${p.c}</div>${p.tag?`<span class="tag2">${p.tag}</span>`:''}<h1 class="serif">${p.n}</h1><div class="pr">${money(p.p)}</div>
      <div id="pOpts">${optsHTML(p,0)}</div><a class="sg" href="/pages/size-guide">Size guide</a><button class="btn dk full" id="pAdd" style="margin-top:22px">Add to bag · ${money(p.p)}</button>
      <div class="perks">${[PS.perk1,PS.perk2].filter(Boolean).map(x=>`<div>${x}</div>`).join("")}</div>
      <div class="acc"><details open><summary>Details</summary><p>${p.d||d[0]}</p></details><details><summary>Fit</summary><p>${d[1]}</p></details><details><summary>Care</summary><p>Machine wash cold. Hang dry. Skip fabric softener.</p></details></div></div></section>
    <section class="cts"><div class="sec-h2"><h2 class="serif">Complete the set</h2><span class="lbl" style="color:var(--mute)">${BP?`Any 3 styles · save ${BP}%`:""}</span></div><div class="cts-g">${set.map(x=>`<a class="ct" href="/products/${x.id}"><div class="ci"><img src="${x.a}" style="object-position:${x.ap}" alt=""></div><b>${x.n}</b><span>${money(x.p)}</span></a>`).join('<i class="plus">+</i>')}<div class="ct-tot"><span class="lbl" style="opacity:.7">Set price</span><div class="serif" style="font-size:56px;margin:10px 0 4px">${money(full*(1-BP/100))}</div>${BP?`<s style="opacity:.6">${money(full)}</s>`:""}<button class="btn" id="setAdd" style="margin-top:18px">Add all 3 · size M</button></div></div></section>
    
    <section class="more"><div class="sec-h2"><h2 class="serif">You may also like</h2></div><div class="grid">${same.slice(2,6).map(pcard).join('')}</div></section>
    <div class="sbar" id="sbar"><div class="n"><img src="${p.a}" style="object-position:${p.ap}" alt=""><b>${p.n}</b><span>${money(p.p)}</span></div><button class="btn dk" id="sbAdd">Add to bag</button></div>`;
    const go=wire($('#pOpts'),p,(ci,sz)=>addBag(p.id,sz,ci));$('#pAdd').onclick=go;$('#sbAdd').onclick=()=>{$('#pOpts').scrollIntoView({behavior:'smooth',block:'center'});go()};
    $('#setAdd').onclick=()=>addItems(set.map(x=>vOf(x,0,x.sz.includes('M')?'M':x.sz[0])).filter(v=>v&&v.ok).map(v=>({id:v.id,quantity:1})));
    addEventListener('scroll',()=>{const on=$('#pAdd').getBoundingClientRect().bottom<0;$('#sbar').classList.toggle('on',on);document.documentElement.classList.toggle('sbar-on',on)},{passive:true});
  }else if(PG[route])PG[route]();else{const t=$('#pgContent'),help=['faq','size-guide','shipping'].includes(route);box.innerHTML=dh(help?'Help':'Protein &amp; Prayers',R.title||'','summit-valley','50% 50%')+`<div class="doc">${t?t.innerHTML:''}</div>`;const doc=$('#coll .doc');
    if(route==='faq'){doc.classList.add('faq');[...doc.querySelectorAll('h2,h3,h4')].forEach(h=>{const d=document.createElement('details'),s=document.createElement('summary');s.textContent=h.textContent;d.appendChild(s);let n=h.nextSibling;while(n&&!(n.nodeType===1&&/^H[234]$/.test(n.tagName))){const x=n.nextSibling;d.appendChild(n);n=x}h.replaceWith(d)});doc.insertAdjacentHTML('beforeend','<p style="margin-top:36px"><a class="btn dk" href="/pages/contact">Contact us</a></p>')}
    if(route==='size-guide'&&doc.querySelector('table')){doc.insertAdjacentHTML('afterbegin','<div class="units" id="units"><button class="on" data-u="in">Inches</button><button data-u="cm">Centimetres</button></div>');const rx=/^\s*\d+(\.\d+)?\s*[–-]\s*\d+(\.\d+)?\s*$/;doc.querySelectorAll('td').forEach(td=>{if(rx.test(td.textContent))td.dataset.inch=td.textContent.trim()});$('#units').onclick=e=>{const b=e.target.closest('[data-u]');if(!b)return;$$('#units button').forEach(x=>x.classList.toggle('on',x===b));$$('td[data-inch]').forEach(td=>td.textContent=b.dataset.u==='in'?td.dataset.inch:td.dataset.inch.split(/[–-]/).map(v=>Math.round(v*2.54)).join('–'))};doc.insertAdjacentHTML('beforeend','<p style="margin-top:30px"><a class="btn dk" href="/pages/fit-finder">Take the Fit Finder</a></p>')}}
  $$('#coll .rvl,#coll .pc').forEach(el=>RM?el.classList.add('in'):reveal.observe(el));
  joinWire($('#coll'));
  $$('.nav nav a').forEach(a=>a.classList.toggle('on',a.dataset.r===route));
  if(HAS&&!RM){$$('#coll [data-py]').forEach(el=>{const v=+el.dataset.py,sec=el.closest('section');gsap.fromTo(el,{yPercent:-v},{yPercent:v,ease:'none',scrollTrigger:{trigger:sec,start:'top bottom',end:'bottom top',scrub:true}})});
    $$('#coll h1.serif').forEach(h=>gsap.from(h,{yPercent:40,opacity:0,duration:1.3,ease:'power4.out'}));
    $$('#coll h2.serif,#coll h3.serif').forEach(h=>{if(h.closest('.ff'))return;gsap.from(h,{opacity:0,y:40,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 90%'}})});
    addEventListener('load',()=>ScrollTrigger.refresh())}
}else{
$$('[data-mq]').forEach(r=>r.innerHTML=r.dataset.mq?marq('Everyone','starts somewhere','mark-cream.png'):marq('Strong in body','Calm in spirit','mark-hunter.png'));
const nav=$('#nav');addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>innerHeight*.8),{passive:true});

const pre=$('#pre'),hero=$('.hero');
if(HAS&&!RM&&!store.get('pp-intro')){store.set('pp-intro',1);
  gsap.set(hero,{clipPath:'polygon(36% 30%,50% 30%,64% 30%,64% 100%,36% 100%)'});gsap.set('#heroZm',{scale:1.25});gsap.set(['.nav','.promo','.hero .in','.hero .look'],{opacity:0});
  gsap.timeline({onComplete:()=>{pre.classList.add('gone');$('#heroZm').classList.add('br');gsap.set(hero,{clearProps:'clipPath'});gsap.set('#heroZm',{clearProps:'transform'})}})
   .to('.pre .m',{clipPath:'inset(0% 0% 0% 0%)',duration:1,ease:'power3.inOut'})
   .to('.pre .w',{opacity:1,duration:.6},'-=.3')
   .to('.pre .pi',{opacity:0,y:-20,duration:.5,delay:.4})
   .to(pre,{backgroundColor:'rgba(244,239,230,0)',duration:.4},'-=.1')
   .fromTo(hero,{clipPath:'polygon(36% 30%,50% 30%,64% 30%,64% 100%,36% 100%)'},{clipPath:'polygon(0% 0%,50% 0%,100% 0%,100% 100%,0% 100%)',duration:1.6,ease:'power3.inOut'},'-=.2')
   .to('#heroZm',{scale:1,duration:2,ease:'power3.out'},'<')
   .to(['.nav','.promo','.hero .look'],{opacity:1,duration:.8},'-=1')
   .set('.hero .in',{opacity:1},'-=1')
   .from('.hero h1 em',{yPercent:110,duration:1.2,stagger:.12,ease:'power4.out'},'-=1')
   .from('.hero .ctas',{opacity:0,y:20,duration:.8},'-=.6');
}else{pre.classList.add('gone');setTimeout(()=>$('#heroZm').classList.add('br'),400)}

const HS=[{x:.377,y:.32,id:'sculpt-crop-tee'},{x:.37,y:.50,id:'everyday-legging'},{x:.565,y:.27,id:'lifting-tank'},{x:.769,y:.47,id:'seamless-short'}].filter(h=>byId(h.id));
const himg=$('#heroImg'),lay=$('#hsLayer'),hc=$('#hcard');
lay.innerHTML=HS.map((h,i)=>`<button class="hs" data-h="${i}" aria-label="Shop ${byId(h.id).n}"></button>`).join('');
function placeHS(){const W=hero.clientWidth,H=hero.clientHeight,iw=himg.naturalWidth||1800,ih=himg.naturalHeight||1013,s=Math.max(W/iw,H/ih),dw=iw*s,dh=ih*s;
  const op=getComputedStyle(himg).objectPosition.split(' ').map(v=>parseFloat(v)/100);
  const ox=(W-dw)*op[0],oy=(H-dh)*op[1];$$('.hs').forEach((b,i)=>{b.style.left=(ox+HS[i].x*dw)+'px';b.style.top=(oy+HS[i].y*dh)+'px'})}
if(himg.complete)placeHS();else himg.onload=placeHS;addEventListener('resize',placeHS);
lay.onclick=e=>{const b=e.target.closest('.hs');if(!b)return;const h=HS[+b.dataset.h],p=byId(h.id),r=b.getBoundingClientRect(),R=hero.getBoundingClientRect();
  hc.innerHTML=`<img src="${p.a}" style="object-position:${p.ap}" alt=""><div><b>${p.n}</b><span>${money(p.p)}</span><br><button data-qv="${p.id}">Shop now</button></div>`;
  let x=r.left-R.left+24,y=r.top-R.top-20;if(x+240>R.width)x=r.left-R.left-254;hc.style.left=x+'px';hc.style.top=y+'px';hc.classList.add('on')};
document.addEventListener('click',e=>{if(!e.target.closest('.hs')&&!e.target.closest('#hcard'))hc.classList.remove('on')});

let LU=(window.PPLU||[]).filter(byId);if(LU.length<2)LU=P.slice(0,7).map(p=>p.id);
const stage=$('#stage');let list=LU.map(byId),cur=0,cards=[],luST=null,luAdd=null;
function build(){cards.forEach(c=>c.remove());cards=list.map((p,k)=>{const d=document.createElement('div');d.className='card';d.innerHTML=`<img src="${p.a}" style="object-position:${p.ap}" alt="${p.n}"><div class="n">${p.n}</div>`;d.onclick=()=>jump(k);stage.appendChild(d);return d});cur=0;place(true)}
function slot(k){const n=list.length;let s=(k-cur+n)%n;if(s===n-1&&n>3)s=-1;return s}
function place(inst){const W=stage.clientWidth,mob=W<600,cw=cards[0]?cards[0].offsetWidth:0,sc=mob?[1,.5]:[1,.6,.42,.42],gap=W*.025;
  cards.forEach((c,k)=>{const s=slot(k);let x,scale,o=1,z;
    if(s===0){x=0;scale=1;z=10}else if(s===-1){x=-cw*1.1;scale=1;o=0;z=11}else if(s<sc.length){scale=sc[s];x=cw+gap;for(let j=1;j<s;j++)x+=cw*sc[j]+gap;z=10-s}else{scale=sc[sc.length-1];x=W;o=0;z=1}
    c.classList.toggle('q',s>0);c.style.zIndex=z;if(HAS)gsap.to(c,{x,scale,opacity:o,duration:inst||RM?0:1,ease:'power3.inOut',overwrite:true});else{c.style.transform=`translateX(${x}px) scale(${scale})`;c.style.opacity=o}});
  const p=list[cur];$('#ctr').textContent=String(cur+1).padStart(2,'0')+' / '+String(list.length).padStart(2,'0');$('#ctrBar').style.width=((cur+1)/list.length*100)+'%';
  $('#luInfo').innerHTML=`<span class="lbl" style="color:var(--mute)">${p.g==='W'?'Women':'Men'} · ${p.c}</span><h3 class="serif">${p.n}</h3><div class="pr">${money(p.p)}</div>${optsHTML(p,0)}${PS.perk2?`<p class="perk">${PS.perk2}</p>`:""}`;
  $('#luAddP').textContent=money(p.p);const hn=$('.lu .hint');if(hn)hn.style.opacity=cur?0:1;luAdd=wire($('#luInfo'),p,(ci,sz)=>addBag(p.id,sz,ci));
  if(!inst&&HAS&&!RM)gsap.fromTo('#luInfo > *',{opacity:0,y:14},{opacity:1,y:0,duration:.55,stagger:.04,ease:'power2.out'})}
$('#luAdd').onclick=()=>luAdd&&luAdd();
function go(k){k=(k+list.length)%list.length;if(k===cur)return;cur=k;place()}
function jump(k){if(luST){k=Math.max(0,Math.min(list.length-1,k));scrollTo({top:luST.start+(luST.end-luST.start)*(k/(list.length-1))+2,behavior:'smooth'})}else go(k)}
$('#next').onclick=()=>luST&&cur<list.length-1?jump(cur+1):go(cur+1);$('#prev').onclick=()=>luST&&cur>0?jump(cur-1):go(cur-1);
$('#luTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#luTabs button').forEach(x=>x.classList.toggle('on',x===b));const g=b.dataset.g;list=(g==='all'?LU.map(byId):P.filter(p=>p.g===g)).slice(0,7);build();if(HAS)ScrollTrigger.refresh()};
let sx=0;stage.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});stage.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)go(cur+(d<0?1:-1))});
build();addEventListener('resize',()=>place(true));

let G=(window.PPNEW||[]).filter(byId);P.forEach(p=>{if(G.length<7&&!G.includes(p.id))G.push(p.id)});G=G.slice(0,7);
$('#track').innerHTML=G.map(id=>{const p=byId(id);return `<div class="fr" data-qv="${id}"><img src="${p.a}" style="object-position:${p.ap}" alt="${p.n}"><div class="c"><span>${p.n}</span><span>${money(p.p)}</span></div></div>`}).join('')+`<a class="fr end" href="/collections/new-in"><div><span class="lbl">See everything</span><h3 class="serif" style="font-size:48px;margin-top:12px">Shop<br>New In</h3></div></a>`;
const WL=[['deadlift','@marcus.lifts'],['squat-window','@dani.moves'],['bench-pair','@studio.saturday'],['hoodie-ball','@jay.trains'],['stretch','@ama.flows'],['group','@pp.club'],['bar-back','@sasha.squats'],['lunge-db','@dre.strong'],['squat-rack','@lena.lifts'],['hero-gym','@duo.days']];
const wc=L=>L.map(([i,h])=>`<figure class="wc"><img src="${I(i,900)}" alt=""></figure>`).join('');
$('#wall1').innerHTML=wc(WL)+wc(WL);$('#wall2').innerHTML=wc(WL.slice().reverse())+wc(WL.slice().reverse());

const why=$('#why'),wi=$$('.why .pin img'),wt=$$('.why .t'),wd=$$('.why .dots i');let wk=0;
addEventListener('scroll',()=>{const r=why.getBoundingClientRect(),p=Math.min(.999,Math.max(0,-r.top/(r.height-innerHeight))),k=Math.floor(p*3);if(k!==wk){wk=k;[wi,wt,wd].forEach(L=>L.forEach((e,i)=>e.classList.toggle('on',i===k)))}},{passive:true});

$$('.rvl').forEach(el=>RM?el.classList.add('in'):reveal.observe(el));

if(HAS&&!RM){
  let last=scrollY,vel=0,off=0;const mqs=$$('[data-mq]'),walls=$$('[data-wall]');
  addEventListener('scroll',()=>{vel=scrollY-last;last=scrollY},{passive:true});
  (function tick(){off+=.35+Math.min(Math.abs(vel),60)*.18;vel*=.9;
    mqs.forEach((r,i)=>{const w=r.scrollWidth/4,x=(off*(i?1:1.2))%w;r.style.transform=`translateX(${i%2?x-w:-x}px)`});
    walls.forEach(r=>{const w=r.scrollWidth/2,x=(off*.6)%w;r.style.transform=`translateX(${+r.dataset.wall<0?-x:x-w}px)`});requestAnimationFrame(tick)})();
  const ht={trigger:'.hero',start:'top top',end:'bottom top',scrub:true};
  gsap.to('#heroPh',{yPercent:18,ease:'none',scrollTrigger:ht});gsap.to('#heroWord',{xPercent:-22,ease:'none',scrollTrigger:ht});
  gsap.fromTo('.hero .in',{yPercent:0,autoAlpha:1},{yPercent:-50,autoAlpha:0,ease:'none',scrollTrigger:{...ht,start:'5% top',end:'60% top'}});
  if(innerWidth>900)luST=ScrollTrigger.create({trigger:'#lineup',start:'top top',end:()=>'+='+(list.length-1)*innerHeight*.55,pin:true,anticipatePin:1,invalidateOnRefresh:true,
    onUpdate:s=>{const k=Math.round(s.progress*(list.length-1));if(k!==cur){cur=k;place()}}});
  const wtl=gsap.timeline({scrollTrigger:{trigger:'#win',start:'top top',end:'bottom bottom',scrub:true}});
  wtl.fromTo('#winFrame',{clipPath:innerWidth<700?'polygon(12% 26%,50% 26%,88% 26%,88% 100%,12% 100%)':'polygon(34% 24%,50% 24%,66% 24%,66% 100%,34% 100%)'},{clipPath:'polygon(0% 0%,50% 0%,100% 0%,100% 100%,0% 100%)',ease:'none',duration:1})
     .to('#winImg',{scale:1,ease:'none',duration:1},0).to('#winPre',{opacity:0,y:-40,duration:.35},0)
     .to('#winT',{opacity:1,duration:.25},.75).fromTo('#winT h2',{y:40},{y:0,duration:.25},.75);
  const tr=$('#track'),dist=()=>tr.scrollWidth-innerWidth;
  gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'.gal',start:'top top',end:()=>'+='+dist(),pin:true,scrub:true,invalidateOnRefresh:true}});
  $$('.fr img').forEach(im=>gsap.fromTo(im,{xPercent:6},{xPercent:-6,ease:'none',scrollTrigger:{trigger:'.gal',start:'top top',end:()=>'+='+dist(),scrub:true}}));
  const fs=$$('#fan figure'),fst={trigger:'#set',start:'top 80%',end:'center center',scrub:true};if(fs.length>2){
  gsap.fromTo(fs[0],{rotate:0,x:0},{rotate:-14,x:()=>-Math.min(innerWidth*.12,180),ease:'none',scrollTrigger:fst});
  gsap.fromTo(fs[2],{rotate:0,x:0},{rotate:14,x:()=>Math.min(innerWidth*.12,180),ease:'none',scrollTrigger:fst});
  gsap.fromTo(fs[1],{y:80},{y:-20,ease:'none',scrollTrigger:fst});}
  $$('#home [data-py]').forEach(el=>{const v=+el.dataset.py,sec=el.closest('section');gsap.fromTo(el,{yPercent:-v},{yPercent:v,ease:'none',scrollTrigger:{trigger:sec,start:'top bottom',end:'bottom top',scrub:true}})});
  $$('#home .serif').forEach(h=>{if(h.closest('.hero,.mq,.info,.why,.win,.lu,.fan,.fr'))return;gsap.from(h,{opacity:0,y:40,duration:1.2,ease:'power3.out',scrollTrigger:{trigger:h,start:'top 88%'}})});
  addEventListener('load',()=>{ScrollTrigger.refresh();placeHS()});
}
}
}