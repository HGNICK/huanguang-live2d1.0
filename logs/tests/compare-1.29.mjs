// Huanguang 1.29 / Misakago LangCore Studio. Run in the project root.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'
import assert from 'node:assert/strict'
const [before,after,base]=process.argv.slice(2)
const root='characters/huanguang'
const read=(dir,file)=>fs.readFileSync(path.join(dir,root,file))
const get=(dir,file)=>JSON.parse(read(dir,file))
const rgba=async file=>sharp(file).ensureAlpha().raw().toBuffer()
const pose=JSON.parse(fs.readFileSync(path.join(after,'poses.json')))
const old=JSON.parse(fs.readFileSync(path.join(before,'poses.json')))
assert.equal(Object.keys(pose).length,23)
assert.deepEqual(Object.keys(pose),Object.keys(old))
const rig=get('.','rig.json')
const locks=rig.parts.filter(p=>p.group==='hair')
assert.equal(locks.length,51)
assert.equal(rig.parts.length,128)
for(const file of ['rig.json','rig-base.json']){
 const a=get(base,file),b=get('.',file)
 assert.equal(a.version,'1.27.0')
 assert.equal(b.version,'1.29.0')
 for(const [i,p] of b.parts.entries()){
  if(p.id.startsWith('eye_')||p.id==='nose')p.bounds=a.parts[i].bounds
  if(p.id==='nose')p.opacity=a.parts[i].opacity
 }
 assert.deepEqual({...b,version:a.version},a)
}
const rows=['mesh,nontransparent_pixels,repainted,alpha_changes']
for(const p of rig.parts){
 const a=read(base,p.src),b=read('.',p.src)
 if(p.group!=='hair'){
  assert.equal(!a.equals(b),/^(eye_[LR]_(iris|lashes_upper)|nose)$/.test(p.id),p.id)
  continue
 }
 const x=await rgba(a),y=await rgba(b)
 assert.equal(x.length,y.length)
 let active=0,changed=0,alpha=0
 for(let i=0;i<x.length;i+=4){
  if(x[i+3]!==y[i+3])alpha++
  if(!x[i+3])continue
  active++
  if(x[i]!==y[i]||x[i+1]!==y[i+1]||x[i+2]!==y[i+2])changed++
 }
 assert.equal(alpha,0,p.id)
 assert(changed>0,p.id)
 rows.push([p.id,active,changed,alpha].join(','))
}
fs.writeFileSync('logs/hair-1.29.csv',rows.join('\n')+'\n')
let worst=0
for(const [n,{points,neck}] of Object.entries(pose)){
 assert.equal(neck,500)
 const prev=old[n].points
 for(const [id,v] of Object.entries(points)){
  if(!id.startsWith('eye_')&&id!=='nose')assert.deepEqual(v,prev[id],n+' '+id)
 }
 for(const p of locks){
  const v=points[p.id]
  if(!p.grip||!v||!points[p.grip.part])continue
  worst=Math.max(worst,Math.hypot(v[2]-v[6],v[3]-v[7]))
 }
}
assert(worst<.01)
for(const eye of ['eye_L_iris','eye_R_iris']){
 const at=(x,y,i)=>pose['yaw'+x+'pitch'+y].points[eye][i]
 for(const v of [-30,0,30]){
  assert(at(-30,v,0)<at(0,v,0)&&at(0,v,0)<at(30,v,0))
  assert(at(v,-30,1)>at(v,0,1)&&at(v,0,1)>at(v,30,1))
 }
 assert(pose.gaze1.points[eye][0]>pose['gaze-1'].points[eye][0])
}
const checks=fs.readFileSync(path.join(after,'eyes.csv'),'utf8').trim().split('\n').slice(1)
assert.equal(checks.length,12)
for(const row of checks){
 const [open,gaze,left,right,leaks]=row.split(',').map(Number)
 assert.equal(leaks,0)
 assert(open?left>15&&right>15:left===0&&right===0)
}
fs.copyFileSync(path.join(after,'eyes.csv'),'logs/reflections-1.29.csv')
console.log('23 views, 12 eye cases with highlights, 51 unchanged hair masks. Peak attachment error',worst)
