// Huanguang only. --bind needs only the checked-in texture. Raw API outputs stay external.
import sharp from 'sharp'
import fs from 'node:fs'
import {resolve,join} from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const [mode,cache,portrait,guide]=process.argv.slice(2)
const dir='characters/huanguang/',texture='parts/segments/face_soft_shade.png'
const read=f=>JSON.parse(fs.readFileSync(dir+f))
const save=(f,r)=>fs.writeFileSync(dir+f,JSON.stringify(r,null,2).replace(/\[[-\d\s,.e+]+\]/g,s=>s.replace(/\s/g,''))+'\n')
const file=i=>join(cache,'shade-'+i+'.png')
if(mode==='--generate'){
 const key=process.env.ROUTEK_API_KEY
 assert(key && cache && !resolve(cache).startsWith(process.cwd()+'/'))
 const inline=(f,hash)=>{
  const data=fs.readFileSync(f)
  assert.equal(createHash('sha256').update(data).digest('hex'),hash,'Expected the reviewed Huanguang input')
  return {inlineData:{mimeType:'image/png',data:data.toString('base64')}}
 }
 const parts=[inline(portrait,'d96f65a8c5d107305682938ad13dc3756cf2572f7b3798705f5d32d1fcaacb52'),inline(guide,'064f2ee75b6b50ba0d7e98c54c4273854ee457a81f85f161bf9c05f4c69e3eab')]
 parts.push({"text":"Work ONLY on the first image, a 720 by 720 square neutral frontal portrait. Image 2 is a guide for the type of eyes only, not their positions. Perform precise shading decomposition and restoration for an anime Live2D avatar. Return TWO independent transparent PNG layers with NO solid character or background whatsoever. Keep the full square canvas and all registration and padding exactly as in the FIRST image. First PNG: only the soft warm dusty rose and mauve cast shadow directly underneath the white fringe (bangs) on the forehead and temples. Continue the faint shading smoothly where washed out. Follow the tips of the original fringe with very soft diffused edges, shadow only. Second PNG: only the feathered soft peach rose shadow washes just behind both eyes, above the upper eyelids and below the outer corners of the lower lids. These are pale translucent, blurred soft airbrush gradients. Omit all linework, eyes, nose, brows, lashes, hair, white base, face, clothing or skin base in both outputs. Do not depict any solid shapes. The layers should have large transparent margins with only the soft shadow pixels remaining. No sketch, collage, labels or checkerboard."})
 const generationConfig={"responseModalities":["TEXT","IMAGE"],"thinkingConfig":{"thinkingLevel":"MINIMAL","includeThoughts":false},"imageConfig":{"imageSize":"1K","imageOutputOptions":{"mimeType":"image/png"}}}
 fs.mkdirSync(cache,{mode:0o700})
 const res=await fetch('https://api-cn.routek.ai/v1beta/models/gemini-nano-banana-3:generateContent',{
  method:'POST',redirect:'error',signal:AbortSignal.timeout(600000),
  headers:{'x-goog-api-key':key,'Content-Type':'application/json'},
  body:JSON.stringify({contents:[{role:'user',parts}],generationConfig})})
 assert(res.ok,'Shade HTTP '+res.status)
 const layers=(await res.json()).candidates.flatMap(c=>c.content.parts)
  .filter(p=>!p.thought).map(p=>p.inlineData??p.inline_data).filter(Boolean)
 assert.equal(layers.length,2)
 layers.forEach((p,i)=>fs.writeFileSync(file(i),Buffer.from(p.data,'base64'),{flag:'wx',mode:0o600}))
}else if(mode==='--compose'){
 const layers=[]
 for(let i=0;i<2;i++){
  const image=sharp(file(i))
  const {format,width,height,hasAlpha}=await image.metadata()
  assert(format==='png' && width===height && hasAlpha)
  const alpha=await image.extractChannel('alpha').raw().toBuffer()
  const mass=alpha.reduce((a,b)=>a+b,0)/(width*height*255)
  assert(mass>.001 && mass<.05)
  const input=await sharp(file(i)).resize(720,720).blur(i?2.45:3.1).png().toBuffer()
  layers.push({input})
 }
 await sharp({create:{width:720,height:720,channels:4,background:'#00000000'}}).composite(layers).png({compressionLevel:9}).toFile(dir+texture)
}else if(mode==='--bind'){
 assert(fs.existsSync(dir+texture))
 // Invert the 4.8x portrait camera, including the neutral vertical offset.
 const id='face_soft_shade',bounds={x:340.625,y:.17833,w:318.75,h:318.75}
 const grid=read('xy-grid.json')
 for(const f of ['rig.json','rig-base.json']){
  const r=read(f),face=r.parts.find(p=>p.id==='face_base')
  assert.equal(r.version,'1.27.0')
  assert(r.parts.length===127 && !r.parts.some(p=>p.id===id || p.id==='headphones'))
  const p={id,group:'face',name:'Fringe and eyelid shading',nameZh:'刘海与眼周柔影',zIndex:63.5,pivot:[500,185.92],meshCols:32,meshRows:32,bounds,src:texture,visible:f==='rig.json',opacity:.57,clipBy:face.id}
  r.parts.splice(r.parts.indexOf(face)+1,0,p)
  r.deformers.find(d=>d.id==='face').parts.push(id)
  save(f,r)
  grid.parts[id]={x:Array.from({length:33},(_,i)=>+(bounds.x+i*bounds.w/32).toFixed(6)),y:Array.from({length:33},(_,i)=>+(bounds.y+i*bounds.h/32).toFixed(6)),pivot:p.pivot,grip:null,group:p.group,z:p.zIndex}
 }
 save('xy-grid.json',grid)
 const pack=dir+'pack.json'
 fs.writeFileSync(pack,fs.readFileSync(pack,'utf8').replaceAll('127-part','128-part').replaceAll('127 部件','128 部件').replaceAll('127パーツ','128パーツ').replaceAll('127개','128개'))
}else throw Error('Use --generate NEW_CACHE FRONT EYES, --compose REVIEWED_CACHE or --bind')
