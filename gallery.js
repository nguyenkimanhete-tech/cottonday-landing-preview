(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('[data-gallery]').forEach(gallery=>{
  const track=gallery.querySelector('.gallery-track'),slides=[...track.children],dots=[...gallery.querySelectorAll('[data-gallery-index]')];
  const prev=gallery.querySelector('[data-gallery-prev]'),next=gallery.querySelector('[data-gallery-next]');let active=0,pending=false;
  const sync=()=>{active=Math.max(0,Math.min(slides.length-1,Math.round(track.scrollLeft/(track.clientWidth||1))));dots.forEach((button,i)=>button.setAttribute('aria-current',String(i===active)))};
  const go=index=>track.scrollTo({left:((index+slides.length)%slides.length)*track.clientWidth,behavior:reduced?'auto':'smooth'});
  const toggle=gallery.querySelector('[data-play]');
  const intervalMs=1000;
  let paused=false, visible=false, timer, touching=false;
  function schedule(){
   clearTimeout(timer);
   toggle.textContent=paused?'▶':'Ⅱ';
   toggle.setAttribute('aria-label',paused?'Tự động chuyển ảnh':'Tạm dừng chuyển ảnh');
   if(!paused && visible && !document.hidden && !touching)
    timer=setTimeout(()=>{go(active+1);schedule()},intervalMs);
  }
  toggle.addEventListener('click',()=>{paused=!paused;schedule()});
  track.addEventListener('touchstart',()=>{touching=true;schedule()},{passive:true});
  for(const event of ['touchend','touchcancel'])
   track.addEventListener(event,()=>{touching=false;schedule()},{passive:true});
  gallery.addEventListener('click',e=>{if(!toggle.contains(e.target))schedule()});
  track.addEventListener('keydown',schedule);
  document.addEventListener('visibilitychange',schedule);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;schedule();
  }).observe(track);
  else visible=true;
  schedule();
  prev?.addEventListener('click',()=>go(active-1));next?.addEventListener('click',()=>go(active+1));dots.forEach((button,i)=>button.addEventListener('click',()=>go(i)));
  track.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{sync();pending=false})}},{passive:true});
  track.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();go(active+(event.key==='ArrowRight'?1:-1))}});
  if('ResizeObserver'in window)new ResizeObserver(()=>{track.scrollTo({left:active*track.clientWidth,behavior:'auto'});sync()}).observe(track);sync();
 });
 const selected=new URLSearchParams(location.search).get('product'),radio=[...document.querySelectorAll('[name=productChoice]')].find(el=>el.value===selected);
 if(radio){radio.checked=true;radio.dispatchEvent(new Event('change',{bubbles:true}))}
})();

(()=>{
 const menu=document.querySelector('.picker-menu');

 const form=menu.closest('form');
 const buttons=[...menu.querySelectorAll('[data-mode]')];
 const inputs=[...menu.querySelectorAll('input[name=productChoice]')];
 const group=input=>input.value.startsWith('combo-')?'combo':'single';
 const last={};
 function refresh(){
  const selected=inputs.find(input=>input.checked);
  if(!selected)return;
  const active=group(selected);
  last[active]=selected;
  menu.dataset.active=active;
  for(const button of buttons)button.setAttribute('aria-pressed',String(button.dataset.mode===active));
  for(const input of inputs){
   input.disabled=group(input)!==active;
   input.closest('label').hidden=input.disabled;
  }
 }
 function switchMode(mode){
  const next=last[mode]||inputs.find(input=>group(input)===mode);
  next.disabled=false;
  next.checked=true;
  next.dispatchEvent(new Event('change',{bubbles:true}));
 }
 menu.addEventListener('change',refresh);
 buttons.forEach(button=>button.addEventListener('click',()=>switchMode(button.dataset.mode)));
 document.querySelectorAll('a[href="#combo"]').forEach(a=>a.addEventListener('click',()=>switchMode('combo')));
 document.querySelectorAll('[data-select]').forEach(a=>a.addEventListener('click',refresh));
 form.addEventListener('reset',()=>requestAnimationFrame(refresh));
 refresh();
 if(location.hash==='#combo')switchMode('combo');
 const floating=document.querySelector('.floating-contact');
 if(floating&&'IntersectionObserver' in window){
  const visible=new Set();
  const observer=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target);
   floating.hidden=visible.size>0;
  });
  observer.observe(form);
  observer.observe(document.querySelector('footer'));
 }
})();
