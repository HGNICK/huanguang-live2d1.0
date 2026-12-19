// Huanguang · Misakago/langcore-live2d-studio. Run with Node 24 and sharp.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {join} from 'node:path'
import sharp from 'sharp'
const [baseline,before,studio,player]=process.argv.slice(2)
const read=p=>fs.readFileSync(p)
const get=(root,file)=>JSON.parse(read(join(root,'characters/huanguang',file)))
for(const file of ['rig.json','rig-base.json']){
 const old=get(baseline,file),r=get('.',file)
 assert.equal(r.version,'1.27.0')
 assert.equal(old.parts.length,128)
 assert.equal(r.parts.length,127)
 assert.equal(r.parts.filter(p=>p.visible).length,file==='rig.json'?110:17)
 assert.deepEqual(r.parts,old.parts.filter(p=>p.id!=='headphones'))
 assert(!JSON.stringify(r).includes('headphones'))
 for(const p of r.parts)assert(read(join('characters/huanguang',p.src)).equals(read(join(baseline,'characters/huanguang',p.src))),p.id)
 assert.deepEqual(r.head9Axis.groups.hair,old.head9Axis.groups.hair)
 assert.equal(r.parts.filter(p=>p.group==='hair').length,51)
 assert.deepEqual(r.deformers.flatMap(p=>p.parts).sort(),r.parts.filter(p=>['face','head','hair'].includes(p.group)).map(p=>p.id).sort())
 for(const d of r.deformers){
  assert.equal(d.keyforms.forms.length,9)
  assert(d.keyforms.forms[4].dx.concat(d.keyforms.forms[4].dy).every(v=>v===0))
 }
}
assert(!get('.','xy-grid.json').parts.headphones)
const png=(dir,i)=>join(dir,String(i).padStart(2,'0')+'.png')
const raw=async path=>sharp(path).ensureAlpha().raw().toBuffer()
assert((await raw(png(before,5))).equals(await raw(png(studio,5))),'Front render changed')
for(const [engine,dir] of [['studio',studio],['player',player]]){
 const csv=read(join(dir,'turns.csv')).toString()
 const rows=csv.trim().split('\n').slice(1).map(l=>l.split(',').map(Number))
 assert.equal(new Set(rows.map(r=>r.slice(0,2).join())).size,15)
 const near=(a,b)=>assert(Math.abs(a-b)<.025,engine+' '+a+' vs '+b)
 for(const r of rows){
  const [x,y,neck,a,b,c,d,nose,,mouth,,chin,,nearEye,farEye]=r
  assert(r.every(Number.isFinite))
  near(neck,500);near(b,d)
  const mirror=rows.find(k=>k[0]===-x && k[1]===y)
  near(a+mirror[5],1000)
  for(const i of [7,9,11])near(r[i]+mirror[i],1000)
  if(x){
   assert(Math.sign(x)*(nose-mouth)>1 && Math.sign(x)*(mouth-chin)>1)
   assert(nearEye>farEye && farEye>17)
  }else near((a+c)/2,500)
  if(y)assert(Math.sign(y)*(rows[5][4]-b)>10)
 }
 fs.writeFileSync('logs/head-'+engine+'-1.27.csv',csv)
 console.log(engine,rows.length,'poses verified')
}
// Composite complete renders only, with identical framing and no retouching.
const w=440,g=6,W=3*w+2*g,H=2*w+2*58+g
const items=[]
for(const [i,dir] of [before,studio].entries()){
 const y=i*(w+58+g)
 const title=i?'1.27   /   Calibrated head turns':'1.27   /   Original head turns'
 const svg=`<svg width="${W}" height="58" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#20263d"/><g font-family="DejaVu Sans" fill="#fff" font-size="22" font-weight="bold"><text x="24" y="37">${title}</text><text x="${W-24}" y="37" text-anchor="end" fill="#ffbbd6">HUANGUANG</text></g></svg>`
 items.push({input:Buffer.from(svg),left:0,top:y})
 for(const [j,k] of [5,7,14].entries())items.push({input:await sharp(png(dir,k)).resize(w,w).png().toBuffer(),left:j*(w+g),top:y+58})
}
await sharp({create:{width:W,height:H,channels:3,background:'#fff'}}).composite(items).webp({quality:95}).toFile('logs/head-1.27.webp')
