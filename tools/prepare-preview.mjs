import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const [rootArg,outArg,scope,channel,sha,requested='all']=process.argv.slice(2);
assert.ok(rootArg&&outArg&&/^[0-9a-f]{40}$/.test(sha??''),'Usage: node tools/prepare-preview.mjs SOURCE NEW_OUTPUT SCOPE npm|github SHA [all|umbrella|component-id]');
assert.ok(['brajesh31','brajesh31-dev'].includes(scope));
assert.ok(channel==='npm'||(channel==='github'&&scope==='brajesh31-dev'));
const root=path.resolve(rootArg),out=path.resolve(outArg);
assert.ok(!fs.existsSync(out),'Output must not already exist');
const source=JSON.parse(fs.readFileSync(path.join(root,'package.json'))),catalog=JSON.parse(fs.readFileSync(path.join(root,'catalog.json'))).components;
assert.equal(source.private,true);
assert.equal(source.license,'MIT');
assert.equal(Object.keys(source.exports).length,14);assert.equal(source.version,'0.1.0');
assert.equal(catalog.length,14);assert.equal(new Set(catalog.map(c=>c.slug)).size,14);
assert.ok(catalog.every(c=>/^[a-z][a-z0-9-]+$/.test(c.slug)&&c.name&&c.tag==='ii-'+c.slug));
assert.match(fs.readFileSync(path.join(root,'LICENSE'),'utf8'),/Copyright \(c\) 2026 Brajesh Kumar/);
const registry=channel==='github'?'https://npm.pkg.github.com':'https://registry.npmjs.org';
const digest=(bytes,kind='sha256')=>crypto.createHash(kind).update(bytes).digest('hex');
const slugs=requested==='all'?['umbrella',...catalog.map(c=>c.slug)]:[requested];
assert.ok(slugs.every(s=>s==='umbrella'||catalog.some(c=>c.slug===s)));
fs.mkdirSync(out,{recursive:true});
for(const slug of slugs){
 const umbrella=slug==='umbrella',controls=umbrella?catalog:catalog.filter(c=>c.slug===slug);
 const dir=path.join(out,slug),pkg=path.join(dir,'package');fs.mkdirSync(pkg,{recursive:true});
 const sourceFiles=['LICENSE',...controls.flatMap(c=>['components/'+c.slug+'.js','types/'+c.slug+'.d.ts','docs/'+c.slug+'.md'])];
 for(const f of sourceFiles){
  const from=path.join(root,f),dest=path.join(pkg,f),bytes=fs.readFileSync(from);
  assert.ok(fs.lstatSync(from).isFile()&&!fs.lstatSync(from).isSymbolicLink());
  if(f.endsWith('.js')){
   const text=bytes.toString('utf8');
   assert.ok(!/(?:<image\b|data:(?:image|audio)|AudioContext|new Audio\(|\bfetch\s*\(|\bimport\s*\(|\bimport\s+(?:[^;]*?from\s+)?['"])/i.test(text),f+' must remain standalone, free of embedded external media and imports');
  }
  fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,bytes);
 }
 const name='@'+scope+'/ink-impact-'+(umbrella?'ui':slug);
 const exports=Object.fromEntries(controls.map(c=>[umbrella?'./'+c.slug:'.',{types:'./types/'+c.slug+'.d.ts',import:'./components/'+c.slug+'.js'}]));
 const manifest={name,version:source.version,type:'module',description:umbrella?source.description:controls[0].name+' — standalone Ink Impact native control',license:'MIT',repository:{type:'git',url:'git+https://github.com/brajesh31-dev/ink-impact-ui.git'},homepage:'https://brajesh31-dev.github.io/ink-impact-ui/',exports,files:['components','types','docs','README.md','LICENSE'],publishConfig:{registry,access:'public',tag:'preview'}};
 fs.writeFileSync(path.join(pkg,'package.json'),JSON.stringify(manifest,null,2)+'\n');
 const lines=['# '+(umbrella?'Ink Impact UI':'Ink Impact UI — '+controls[0].name),'','Original standalone native custom element'+(umbrella?'s':'')+'; MIT software, no runtime dependency, no separate gallery or media assets.','', 'Version: '+source.version+' (preview). Source: https://github.com/brajesh31-dev/ink-impact-ui/tree/'+sha,'','Install only after the version is actually available on the selected registry:','','```sh','npm install '+name+'@'+source.version,'```','','## Component entry points',''];
 for(const c of controls){const spec=umbrella?name+'/'+c.slug:name;lines.push('- **'+c.name+'**: `import "'+spec+'";` then `<'+c.tag+'></'+c.tag+'>`. [API guide](https://github.com/brajesh31-dev/ink-impact-ui/blob/'+sha+'/docs/'+c.slug+'.md).');}
 lines.push('','Each exact source guide is also included in docs. See the [gallery](https://brajesh31-dev.github.io/ink-impact-ui/) for interactive usage.','',channel==='npm'?'This archive is ready for a future official staged submission; preparation does not mean publication.':'This archive is intended for GitHub Packages and the corresponding named GitHub prerelease.','');
 fs.writeFileSync(path.join(pkg,'README.md'),lines.join('\n'));
 const pack=JSON.parse(execFileSync('npm',['pack','--offline','--ignore-scripts','--json','--pack-destination',dir,'--cache',path.join(out,'.npm-cache')],{cwd:pkg,encoding:'utf8'}))[0];
 const names=[...sourceFiles,'package.json','README.md'].sort();assert.deepEqual(pack.files.map(f=>f.path).sort(),names);
 const archive=path.join(dir,pack.filename),archiveBytes=fs.readFileSync(archive);
 assert.equal(digest(archiveBytes,'sha1'),pack.shasum);
 assert.deepEqual(execFileSync('tar',['-tzf',archive],{encoding:'utf8'}).trim().split('\n').sort(),names.map(n=>'package/'+n).sort());
 const fileHashes=Object.fromEntries(names.map(n=>{const bytes=fs.readFileSync(path.join(pkg,n));assert.ok(execFileSync('tar',['-xOf',archive,'package/'+n]).equals(bytes));if(sourceFiles.includes(n))assert.ok(fs.readFileSync(path.join(root,n)).equals(bytes));return[n,digest(bytes)];}));
 const evidence={sourceCommit:sha,name,version:source.version,slug,scope,channel,archive:pack.filename,sha256:digest(archiveBytes),shasum:pack.shasum,integrity:pack.integrity,originalSourceFiles:sourceFiles,files:fileHashes,controls:controls.map(c=>c.slug)};
 fs.writeFileSync(path.join(dir,'evidence.json'),JSON.stringify(evidence,null,2)+'\n');
 fs.writeFileSync(path.join(dir,'sha256.txt'),evidence.sha256+'  '+pack.filename+'\n');
 fs.writeFileSync(path.join(dir,'pack.json'),JSON.stringify(pack,null,2)+'\n');
 console.log(name+'@'+source.version+' '+names.length+' files '+evidence.sha256);
}
if(requested==='all'){
 const consumer=path.join(out,'consumer');fs.mkdirSync(consumer);fs.writeFileSync(path.join(consumer,'package.json'),'{"private":true,"type":"module"}\n');
 const archives=slugs.map(s=>{const d=path.join(out,s);return path.join(d,JSON.parse(fs.readFileSync(path.join(d,'evidence.json'))).archive)});
 execFileSync('npm',['install','--offline','--ignore-scripts','--no-audit','--no-fund','--cache',path.join(out,'.npm-cache'),...archives],{cwd:consumer,stdio:'pipe'});
 for(const c of catalog){for(const suffix of ['ink-impact-ui','ink-impact-'+c.slug]){
   const p=path.join(consumer,'node_modules','@'+scope,suffix);
   const m=JSON.parse(fs.readFileSync(path.join(p,'package.json'))),entry=m.exports[suffix==='ink-impact-ui'?'./'+c.slug:'.'];
   for(const file of [entry.import,entry.types])assert.ok(fs.readFileSync(path.join(p,file)).equals(fs.readFileSync(path.join(root,file))));
 }}
 console.log('Verified 15 offline installs and 56 entry/declaration source byte matches; no registry publication.');
}
