(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('[data-gallery]').forEach(gallery=>{
  const track=gallery.querySelector('.gallery-track'),slides=[...track.children],dots=[...gallery.querySelectorAll('[data-gallery-index]')];
  const prev=gallery.querySelector('[data-gallery-prev]'),next=gallery.querySelector('[data-gallery-next]');let active=0,pending=false;
  const sync=()=>{active=Math.max(0,Math.min(slides.length-1,Math.round(track.scrollLeft/(track.clientWidth||1))));dots.forEach((button,i)=>button.setAttribute('aria-current',String(i===active)))};
  const go=index=>track.scrollTo({left:((index+slides.length)%slides.length)*track.clientWidth,behavior:reduced?'auto':'smooth'});
  const toggle=gallery.querySelector('[data-play]');
  let paused=reduced, visible=false, hovering=false, timer;
  function schedule(){
   clearTimeout(timer);
   toggle.textContent=paused?'▶':'Ⅱ';
   toggle.setAttribute('aria-label',paused?'Tự động chuyển ảnh':'Tạm dừng chuyển ảnh');
   if(!paused&&visible&&!document.hidden&&!hovering)
    timer=setTimeout(()=>{go(active+1);schedule()},6000);
  }
  toggle.addEventListener('click',()=>{paused=!paused;schedule()});
  gallery.addEventListener('pointerenter',e=>{hovering=e.pointerType==='mouse';schedule()});
  gallery.addEventListener('pointerleave',()=>{hovering=false;schedule()});
  for(const type of ['pointerdown','focusin','keydown','click'])gallery.addEventListener(type,e=>{
   if(!toggle.contains(e.target)){paused=true;schedule()}
  });
  document.addEventListener('visibilitychange',schedule);
  if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.35;schedule()
  },{threshold:[0,.35]}).observe(track);
  else visible=true;
  schedule();
  prev?.addEventListener('click',()=>go(active-1));next?.addEventListener('click',()=>go(active+1));dots.forEach((button,i)=>button.addEventListener('click',()=>go(i)));
  track.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{sync();pending=false})}},{passive:true});
  track.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();go(active+(event.key==='ArrowRight'?1:-1))}});
  if('ResizeObserver'in window)new ResizeObserver(()=>{track.scrollTo({left:active*track.clientWidth,behavior:'instant'});sync()}).observe(track);sync();
 });
 const selected=new URLSearchParams(location.search).get('product'),radio=[...document.querySelectorAll('[name=productChoice]')].find(el=>el.value===selected);
 if(radio){radio.checked=true;radio.dispatchEvent(new Event('change',{bubbles:true}))}
})();
