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
 const summary=menu.querySelector('summary');
 const form=menu.closest('form');
 function refresh(){
  const choice=menu.querySelector('input:checked').closest('label');
  const parts=choice.querySelectorAll('.choice-visual,.choice-name,.choice-spec');
  summary.replaceChildren(...Array.from(parts,item=>item.cloneNode(true)));
  summary.setAttribute('aria-label','Sản phẩm hoặc combo, '+choice.querySelector('.choice-name').textContent);
  summary.querySelectorAll('img').forEach(img=>img.loading='eager');
 }
 refresh();
 menu.addEventListener('change',refresh);
 menu.addEventListener('click',e=>{
  if(e.target.matches('input')){
   refresh();
   menu.open=false;
   summary.focus({preventScroll:true});
  }
 });
 menu.addEventListener('keydown',e=>{
  if(e.key==='Escape'||(e.key==='Enter'&&e.target.matches('input'))){
   e.preventDefault();menu.open=false;summary.focus();
  }
 });
 const showCombos=()=>{
  menu.open=true;
  requestAnimationFrame(()=>{
   const list=menu.querySelector('.purchase-choices');
   list.scrollTop=list.scrollHeight;
  });
 };
 document.addEventListener('click',e=>{
  if(e.target.closest('a[href="#combo"]'))showCombos();
  else if(!menu.contains(e.target))menu.open=false;
 });
 if(location.hash==='#combo')showCombos();
 menu.addEventListener('toggle',()=>{if(!menu.open)menu.querySelector('.purchase-choices').scrollTop=0});
 document.querySelectorAll('[data-select]').forEach(link=>link.addEventListener('click',refresh));
 form.addEventListener('reset',()=>requestAnimationFrame(refresh));
 const floating=document.querySelector('.floating-contact');
 if(floating&&'IntersectionObserver' in window)new IntersectionObserver(([e])=>{
  floating.hidden=e.isIntersecting;
 }).observe(form);
})();
