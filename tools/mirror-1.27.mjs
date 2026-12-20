// Huanguang · Misakago/langcore-live2d-studio. Preserve the asymmetric center part.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const dir='characters/huanguang/'
const read=f=>JSON.parse(fs.readFileSync(dir+f))
const save=(f,r)=>fs.writeFileSync(dir+f,JSON.stringify(r,null,2).replace(/\[[-\d\s,.e+]+\]/g,s=>s.replace(/\s/g,''))+'\n')
const grid=read('xy-grid.json')
const report=['group,left_mesh,right_mesh,pivot_error,root_error,scale_difference']
for(const name of ['rig.json','rig-base.json']){
 const rig=read(name),p=rig.parts.filter(t=>t.group==='hair')
 const error=(a,b)=>Math.hypot(a[0]+b[0]-1000,a[1]-b[1])
 const pairs=p.filter(t=>/^hair_(side|back)_/.test(t.id)&&t.pivot[0]<500)
  .map(t=>[t,p.find(v=>v.id.endsWith('_fine26')===t.id.endsWith('_fine26')&&error(v.pivot,t.pivot)===0)])
 for(const suffix of ['','_fine26'])pairs.push(['left','right'].map(side=>p.find(t=>t.id==='hair_bangs_screen_'+side+suffix)))
 assert.equal(pairs.length,18)
 for(const [a,b] of pairs){
  assert(a&&b)
  if(a.id.startsWith('hair_bangs_screen_')){
   for(const [left,right] of [[a.pivot,b.pivot],[a.grip.at,b.grip.at]]){
    left[0]=(left[0]+1000-right[0])/2
    right[0]=1000-left[0]
    left[1]=right[1]=(left[1]+right[1])/2
   }
   for(const t of [a,b]){
    const g=grid.parts[t.id]
    for(const [d,k] of ['x','y'].entries()){
     g[k]=g[k].map(v=>v===g.pivot[d]?t.pivot[d]:v===g.grip.at[d]?t.grip.at[d]:v).sort((u,v)=>u-v)
    }
    Object.assign(g,{pivot:t.pivot,grip:t.grip})
   }
  }
  a.physicsScale=b.physicsScale=+((a.physicsScale+b.physicsScale)/2).toFixed(6)
  const checks=[error(a.pivot,b.pivot),error(a.grip.at,b.grip.at),Math.abs(a.physicsScale-b.physicsScale)]
  assert(checks.every(v=>v===0))
  if(name==='rig.json')report.push([a.id.split('_')[1],a.id,b.id,...checks].join(','))
 }
 for(const s of ['sclera','iris','lashes_upper','lashes_lower','closed','highlight_main','starry']){
  const [a,b]=['L','R'].map(side=>rig.parts.find(t=>t.id==='eye_'+side+'_'+s))
  assert(error(a.pivot,b.pivot)<.001)
  assert(a.bounds.w===b.bounds.w&&a.bounds.h===b.bounds.h)
 }
 assert.equal(rig.parts.find(t=>t.id==='nose').pivot[0],500)
 assert.equal(rig.mouthCenter[0],500)
 if(name==='rig.json'){
  const width=640,height=600,alpha=new Float64Array(width*height)
  for(const t of p){
   const mask=await sharp(dir+t.src).extractChannel(3).raw().toBuffer()
   assert.equal(mask.length,alpha.length)
   for(let i=0;i<alpha.length;i++)alpha[i]+=(1-alpha[i])*mask[i]/255
  }
  const offsets=[]
  for(let i=0;i<height;i++){
   const row=alpha.subarray(i*width,(i+1)*width)
   const start=row.findIndex(v=>v>=.5),end=row.findLastIndex(v=>v>=.5)
   if(end-start>width*.25)offsets.push(Math.abs((start+end+1-width)/4))
  }
  assert(offsets.length>200)
  offsets.sort((a,b)=>a-b)
  console.log('Outer hair midpoint in model units',offsets.length,offsets[Math.floor(offsets.length/2)],offsets[Math.floor(offsets.length*.95)],offsets.at(-1))
 }
 save(name,rig)
}
save('xy-grid.json',grid)
fs.writeFileSync('logs/mirror-1.27.csv',report.join('\n')+'\n')
