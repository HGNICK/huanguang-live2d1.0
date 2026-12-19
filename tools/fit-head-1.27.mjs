// Huanguang 1.27 • Misakago/langcore-live2d-studio FACE_TURN + player 0.8 keyforms.
// Rebuild from the 1.27 bind frame, never from deformed or generated sprites.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import {turnGrid} from './turn-grid.mjs'
const read=path=>JSON.parse(fs.readFileSync(path))
const dir='characters/huanguang/'
const save=(name,data)=>fs.writeFileSync(dir+name,JSON.stringify(data,null,2)
 .replace(/\[[-\d\s,.e+]+\]/g,s=>s.replace(/\s/g,''))+'\n')
const {size,layers:{face,eyes,noseLips}}=read('logs/head-registration-1.27.json')
const order=['downLeft','down','downRight','left','center','right','upLeft','up','upRight']
const snap=n=>+n.toFixed(5)
const compiled=[]
for(const name of ['rig.json','rig-base.json']){
 const r=read(dir+name)
 assert.equal(r.version,'1.27.0')
 const h=r.head9Axis
 r.parts=r.parts.filter(p=>p.id!=='headphones')
 delete h.parts.headphones
 assert.equal(r.parts.length,r.parts.some(p=>p.id==='face_soft_shade')?128:127)
 assert.equal(r.parts.filter(p=>p.group==='hair').length,51)
 const skin=r.parts.find(p=>p.id==='face_base')
 const {data,info}=await sharp(dir+skin.src).extractChannel('alpha').raw().toBuffer({resolveWithObject:true})
 const chin=skin.bounds.y+(Math.floor(data.findLastIndex(a=>a>=128)/info.width)+.5)*skin.bounds.h/info.height
 const span=r.eyeLCenter[0]-r.eyeRCenter[0]
 const eyeY=(r.eyeLCenter[1]+r.eyeRCenter[1])/2
 // Portrait camera at y=149. Remove the neutral renderer's vertical offset.
 const worldY=k=>149+(k/size-.5)*r.canvasHeight/4.45+3.5533
 const apiChin=worldY(face.bottom+.5), lip=worldY(noseLips.bottom+.5)
 assert(Math.abs(apiChin-chin)<1 && Math.abs(lip-r.mouthCenter[1])<2)
 assert(worldY(eyes.top)<eyeY && worldY(eyes.bottom)>eyeY)
 const depth=(chin-eyeY)/span
 r.faceTurn.chinHeight=snap(depth)
 // Bake the depth cue into the face grids only. Turning on the stock per-role
 // hair projection here displaces the three hair planes by different amounts.
 turnGrid(r)
 const nose=h.parts.nose={}
 const jaw=Math.min(span*.04,(apiChin-lip)*.11)
 const tip=Math.min(span*.045,(lip-r.parts.find(p=>p.id==='nose').pivot[1])*.12)
 for(const [n,key] of order.entries()){
  const x=n%3-1,y=Math.floor(n/3)-1, yaw=x*(1-.06*Math.abs(y))
  const skull=h.groups.head[key],features=h.groups.face[key]
  nose[key]={dx:Array(16).fill(snap(tip*yaw)),dy:Array(16).fill(snap(-y*depth*.8))}
  for(let i=0;i<16;i++){
   // Cubic ordinates for horizontal position u and u², as in turn-grid.mjs.
   const row=i>>2,u=(i%4)*2/3-1,q=Math.abs(u)===1?1:-1/3
   // Hold the temples, shorten the far eye and carry every mask with its lid.
   features.dx[i]=snap(features.dx[i]+depth*(yaw*([0,1.6,1.4,0][row]-1.6*q)-1.35*Math.abs(yaw)*u))
   // Jaw trails the lips in yaw. Lift and broaden its lower rim on up turns.
   const lower=[0,0,.28,1][row]
   skull.dx[i]=snap(skull.dx[i]+lower*(-jaw*yaw*(1-q)+y*depth*3.6*u))
   skull.dy[i]=snap(skull.dy[i]-lower*depth*(y>0?1.4*y:2.1*y)*(1-q))
  }
 }
 // The hosted editor consumes groups plus additive part grids. Player 0.8
 // consumes top-level deformers, with X varying fastest. Fuse the constant
 // nose offset to keep the bindings disjoint and leave the hair field intact.
 r.deformers=['head','hair','face','nose'].map(id=>{
  const g=h.groups[id==='nose'?'face':id]
  const parts=r.parts.filter(p=>p.id==='nose'?id==='nose':p.group===id).map(p=>p.id)
  // Keep optional overlays at the end of the binding list, independent of draw order.
  if(parts.includes('face_soft_shade'))parts.push(...parts.splice(parts.indexOf('face_soft_shade'),1))
  const forms=order.map(k=>id!=='nose'?g[k]:Object.fromEntries(['dx','dy'].map(axis=>
   [axis,g[k][axis].map((v,i)=>snap(v+nose[k][axis][i]))])))
  return {id,parts,bounds:g.bounds,keyforms:{axes:['ParamAngleX','ParamAngleY'],keys:[[-30,0,30],[-30,0,30]],forms}}
 })
 compiled.push([name,r])
}
assert.deepEqual(compiled[0][1].deformers,compiled[1][1].deformers)
for(const [name,r] of compiled)save(name,r)
const grid=read(dir+'xy-grid.json')
delete grid.parts.headphones
save('xy-grid.json',grid)
const pack=dir+'pack.json'
const count=compiled[0][1].parts.length
fs.writeFileSync(pack,fs.readFileSync(pack,'utf8').replace(/("tagline": ")12[78]/g,(_,prefix)=>prefix+count))
