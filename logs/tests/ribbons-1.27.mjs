// Huanguang · Misakago/langcore-live2d-studio. Verify animation-layer registration.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {join} from 'node:path'
import sharp from 'sharp'
const [baseline,turns,detail]=process.argv.slice(2)
const dir='characters/huanguang'
const read=(root,f)=>fs.readFileSync(join(root,dir,f))
const rig=root=>JSON.parse(read(root,'rig.json'))
const old=rig(baseline),live=rig('.'),idMap=r=>new Map(r.parts.map(p=>[p.id,p]))
const layers=idMap(live),prior=idMap(old)
assert.equal(layers.size,128)
assert.deepEqual(live.head9Axis.groups.hair,old.head9Axis.groups.hair)
assert.deepEqual(live.head9Axis.groups.face.center,old.head9Axis.groups.face.center)
assert.deepEqual(live.head9Axis.groups.head.center,old.head9Axis.groups.head.center)
assert.deepEqual(live.deformers.flatMap(d=>d.parts).sort(),live.parts.filter(p=>['face','head','hair'].includes(p.group)).map(p=>p.id).sort())
for(const d of live.deformers){
 const h=live.head9Axis,g=h.groups[d.id==='nose'?'face':d.id]
 const keys=['downLeft','down','downRight','left','center','right','upLeft','up','upRight']
 for(const [j,k] of keys.entries())for(const axis of ['dx','dy']){
  const v=d.keyforms.forms[j][axis]
  assert.equal(v.length,16)
  v.forEach((x,i)=>assert(Math.abs(x-g[k][axis][i]-(d.id==='nose'?h.parts.nose[k][axis][i]:0))<1e-5))
 }
}
const alpha=(root,p)=>sharp(read(root,p.src)).extractChannel(3).raw().toBuffer()
const over=(a,b)=>b+a*(1-b/255)
let max=0,total=0
for(const p of live.parts){
 const before=prior.get(p.id)
 if(p.group!=='hair'){
  assert.deepEqual(p,before)
  assert(read('.',p.src).equals(read(baseline,p.src)))
  continue
 }
 if(p.id.startsWith('hair_bangs_screen_')){
  for(const [a,b] of [[p.pivot,before.pivot],[p.grip.at,before.grip.at]])assert(a.every((v,i)=>Math.abs(v-b[i])<=.5))
 }else{
  assert.deepEqual(p.pivot,before.pivot)
  assert.deepEqual(p.grip,before.grip)
 }
 if(p.id.endsWith('_fine26'))continue
 const fine=layers.get(p.id+'_fine26')
 if(!fine){
  assert.equal(p.physicsScale,0)
  assert((await alpha('.',p)).equals(await alpha(baseline,p)))
  continue
 }
 total++
 const [a,b,c,d]=await Promise.all([alpha(baseline,p),alpha(baseline,fine),alpha('.',p),alpha('.',fine)])
 let gained=0
 for(let i=0;i<a.length;i++){
  const x=over(a[i],b[i]),y=over(c[i],d[i])
  assert.equal(x===0,y===0)
  max=Math.max(max,Math.abs(x-y))
  gained+=Number(d[i]>=128)-Number(b[i]>=128)
 }
 assert(gained>0,p.id)
}
assert.equal(total,24)
assert(max<=1)
console.log('24 pairs, maximum source-over alpha difference in bytes',max)
const rows=file=>fs.readFileSync(file,'utf8').trim().split('\n').slice(1).map(line=>line.split(',').map(Number))
if(turns){
 const poses=rows(join(turns,'turns.csv'))
 assert.equal(new Set(poses.map(v=>v.slice(0,2).join())).size,15)
 for(const v of poses){
  assert(v.every(Number.isFinite))
  const [x,y,neck,a,b,c,d,nose,,mouth,,chin,,near,far]=v
  assert.equal(neck,500)
  const mirrored=poses.find(w=>w[0]===-x&&w[1]===y)
  for(const j of [3,5,7,9,11])assert(Math.abs(v[j]+mirrored[j===3?5:j===5?3:j]-1000)<.025)
  assert(Math.abs(b-mirrored[6])<.025)
  if(x){
   assert((nose-mouth)*Math.sign(x)>1&&(mouth-chin)*Math.sign(x)>1)
   assert(near>far&&far>17)
  }
  if(x*y)assert(Math.sign(x*y)*(d-b)>1&&Math.abs(d-b)<4)
  else assert(Math.abs(b-d)<.025)
 }
 console.log('15 mirrored poses, eye depth and chin motion passed')
}
if(detail){
 const frames=rows(join(detail,'detail.csv'))
 assert.equal(frames.length,8)
 for(const v of frames)assert(v[3]===500&&v.every(Number.isFinite))
 console.log('8 expression and gaze renders passed')
}
