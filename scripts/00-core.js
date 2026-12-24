/* Freshfold Laundry — Shared DOM helpers */
window.FF = window.FF || {};
(() => {
const root=document.documentElement;
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const each=(s,fn)=>$$(s).forEach(el=>{try{fn(el)}catch(e){console.error(e)}});
const pad2=n=>String(n).padStart(2,'0');

/* the shirt looks at the pointer */
const gaze=(tooth,x,y)=>{const r=tooth.getBoundingClientRect(),dx=x-(r.left+r.width/2),dy=y-(r.top+r.height*.42),k=Math.min(1,Math.hypot(dx,dy)/260),a=Math.atan2(dy,dx);
  $('.fx-pupil',tooth).setAttribute('transform','translate('+(Math.cos(a)*3.2*k).toFixed(2)+' '+(Math.sin(a)*3.2*k).toFixed(2)+')')};


  Object.assign(window.FF, {root, $, $$, each, pad2, gaze});
})();
