

const choices=document.querySelectorAll('.choice button');
choices.forEach(button=>button.addEventListener('click',()=>{
  const open=button.getAttribute('aria-expanded')==='true';
  const before=button.getBoundingClientRect().top;
  choices.forEach(item=>{
    const expanded=item===button && !open;
    item.setAttribute('aria-expanded',String(expanded));
    document.getElementById(item.getAttribute('aria-controls')).hidden=!expanded;
  });
  if(innerWidth<=760)scrollBy({top:button.getBoundingClientRect().top-before,behavior:'instant'});
}));
const hero=document.querySelector('header');
const motion=matchMedia('(prefers-reduced-motion: no-preference)');
hero.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!motion.matches)return;
 const rect=hero.getBoundingClientRect();
 hero.style.setProperty('--x',((e.clientX-rect.left)/rect.width-.5)*18+'px');
 hero.style.setProperty('--y',((e.clientY-rect.top)/rect.height-.5)*12+'px');
});
hero.addEventListener('pointerleave',()=>{hero.style.removeProperty('--x');hero.style.removeProperty('--y')});
if(motion.matches && 'IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting){target.classList.add('enter');io.unobserve(target)}
 }));
 document.querySelectorAll('.solution-card,.symptom-card,.product-gallery,.story,.review-video,.order-form').forEach(el=>io.observe(el));
}

(()=>{
 const panels=[...document.querySelectorAll('main>.feature')];
 const links=document.querySelectorAll('#products nav a');
 function select(hash){
  const current=panels.find(el=>'#'+el.id===hash);
  if(!current)return;
  panels.forEach(el=>el.hidden=el!==current);
  links.forEach(link=>link.setAttribute('aria-current',String(link.hash===hash)));
 }
 select(panels.some(el=>'#'+el.id===location.hash)?location.hash:'#snow-lotus');
 document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(link&&!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey)select(link.hash);
 });
 window.addEventListener('hashchange',()=>{
  select(location.hash);
  panels.find(el=>'#'+el.id===location.hash)?.scrollIntoView();
 });
})();
