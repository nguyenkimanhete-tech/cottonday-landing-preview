const fs = require('node:fs');
const path = require('node:path');

const output = process.argv[2];
if (!output) throw new Error('Usage: node build-pages.cjs <new-output-directory>');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8').replace(/\r?\n/g, '\n');
const preview = read('preview-v2.html')
  .replaceAll('index.html#', '/original#')
  .replaceAll('index.html?', '/original?');
const original = read('index.html');
const marker = 'radios.forEach(r=>r.addEventListener';
if (!original.includes(marker)) throw new Error('Product selector initialization not found');
const preselect = `const requested=new URLSearchParams(location.search).get('product');
if(radios.some(r=>r.value===requested))pick(requested);
`;

fs.mkdirSync(output);
const write = (name, content) => fs.writeFileSync(path.join(output, name), content);
write('index.html', preview);
write('original.html', original.replace(marker, preselect + marker));
write('preview-v2.css', read('preview-v2.css'));
write('_headers', '/*\n  X-Robots-Tag: noindex, nofollow\n');
