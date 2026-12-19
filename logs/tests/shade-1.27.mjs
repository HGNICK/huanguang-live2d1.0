// Huanguang / Misakago LangCore. Compare identical WebGL poses with and without the wash.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import {join} from 'node:path'
const [base,old,off,on]=process.argv.slice(2)
const model='characters/huanguang'
const get=(d,f)=>JSON.parse(fs.readFileSync(join(d,model,f)))
const raw=f=>sharp(f).ensureAlpha().raw().toBuffer()
const png=(d,i)=>join(d,'0'+i+'.png')
const grid=get('.','xy-grid.json')
for(const file of ['rig.json','rig-base.json']){
 const a=get(base,file),r=get('.',file),dress=file==='rig.json'
 assert.equal(r.parts.length,128)
 assert.equal(r.parts.filter(p=>p.visible).length,dress?111:17)
 assert.equal(r.parts.filter(p=>p.group==='hair').length,51)
 const part=id=>r.parts.find(p=>p.id===id)
 assert(!part('headphones'))
 const shade=part('face_soft_shade')
 assert.equal(shade.visible,dress)
 assert.equal(shade.clipBy,'face_base')
 assert(part(shade.clipBy).zIndex<shade.zIndex && shade.zIndex<part('eye_R_sclera').zIndex)
 for(const s of ['R','L'])assert.equal(part('eye_'+s+'_highlight_main').clipBy,'eye_'+s+'_sclera')
 assert.deepEqual(r.deformers.flatMap(d=>d.parts).sort(),r.parts.filter(p=>['face','hair','head'].includes(p.group)).map(p=>p.id).sort())
 assert.deepEqual(Object.keys(grid.parts).sort(),r.parts.map(p=>p.id).sort())
 let changed=0
 for(const p of a.parts){
  const q=part(p.id.replace('_iris_catchlight','_highlight_main'))
  assert(q,p.id);assert.equal(q.src,p.src)
  assert.deepEqual(q.pivot,p.pivot)
  assert.deepEqual(q.grip,p.grip)
  if(!dress)continue
  const path=join(model,p.src)
  if(p.group!=='hair'){
   assert(fs.readFileSync(join(base,path)).equals(fs.readFileSync(path)),p.id)
   continue
  }
  const [a,b]=await Promise.all([raw(join(base,path)),raw(path)])
  assert.equal(a.length,b.length)
  for(let j=0;j<b.length;j+=4){
   if(b[j+3]!==a[j+3])throw Error('Hair alpha changed '+p.id)
   if(b[j+3] && (b[j]!==a[j]||b[j+1]!==a[j+1]||b[j+2]!==a[j+2]))changed++
  }
 }
 if(dress)console.log('Hair texels with new color',changed)
}
const csv=['pose,changed_pixels,peak_channel_delta,forehead,screen_left_eye,screen_right_eye']
for(let i=0;i<8;i++){
 const [a,b]=await Promise.all([raw(png(off,i)),raw(png(on,i))])
 let max=0,n=0,L=0,R=0,T=0
 for(let j=0;j<a.length;j+=4){
  const d=Math.max(...[0,1,2].map(c=>Math.abs(a[j+c]-b[j+c])))
  max=Math.max(max,d)
  if(d<=2)continue
  n++
  const x=j/4%720,y=Math.floor(j/4/720)
  assert(x>100&&x<620&&y>120&&y<545,'Unexpected change outside face at '+x+','+y)
  if(i===0){
   if(y<379)T++
   if(y>=379&&y<=462)x<360?L++:R++
  }
 }
 assert(n>500 && max<80,'Missing or excessive shading')
 if(!i)assert(Math.min(T,L,R)>200)
 csv.push([i,n,max,...(i===0?[T,L,R]:['','',''])].join(','))
}
fs.writeFileSync('logs/detail-shade-1.27.csv',csv.join('\n')+'\n')
const metrics=fs.readFileSync(join(on,'detail.csv'),'utf8')
const rows=metrics.trim().split('\n').slice(1).map(l=>l.split(',').map(Number))
assert.equal(rows.length,8)
assert(rows.every(row=>row.every(Number.isFinite)&&row[3]===500))
assert.equal(rows[2][1],rows[2][2])
assert(rows[3][2]===1&&rows[3][1]<.1)
assert(rows[4][2]===0&&rows[4][1]===0)
assert(Math.abs(rows[6][4])>.05&&Math.abs(rows[6][4]+rows[7][4])<.01)
fs.writeFileSync('logs/detail-poses-1.27.csv',metrics)
async function plate(name,dirs,labels,poses,w){
 const margin=5,h=56,W=w*poses.length+margin*(poses.length-1)
 const pieces=[]
 for(let k=0;k<dirs.length;k++){
  const top=k*(h+w+margin)
  pieces.push({left:0,top,input:Buffer.from(`<svg width="${W}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#273347"/><text x="22" y="36" fill="#ffffff" font-family="DejaVu Sans" font-size="22" font-weight="bold">${labels[k]}</text><text x="${W-22}" y="35" fill="#ffbdd2" text-anchor="end" font-family="DejaVu Sans" font-size="19">HUANGUANG  /  1.27</text></svg>`)})
  for(const [j,id] of poses.entries())pieces.push({input:await sharp(png(dirs[k],id)).resize(w,w).png().toBuffer(),top:top+h,left:j*(w+margin)})
 }
 await sharp({create:{width:W,height:2*(w+h)+margin,channels:3,background:'#fff'}}).composite(pieces).webp({quality:97}).toFile('logs/'+name+'-1.27.webp')
}
await plate('detail',[old,on],['Previous build','Refined hair, eye reflections and blink response'],[0,1,2],464)
await plate('shading',[off,on],['Shading off','Soft fringe and eyelid shading'],[0,4],620)
console.log(csv.join('\n'))
