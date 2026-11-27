(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
document.documentElement.classList.add('js');
$('#yr').textContent=new Date().getFullYear();

/* =====================================================================
   EDIT HERE — add real image paths to each project's "imgs" array,
   e.g. imgs:['img/klued-1.jpg','img/klued-2.jpg']. Empty slots show
   clearly labeled placeholders. "role" is shown in the gallery header.
   ===================================================================== */
const AR=['4/5','1/1','16/9','4/5','1/1','16/9'];
const PR={
 icey:{name:'Icey Crafts PH',cat:'Social Media Design',desc:'Marketing-related creative work.',role:'',count:6,imgs:[]},
 fnm:{name:'FNM Beyond Essential',cat:'Social Media Design · Scale with Cy',desc:'Social media designs created as part of Scale with Cy.',role:'',count:5,imgs:[]},
 one:{name:'One Tolentino',cat:'Social Media Design · Scale with Cy',desc:'Social media designs created as part of Scale with Cy.',role:'',count:5,imgs:[]},
 klued:{name:'Klued',cat:'Social Media Design · Scale with Cy',desc:'Social media designs created as part of Scale with Cy.',role:'',count:5,imgs:[]},
 gd:{name:'Graphic Design',cat:'Freelance & Creative Work',desc:'Projects to be added.',role:'',count:3,imgs:[]},
 promo:{name:'Promotional Materials',cat:'Freelance & Creative Work',desc:'Projects to be added.',role:'',count:3,imgs:[]},
 video:{name:'Video Editing',cat:'Freelance & Creative Work',desc:'Projects to be added.',role:'',count:3,imgs:[]},
 motion:{name:'Motion Graphics',cat:'Freelance & Creative Work',desc:'Projects to be added.',role:'',count:3,imgs:[]},
 exp:{name:'Personal Creative Experiments',cat:'Freelance & Creative Work',desc:'Projects to be added.',role:'',count:3,imgs:[]}
};
const FREELANCE=['gd','promo','video','motion','exp'];
const BRANDS=['fnm','one','klued'];

/* ---------- helpers ---------- */
const ar=(p,i)=>AR[i%AR.length];
const lab=(p,i)=>`${p.name}<small>Design ${String(i+1).padStart(2,'0')} · add image</small>`;
const ph=(p,i,y)=>`<div class="ph${y?' y':''}" style="--ar:${ar(p,i)}"><span>${lab(p,i)}</span></div>`;
const img=(p,i)=>`<img src="${p.imgs[i]}" alt="${p.name} — design ${i+1}" loading="lazy">`;
const item=(id,p,i,y)=>{const has=!!p.imgs[i];return `<button class="item${has?' has':''}" style="--ar:${ar(p,i)}" data-open="${id}" data-i="${i}" data-cur="View" aria-label="Open ${p.name}, design ${i+1}">${has?img(p,i):ph(p,i,y)}</button>`};
const rail=(id,p,y)=>Array.from({length:p.count},(_,i)=>item(id,p,i,y)).join('');

/* ---------- render ---------- */
$('#s-icey').innerHTML=rail('icey',PR.icey);
$('#brands').innerHTML=BRANDS.map(k=>{const p=PR[k];return `<div class="brand" data-b="${k}"><div class="bh"><div><small>Scale with Cy · ${String(p.count).padStart(2,'0')} pieces</small><h4>${p.name}</h4></div><div class="rbtn"><button data-rail="-1" aria-label="Scroll ${p.name} left">←</button><button data-rail="1" aria-label="Scroll ${p.name} right">→</button><button class="btn yel" style="width:auto;padding:0 1.1em;border-radius:99px" data-open="${k}" data-cur="View">Open all</button></div></div><div class="rail" tabindex="0" aria-label="${p.name} designs">${rail(k,p,k==='klued')}</div><div class="rp" aria-hidden="true"><i></i></div></div>`}).join('');
$('#idx').innerHTML=FREELANCE.map((k,n)=>`<li><button data-open="${k}" data-cur="Open"><i>0${n+1}</i><b>${PR[k].name}</b><small>projects to be added</small></button></li>`).join('');
$$('[data-rail]').forEach(b=>b.onclick=()=>{const r=b.closest('.brand').querySelector('.rail');r.scrollBy({left:+b.dataset.rail*r.clientWidth*.8,behavior:rm?'auto':'smooth'})});

/* ---------- split text ---------- */
$$('[data-split]').forEach(el=>{const t=el.textContent.trim();let n=0;
 const words=t.split(' ').map(w=>`<span class="w">${[...w].map(c=>`<span class="ch" style="--i:${n++}">${c}</span>`).join('')}</span>`).join(' ');
 el.innerHTML=`<span class="sr">${t}</span><span aria-hidden="true">${words}</span>`});
const ld=$('#ldr'),t0=performance.now();let started=false;
const start=()=>{if(started)return;started=true;ld.classList.add('done');
 setTimeout(()=>{$$('.hero [data-split]').forEach(e=>e.classList.add('in'));document.body.classList.add('ready')},rm?0:450);
 setTimeout(()=>document.documentElement.classList.add('settled'),2800);setTimeout(()=>ld.remove(),1600)};
const go=()=>setTimeout(start,rm?0:Math.max(0,800-(performance.now()-t0)));
document.readyState==='complete'?go():addEventListener('load',go);setTimeout(start,2400);

/* ---------- reveal on scroll (position-based, no IntersectionObserver clipping bug) ---------- */
$$('.band').forEach(b=>b.classList.add('rv'));
const count=el=>{const n=+el.dataset.count,f=v=>Math.round(v).toLocaleString('en-US');if(rm){el.textContent=f(n);return}const t0=performance.now();const step=t=>{const k=Math.min(1,(t-t0)/1300);el.textContent=f(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const rv=$$('[data-split]:not(.hero [data-split]),.rv,.rvc');
const chk=()=>rv.forEach(e=>{if(!e.classList.contains('in')&&e.getBoundingClientRect().top<innerHeight*.9){e.classList.add('in');$$('[data-count]',e).forEach(count)}});

/* ---------- scroll: progress, header, active nav ---------- */
const hd=$('#hd'),bar=$('#bar'),links=$$('nav a:not(.navcta)'),secs=$$('main section[id]');
let tick=false;
const onScroll=()=>{tick=false;chk();
 bar.style.width=(scrollY/(document.documentElement.scrollHeight-innerHeight)*100)+'%';
 hd.classList.toggle('solid',scrollY>innerHeight*.7);
 let cur='';secs.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s.id});
 links.forEach(a=>a.classList.toggle('on',a.hash==='#'+cur));v4Scroll(cur)};
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener('resize',onScroll);onScroll();

/* ---------- nav ---------- */
const nv=$('#nv'),bg=$('#bg');
const nav=o=>{nv.classList.toggle('open',o);hd.classList.toggle('menu',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':''};
bg.onclick=()=>nav(!nv.classList.contains('open'));$$('nav a').forEach(a=>a.addEventListener('click',()=>nav(false)));

/* ---------- cursor, tilt, hero parallax (fine pointers only) ---------- */
if(fine&&!rm){
 document.body.classList.add('fine');const cur=$('#cur'),cl=$('span',cur);
 let tx=0,ty=0,cx=0,cy=0;addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY});
 const loopC=()=>{cx+=(tx-cx)*.22;cy+=(ty-cy)*.22;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loopC)};loopC();
 document.addEventListener('pointerover',e=>{const t=e.target.closest('[data-cur]');cur.classList.toggle('big',!!t);if(t)cl.textContent=t.dataset.cur});
 $$('.tilt,.item').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--rx',(-y*10)+'deg');el.style.setProperty('--mx',((x+.5)*100)+'%');el.style.setProperty('--my',((y+.5)*100)+'%');el.style.setProperty('--ry',(x*12)+'deg')});el.addEventListener('pointerleave',()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})});
 const hero=$('.hero');hero.addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$$('[data-depth]',hero).forEach(d=>{const k=+d.dataset.depth;d.style.translate=`${x*k}px ${y*k}px`})});
}

/* ---------- services ---------- */
$$('.srv .row').forEach(b=>b.onclick=()=>{const open=b.getAttribute('aria-expanded')==='true';
 $$('.srv .row').forEach(r=>{r.setAttribute('aria-expanded','false');r.nextElementSibling.classList.remove('open')});
 if(!open){b.setAttribute('aria-expanded','true');b.nextElementSibling.classList.add('open')}});

/* ---------- category tabs ---------- */
const cats=$$('.cat');
const showCat=c=>vt(()=>cats.forEach(x=>{const on=x===c;x.classList.toggle('on',on);x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=$('#'+x.getAttribute('aria-controls'));if(on&&p.hidden){p.hidden=false}else if(!on){p.hidden=true}}),'tab');
cats.forEach((c,i)=>{c.onclick=()=>showCat(c);c.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=cats[1-i];showCat(n);n.focus()}}});

/* ---------- lightbox (with View Transitions: shared-element morph) ---------- */
const vt=(fn,kind)=>{if(!document.startViewTransition||rm){fn();return null}
 const R=document.documentElement;if(kind)R.dataset.vt=kind;const t=document.startViewTransition(fn);t.finished.finally(()=>{delete R.dataset.vt});return t};
const lb=$('#lb'),vw=$('#vw');let cur=null,idx=0,opener=null;
const big=(p,i)=>p.imgs[i]?img(p,i):ph(p,i,p.name==='Klued');
const draw=()=>{$('#vi').innerHTML=big(cur,idx);$('#vn').textContent=`${idx+1} / ${cur.count}`};
const open=(id,i,o)=>{cur=PR[id];opener=o||document.activeElement;
 $('#lc').textContent=cur.cat;$('#lt').textContent=cur.name;$('#ld').textContent=cur.desc;
 $('#lm').textContent=`Role: ${cur.role||'to be added'} · ${cur.count} ${cur.count===1?'piece':'pieces'}`;
 $('#lg').innerHTML=Array.from({length:cur.count},(_,k)=>`<button data-v="${k}" aria-label="View design ${k+1}">${cur.imgs[k]?img(cur,k):ph(cur,k,cur.name==='Klued')}</button>`).join('');
 vw.hidden=true;lb.hidden=false;document.body.style.overflow='hidden';
 if(i>=0){view(i)}else $('#lx').focus()};
const view=i=>{idx=(i+cur.count)%cur.count;draw();vw.hidden=false;$('#vc').focus()};
const close=()=>{const m=!vw.hidden&&$('#vi').firstElementChild,o=opener&&document.contains(opener)&&opener.classList.contains('item')?opener:null;
 if(m&&o)m.style.viewTransitionName='proj';
 const t=vt(()=>{if(m&&o){m.style.viewTransitionName='';o.style.viewTransitionName='proj'}lb.hidden=true;document.body.style.overflow=''});
 const fin=()=>{if(o)o.style.viewTransitionName='';opener&&opener.focus&&opener.focus()};t?t.finished.finally(fin):fin()};
document.addEventListener('click',e=>{const o=e.target.closest('[data-open]');
 if(o){const i=o.dataset.i!==undefined?+o.dataset.i:-1,isItem=o.classList.contains('item');if(isItem)o.style.viewTransitionName='proj';
  const t=vt(()=>{if(isItem)o.style.viewTransitionName='';open(o.dataset.open,i,o);const m=$('#vi').firstElementChild;if(isItem&&m)m.style.viewTransitionName='proj'});
  const fin=()=>{const m=$('#vi').firstElementChild;if(m)m.style.viewTransitionName='';o.style.viewTransitionName=''};t?t.finished.finally(fin):fin()}
 const v=e.target.closest('[data-v]');if(v)view(+v.dataset.v)});
$('#lx').onclick=close;lb.onclick=e=>{if(e.target===lb)close()};
$('#vc').onclick=()=>{vw.hidden=true;$('#lx').focus()};$('#vp').onclick=()=>view(idx-1);$('#vx').onclick=()=>view(idx+1);
addEventListener('keydown',e=>{if(e.key==='Escape'){if(!lb.hidden)vw.hidden?close():(vw.hidden=true);else nav(false);return}
 if(!lb.hidden&&!vw.hidden){if(e.key==='ArrowRight')view(idx+1);if(e.key==='ArrowLeft')view(idx-1)}});

/* ---------- process ---------- */
const STEPS=[['Discovery','Understanding the brand, goals, audience and creative direction.'],['Planning','Developing content ideas, concepts and an organized content plan.'],['Creation','Designing graphics, editing videos and developing creative assets.'],['Refinement','Reviewing feedback and making revisions to ensure everything aligns with the brand.'],['Delivery','Finalizing and delivering the approved creative materials.']];
const pb=$$('.pt button'),st=$('#ps');
const step=i=>{pb.forEach((b,j)=>{b.classList.toggle('on',j===i);b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});
 $('#pl').style.width=(i/4*100)+'%';$('#sn').textContent='0'+(i+1);$('#sh').textContent=STEPS[i][0];$('#sp').textContent=STEPS[i][1];
 st.classList.remove('sw');void st.offsetWidth;st.classList.add('sw')};
pb.forEach((b,i)=>{b.onclick=()=>step(i);b.onkeydown=e=>{let n=i+(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0);if(n!==i&&n>=0&&n<5){step(n);pb[n].focus()}}});

/* ---------- contact ---------- */
$$('[data-pkg]').forEach(a=>a.addEventListener('click',()=>{$('#pin').value=a.dataset.pkg==='Custom'?'Custom package':a.dataset.pkg}));
$$('[data-off]').forEach(a=>a.onclick=e=>e.preventDefault());
$('#fm').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
 const body=`Name: ${f.get('n')}\nEmail: ${f.get('e')}\nPackage: ${f.get('p')||'-'}\n\n${f.get('m')}`;
 location.href=`mailto:${$('#em').textContent}?subject=${encodeURIComponent('Inquiry from '+f.get('n'))}&body=${encodeURIComponent(body)}`;$('#fs').textContent='Opening your email app…'};

/* ======================= v4 enhancements ======================= */
var dotsEl,wmEl,heroEl;
heroEl=$('.hero');wmEl=$('.wm');
dotsEl=document.createElement('nav');dotsEl.className='dots';dotsEl.setAttribute('aria-label','Sections');
[['top','Home'],['about','About'],['services','Services'],['work','Work'],['packages','Packages'],['process','Process'],['contact','Contact']].forEach(([id,t])=>{const a=document.createElement('a');a.href='#'+id;a.dataset.t=t;a.setAttribute('aria-label',t);dotsEl.appendChild(a)});
document.body.appendChild(dotsEl);
function v4Scroll(cur){if(!dotsEl)return;
 $$('a',dotsEl).forEach(a=>a.classList.toggle('on',a.hash==='#'+cur));
 heroEl.style.setProperty('--hp',Math.min(1,scrollY/innerHeight).toFixed(3));
 const r=$('.contact').getBoundingClientRect();if(r.top<innerHeight){const q=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height*.5)));wmEl.style.translate=((.5-q)*16)+'vw 0'}}
if(!rm){/* scroll-velocity marquee */
 const mq=$('.marq div');let mx=0,ly=scrollY,vel=0;
 const loop=()=>{const dy=scrollY-ly;ly=scrollY;vel+=(dy-vel)*.1;mx-=1+Math.abs(vel)*.6;const w=mq.scrollWidth/3;if(-mx>=w)mx+=w;mq.style.transform=`translateX(${mx}px)`;requestAnimationFrame(loop)};loop()}
if(fine&&!rm){
 $$('.btn,.navcta,.rbtn button,.vnav button').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();el.style.translate=`${(e.clientX-r.left-r.width/2)*.28}px ${(e.clientY-r.top-r.height/2)*.4}px`});el.addEventListener('pointerleave',()=>{el.style.translate=''})});
 heroEl.addEventListener('pointermove',e=>{const r=heroEl.getBoundingClientRect();heroEl.style.setProperty('--mx',(e.clientX-r.left)+'px');heroEl.style.setProperty('--my',(e.clientY-r.top)+'px')});
}
/* galleries: drag-to-scroll with momentum, progress bar, centre-weighted scale */
$$('.rail,.strip').forEach(r=>{
 const bar=r.parentElement.querySelector('.rp i');let down=false,sx=0,sl=0,lx=0,moved=0,v=0,raf=0,pend=false;
 const upd=()=>{const max=r.scrollWidth-r.clientWidth;
  if(bar){const w=r.clientWidth/r.scrollWidth;bar.style.width=(w*100)+'%';bar.style.left=(max>0?r.scrollLeft/max*(1-w)*100:0)+'%'}
  const c=r.getBoundingClientRect(),mid=c.left+c.width/2;
  $$('.item',r).forEach(it=>{const b=it.getBoundingClientRect(),d=Math.min(1,Math.abs(b.left+b.width/2-mid)/(c.width*.7));it.style.scale=(1-d*.09).toFixed(3)})};
 r.addEventListener('scroll',()=>{if(!pend){pend=true;requestAnimationFrame(()=>{pend=false;upd()})}},{passive:true});addEventListener('resize',upd);upd();
 if(!fine)return;
 r.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;down=true;moved=0;sx=lx=e.clientX;sl=r.scrollLeft;v=0;cancelAnimationFrame(raf);r.classList.add('drag')});
 addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;moved=Math.max(moved,Math.abs(dx));v=e.clientX-lx;lx=e.clientX;r.scrollLeft=sl-dx});
 addEventListener('pointerup',()=>{if(!down)return;down=false;const glide=()=>{if(Math.abs(v)<.4){r.classList.remove('drag');return}r.scrollLeft-=v;v*=.93;raf=requestAnimationFrame(glide)};glide()});
 r.addEventListener('click',e=>{if(moved>6){e.stopPropagation();e.preventDefault()}moved=0},true);
});
onScroll();
})();