(()=>{
 const assets=JSON.parse(document.getElementById('cottonday-assets').textContent);
 document.querySelectorAll('[data-asset]').forEach(img=>{img.src=assets[img.dataset.asset]});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduced&&'IntersectionObserver'in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -24px 0px'});
  document.querySelectorAll('section').forEach(section=>section.querySelectorAll('.reveal-item').forEach((el,i)=>{el.style.setProperty('--stagger',Math.min(i*75,225)+'ms');observer.observe(el)}));
 }
 const videoDialog=document.getElementById('video-dialog'),frame=videoDialog.querySelector('iframe');
 document.querySelectorAll('[data-video]').forEach(button=>button.addEventListener('click',()=>{
  document.getElementById('video-title').textContent=button.dataset.title;
  frame.src='https://www.tiktok.com/player/v1/'+button.dataset.video+'?autoplay=1&rel=0';
  videoDialog.querySelector('.video-fallback').href='https://www.tiktok.com/@'+button.dataset.author+'/video/'+button.dataset.video;
  videoDialog.showModal();
 }));
 videoDialog.addEventListener('close',()=>frame.removeAttribute('src'));
 document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>document.getElementById(button.dataset.close).close()));
 document.querySelectorAll('dialog').forEach(dialog=>dialog.addEventListener('click',e=>{if(e.target===dialog){let r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}));
 const privacyDialog=document.getElementById('privacy-dialog');
 document.querySelectorAll('.privacy-trigger').forEach(button=>button.addEventListener('click',()=>privacyDialog?.showModal()));
 const productSelect=document.getElementById('product-selection');
 document.querySelectorAll('[data-select]').forEach(link=>link.addEventListener('click',()=>{if(productSelect)productSelect.value=link.dataset.select}));
 const form=document.getElementById('purchase-form');
 if(!form)return;
 const config=JSON.parse(document.getElementById('cottonday-config').textContent);
 form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const status=document.getElementById('form-status');
  const showStatus=text=>{status.textContent=text;status.hidden=false};
  if(!config.leadEndpoint){showStatus(config.unconnected);return;}
  let endpoint;try{endpoint=new URL(config.leadEndpoint);if(endpoint.protocol!=='https:')throw Error('HTTPS required')}catch{showStatus(config.unconnected);return;}
  const values=new FormData(form),button=form.querySelector('[type=submit]');
  const payload={fullName:String(values.get('fullName')).trim(),phone:String(values.get('phone')).trim(),address:String(values.get('address')).trim(),product:String(values.get('product')),productName:productSelect.selectedOptions[0].textContent,quantity:Number(values.get('quantity')),note:String(values.get('note')||'').trim(),privacyConsent:values.get('privacyConsent')==='on',source:'cottonday-landing',privacyVersion:'2026-12-22'};
  button.disabled=true;form.setAttribute('aria-busy','true');
  try{
   const response=await fetch(endpoint.href,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),credentials:'omit',referrerPolicy:'no-referrer'});
   const result=await response.json();
   if(!response.ok||!(result.success===true||result.received===true))throw Error('Lead not acknowledged');
   showStatus('Cottonday đã nhận thông tin đặt mua của bạn.');form.reset();
  }catch{showStatus('Chưa gửi được thông tin. Vui lòng thử lại hoặc nhắn tin Cottonday.');}
  finally{button.disabled=false;form.removeAttribute('aria-busy');}
 });
 form.querySelector('[type=submit]').disabled=false;
})();

(()=>{
const select=document.getElementById('product-selection');
const radios=[...document.querySelectorAll('[name=productChoice]')];
const pick=value=>{select.value=value;radios.forEach(r=>{r.checked=r.value===value})};
radios.forEach(r=>r.addEventListener('change',()=>{if(r.checked)pick(r.value)}));
document.querySelectorAll('[data-select]').forEach(a=>a.addEventListener('click',()=>pick(a.dataset.select)));
document.getElementById('purchase-form').addEventListener('reset',()=>requestAnimationFrame(()=>pick(select.value)));
})();
