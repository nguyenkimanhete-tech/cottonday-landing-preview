const fs=require('node:fs'),path=require('node:path');
const output=process.argv[2];
if(!output)throw Error('Usage: node build-pages.cjs <new-output-directory>');
fs.mkdirSync(output);
for(const file of ['index.html','ingredients.webp',...fs.readdirSync(__dirname).filter(name=>/^asset-review\w+\.webp$/.test(name)),'preview-v2.css','v2-components.css'])fs.copyFileSync(path.join(__dirname,file),path.join(output,file));
fs.writeFileSync(path.join(output,'_headers'),'/*\n  X-Robots-Tag: noindex, nofollow\n');
fs.cpSync(path.join(__dirname,'previews'),path.join(output,'previews'),{recursive:true});
