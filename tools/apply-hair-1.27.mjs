// Huanguang / Misakago langcore-live2d-studio. Apply registered API paint only.
// Usage from project root: node tools/apply-hair-1.27.mjs /path/to/1.26-checkout
import fs from 'node:fs'
import sharp from 'sharp'
import assert from 'node:assert/strict'
import {join,resolve} from 'node:path'
const root='characters/huanguang'
assert(process.argv[2], 'Supply the 1.26.0 checkout')
const base=resolve(process.argv[2],root)
const rig=JSON.parse(fs.readFileSync(join(base,'rig.json')))
assert.equal(rig.version,'1.26.0')
const read=async file=>sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true})
for(const key of ['back','side','bangs']){
 const parts=rig.parts.filter(p=>p.group==='hair'&&p.id.startsWith('hair_'+key))
 assert.equal(parts.length,17)
 const paint=await read(join(root,'source',key+'-1.27.png'))
 for(const part of parts){
  const {data,info}=await read(join(base,part.src))
  assert.equal(paint.info.width,info.width)
  assert.equal(paint.info.height,info.height)
  // All hair planes share the same UV space. Preserve the mesh alpha byte for byte.
  // Favor the original paint where the API return is translucent or missing.
  for(let i=0;i<data.length;i+=4){
   if(!data[i+3])continue
   const a=.88*(paint.data[i+3]/255)**2
   for(let c=i;c<i+3;c++)data[c]=Math.round(a*paint.data[c]+(1-a)*data[c])
  }
  await sharp(data,{raw:info}).png({compressionLevel:9}).toFile(join(root,part.src))
 }
}
