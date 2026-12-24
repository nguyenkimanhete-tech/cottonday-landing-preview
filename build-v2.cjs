const fs=require('node:fs');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const original=read('original.html');
const assets={...JSON.parse(original.match(/<script id="cottonday-assets" type="application\/json">([\s\S]*?)<\/script>/)[1]),...JSON.parse(read('v2-assets-extra.json'))};
const section=id=>{const m=original.match(new RegExp('<section[^>]+id="'+id+'"[\\s\\S]*?<\\/section>'));if(!m)throw Error('Missing '+id);return m[0]};
const image=(key,alt,eager=false)=>`<img data-asset="${key}" alt="${alt}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
const steps=['Quan sát vùng thử','Đối chiếu bảng màu','Đọc và ghi nhận'];
const marks=[
 '<rect x="15" y="7" width="23" height="49" rx="11" fill="white"/><path d="M20 19h13M20 42h13"/><circle cx="34" cy="30" r="13" fill="#f5d4eb"/><path d="M44 40l12 12M30 30h8" stroke-width="4"/>',
 '<rect x="6" y="10" width="34" height="44" rx="5" fill="white"/><path d="M13 20h20M13 32h20M13 44h20" stroke-width="6" stroke="#b68aaf"/><path d="M46 11h10v42H46z" fill="white"/><path d="M46 32h10" stroke-width="6" stroke="#b68aaf"/>',
 '<rect x="10" y="9" width="42" height="46" rx="6" fill="white"/><path d="M19 6v8M42 6v8M11 21h40M21 37l7 7 14-15" stroke-width="4"/>'
];
const icon=i=>'<svg class="ph-icon" aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="#703c76" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'+marks[i]+'</svg>';
const diagram='<div class="ph-diagram"><strong>Hướng dẫn đọc kết quả pH</strong>'+steps.map((label,i)=>'<div>'+icon(i)+'<span>'+(i+1)+'. '+label+'</span></div>').join('')+'</div>';
const gallery=(id,name,slides,spec)=>`<div class="product-gallery" role="region" aria-label="Ảnh ${name}" data-gallery><div class="gallery-track" tabindex="0" aria-label="Cuộn ảnh ${name}">${slides.map(([key,alt])=>`<div class="gallery-slide slide-${key}">${key==="diagram"?diagram:image(key,alt)}</div>`).join('')}</div>${slides.length>1?`<div class="gallery-controls"><button type="button" data-gallery-prev aria-label="Ảnh trước của ${name}">←</button><div class="gallery-dots"><button type="button" data-play aria-label="Tạm dừng chuyển ảnh">Ⅱ</button>${slides.map((s,i)=>`<button type="button" data-gallery-index="${i}" aria-label="Ảnh ${i+1}: ${s[1]}" aria-current="${i===0?'true':'false'}">${i+1}</button>`).join('')}</div><button type="button" data-gallery-next aria-label="Ảnh tiếp theo của ${name}">→</button></div>`:''}<p class="gallery-spec">${spec}</p></div>`;
let html=read('v2-template.html');
html=html.replace('<link rel="stylesheet" href="preview-v2.css">','<link rel="stylesheet" href="preview-v2.css?v=24b"><link rel="stylesheet" href="v2-components.css?v=24c">');
html=html.replace('<title>V2 · Cottonday |','<title>Cottonday |').replace('<body>','<body data-version="cottonday-v2-complete-20261223">');
html=html.replace('<p>Đôi khi chỉ là vài thay đổi nhỏ cũng đủ làm bạn mất tự tin suốt cả ngày:</p>','<p>Đôi khi, những thay đổi nhỏ ở <span class="co-be">&quot;cô bé&quot;</span> cũng khiến bạn thấy khó chịu và thiếu tự tin.</p>');
html=html.replace(/<p>Khi cơ thể đã lên tiếng,[\s\S]*?<\/p>/,'<p>Không cần phức tạp hóa, chỉ cần chú ý vệ sinh nhẹ nhàng, lựa chọn những sản phẩm phù hợp với <span class="co-be">&quot;cô bé&quot;</span> để thay đổi mỗi ngày</p>');
html=html.replace('khẽ lên tiếng','lên tiếng');
html=html.replace(/<figure>[\s\S]*?<\/figure>/,'');
let symptom=0;html=html.replace(/<article class="symptom-card reveal-item" tabindex="0">/g,all=>all+`<div class="symptom-symbol symbol-${symptom++}" aria-hidden="true">${image('symptoms','')}</div>`);
const titles=[['Chăm sóc thảo mộc ngoài kỳ kinh','Chăm sóc thảo mộc'],['Gel chăm sóc phụ khoa','Chăm sóc chuyên biệt'],['Băng vệ sinh hỗ trợ kiểm tra pH tại nhà','Theo dõi pH tại nhà']];
for(const [old,next] of titles)html=html.replace('<h3>'+old+'</h3>','<h3>'+next+'</h3>');
const products=[['snow-lotus','Snow Lotus Pad',[['snow','Snow Lotus Pad'],['snowHerbs','Thành phần thảo mộc Snow Lotus Pad']],'160mm · 2 chiếc/hộp · Đóng gói riêng'],['ginseng','Ginseng Pad',[['ginseng','Ginseng Pad'],['ginsengHerbs','Thành phần thảo mộc Ginseng Pad']],'160mm · 2 chiếc/hộp · Đóng gói riêng']];
for(const [id,name,slides,spec] of products){const re=new RegExp('<section class="feature" id="'+id+'">[\\s\\S]*?<\\/section>');let s=html.match(re)[0];s=s.replace(/<div class="stage">[\s\S]*?<\/div>\s*<div class="story">/,()=>gallery(id,name,slides,spec)+'<div class="story">');s=s.replace(/\s*<details>[\s\S]*?<\/details>/,'');html=html.replace(re,()=>s)}
const productSection=(id,name,subtitle,slides,spec)=>{const source=section(id);const points=source.match(/<ul class="benefit-list">[\s\S]*?<\/ul>/)[0];const intro=source.match(/<p class="product-usp">([\s\S]*?)<\/p>/)[1];const guide=id==='ph-test'?source.match(/<div class="ph-reading">[\s\S]*?<p class="product-note">[\s\S]*?<\/p>/)[0]:'';return `<section class="feature ${id==='gel-probiotic'?'feature-gel':'feature-ph'}" id="${id}"><div class="wrap"><div class="spread">${gallery(id,name,slides,spec)}<div class="story"><h2>${subtitle}<em>${name}</em></h2><p class="intro">${intro}</p>${points}${guide}<div class="buy"><a class="btn" href="#order" data-select="${id}">Đặt mua ngay</a></div></div></div></div></section>`};
const fullProducts=productSection('ph-test','pH Test Liners','Băng vệ sinh hỗ trợ kiểm tra pH',[['ph','pH Test Liners'],['diagram','Hướng dẫn đọc kết quả pH']],'180mm · 3 chiếc/hộp · Dải thử đổi màu')+productSection('gel-probiotic','Gel Probiotic 3ml','Đũa phụ khoa Cottonday',[['gel','Gel Probiotic 3ml'],['gelCombo','3 ống Gel Probiotic 3ml']],'3ml/ống · Gói riêng · Dùng một lần');
const rest=['videos','faq','order','contact'].map(section).join('\n');
html=html.replace('</main>',fullProducts+rest+'</main>');
steps.forEach((step,i)=>{html=html.replace('<li><h4>'+step,'<li>'+icon(i)+'<h4>'+step)});
const footer=original.slice(original.indexOf('<footer'),original.indexOf('<script id="cottonday-assets"'));
html=html.replace('</main>','</main>'+footer);
html=html.replace(/href="index\.html#([^\"]+)"/g,'href="#$1"').replace(/href="index\.html\?product=([^#]+)#order"/g,'href="#order" data-select="$1"');
const sourceScripts=[...original.matchAll(/<script(?: [^>]*)?>([\s\S]*?)<\/script>/g)].filter(m=>!m[0].includes('type="application/json"')).map(m=>m[1]);
const config=original.match(/<script id="cottonday-config"[^>]*>[\s\S]*?<\/script>/)?.[0];if(!config)throw Error('Missing lead configuration');
html=html.replace('</body>',`<script id="cottonday-assets" type="application/json">${JSON.stringify(assets)}</script>${config}<script>${sourceScripts.join('\n')}</script><script>${read('gallery.js')}</script></body>`);
html=html.replace("document.querySelectorAll('figure,.solution-card,.symptom-card,.stage,.story')","document.querySelectorAll('.solution-card,.symptom-card,.product-gallery,.story,.review-video,.order-form')");
fs.writeFileSync(__dirname+'/preview-v2.html',html);fs.writeFileSync(__dirname+'/index.html',html);
console.log(JSON.stringify({version:'v2-complete',bytes:Buffer.byteLength(html),galleries:(html.match(/data-gallery>/g)||[]).length,sections:(html.match(/<section/g)||[]).length}));
