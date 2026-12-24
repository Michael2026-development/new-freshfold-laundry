/* Freshfold Laundry — Section choreography */
(() => {
  if (!window.FF.motion) return;
  const {$, $$, each, pad2, roll, panel, flag, onEnter, burst, mid, whileSeen, ribbon} = window.FF;
/* first visit: images wipe in as each step arrives */
each('[data-visit]',sec=>{const media=$$('.visit__img',sec),steps=$$('.vstep',sec),now=$('.visit__now',sec),ruler=$('.ruler',sec),thumb=$('.ruler__thumb',sec);
  if(ruler)ScrollTrigger.create({trigger:$('.visit__steps',sec),start:'top 62%',end:'bottom 62%',onUpdate:s=>{ruler.style.setProperty('--p',s.progress.toFixed(4));thumb.textContent=Math.round(s.progress*100)+'%'}});
  media.forEach((m,i)=>{if(!i||!steps[i])return;
    gsap.fromTo(m,{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:{trigger:steps[i],start:'top 92%',end:'top 48%',scrub:true}});
    gsap.fromTo($('img',m),{scale:1.25},{scale:1,ease:'none',scrollTrigger:{trigger:steps[i],start:'top 92%',end:'top 30%',scrub:true}})});
  /* one pass over all steps on every scroll, so fast or reversed scrolling never leaves a step unlit */
  let on=-1;const pick=()=>{const y=innerHeight*.62;let i=steps.findIndex(x=>x.getBoundingClientRect().bottom>y);if(i<0)i=steps.length-1;
    if(i===on)return;on=i;steps.forEach((x,j)=>x.classList.toggle('is-on',j===i));roll(now,pad2(i+1))};
  ScrollTrigger.create({trigger:$('.visit__steps',sec),start:'top bottom',end:'bottom top',onUpdate:pick,onRefresh:pick});pick();
});

/* results */
$$('[data-count]').forEach(el=>{const raw=el.dataset.count,end=parseFloat(raw),dec=(raw.split('.')[1]||'').length,o={v:0};
  const fmt=v=>v.toLocaleString('en',{minimumFractionDigits:dec,maximumFractionDigits:dec});el.textContent=fmt(0);
  onEnter(el,()=>gsap.to(o,{v:end,duration:1.8,ease:'power3.out',onUpdate:()=>el.textContent=fmt(o.v)}))});
$$('[data-ring]').forEach(box=>{const fg=$('.ring__m',box),v=parseFloat(fg.style.getPropertyValue('--v'))||0;gsap.set(fg,{strokeDashoffset:100});
  onEnter(box,()=>gsap.to(fg,{strokeDashoffset:100-v,duration:1.8,ease:'power3.inOut'}))});
$$('[data-spark]').forEach(sp=>{const bars=[...sp.children];gsap.set(bars,{scaleY:0});onEnter(sp,()=>gsap.to(bars,{scaleY:1,duration:1,ease:'power3.out',stagger:.05}),'top 90%')});

$$('.bento .stars,.score .stars').forEach(st=>{gsap.set(st.children,{scale:0,rotate:-70});onEnter(st,()=>gsap.to(st.children,{scale:1,rotate:0,duration:.9,delay:.35,ease:'back.out(2.4)',stagger:.09}),'top 90%')});

/* service tags swing on their cords */
const swing=[[-7,-1.5],[5,1.2],[-4,-.8],[6,1.6]];
$$('.badge').forEach((b,i)=>{const [a,z]=swing[i%4];gsap.fromTo(b,{rotate:a,y:70},{rotate:z,y:0,ease:'none',scrollTrigger:{trigger:b.parentElement,start:'top 95%',end:'top 35%',scrub:1.1}})});

/* each badge is also a small pendulum: scrolling and a passing cursor push it, a spring brings it back */
$$('.badge').forEach((b,i)=>{const body=$('.badge__body',b),reach=[1,.8,1.1,.9][i%4];let a=0,w=0,shown=0;
  b.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')w-=gsap.utils.clamp(-14,14,e.movementX)*.016},{passive:true});
  whileSeen(b,(v,dv,k,t)=>{w+=(-a*.011+gsap.utils.clamp(-6,6,dv)*.008*reach+Math.sin(t*1.1+i*1.7)*.0035)*k;w*=Math.pow(.965,k);a+=w*k;if(Math.abs(a)>7){a=Math.sign(a)*7;w*=-.25}if(Math.abs(a-shown)>.015){shown=a;body.style.setProperty('--a',a.toFixed(2))}})});

/* the ribbon they hang from: a soap-cord box glides along and lays it across the top of every strap */
each('[data-rope]',box=>{const svg=$('svg',box),badges=$$('.badge'),o={p:0};
  svg.innerHTML=ribbon(.56)+'<g class="rope__box"><g transform="translate(-10 -42)"><rect x="0" y="0" width="112" height="84" rx="22" style="fill:var(--paper)"/><path d="M0 26H112V62A22 22 0 0 1 90 84H22A22 22 0 0 1 0 62Z" style="fill:var(--teal)"/><rect x="0" y="26" width="112" height="5" style="fill:var(--coral)"/><path d="M14 72H98M20 78H92" style="stroke:var(--ink)" stroke-width="1.4" opacity=".25"/><path d="M12 14C30 9 60 8 84 9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/><circle cx="88" cy="13" r="4" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.6"/><circle cx="96" cy="17" r="2.6" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.6"/><rect class="paste__o" x="0" y="0" width="112" height="84" rx="22"/><path class="paste__o" d="M76-9h22l-5 9H81Z" style="fill:var(--hi)"/><rect class="paste__o" x="-9" y="32" width="13" height="20" rx="4" style="fill:var(--hi)"/><use href="#i-shirt" x="20" y="42" width="15" height="18" style="color:var(--hi)"/><text class="paste__label" x="41" y="57">soft</text></g></g>';
  const ls=$$('.paste__l',svg),spool=$('.rope__box',svg);let was='',slack=0;
  gsap.to(o,{p:1,ease:'none',scrollTrigger:{trigger:box,start:'top 104%',end:'top 42%',scrub:1.2}});
  whileSeen($('.badges'),(v,dv,k)=>{if(!box.offsetWidth)return;const W=box.offsetWidth;slack+=(Math.min(14,Math.abs(v)*.25)-slack)*Math.min(1,.05*k);
    /* knots sit on the strap tops, soft dips in between; flat tangents at each keep the wave round */
    const knots=badges.map(b=>[b.offsetLeft+b.offsetWidth/2,4+gsap.getProperty(b,'y')]),q=[[-60-box.getBoundingClientRect().left,18]];
    knots.forEach((n,i)=>{q.push(n);const next=knots[i+1];if(next)q.push([(n[0]+next[0])/2,(n[1]+next[1])/2+24+slack])});q.push([W+40,16]);
    const d='M'+q[0].join(' ')+q.slice(1).map((n,i)=>{const h=(n[0]-q[i][0])*.45;return 'C'+[q[i][0]+h,q[i][1],n[0]-h,n[1],n[0],n[1]].map(z=>z.toFixed(1)).join(' ')}).join(''),key=d+o.p;
    if(key===was)return;was=key;ls.forEach(l=>{l.setAttribute('d',d);l.style.strokeDashoffset=1-o.p});
    const L=ls[0].getTotalLength(),e=ls[0].getPointAtLength(L*o.p),f=ls[0].getPointAtLength(Math.max(0,L*o.p-8)),tilt=Math.atan2(e.y-f.y,e.x-f.x)*180/Math.PI;
    spool.setAttribute('transform',`translate(${e.x.toFixed(1)} ${e.y.toFixed(1)}) rotate(${(tilt*.6).toFixed(1)})`)})});

/* reviews: vertical marquee columns */
each('[data-vmarquee]',col=>{const list=col.firstElementChild;[...list.children].forEach(li=>{const c=li.cloneNode(true);c.setAttribute('aria-hidden','true');list.appendChild(c)});
  const down=col.dataset.vmarquee==='down';const tw=gsap.fromTo(list,{yPercent:down?-50:0},{yPercent:down?0:-50,ease:'none',repeat:-1,duration:parseFloat(col.dataset.speed)||40});
  let over=false,seen=false;const sync=()=>seen&&!over?tw.resume():tw.pause();
  col.addEventListener('mouseenter',()=>{over=true;sync()});col.addEventListener('mouseleave',()=>{over=false;sync()});
  ScrollTrigger.create({trigger:col,start:'top bottom',end:'bottom top',onToggle:s=>{seen=s.isActive;sync()}});
  whileSeen(col,v=>tw.timeScale(1+Math.min(5,Math.abs(v)*.12)))});

/* pricing: receipts print out of the slot */
/* receipts pop like toast: the slot dips, the paper shoots out, stretches and settles */
each('[data-receipts]',list=>{const cards=$$('.receipt',list);gsap.set(cards,{yPercent:-101});
  const settle={scaleY:1,duration:.8,ease:'elastic.out(1,.42)',transformOrigin:'50% 0%'};
  onEnter(list,()=>{const tl=gsap.timeline();cards.forEach((c,i)=>{const at=i*.11;
    tl.fromTo(c.closest('.printer'),{y:0},{keyframes:{y:[0,9,0]},duration:.34,ease:'power2.out'},at)
      .to(c,{yPercent:0,duration:.3,ease:'power2.out'},at+.06).fromTo(c,{scaleY:1.08},{...settle,immediateRender:false},at+.3)
      .fromTo($('.emo',c),{scale:0,rotate:-80},{scale:1,rotate:0,duration:.7,ease:'back.out(2.6)'},at+.4)});return tl},'top 75%');
  $$('[data-period]',list.closest('section')).forEach(b=>b.addEventListener('click',()=>gsap.fromTo(cards,{scaleY:1.035},{...settle,stagger:.05})))});

$$('[data-emos]').forEach(q=>onEnter(q,()=>gsap.fromTo(q.children,{scale:0,rotate:-80},{scale:1,rotate:0,duration:.8,delay:.4,ease:'back.out(2.4)',stagger:.1}),'top 90%'));

/* emergency list ticks itself off */
$$('.sos__list').forEach(l=>flag(l,'top 82%',l,'is-in'));

/* booking: choices press in, and the button wakes up once day and time are set */
each('[data-book]',w=>{const go=$('.book__go',w);let ready=false;
  w.addEventListener('click',e=>{const b=e.target.closest('.book__day,.book__time');if(!b)return;gsap.fromTo(b,{scale:.88},{scale:1,duration:.9,ease:'elastic.out(1.1,.5)'});
    if(!ready&&go.getAttribute('aria-disabled')==='false'){ready=true;gsap.fromTo(go,{scale:.94},{scale:1,duration:1,ease:'elastic.out(1.1,.45)'});burst(...mid(go),12,120)}})});
$$('.visitcard>img').forEach(im=>gsap.fromTo(im,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:im.parentElement,start:'top bottom',end:'bottom top',scrub:true}}));

/* footer: panel opens, content catches up, the ring spins with the scroll */
each('.foot',foot=>{panel(foot,'top 35%');const mascot=$('.foot__tooth',foot);
  gsap.fromTo(mascot,{xPercent:135,rotate:110},{xPercent:0,rotate:0,ease:'none',scrollTrigger:{trigger:foot,start:'top 70%',end:'bottom bottom',scrub:1.2}});
  flag(foot,'bottom bottom+=140',mascot,'is-grin');mascot.addEventListener('click',()=>burst(...mid(mascot),14,170));gsap.fromTo($('.wrap',foot),{y:-110},{y:0,ease:'none',scrollTrigger:{trigger:foot,start:'top bottom',end:'bottom bottom',scrub:true}});
  const spin=$('.spin__ring',foot).getAnimations()[0];let rate=1;if(spin)whileSeen($('.spin',foot),v=>{const r=1+Math.min(9,Math.abs(v)*.35);if(Math.abs(r-rate)>.04){rate=r;spin.playbackRate=r}})});

})();
