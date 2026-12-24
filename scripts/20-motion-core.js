/* Freshfold Laundry — GSAP, ScrollTrigger, SplitText, Lenis and shared motion helpers */
window.FF = window.FF || {};
(() => {
  const {root, $, $$, each} = window.FF;
gsap.registerPlugin(ScrollTrigger);
const hasSplit=!!window.SplitText;if(hasSplit)gsap.registerPlugin(SplitText);else $$('[data-split],.hero__title').forEach(el=>el.style.opacity=1);
let lenis=null;
if(window.Lenis){lenis=new Lenis({lerp:.075});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||!lenis||e.defaultPrevented)return;const id=a.getAttribute('href');if(id.length<2)return;
  const t=id==='#top'?0:document.getElementById(id.slice(1));if(t==null)return;e.preventDefault();
  const far=Math.abs(t===0?scrollY:t.getBoundingClientRect().top);
  lenis.scrollTo(t,{offset:id==='#top'?0:-24,duration:gsap.utils.clamp(1.1,2.4,far/2600),easing:x=>x<.5?8*x**4:1-(-2*x+2)**4/2})});
/* scroll speed, smoothed once per frame; anything that should feel the scroll reads it from here */
let vel=0;const feel=new Set();
gsap.ticker.add((t,dt)=>{const raw=lenis?lenis.velocity:0,was=vel;vel+=(raw-vel)*Math.min(1,dt/110);if(Math.abs(vel)<.01)vel=0;feel.forEach(fn=>fn(vel,vel-was,Math.min(2.5,dt/16.7),t))});
/* run fn every frame, but only while el is on screen */
const whileSeen=(el,fn)=>new IntersectionObserver(([en])=>en.isIntersecting?feel.add(fn):feel.delete(fn)).observe(el);
const roll=(el,txt)=>{const old=el.dataset.v||el.textContent;if(old===txt)return;el.dataset.v=txt;el.classList.add('roll');el.style.setProperty('--dir',+txt>+old?1:-1);el.innerHTML='<span class="roll__o">'+old+'</span><span class="roll__n">'+txt+'</span>'};
const sparkSvg=()=>{const v=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use');u.setAttribute('href','#i-spark');v.append(u);v.setAttribute('class','burst');v.setAttribute('aria-hidden','true');return v};
const burst=(x,y,n=9,reach=90,into=document.body)=>{for(let i=0;i<n;i++){const p=sparkSvg(),a=(i+Math.random()*.7)/n*Math.PI*2,d=reach*(.55+Math.random()*.6);
  if(into===document.body)p.style.color=['var(--coral)','var(--hi)','var(--accent-ink)'][i%3];into.append(p);
  gsap.fromTo(p,{x,y,scale:0,rotate:0},{x:x+Math.cos(a)*d,y:y+Math.sin(a)*d,rotate:120,duration:.95,ease:'power3.out'});
  gsap.to(p,{keyframes:{scale:[0,.5+Math.random()*.6,0]},duration:.95,ease:'none',onComplete:()=>p.remove()})}};
const mid=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
/* rounded panels open out to full width as they arrive; 3.4% stays inside the 4.4vw text margin */
const panel=(el,end)=>{const r=getComputedStyle(el).borderTopLeftRadius;gsap.fromTo(el,{clipPath:'inset(0% 3.4% 0% 3.4% round 90px)'},{clipPath:'inset(0% 0% 0% 0% round '+r+')',ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end,scrub:.8}})};
/* a class that switches on past a point and off again on the way back */
const flag=(trigger,start,el,cls)=>ScrollTrigger.create({trigger,start,onEnter:()=>el.classList.add(cls),onLeaveBack:()=>el.classList.remove(cls)});
const fontsReady=document.fonts?document.fonts.ready:Promise.resolve();
/* fn returns its animation: it plays on the way down and winds back (a little faster) on the way up */
const onEnter=(el,fn,start='top 85%')=>{let a;return ScrollTrigger.create({trigger:el,start,onEnter:()=>{if(a)a.timeScale(1).play();else a=fn(el)},onLeaveBack:()=>a&&a.timeScale(1.25).reverse()})};


/* illustrated bands: each drawing is a pure function of scroll progress, so it runs backwards just as well */
const ramp=(v,a,b)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};
/* make() gets the right edge of the screen in drawing units, so a ribbon always starts off-screen; a new width redraws it */
const band=(sel,make)=>each(sel,box=>{const svg=$('svg',box),o={p:0};let draw,w=0;
  const fit=()=>{const r=svg.getBoundingClientRect(),vw=document.documentElement.clientWidth;if(vw===w)return;w=vw;draw=make(svg,r.width?(vw-r.left)/r.width*1440:1440);draw(o.p)};
  fit();ScrollTrigger.addEventListener('refresh',fit);gsap.to(o,{p:1,ease:'none',onUpdate:()=>draw(o.p),scrollTrigger:{trigger:box,start:'top 96%',end:'bottom 38%',scrub:1.2}})});
const toothD=$('.fx-tooth .fx-paper').getAttribute('d');
/* the soap-suds ribbon from the statement, at any thickness */
const ribbon=(k,d='')=>[[43,'var(--ink)'],[38,'#fff'],[24,'var(--hi)'],[13,'#fff'],[5,'var(--coral)']].map(([w,c])=>`<path class="paste__l" pathLength="1" d="${d}" stroke-width="${(w*k).toFixed(1)}" style="stroke:${c}"/>`).join('');
/* a small cousin of the hero shirt; mood 0 = grumpy and stained, 1 = clean and smiling */
const toothy=extra=>`<g class="ty"><path d="${toothD}" fill="#fff"/><path class="ty-stain" d="${toothD}" fill="#ecd595"/><path class="paste__o" d="${toothD}" style="stroke:var(--outline,var(--ink))"/><path d="M22 34c1-9 7-14 15-15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
  <circle cx="34" cy="66" r="6" fill="#f0907a" opacity=".45"/><circle cx="86" cy="66" r="6" fill="#f0907a" opacity=".45"/><g class="ty-eyes" fill="#132321"><ellipse cx="46" cy="53" rx="4.6" ry="5.8"/><ellipse cx="74" cy="53" rx="4.6" ry="5.8"/></g><path class="ty-mouth" fill="none" stroke="#132321" stroke-width="3" stroke-linecap="round"/>${extra||''}</g>`;
const mood=(g,k,look=0)=>{$('.ty-stain',g).style.opacity=1-k;$('.ty-eyes',g).setAttribute('transform','translate('+look+' '+(53*(1-(.25+.75*k))).toFixed(2)+') scale(1 '+(.25+.75*k).toFixed(3)+')');
  $('.ty-mouth',g).setAttribute('d','M'+(50+look)+' '+(71-k*4).toFixed(1)+'q10 '+(-7+17*k).toFixed(1)+' 20 0')};


  FF.motion = true;
  Object.assign(window.FF, {hasSplit, lenis, fontsReady, whileSeen, roll, sparkSvg, burst, mid,
    panel, flag, onEnter, ramp, band, ribbon, toothy, mood});
})();
