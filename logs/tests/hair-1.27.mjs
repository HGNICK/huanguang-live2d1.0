// Huanguang 1.27 vs 1.26 • Misakago/langcore-live2d-studio
// Run from the repository with the two local 15-pose output paths and baseline checkout.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import {join} from 'node:path'
const [before,after,baseline]=process.argv.slice(2)
const model='characters/huanguang'
const get=(root,file)=>fs.readFileSync(join(root,model,file))
const rig=(root,name)=>JSON.parse(get(root,name))
const rgba=async input=>sharp(input).ensureAlpha().raw().toBuffer({resolveWithObject:true})
const planes=new Map()
const rows=['part,opaque_or_partial_pixels,changed_rgb_pixels,changed_alpha_pixels']
for(const name of ['rig.json','rig-base.json']){
 const a=rig(baseline,name),b=rig('.',name)
 assert.equal(a.version,'1.26.0')
 assert.equal(b.version,'1.27.0')
 assert.equal(b.parts.length,128)
 assert.deepEqual({...b,version:a.version},a)
 for(const p of b.parts){
  if(p.group!=='hair'){ assert.ok(get('.',p.src).equals(get(baseline,p.src)),p.id);continue }
  if(name==='rig-base.json'){assert.equal(p.visible,false);continue}
  const old=await rgba(get(baseline,p.src)),next=await rgba(get('.',p.src))
  assert.deepEqual(next.info,old.info)
  let active=0,changed=0,alpha=0
  for(let i=0;i<old.data.length;i+=4){
   if(old.data[i+3]!==next.data[i+3])alpha++
   if(old.data[i+3]===0)continue
   active++
   if(!old.data.subarray(i,i+3).equals(next.data.subarray(i,i+3)))changed++
  }
  assert.equal(alpha,0,p.id)
  assert.ok(changed>0,p.id)
  rows.push([p.id,active,changed,alpha].join(','))
  const key=p.id.split('_')[1]
  planes.set(key,(planes.get(key)||0)+1)
 }
}
assert.deepEqual(Object.fromEntries(planes),{back:17,side:17,bangs:17})
const csv=dir=>fs.readFileSync(join(dir,'turns.csv'),'utf8').trim().split('\n')
assert.deepEqual(csv(before),csv(after))
assert.equal(csv(after).length,16)
for(let i=0;i<15;i++){
 const file=String(i).padStart(2,'0')+'.png'
 const a=await rgba(join(before,file)),b=await rgba(join(after,file))
 assert.equal(a.info.width,720)
 assert.equal(a.info.height,720)
 assert.ok(!a.data.equals(b.data),file)
}
fs.writeFileSync('logs/hair-1.27.csv',rows.join('\n')+'\n')
console.log('51 textures, 0 alpha changes, 15 matched landmark sets, both rigs stable.')
