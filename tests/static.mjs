import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const catalog=JSON.parse(fs.readFileSync('catalog.json','utf8'));
assert.equal(catalog.target,135);
assert.equal(catalog.components.length,10);
assert.equal(new Set(catalog.components.map(x=>x.tag)).size,10);
const html=fs.readFileSync('index.html','utf8');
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
 assert.equal(spawnSync(process.execPath,['--check',file]).status,0)
}
assert.equal(Object.keys(JSON.parse(fs.readFileSync('package.json')).exports).length,catalog.components.length)
console.log('PASS 10 self-contained syntax, source independence, form, reduced motion, gallery and catalog contracts; target 135')
