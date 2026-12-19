// Huanguang • Misakago/langcore-live2d-studio
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
const read=p=>JSON.parse(fs.readFileSync(p))
const d='characters/huanguang/'
const rig=read(d+'rig-ikaros.json'),front=read(d+'rig.json')
const body=front.parts.slice(0,front.parts.findIndex(p=>p.id==='hair_back_core'))
assert.deepEqual(rig.parts.slice(0,body.length),body)
assert.deepEqual(rig.head9Axis.groups,front.head9Axis.groups)
const rows=read(path.join(process.argv[2],'poses.json'))
const ids=new Set(rig.parts.map(p=>p.id))
assert.equal(ids.size,rig.parts.length)
assert.ok(ids.size<=128)
assert.equal(Object.keys(rows).length,23)
for(const p of rig.parts){
 assert(fs.existsSync(d+p.src))
 if(p.grip)assert(ids.has(p.grip.part))
 if(p.clipBy)assert(ids.has(p.clipBy))
}
const csv=['pose,neck_x,iris_R_x,iris_R_y,iris_L_x,iris_L_y,root_error']
for(const [name,{neck,points}] of Object.entries(rows)){
 assert.equal(neck,500)
 const l=points.eye_L_iris,r=points.eye_R_iris
 if(!l||!r)continue
 let error=0
 for(const p of rig.parts.filter(t=>t.group==='hair'&&t.grip)){
  const a=points[p.id]
  if(a&&points[p.grip.part])error=Math.max(error,Math.hypot(a[2]-a[6],a[3]-a[7]))
 }
 assert(error<.01,name+' grip '+error)
 assert(l[0]>r[0])
 csv.push([name,neck,...r.slice(0,2),...l.slice(0,2),error].join(','))
}
for(const eye of ['eye_L_iris','eye_R_iris']){
 const at=(x,y,i)=>rows['yaw'+x+'pitch'+y].points[eye][i]
 for(const v of [-30,0,30]){
  assert(at(-30,v,0)<at(0,v,0)&&at(0,v,0)<at(30,v,0),'yaw '+eye)
  assert(at(v,-30,1)>at(v,0,1)&&at(v,0,1)>at(v,30,1),'pitch '+eye)
 }
}
for(const degrees of [-20,20]){
 const pts=rows['roll'+degrees].points
 assert((pts.eye_L_iris[1]-pts.eye_R_iris[1])*degrees>0,'roll '+degrees)
}
const a=rows['gaze-1'].points,b=rows.gaze1.points
for(const id of ['eye_L_iris','eye_R_iris'])assert(b[id][0]>a[id][0])
for(const id of ['hair_side_R','hair_side_L','hair_back_core','ahoge']){
 const left=rows['sway-1'].points[id],right=rows.sway1.points[id]
 assert(Math.abs(left[0]-right[0])>.05,id)
}
fs.writeFileSync('logs/ikaros-1.28.csv',csv.join('\n')+'\n')
console.log('23 poses and layer views checked.',rig.parts.length,'parts, body unchanged.')
