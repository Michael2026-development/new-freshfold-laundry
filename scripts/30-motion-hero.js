/* Freshfold Laundry — Hero, marquee, statement and pinned services track */
(() => {
  if (!window.FF.motion) return;
  const {root, $, $$, each, pad2, hasSplit, fontsReady, burst, mid, whileSeen, roll, panel} = window.FF;
/* hero: arch window grows into the full frame, chips drift away */
each('[data-hero]',hero=>{
  const stage=$('.hero__stage',hero),arch=$('.arch',hero),slot=$('.arch-slot',hero),img=$('img',arch),chips=$$('[data-chip]',hero);
  new IntersectionObserver(([en])=>hero.classList.toggle('is-still',!en.isIntersecting)).observe(hero);
  const startClip=()=>{const s=stage.getBoundingClientRect(),f=slot.getBoundingClientRect(),r=(f.width/2).toFixed(1);
    return `inset(${(f.top-s.top).toFixed(1)}px ${(s.right-f.right).toFixed(1)}px ${(s.bottom-f.bottom).toFixed(1)}px ${(f.left-s.left).toFixed(1)}px round ${r}px ${r}px 26px 26px)`};
  const frame=()=>{const f=parseFloat(getComputedStyle(root).getPropertyValue('--frame'))||10,top=parseFloat(getComputedStyle(stage).paddingTop)*.62;
    return `inset(${top.toFixed(1)}px ${f}px ${f}px ${f}px round 30px 30px 30px 30px)`};
  const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:hero,start:'top top',end:'bottom bottom',scrub:.6,invalidateOnRefresh:true}});
  tl.fromTo(arch,{clipPath:startClip},{clipPath:frame,duration:.6,ease:'power2.inOut'},0)
    .fromTo(img,{scale:1.3},{scale:1,duration:.7,ease:'power1.out'},0)
    .to($('.hero__top',hero),{yPercent:-28,opacity:0,duration:.3},0)
    .to($('.hero__fx',hero),{yPercent:-18,opacity:0,duration:.3},0)
    .fromTo($('.arch__veil',hero),{opacity:0},{opacity:1,duration:.3},.3);
  chips.forEach(c=>{const d=parseFloat(c.dataset.chip)||0;tl.to(c,{x:()=>d*innerWidth*.42,y:()=>-innerHeight*.42,rotate:d*14,opacity:0,duration:.42,ease:'power1.in'},0)});
  $$('.arch__text > *',hero).forEach((el,i)=>tl.fromTo(el,{y:60,opacity:0},{y:0,opacity:1,duration:.2,ease:'power2.out'},.55+i*.07));
  tl.to({},{duration:.2});
  /* the window rises into place; the scroll timeline only owns its clip, so the two never fight */
  gsap.from(arch,{y:()=>innerHeight*.55,duration:1.5,ease:'power4.out',delay:.15});
  $$('.fx-o').forEach(p=>p.setAttribute('pathLength',1));
  $('.fx-tooth',hero).addEventListener('click',e=>burst(...mid(e.currentTarget),12,120));
  gsap.from($('.hero__sub',hero),{y:30,opacity:0,duration:1.1,ease:'power3.out',delay:.45});
  const title=$('.hero__title',hero);
  if(hasSplit)fontsReady.then(()=>{const st=SplitText.create(title,{type:'lines',mask:'lines',linesClass:'ln'});gsap.set(title,{opacity:1});gsap.from(st.lines,{yPercent:132,rotate:4,transformOrigin:'0 100%',duration:1.3,ease:'power4.out',stagger:.1})});
});

/* trust marquee */
each('[data-marquee]',row=>{const tr=row.firstElementChild;[...tr.children].forEach(li=>{const c=li.cloneNode(true);c.setAttribute('aria-hidden','true');tr.appendChild(c)});
  const tw=gsap.to(tr,{xPercent:-50,ease:'none',repeat:-1,duration:Math.max(26,tr.scrollWidth/2/45)});
  tw.totalTime(tw.duration()*500);let dir=1,now=1; /* start deep in the loop so it can also run backwards */
  ScrollTrigger.create({trigger:row,start:'top bottom',end:'bottom top',onToggle:s=>s.isActive?tw.resume():tw.pause()});
  whileSeen(row,(v,dv,k)=>{if(Math.abs(v)>1)dir=v<0?-1:1;now+=(dir*(1+Math.min(5,Math.abs(v)*.12))-now)*.06*k;tw.timeScale(now)})});

/* statement: photo pills open as the ink reaches them, then the tube squeezes its line */
$$('.pill-img').forEach(p=>{const st={trigger:p,start:'top 82%',end:'top 52%',scrub:true};
  gsap.fromTo(p,{clipPath:'inset(0% 50% 0% 50% round 99px)'},{clipPath:'inset(0% 0% 0% 0% round 99px)',ease:'power2.out',scrollTrigger:st});gsap.fromTo($('img',p),{scale:1.7},{scale:1,ease:'none',scrollTrigger:{...st}})});
each('[data-paste]',box=>{const ls=$$('.paste__l',box),tube=$('.paste__tube',box),body=$('.paste__body',box),path=ls[0],len=path.getTotalLength(),o={p:0};
  const draw=()=>{const a=path.getPointAtLength(len*o.p),b=path.getPointAtLength(Math.max(0,len*o.p-6)),tilt=Math.atan2(a.y-b.y,a.x-b.x)*180/Math.PI;
    ls.forEach(l=>l.style.strokeDashoffset=1-o.p);tube.setAttribute('transform',`translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${(tilt*.45).toFixed(1)})`)};
  draw();gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:box,start:'top 92%',end:'bottom 45%',scrub:1.2}}).to(o,{p:1,duration:1,onUpdate:draw},0).fromTo(body,{scaleY:1.06},{scaleY:.74,duration:1,transformOrigin:'0% 50%'},0)});

/* treatments: pinned horizontal track */
each('[data-htrack]',track=>{
  const sec=track.closest('section'),pin=$('.treat__pin',sec),bar=$('.treat__bar i',sec),now=$('.treat__now',sec),cards=$$('.tcard',track),count=$$('.tcard:not(.tcard--cta)',track).length;
  gsap.matchMedia().add('(min-width: 900px)',()=>{
    /* one measured distance shared by the pin length, the x tween and the counter; clamping x keeps the last card in view */
    let distance=0,idle=0;
    const measure=()=>{distance=Math.max(0,track.scrollWidth-innerWidth)};
    measure();ScrollTrigger.addEventListener('refreshInit',measure);
    const tw=gsap.to(track,{x:()=>-distance,ease:'none',modifiers:{x:v=>gsap.utils.clamp(-distance,0,parseFloat(v))+'px'},
      scrollTrigger:{trigger:pin,start:'top top',end:()=>'+='+distance,pin:true,scrub:.6,invalidateOnRefresh:true,anticipatePin:1,
      onUpdate:s=>{track.classList.add('is-moving');clearTimeout(idle);idle=setTimeout(()=>track.classList.remove('is-moving'),160);
        bar.style.transform='scaleX('+s.progress.toFixed(3)+')';roll(now,pad2(Math.min(count,1+Math.floor(s.progress*count+1e-4))))}}});
    cards.forEach(c=>{const im=$('.tcard__media img',c);if(im)gsap.fromTo(im,{'--px':'-7%'},{'--px':'7%',ease:'none',scrollTrigger:{trigger:c,containerAnimation:tw,start:'left right',end:'right left',scrub:true}})});
    cards.forEach((c,i)=>gsap.fromTo(c,{rotate:i%2?5:-5,yPercent:8},{rotate:0,yPercent:0,ease:'none',scrollTrigger:{trigger:c,containerAnimation:tw,start:'left right',end:'center 62%',scrub:true}}));
    return ()=>ScrollTrigger.removeEventListener('refreshInit',measure);
  });
});

panel($('.treat'),'top top');

})();
