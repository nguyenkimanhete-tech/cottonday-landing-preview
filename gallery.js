(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('[data-gallery]').forEach(gallery=>{
  const track=gallery.querySelector('.gallery-track'),slides=[...track.children],dots=[...gallery.querySelectorAll('[data-gallery-index]')];
  const prev=gallery.querySelector('[data-gallery-prev]'),next=gallery.querySelector('[data-gallery-next]');let active=0,pending=false;
  const sync=()=>{active=Math.max(0,Math.min(slides.length-1,Math.round(track.scrollLeft/track.clientWidth)));dots.forEach((button,i)=>button.setAttribute('aria-current',String(i===active)));if(prev)prev.disabled=active===0;if(next)next.disabled=active===slides.length-1};
  const go=index=>track.scrollTo({left:Math.max(0,Math.min(slides.length-1,index))*track.clientWidth,behavior:reduced?'auto':'smooth'});
  prev?.addEventListener('click',()=>go(active-1));next?.addEventListener('click',()=>go(active+1));dots.forEach((button,i)=>button.addEventListener('click',()=>go(i)));
  track.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{sync();pending=false})}},{passive:true});
  track.addEventListener('keydown',event=>{if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();go(active+(event.key==='ArrowRight'?1:-1))}});
  if('ResizeObserver'in window)new ResizeObserver(()=>{track.scrollTo({left:active*track.clientWidth,behavior:'instant'});sync()}).observe(track);sync();
 });
 const selected=new URLSearchParams(location.search).get('product'),radio=[...document.querySelectorAll('[name=productChoice]')].find(el=>el.value===selected);
 if(radio){radio.checked=true;radio.dispatchEvent(new Event('change',{bubbles:true}))}
})();
