const choices=document.querySelectorAll('.choice button');
choices.forEach(button=>button.addEventListener('click',()=>{
  for(const item of choices){
    item.setAttribute('aria-pressed',String(item===button));
    document.getElementById(item.getAttribute('aria-controls')).toggleAttribute('inert',item!==button);
  }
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
 const panels=[...document.querySelectorAll('.catalog>.feature')];
 const links=document.querySelectorAll('#products nav a,.product-bar a');
 const catalog=document.querySelector('.catalog');
 const bar=catalog.querySelector('.product-bar');
 function updateBar(){
  const bounds=catalog.getBoundingClientRect();
  bar.toggleAttribute('inert',bounds.top>1 || bounds.bottom<=bar.offsetHeight);
 }
 window.addEventListener('scroll',updateBar,{passive:true});
 window.addEventListener('resize',updateBar);
 window.addEventListener('load',updateBar);
 updateBar();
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
