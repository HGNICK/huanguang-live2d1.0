// Huanguang • use the LangCore specular role so the reflection can move independently.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {join} from 'node:path'
const dir='characters/huanguang'
const get=f=>JSON.parse(fs.readFileSync(join(dir,f)))
const save=(f,v)=>fs.writeFileSync(join(dir,f),JSON.stringify(v,null,2).replace(/\[[-\d\s,.e+]+\]/g,s=>s.replace(/\s/g,''))+'\n')
const rename=id=>id.replace(/^eye_([LR])_iris_catchlight$/,'eye_$1_highlight_main')
const snap=n=>+n.toFixed(6)
const grid=get('xy-grid.json')
for(const file of ['rig.json','rig-base.json']){
 const rig=get(file)
 assert.equal(rig.version,'1.27.0')
 assert.equal(rig.parts.filter(p=>p.id.endsWith('_iris_catchlight')).length,2,'Start with the 44a7a3d rig')
 for(const p of rig.parts){
  const old=p.id
  p.id=rename(old)
  if(p.id!==old){
   p.name='Eye reflection '+old[4]
   p.nameZh='眼部高光 '+old[4]
   if(file==='rig.json'){
    grid.parts[p.id]=grid.parts[old]
    delete grid.parts[old]
   }
  }
  // Keep the nose tip and lip center fixed. All mouth states share the width gain.
  const nose=p.id==='nose',lip=p.id.startsWith('mouth_')
  if(nose||lip){
   const b=p.bounds,original={...b},w=b.w,h=b.h
   b.w=snap(w*(nose ? .9 : 1.09))
   b.h=snap(h*(nose ? .97 : p.id.startsWith('mouth_closed') ? 1.2 : 1))
   b.x=snap(b.x+(w-b.w)/2)
   b.y=snap(b.y+(h-b.h)/2)
   if(nose)p.opacity=.86
   if(file==='rig.json'){
    const g=grid.parts[p.id]
    for(const [axis,len] of [['x','w'],['y','h']]){
     g[axis]=g[axis].map(v=>snap(b[axis]+(v-original[axis])*b[len]/original[len]))
    }
   }
  }
  if(p.group==='hair'&&p.physicsScale){
   // Temper the most mobile center pieces while letting the long side tips follow.
   const k=p.id.startsWith('hair_side')?1.16:p.id.startsWith('hair_back')?1.06:.96
   p.physicsScale=snap(p.physicsScale*k)
  }
 }
 for(const d of rig.deformers)d.parts=d.parts.map(rename)
 save(file,rig)
}
save('xy-grid.json',grid)
for(const file of ['pack.json','pack-base.json']){
 const pack=get(file)
 pack.render.bangsShadow={alpha:.065,offsetY:1.6}
 Object.assign(pack.render.eyeGaze,{highlightMainX:1.66,highlightMainY:.98})
 fs.writeFileSync(join(dir,file),JSON.stringify(pack,null,2)+'\n')
}
