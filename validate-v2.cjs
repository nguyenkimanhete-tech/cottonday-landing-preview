const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
assert(html.includes('cottonday-v2-complete-20261223'));
assert.equal((html.match(/data-gallery>/g)||[]).length,2);
assert.equal((html.match(/<video playsinline/g)||[]).length,5);
assert.equal((html.match(/name="productChoice"/g)||[]).length,6);
assert.equal((html.match(/<section/g)||[]).length,13);
assert.equal((html.match(/<blockquote>/g)||[]).length,12);
assert(html.includes("Phản hồi của khách hàng sau khi dùng Cottonday"));
assert(!/<summary>Thành phần thảo mộc/.test(html));
for(const id of ['snow-lotus','ginseng']){const s=html.match(new RegExp('<section[^>]+id="'+id+'"[\\s\\S]*?<\\/section>'))[0];assert.equal((s.match(/Herbs/g)||[]).length,10);const [top,more]=s.split('<details class="more-herbs">');
assert.equal(top.match(/class="nutrient"/g).length,4);
assert.equal(more.match(/Herbs/g).length,10)}
const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,'Repeated HTML IDs');
for(const m of html.matchAll(/href="#([^\"]+)"/g))assert(ids.includes(m[1]),'Missing anchor '+m[1]);
assert(!/href="index\.html[?#]/.test(html));
assert(html.includes("Không cần quá phức tạp, chỉ cần chú ý vệ sinh nhẹ nhàng, lựa chọn những sản phẩm phù hợp với <span class=\"co-be\">“cô bé”</span> để thay đổi mỗi ngày"));
assert(!html.includes('class="ingredient-line"'));
assert(html.includes("Giữ khô thoáng, dễ chịu"));
assert(html.includes("Duy trì độ ẩm, chăm sóc dịu nhẹ"));
assert(html.includes("Chủ động theo dõi độ pH"));
assert(html.includes('Đôi khi, những thay đổi nhỏ ở <span class="co-be">&quot;cô bé&quot;</span> cũng khiến bạn thấy khó chịu và thiếu tự tin.'));
const assets=JSON.parse(html.match(/<script id="cottonday-assets"[^>]*>([\s\S]*?)<\/script>/)[1]);for(const m of html.matchAll(/data-asset="([^\"]+)"/g))assert(assets[m[1]],m[1]);
const config=JSON.parse(html.match(/<script id="cottonday-config"[^>]*>([\s\S]*?)<\/script>/)[1]);assert.equal(config.leadEndpoint,'');assert(html.includes("form-action 'none'"));assert(html.includes('type="submit" disabled'));
for(const m of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g))if(!m[1].includes('application/json'))new vm.Script(m[2]);
assert.equal(html,fs.readFileSync(__dirname+'/preview-v2.html','utf8'));
console.log(JSON.stringify({verified:true,bytes:Buffer.byteLength(html),sections:13,galleries:2,reviewVideos:5,leadConnected:false}));

assert(!html.includes('data-play'));
assert(!html.includes('intervalMs'));
for(const [key,data] of Object.entries(assets)){
 const path=__dirname+'/asset-'+key+(key==='logo'?'.png':'.jpg');
 assert.equal(fs.readFileSync(path).toString('base64'),data.split(',')[1],key);
}

assert.equal((html.match(/class="bloom"/g)||[]).length,1);
assert.equal((html.match(/class="signal reveal-item"/g)||[]).length,4);
assert.equal((html.match(/class="care-mark"/g)||[]).length,3);

assert(html.includes('class="picker-menu"'));
assert(html.includes('<div class="silk" aria-hidden="true"><img data-asset="brandSilk"'));
assert(!html.match(/<section id="brand">[\s\S]*?<\/section>/)[0].includes('data-asset="symptoms"'));
assert.equal((html.match(/class="buyer-details"/g)||[]).length,1);

assert(html.includes('Chọn sản phẩm phù hợp với nhu cầu của bạn'));
assert.equal((html.match(/data-mode="/g)||[]).length,2);
assert(!html.includes('Sản phẩm hoặc combo'));
assert(html.indexOf('id="contact"')>html.indexOf('<footer'));
assert(!html.includes('drive.google.com'));
assert.equal((html.match(/aria-controls="answers"/g)||[]).length,5);
for(let n=1;n<=5;n++){
 const file='previews/review-'+n+'.mp4';
 assert(html.includes('data-src="'+file+'"'));
 assert(fs.statSync(__dirname+'/'+file).size>10000);
}
