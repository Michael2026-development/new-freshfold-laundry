/* Freshfold Laundry — Interactions that work with or without motion */
window.FF = window.FF || {};
(() => {
  const {root, $, $$, each, gaze} = window.FF;
/* ---- behaviour that works without motion ---- */
each('[data-mascot]',box=>{box.innerHTML=$('.fx-tooth__in').outerHTML.replace(/fx-(tooth-shape|half)/g,'ft-$1');
  box.addEventListener('click',()=>{box.classList.remove('is-pop');void box.offsetWidth;box.classList.add('is-pop')});
  if(!root.classList.contains('motion')||!matchMedia('(hover:hover)').matches)return;
  let seen=false;new IntersectionObserver(([en])=>seen=en.isIntersecting).observe(box);addEventListener('pointermove',e=>seen&&gaze(box,e.clientX,e.clientY),{passive:true})});
each('[data-fx]',fx=>{
  const tooth=$('.fx-tooth',fx);
  tooth.addEventListener('click',()=>{tooth.classList.remove('is-pop');void tooth.offsetWidth;tooth.classList.add('is-pop')});
  if(!root.classList.contains('motion')||!matchMedia('(hover:hover)').matches)return;
  const items=$$('[data-depth]',fx.parentElement);let tx=0,ty=0,cx=0,cy=0,raf=0;
  const loop=()=>{cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;
    items.forEach(el=>{const d=parseFloat(el.dataset.depth);el.style.translate=(cx*d).toFixed(2)+'px '+(cy*d).toFixed(2)+'px'});
    gaze(tooth,tx+innerWidth/2,ty+innerHeight/2);
    raf=Math.abs(tx-cx)+Math.abs(ty-cy)>.2?requestAnimationFrame(loop):0};
  addEventListener('pointermove',e=>{tx=e.clientX-innerWidth/2;ty=e.clientY-innerHeight/2;if(!raf)raf=requestAnimationFrame(loop)},{passive:true});
});
each('[data-theme-pick]',box=>{
  const btn=$('[data-theme-btn]',box),pop=$('.theme-pop',box),order=['linen','dark','ocean','blossom','sand'],names={linen:'Linen',dark:'Dark',ocean:'Ocean',blossom:'Blossom',sand:'Sand'};
  let cur=order.includes(root.dataset.theme)?root.dataset.theme:'linen';
  const opts=order.map(t=>{const o=document.createElement('button');o.type='button';o.className='theme-opt';o.setAttribute('role','menuitemradio');o.dataset.set=t;
    const ic=document.createElement('span');ic.className='theme-opt__ic';ic.append($('.ti-'+t,btn).cloneNode(true));
    o.append(ic,names[t]);o.insertAdjacentHTML('beforeend','<svg class="theme-opt__ok" aria-hidden="true"><use href="#i-check"/></svg>');pop.append(o);return o});
  const sync=()=>{opts.forEach(o=>o.setAttribute('aria-checked',o.dataset.set===cur));btn.setAttribute('aria-label','Theme: '+names[cur]+'. Choose theme')};
  const open=v=>{box.classList.toggle('is-open',v);btn.setAttribute('aria-expanded',v)};
  btn.addEventListener('click',e=>{e.stopPropagation();const v=!box.classList.contains('is-open');open(v);if(v)(opts.find(o=>o.dataset.set===cur)||opts[0]).focus({preventScroll:true})});
  opts.forEach(o=>o.addEventListener('click',()=>{cur=o.dataset.set;try{localStorage.setItem('ff-theme',cur)}catch(e){}sync();open(false);btn.focus({preventScroll:true});
    const apply=()=>{root.dataset.theme=cur};
    if(!document.startViewTransition||document.hidden)return apply();
    const vt=document.startViewTransition(apply);if(!root.classList.contains('motion'))return;
    const r=btn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    vt.ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:850,easing:'cubic-bezier(.65,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})}));
  document.addEventListener('click',e=>{if(!box.contains(e.target))open(false)});
  box.addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);btn.focus()}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){const i=opts.indexOf(document.activeElement);if(i<0)return;e.preventDefault();opts[(i+(e.key==='ArrowDown'?1:4))%5].focus()}});
  sync();
});
each('[data-hdr]',hdr=>{
  const btn=$('.menu-btn',hdr),nav=$('#site-nav');let last=scrollY,ticking=false;
  const setOpen=o=>{btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'Close menu':'Open menu');nav.classList.toggle('is-open',o)};
  btn.addEventListener('click',()=>setOpen(btn.getAttribute('aria-expanded')!=='true'));
  nav.addEventListener('click',e=>{if(e.target.closest('a'))setOpen(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});
  addEventListener('scroll',()=>{if(ticking)return;ticking=true;requestAnimationFrame(()=>{ticking=false;const y=scrollY;
    if(y<120||btn.getAttribute('aria-expanded')==='true')hdr.classList.remove('is-hidden');else if(y>last+2)hdr.classList.add('is-hidden');else if(y<last-2)hdr.classList.remove('is-hidden');last=y})},{passive:true});
});
each('[data-compare]',box=>{const r=$('input',box),shades=$$('.shade__bar li',box.closest('section'));
  const set=v=>{box.style.setProperty('--pos',v+'%');const at=(100-v)/100*(shades.length-1);shades.forEach((li,i)=>li.style.setProperty('--lift',Math.exp(-((i-at)**2)/1.3).toFixed(3)))};r.addEventListener('input',()=>set(r.value));set(r.value)});
each('[data-strips]',list=>{
  const items=$$('.strip',list);
  const open=i=>items.forEach((s,j)=>{s.classList.toggle('is-open',i===j);$('.strip__btn',s).setAttribute('aria-expanded',i===j)});
  items.forEach((s,i)=>{$('.strip__btn',s).addEventListener('click',()=>open(i));s.addEventListener('mouseenter',()=>{if(matchMedia('(hover:hover)').matches)open(i)})});
  open(0);
});
each('[data-acc]',acc=>acc.addEventListener('click',e=>{
  const btn=e.target.closest('.qa__btn');if(!btn)return;const item=btn.closest('.qa'),open=!item.classList.contains('is-open');
  $$('.qa',acc).forEach(q=>{q.classList.toggle('is-open',q===item&&open);$('.qa__btn',q).setAttribute('aria-expanded',q===item&&open)});
  if(window.ScrollTrigger)setTimeout(()=>ScrollTrigger.refresh(),650);
}));
each('[data-toggle]',g=>{const sc=g.closest('section'),bs=$$('[data-period]',g);
  const thumb=()=>{const b=$('[aria-pressed="true"]',g);g.style.setProperty('--x',b.offsetLeft+'px');g.style.setProperty('--w',b.offsetWidth+'px');g.classList.add('has-thumb')};new ResizeObserver(thumb).observe(g);
  bs.forEach(b=>b.addEventListener('click',()=>{
  if(b.getAttribute('aria-pressed')==='true')return;const p=b.dataset.period;bs.forEach(x=>x.setAttribute('aria-pressed',x===b));thumb();
  const els=$$('[data-'+p+']',sc);els.forEach(el=>el.textContent=el.dataset[p]);
  if(window.gsap&&root.classList.contains('motion'))gsap.fromTo(els,{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:.6,ease:'power3.out',stagger:.03});
}))});
each('[data-book]',w=>{
  const days=$('.book__days',w),times=$$('.book__time',w),sum=$('.book__sum',w),go=$('.book__go',w);
  const long=new Intl.DateTimeFormat('en',{weekday:'long',day:'numeric',month:'long'});
  const today=new Date();let day=null,time=null;
  for(let i=1,n=0;n<6;i++){const d=new Date(today);d.setDate(today.getDate()+i);if(d.getDay()===0)continue;n++;
    const b=document.createElement('button');b.type='button';b.className='book__day';b.setAttribute('aria-pressed','false');b.dataset.label=long.format(d);
    b.innerHTML='<span>'+d.toLocaleDateString('en',{weekday:'short'})+'</span><strong>'+d.getDate()+'</strong>';b.setAttribute('aria-label',b.dataset.label);days.appendChild(b)}
  const pick=(list,btn)=>list.forEach(b=>b.setAttribute('aria-pressed',b===btn));
  const update=()=>{const ok=!!(day&&time);sum.textContent=ok?day+' at '+time:'Pick a day and a time';go.setAttribute('aria-disabled',!ok);
    go.href=ok?'mailto:hello@freshfold.laundry?subject='+encodeURIComponent('Pickup request: '+day+' at '+time):'#book'};
  days.addEventListener('click',e=>{const b=e.target.closest('.book__day');if(!b)return;pick($$('.book__day',days),b);day=b.dataset.label;update()});
  times.forEach(b=>b.addEventListener('click',()=>{pick(times,b);time=b.textContent.trim();update()}));
  go.addEventListener('click',e=>{if(go.getAttribute('aria-disabled')==='true')e.preventDefault()});
  update();
});


})();
