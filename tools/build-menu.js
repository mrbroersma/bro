// Rebuilds menu.js (the toolbar's units and lessons) from the class sites in this repo (cs/, cfda/, science/).
// Run from this repo: node tools/build-menu.js menu.js
const fs=require('fs'),vm=require('vm'),path=require('path');
const OUT=process.argv[process.argv.length-1];   // older calls passed ../../old-sites first; it's ignored now
function run(files,ctx){vm.createContext(ctx);for(const f of files)vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f});return ctx;}
const stub={localStorage:{getItem(){return null},setItem(){},removeItem(){}},location:{search:'',hash:'',pathname:'/'},history:{replaceState(){}},document:{addEventListener(){}},URLSearchParams};
const out={};
// CS
const CS=path.join(__dirname,'..','cs');const csFiles=[...fs.readFileSync(CS+'/index.html','utf8').matchAll(/src="((?:course|grades\/[^"]+)\.js)"/g)].map(m=>CS+'/'+m[1]);
let c=run(csFiles,{...stub,window:{}});
vm.runInContext('this.__S=SITE;this.__T=THEMES',c);
for(const g of c.__S.grades){out['cs'+g.n]=g.units.map(u=>({n:u.n,title:u.title,color:(c.__T[u.theme]||{}).main,draft:!!u.draft,url:`/cs/#/g${g.n}/u${u.n}`,lessons:(u.lessons||[]).map(l=>({n:l.n,title:l.title,built:l.status!=='soon',url:`/cs/#/g${g.n}/u${u.n}/l${l.n}`}))}));}
// CFDA
const cf=path.join(__dirname,'..','cfda')+'/';const html=fs.readFileSync(cf+'index.html','utf8');
const files=[cf+'course.js',...[...html.matchAll(/src="(units\/[^"]+)"/g)].map(m=>cf+m[1])];
let d=run(files,{...stub,window:{}});vm.runInContext('this.__C=COURSE',d);
out.cfda=d.__C.units.map(u=>({n:u.n,title:u.title,color:u.colors&&u.colors.main,url:`/cfda/#/u${u.n}`,lessons:(u.lessons||[]).map(l=>({n:l.n,title:l.title,built:l.status!=='soon',url:`/cfda/#/u${u.n}/l${l.n}`}))}));
// Science
const sw={};const SCI=path.join(__dirname,'..','science');let s=run([SCI+'/units.js'],{...stub,window:sw});
out.sci8=sw.UNITS.map(u=>{const mf=SCI+`/units/${u.slug}/materials.js`;const has=fs.existsSync(mf)&&/\d+\s*:/.test(fs.readFileSync(mf,'utf8'));
 const pf=SCI+`/units/${u.slug}/parts.js`;   // a unit laid out in parts lists its parts instead of the old topics
 if(fs.existsSync(pf)){const pw={};run([pf],{...stub,window:pw});
  return {n:u.num,title:u.title,color:sw.SUBJECTS[u.subject].color,url:`/science/units/${u.slug}/`,lessons:pw.PARTS.map((p,i)=>({n:i+1,title:p.title,built:!p.draft,url:`/science/units/${u.slug}/part.html?p=${i+1}`}))};}
 return {n:u.num,title:u.title,color:sw.SUBJECTS[u.subject].color,url:`/science/units/${u.slug}/`,lessons:u.topics.map((t,i)=>({n:i+1,title:t,built:has,url:has?`/science/units/${u.slug}/topic.html?t=${i+1}`:`/science/units/${u.slug}/`}))}});
fs.writeFileSync(OUT,'window.MENU = '+JSON.stringify(out,null,1)+';\n');
for(const k in out)console.log(k,out[k].map(u=>u.n+':'+u.lessons.length).join(' '));
