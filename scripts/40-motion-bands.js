/* Freshfold Laundry — Illustrated bands, reveals and stain demo */
(() => {
  if (!window.FF.motion) return;
  const {$, $$, each, hasSplit, fontsReady, onEnter, burst, band, ribbon, toothy, mood, ramp} = window.FF;
/* generic reveals */
$$('[data-reveal="rise"]').forEach(el=>onEnter(el,()=>{el.classList.add('is-in');return gsap.fromTo(el.children,{clipPath:'inset(100% 0% 0% 0% round 28px)',y:60},{clipPath:'inset(0% 0% 0% 0% round 28px)',y:0,duration:1.5,ease:'expo.out',stagger:{each:.1,from:'center'}})},'top 80%'));
$$('[data-reveal]:not([data-reveal="rise"])').forEach(el=>{const kids=el.dataset.reveal==='stagger'?[...el.children]:[el];
  onEnter(el,()=>gsap.fromTo(kids,{y:44,opacity:0},{y:0,opacity:1,duration:1.4,ease:'expo.out',stagger:.09}),'top 88%')});
$$('[data-open]').forEach(el=>{const img=$('img',el);onEnter(el,()=>{const tl=gsap.timeline().fromTo(el,{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:1.5,ease:'expo.out'},0);
  if(img)tl.fromTo(img,{scale:1.2},{scale:1,duration:1.6,ease:'power3.out'},0);return tl})});
if(hasSplit)fontsReady.then(()=>{
  $$('[data-split]').forEach(el=>SplitText.create(el,{type:'lines',mask:'lines',linesClass:'ln',autoSplit:true,onSplit:s=>{gsap.set(el,{opacity:1});
    return gsap.from(s.lines,{yPercent:132,rotate:3,transformOrigin:'0 100%',duration:1.5,ease:'expo.out',stagger:.11,scrollTrigger:{trigger:el,start:'top 88%',toggleActions:'play none none reverse'}})}}));
  $$('[data-ink]').forEach(el=>{const s=SplitText.create(el,{type:'words'});gsap.fromTo(s.words,{opacity:.14},{opacity:1,ease:'none',stagger:.1,scrollTrigger:{trigger:el,start:'top 80%',end:'bottom 55%',scrub:true}})});
  const big=$('.foot__big');if(big){const s=SplitText.create(big,{type:'lines',mask:'lines',linesClass:'ln'});gsap.from(s.lines,{yPercent:125,ease:'none',stagger:.18,scrollTrigger:{trigger:big,start:'top 95%',end:'bottom 70%',scrub:true}})}
  ScrollTrigger.refresh();
});

/* stain slider demo */
each('[data-compare]',box=>{const r=$('input',box);const say=v=>{r.value=v;r.dispatchEvent(new Event('input'))};let last=86,demo;
  /* every stretch that turns white throws a small sparkle off the line */
  r.addEventListener('input',()=>{const v=+r.value;if(v>last)last=v;else if(last-v>9){last=v;burst(box.clientWidth*v/100,box.clientHeight*(.35+Math.random()*.35),3,46,box)}});
  r.addEventListener('pointerdown',()=>demo&&demo.kill());say(86);
  onEnter(box,()=>{const o={v:86};return demo=gsap.to(o,{v:40,duration:1.9,delay:.6,ease:'power3.inOut',onUpdate:()=>say(o.v)})},'top 70%')});

/* after stain removal: one stained, grumpy shirt walks in from the right, foams itself clean and leaves a line of soap suds behind */
band('[data-walker]',(svg,edge)=>{const from=edge+180,to=280,ground=x=>158+Math.sin(x/165)*17,pts=[];for(let x=from;x>=to;x-=8)pts.push(x+' '+ground(x).toFixed(1));
  const leg='<g class="leg"><path fill="none" style="stroke:var(--ink)" stroke-width="6" stroke-linecap="round"/><path class="paste__o" d="M9 5H-13C-19 5-19-3-12-4L-3-6V-11H9Z" style="fill:var(--coral)"/></g>',arm='<path class="arm" fill="none" style="stroke:var(--ink)" stroke-width="5" stroke-linecap="round"/>';
  svg.innerHTML=ribbon(1,'M'+pts.join('L'))+'<g class="walker">'+leg+arm+arm+toothy()+leg+Array.from({length:7},()=>'<circle class="bubble" r="10"/>').join('')
    +'<g class="glad" style="color:var(--coral)"><use href="#i-spark" x="-26" y="-10" width="26" height="26"/><use href="#i-spark" x="116" y="4" width="18" height="18" style="color:var(--accent-ink)"/></g></g>';
  const ls=$$('.paste__l',svg),walker=$('.walker',svg),face=$('.ty',svg),legs=$$('.leg',svg),arms=$$('.arm',svg),foam=$$('.bubble',svg),glad=$('.glad',svg);let len=0;
  return p=>{len=len||ls[0].getTotalLength();ls.forEach(l=>l.style.strokeDashoffset=1-p);
    const x=ls[0].getPointAtLength(len*p).x-74,step=x/27,k=ramp(p,.2,.72),bob=Math.abs(Math.sin(step))*6;
    walker.setAttribute('transform',`translate(${(x-60).toFixed(1)} ${(ground(x)-127).toFixed(1)})`);
    face.setAttribute('transform',`translate(0 ${(-bob).toFixed(1)}) rotate(${(-3+Math.sin(step)*3.5).toFixed(1)} 60 118)`);
    legs.forEach((g,i)=>{const a=step+i*Math.PI,hip=i?80:40,fx=hip-Math.cos(a)*-15,fy=143-Math.max(0,Math.sin(a))*13;
      g.firstChild.setAttribute('d',`M${hip} ${(106-bob).toFixed(1)}Q${(hip-7).toFixed(1)} ${(126-bob/2).toFixed(1)} ${fx.toFixed(1)} ${(fy-8).toFixed(1)}`);g.lastChild.setAttribute('transform',`translate(${fx.toFixed(1)} ${fy.toFixed(1)}) rotate(${(Math.max(0,Math.sin(a))*16).toFixed(1)})`)});
    arms.forEach((m,i)=>{const w=Math.cos(step+i*Math.PI)*15,sx=i?92:26;m.setAttribute('d',`M${sx} ${(70-bob).toFixed(1)}Q${sx+(i?22:-22)} ${(78-bob).toFixed(1)} ${(sx+(i?20:-20)+w).toFixed(1)} ${(96-bob).toFixed(1)}`)});
    mood(face,k,-7);const foamy=Math.sin(Math.PI*ramp(p,.14,.86));
    foam.forEach((b,j)=>{const life=(p*7+j/7)%1;b.setAttribute('transform',`translate(${(18+(j*47)%92+life*26).toFixed(1)} ${(92-(j*31)%58-life*46).toFixed(1)}) scale(${(Math.sin(Math.PI*life)*foamy*(.6+j%3*.28)).toFixed(3)})`)});
    glad.style.opacity=ramp(p,.74,.92)}});

/* before the stain rescue card: the shirt surfs a wave of soap suds from grumpy to happy while the water calms down */
band('[data-relief]',(svg,edge)=>{const X=1250,pts=[];let ph=.6;
  for(let x=1360-edge;x<=X;x+=8){const t=Math.max(0,x/X);ph+=8*(.0175-.0085*t);pts.push([1440-x,168+Math.sin(ph)*44*(1-t*.72)-t*t*14])}
  svg.innerHTML=ribbon(1,'M'+pts.map(q=>q[0]+' '+q[1].toFixed(1)).join('L'))+'<g class="rider">'
    +toothy('<g transform="rotate(-28 88 88)"><rect x="66" y="80" width="42" height="17" rx="8.5" fill="#f5e6b6" stroke="#132321" stroke-width="2"/><path d="M73 85c6-3 16-4 26-2" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><circle cx="78" cy="90" r="2" fill="#fff" stroke="#132321" stroke-width="1.2"/><circle cx="99" cy="90" r="1.6" fill="#fff" stroke="#132321" stroke-width="1.2"/></g>')
    +'<g class="glad" style="color:var(--coral)"><use href="#i-spark" x="112" y="-14" width="26" height="26"/><use href="#i-spark" x="-22" y="6" width="18" height="18" style="color:var(--accent-ink)"/></g></g>';
  const ls=$$('.paste__l',svg),rider=$('.rider',svg),glad=$('.glad',svg),face=$('.ty',svg);let len=0;
  return p=>{len=len||ls[0].getTotalLength();ls.forEach(l=>l.style.strokeDashoffset=1-p);
    const at=Math.max(0,len*p-74),a=ls[0].getPointAtLength(at),b=ls[0].getPointAtLength(at+10),tilt=Math.atan((b.y-a.y)/(b.x-a.x||1))*180/Math.PI,k=ramp(p,.38,.78);
    rider.setAttribute('transform',`translate(${(a.x-60).toFixed(1)} ${(a.y-138).toFixed(1)}) rotate(${(tilt*.8).toFixed(1)} 60 138)`);mood(face,k,-7);$('.ty-stain',face).style.opacity=0;glad.style.opacity=ramp(p,.72,.92)}});


})();
