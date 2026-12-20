// Huanguang · Misakago/langcore-live2d-studio. Run from the project root with Node 24 and sharp.
// Input is the unmodified 7ec6aa3 checkout. Both new PNGs contain Huanguang art only.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {join,resolve} from 'node:path'
import sharp from 'sharp'
const baseline=process.argv[2], dir='characters/huanguang'
assert(baseline && resolve(baseline)!==resolve('.'))
const src=f=>join(baseline,dir,f),out=f=>join(dir,f)
const read=f=>JSON.parse(fs.readFileSync(src(f)))
const rig=read('rig.json'),parts=new Map(rig.parts.map(p=>[p.id,p]))
assert(rig.version==='1.27.0'&&parts.size===128&&!parts.has('headphones'))
const W=640,H=600,N=W*H,raw={width:W,height:H,channels:4}
const rgba=async path=>{
 const {data,info}=await sharp(path).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 assert(info.width===W&&info.height===H&&info.channels===4)
 return data
}
const paint=await rgba(out('source/fringe-cel-1.27.png'))
const strands=await rgba(out('source/fringe-ribbons-1.27.png'))
const hair=rig.parts.filter(p=>p.group==='hair')
const tex=new Map(await Promise.all(hair.map(async p=>[p.id,await rgba(src(p.src))])))
const clamp=x=>Math.min(1,Math.max(0,x))
const fine=p=>parts.get(p.id+'_fine26')
const locks=hair.filter(fine)
assert.equal(locks.length,24)
// Fit the complete API matte once, maximizing support across all eight fringe pairs.
// No hand-drawn regions or per-strand crops. Suppress the low-alpha generative haze.
const parents=locks.filter(p=>p.id.startsWith('hair_bangs')).map(p=>tex.get(p.id))
const active=[]
for(let i=0;i<N;i++)if(strands[4*i+3]>128)active.push(i)
assert(active.length>1000&&active.length<20000)
let best={score:-Infinity}
for(let s=94;s<=106;s+=2)for(let x=-10;x<=10;x+=2)for(let y=-12;y<=4;y+=2){
 const hits=parents.map(()=>0)
 for(let k=0;k<active.length;k+=3){
  const i=active[k],j=(Math.floor(i/W)+y)*W+Math.round((i%W-W/2)*s/100+W/2+x)
  for(let m=0;m<parents.length;m++)if(parents[m][4*j+3]>=125)hits[m]++
 }
 const score=hits.reduce((a,v)=>a+Math.log(1+v),0)-.012*(Math.abs(s-100)+Math.abs(x)+Math.abs(y))
 if(score>best.score)best={score,s,x,y,hits}
}
console.log('Registration',best)
const maps={}
for(const r of ['side','back','bangs']){
 maps[r]=await Promise.all(['ink','shine'].map(k=>sharp(src('source/'+r+'-'+k+'-1.27.png')).greyscale().raw().toBuffer()))
}
const byte=x=>Math.max(0,Math.min(255,Math.round(x)))
const snap=x=>+x.toFixed(6)
const maxAlpha=b=>b.reduce((a,v,j)=>j%4===3?Math.max(a,v):a,0)
const rows=['parent,api_support_pixels,prior_strong_pixels,new_strong_pixels,parent_motion,filament_motion']
for(const p of hair){
 const row=p.id.split('_')[1],d=tex.get(p.id)
 if(row!=='bangs')continue
 // Transfer interior ink and light only. Keep the original silhouette and the existing pink dye.
 for(let i=0;i<N;i++){
  const j=i*4
  if(!d[j+3])continue
  const mix=clamp((paint[j+3]-120)/135)*.84*clamp((d[j+1]-100)/68)
  for(let c=0;c<3;c++)d[j+c]=byte(d[j+c]+(paint[j+c]-d[j+c])*mix)
 }
}
for(const p of locks){
 const q=fine(p),a=tex.get(p.id),b=tex.get(q.id),row=p.id.split('_')[1]
 const [ink,shine]=maps[row]
 const translucent=maxAlpha(a)<255
 let touched=0,was=0,now=0
 for(let i=0;i<N;i++){
  const j=i*4
  if(b[j+3]>=128)was++
  // The opaque parent remains under the moving segment. Source-over alpha is invariant,
  // even along the anti-aliased outer edge. Do not duplicate the silhouette.
  if((a[j+3]===255&&b[j+3]===0)||(translucent&&a[j+3]>50)){
   const k=((Math.floor(i/W)-best.y)*W+Math.round((i%W-W/2-best.x)*100/best.s+W/2))*4
   const m=row==='bangs'?clamp(((strands[k+3]||0)-86)/151):0
   const line=ink[i]/255,glow=shine[i]/255
   const strength=Math.max(m,clamp((Math.max(glow,line)-.22)/.68))
   if(strength>.04){
    for(let c=0;c<3;c++){
     const v=a[j+c],shadow=[79,44,83][c]
     const v2=v+(Math.min(v,shadow)-v)*line*.32+(255-v)*glow*.64
     b[j+c]=byte(v2+((strands[k+c]??v)-v2)*m*.42)
    }
    if(translucent){
     // Move coverage to the child using inverse source-over, preserving net opacity.
     const coverage=b[j+3]+a[j+3]*(1-b[j+3]/255)
     const alpha=byte(b[j+3]+(coverage-b[j+3])*strength*.94)
     a[j+3]=byte((coverage-alpha)/(1-alpha/255))
     b[j+3]=alpha
    }else b[j+3]=byte(255*strength)
    touched++
   }
  }
  if(b[j+3]>=128)now++
 }
 // Give fringe ribbons a little more freedom. Limit the differential on long pink tips.
 const ratio=row==='bangs'?1.19:row==='side'?1.087:1.074
 q.physicsScale=snap(p.physicsScale*(ratio+.018*Math.min(1,touched/950)))
 rows.push([p.id,touched,was,now,p.physicsScale,q.physicsScale].join(','))
}
for(const p of hair){
 const data=tex.get(p.id)
 if(data.equals(await rgba(src(p.src))))continue
 await sharp(data,{raw}).png({compressionLevel:9}).toFile(out(p.src))
}
fs.writeFileSync('logs/ribbons-1.27.csv',rows.join('\n')+'\n')
// Same curvature for lids, iris masks, eyebrows, blush and soft shading.
// Rotate the eye line with combined yaw/pitch. Give the bridge and chin separate depths.
const order=['downLeft','down','downRight','left','center','right','upLeft','up','upRight']
for(const name of ['rig.json','rig-base.json']){
 const r=read(name), h=r.head9Axis
 for(const p of r.parts)if(p.group==='hair')p.physicsScale=parts.get(p.id).physicsScale
 const span=r.eyeLCenter[0]-r.eyeRCenter[0],unit=span/68.4
 for(const [n,key] of order.entries()){
  const yaw=n%3-1,pitch=Math.floor(n/3)-1
  const face=h.groups.face[key],head=h.groups.head[key],nose=h.parts.nose[key]
  for(let i=0;i<16;i++){
   const row=i>>2,u=(i%4)*2/3-1,q=Math.abs(u)===1?1:-1/3
   const turn=yaw*unit*(1-.08*Math.abs(pitch)),profile=[.1,.9,1,.75][row]
   face.dx[i]=snap(face.dx[i]+profile*(turn*(.36-2.4*q)-Math.abs(turn)*1.74*u))
   face.dy[i]=snap(face.dy[i]+profile*(pitch*turn*u*5.5+pitch*unit*(1.9*q-1.45)))
   nose.dx[i]=snap(nose.dx[i]+turn*1.4)
   nose.dy[i]=snap(nose.dy[i]-.86*pitch*unit)
   head.dx[i]=snap(head.dx[i]-turn*[0,0,.42,1.35][row]*(1-q))
   head.dy[i]=snap(head.dy[i]+pitch*turn*u*[0,.5,2.75,1.3][row]+Math.min(0,pitch)*[0,0,.6,2.65][row]*(1-q))
  }
 }
 for(const d of r.deformers){
  const g=h.groups[d.id==='nose'?'face':d.id]
  d.keyforms.forms=order.map(k=>d.id!=='nose'?g[k]:Object.fromEntries(['dx','dy'].map(axis=>
   [axis,g[k][axis].map((v,i)=>snap(v+h.parts.nose[k][axis][i]))])))
 }
 fs.writeFileSync(out(name),JSON.stringify(r,null,2).replace(/\[[-\d\s,.e+]+\]/g,s=>s.replace(/\s/g,''))+'\n')
}
