// Huanguang 1.26 · compare against the supplied Misakago / LangCore renderer.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
const dir=process.argv[2],old=process.argv[3]
const poses=JSON.parse(fs.readFileSync(dir+'/poses.json'))
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
const rows=['mode,driven,wrist_travel,idle_travel,base_to_glove_error,neck_x']
for(const side of ['R','L']){
 const other=side==='R'?'L':'R'
 for(const [mode,start] of [['base','base'],['default','rest'],['both','under']]){
  const row=poses[mode+side],rest=poses[start]
  const wrist=(pose,s,base=mode==='base')=>pose.points['hand_'+s+(base?'_base':'')].slice(2,4)
  const travel=dist(wrist(row,side),wrist(rest,side))
  const idle=dist(wrist(row,other),wrist(rest,other))
  const error=dist(wrist(poses['both'+side],side,true),wrist(poses['both'+side],side,false))
  assert.ok(travel>80 && idle<.01 && error<.05 && Math.abs(row.neck-500)<.01)
  rows.push([mode,side,travel.toFixed(5),idle.toFixed(5),error.toFixed(5),row.neck].join(','))
 }
}
assert.equal(Object.keys(poses.base.points).length,17)
const raw=async path=>sharp(path).ensureAlpha().raw().toBuffer()
const base=await raw(dir+'/base.png')
let empty=0
for(let y=120;y<1160;y++){
 let ink=0
 for(let x=0;x<800;x++)ink+=base[4*(y*800+x)+3]>128
 if(!ink)empty++
}
assert.equal(empty,0)
if(old){
 const [before,after,both]=await Promise.all([old+'/rest.png',dir+'/rest.png',dir+'/under.png'].map(raw))
 let total=0,err=0,outside=0
 for(let i=0;i<after.length;i+=4){
  if(both[i+3]>128 && after[i+3]<32)outside++
  if(i<4*800*240)continue
  if(before[i+3]||after[i+3]){
   total++
   for(let c=0;c<4;c++)err+=Math.abs(before[i+c]-after[i+c])
  }
 }
 console.log('Dressed body mean absolute RGBA error (0–255)',err/total/4,'forced overlay exposed pixels',outside)
}
console.log(rows.join('\n'))
const version=JSON.parse(fs.readFileSync(new URL('../../characters/huanguang/rig.json',import.meta.url))).version
assert.match(version,/^\d+\.\d+\.\d+$/)
fs.writeFileSync(new URL('../joints-'+version.split('.').slice(0,2).join('.')+'.csv',import.meta.url),rows.join('\n')+'\n')
