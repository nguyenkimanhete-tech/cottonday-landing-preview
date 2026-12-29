(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('[data-gallery]').forEach(gallery=>{
  const track=gallery.querySelector('.gallery-track'),slides=[...track.children],dots=[...gallery.querySelectorAll('[data-gallery-index]')];
  const prev=gallery.querySelector('[data-gallery-prev]'),next=gallery.querySelector('[data-gallery-next]');let active=0,pending=false;
  const sync=()=>{active=Math.max(0,Math.min(slides.length-1,Math.round(track.scrollLeft/(track.clientWidth||1))));dots.forEach((button,i)=>button.setAttribute('aria-current',String(i===active)))};
  const go=index=>track.scrollTo({left:((index+slides.length)%slides.length)*track.clientWidth,behavior:reduced?'auto':'smooth'});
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
   input.closest('label').toggleAttribute('inert',input.disabled);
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
;(()=>{
 const track=document.querySelector('.buyer-quotes')
 const [prev,pause,next]=document.querySelectorAll('.quote-controls button')
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let paused=motion.matches,hover=false,visible=false,timer
 function schedule(){
   clearTimeout(timer)
   if(visible&&!document.hidden&&!paused&&!hover&&document.activeElement!==track)
      timer=setTimeout(()=>move(1),6000)
 }
 function move(direction){
   const step=track.children[0].getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap)
   const last=Math.round((track.scrollWidth-track.clientWidth)/step)
   const target=Math.round(track.scrollLeft/step)+direction
   const wrap=target<0||target>last
   track.scrollTo({left:(target<0?last:target>last?0:target)*step,behavior:wrap||motion.matches?'instant':'smooth'})
   schedule()
 }
 function update(){
   pause.textContent=paused?'▶':'Ⅱ'
   pause.setAttribute('aria-label',paused?'Tiếp tục chuyển phản hồi':'Tạm dừng chuyển phản hồi')
   schedule()
 }
 prev.onclick=()=>move(-1)
 next.onclick=()=>move(1)
 pause.onclick=()=>{paused=!paused;update()}
 track.onpointerenter=e=>{if(e.pointerType==='mouse'){hover=true;schedule()}}
 track.onpointerleave=()=>{hover=false;schedule()}
 for(const event of ['focus','blur','scroll','touchend'])track.addEventListener(event,schedule,{passive:true})
 document.addEventListener('visibilitychange',schedule)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule()},{threshold:.25}).observe(track)
 update()
})()
