import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const catalog=JSON.parse(fs.readFileSync('catalog.json','utf8'));
assert.equal(catalog.target,135);
assert.equal(catalog.components.length,12);
assert.equal(new Set(catalog.components.map(x=>x.tag)).size,12);
const html=fs.readFileSync('index.html','utf8');
const manifest=JSON.parse(fs.readFileSync('package.json','utf8'));
for(const x of catalog.components){
 const file=path.join('components',x.slug+'.js');
 const source=fs.readFileSync(file,'utf8');
 assert.ok(source.includes('static formAssociated=true'));
 assert.ok(source.includes('prefers-reduced-motion'));
 assert.ok(source.includes('attachShadow'));
 assert.ok(source.includes('setFormValue'));
 assert.ok(source.includes('formResetCallback'));
 assert.ok(!/\bimport\s+(?:.+?\s+from\s+|\()/m.test(source));
 assert.ok(!/\bfetch\s*\(|https?:\/\/|url\s*\((?!#)/.test(source));
 assert.ok(html.includes(x.tag)&&html.includes(file));
 assert.ok(fs.existsSync('docs/'+x.slug+'.md'));
 assert.ok(fs.existsSync(x.demo)&&fs.existsSync(x.types));
 const sample=fs.readFileSync(x.demo,'utf8'),declaration=fs.readFileSync(x.types,'utf8');
 assert.ok(sample.includes('../'+file)&&sample.includes(x.tag)&&sample.includes('new FormData(f)'));
 assert.equal((sample.match(/<script type="module" src=/g)||[]).length,1);
 assert.ok(declaration.includes(x.tag)&&declaration.includes('extends HTMLElement'));
 assert.equal(manifest.exports['./'+x.slug].import,'./'+file);
 assert.equal(manifest.exports['./'+x.slug].types,'./'+x.types);
 assert.equal(spawnSync(process.execPath,['--check',file]).status,0)
}
assert.equal(Object.keys(JSON.parse(fs.readFileSync('package.json')).exports).length,catalog.components.length)
console.log('PASS 12 self-contained syntax, source independence, form, reduced motion, examples, declaration exports, gallery and catalog contracts; target 135')
