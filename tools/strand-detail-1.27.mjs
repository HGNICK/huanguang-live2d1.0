// Huanguang 1.27. Only Routek segments the paintings. The live meshes retain their alpha.
// --generate creates a private cache. --register saves normalized alpha maps from a reviewed cache.
// --apply uses the checked-in maps with the published 44a7a3d baseline, offline.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {resolve,join} from 'node:path'
import sharp from 'sharp'
const [mode,arg]=process.argv.slice(2)
assert(arg && ['--generate','--register','--apply'].includes(mode))
const dir='characters/huanguang',cache=resolve(arg)
const rig=JSON.parse(fs.readFileSync(join(dir,'rig.json')))
assert.equal(rig.version,'1.27.0')
if(mode==='--generate'){
 assert(process.env.ROUTEK_API_KEY && !cache.startsWith(process.cwd()+'/'))
 fs.mkdirSync(cache,{mode:0o700})
}
const read=f=>sharp(f).ensureAlpha().raw().toBuffer({resolveWithObject:true})
for(const row of ['back','side','bangs']){
 const art=join(dir,'source',row+'-1.27.png')
 const masks=['ink','shine'].map(kind=>join(dir,'source',row+'-'+kind+'-1.27.png'))
 const file=i=>join(cache,row+'-'+i+'.png')
 if(mode==='--generate'){
 const text='Segment this one existing anime hair texture. No redesign or repainting. Preserve the original canvas, empty space on all sides and the exact pose and thickness of each lock. Return two separate PNG images with transparent backgrounds at the SAME coordinates and aspect ratio as the source. First image: ONLY the fine dark ink strand lines and thin internal shadow strokes separating the locks, remove all hair fills, light strands and shine. Second image: ONLY the existing bright specular highlights and long white hair shine strokes, remove all other colors, lines and solid hair fills. No heads, no ornaments, labels, outlines around the canvas, background color, checkerboard or grid. Alignment is critical; both images will be used as alpha masks on the original hair.'
 const j={contents:[{role:'user',parts:[{inlineData:{mimeType:'image/png',data:fs.readFileSync(art).toString('base64')}},{text}]}],generationConfig:{responseModalities:['TEXT','IMAGE'],thinkingConfig:{thinkingLevel:'MINIMAL',includeThoughts:false},imageConfig:{imageSize:'1K',imageOutputOptions:{mimeType:'image/png'}}}}
  const res=await fetch('https://api-cn.routek.ai/v1beta/models/gemini-nano-banana-3:generateContent',{
   method:'POST',redirect:'error',headers:{'x-goog-api-key':process.env.ROUTEK_API_KEY,'Content-Type':'application/json'},
   body:JSON.stringify(j),signal:AbortSignal.timeout(600000)})
  assert(res.ok,row+' HTTP '+res.status)
  const outputs=(await res.json()).candidates.flatMap(c=>c.content.parts).filter(p=>!p.thought)
   .map(p=>p.inlineData??p.inline_data).filter(Boolean)
  assert.equal(outputs.length,2)
  outputs.forEach((p,i)=>fs.writeFileSync(file(i),Buffer.from(p.data,'base64'),{flag:'wx',mode:0o600}))
 }else if(mode==='--register'){
  for(const [i,out] of masks.entries()){
   const image=sharp(file(i))
   const {width,height,format,hasAlpha}=await image.metadata()
   assert(format==='png' && hasAlpha && width/height===16/15)
   const {data}=await image.resize(640,600).ensureAlpha().raw().toBuffer({resolveWithObject:true})
   let sum=0,mass=0
   for(let k=0;k<data.length;k+=4){
    sum+=data[k]*data[k+3];mass+=data[k+3]
   }
   assert(mass>255*100 && mass<255*640*600*.18)
   assert(i===0?sum/mass<185:sum/mass>190,'Unexpected API layer order')
   await sharp(file(i)).resize(640,600).extractChannel('alpha').toColourspace('b-w').png({compressionLevel:9}).toFile(out)
  }
 }else{
  assert(cache!==process.cwd())
  const [ink,shine]=await Promise.all(masks.map(p=>sharp(p).greyscale().raw().toBuffer()))
  const meshes=rig.parts.filter(p=>p.group==='hair'&&p.id.startsWith('hair_'+row))
  assert.equal(meshes.length,17)
  for(const p of meshes){
   const path=join(dir,p.src), {data,info}=await read(join(cache,path))
   assert(info.width===640&&info.height===600&&info.channels===4)
   assert(ink.length===info.width*info.height&&shine.length===ink.length)
   // Keep fine linework cool at the crown and preserve the pink tips.
   // Apply the identical full-plane coordinates on both sides of each shared edge.
   for(let j=0;j<ink.length;j++){
    const i=j*4
    if(!data[i+3])continue
    const light=(data[i]*.3+data[i+1]*.6+data[i+2]*.1)/255
    const line=ink[j]/255*(.18+.10*(1-light))
    const glint=shine[j]/255*.46*light
    for(let c=0;c<3;c++){
     const v=data[i+c],dark=Math.min(v,[69,42,74][c])
     data[i+c]=Math.round(v+(dark-v)*line+(255-v)*glint*(1-line))
    }
   }
   await sharp(data,{raw:info}).png({compressionLevel:9}).toFile(path)
  }
 }
}
