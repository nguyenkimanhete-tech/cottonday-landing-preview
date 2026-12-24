const fs = require('node:fs');
const path = require('node:path');
const local = file => path.join(__dirname, file);
const read = file => fs.readFileSync(local(file), 'utf8');
const template = read('v2-template.html');
const assets = {};
for (const [,key] of template.matchAll(/data-asset="([A-Za-z0-9]+)"/g)) {
  if (assets[key]) continue;
  const ext = key === 'logo' ? 'png' : 'jpg';
  const image = fs.readFileSync(local('asset-' + key + '.' + ext));
  assets[key] = 'data:image/' + (ext === 'png' ? 'png' : 'jpeg') + ';base64,' + image.toString('base64');
}
const parts = {ASSETS: JSON.stringify(assets)};
for (const file of ['navigation.js','order-config.json','cottonday.js','gallery.js']) parts[file] = read(file);
JSON.parse(parts['order-config.json']);
const html = template.replace(/{{([a-zA-Z.-]+)}}/g, (_,key) => {
  if (!Object.hasOwn(parts,key)) throw Error('Unknown component '+key);
  return parts[key];
});
for (const page of ['index.html','preview-v2.html']) fs.writeFileSync(local(page),html);
console.log('Cottonday:',Object.keys(assets).length,'images,',Buffer.byteLength(html),'bytes');
