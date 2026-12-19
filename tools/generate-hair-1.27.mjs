// Huanguang 1.27 • inputs are the published 1.26 hair meshes only.
// Network use is opt-in. Outputs go into a new review directory, never the live rig.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {join,resolve} from 'node:path'
import sharp from 'sharp'

const [base,out,mode,cache]=process.argv.slice(2)
assert(base && out && ['--prepare','--generate','--replay'].includes(mode),
  'Supply a 1.26 checkout, a new directory and --prepare, --generate or --replay CACHE')
const dir=resolve(base,'characters/huanguang')
const rig=JSON.parse(fs.readFileSync(join(dir,'rig.json')))
assert.equal(rig.modelName,'Huanguang')
assert.equal(rig.version,'1.26.0')
const hair=rig.parts.filter(p=>p.group==='hair')
assert.equal(hair.length,51)
const groups=['back','side','bangs']
fs.mkdirSync(out,{recursive:false,mode:0o700})
const write=(file,data)=>fs.writeFileSync(join(out,file),data,{flag:'wx'})
const read=file=>fs.readFileSync(join(out,file))
for(const group of [...groups,'full']){
 const pieces=hair.filter(p=>group==='full'||p.id.startsWith('hair_'+group))
 assert.equal(pieces.length,group==='full'?51:17)
 const inputs=pieces.map(p=>{
  assert.match(p.src,/^parts\/(detail|segments)\/hair_[a-zA-Z0-9_]+\.png$/)
  const input=join(dir,p.src)
  assert.equal(fs.realpathSync(input),input)
  return {input}
 })
 const canvas={width:640,height:600,channels:4,background:'#00000000'}
 write(group+'.png',await sharp({create:canvas}).composite(inputs).png().toBuffer())
}

const endpoint='https://api-cn.routek.ai/v1beta/models/gemini-nano-banana-3:generateContent'
async function request(name,inputs,text,count){
 const parts=inputs.map(bytes=>({inlineData:{mimeType:'image/png',data:bytes.toString('base64')}}))
 const body={contents:[{role:'user',parts:[...parts,{text}]}],generationConfig:{
  responseModalities:['TEXT','IMAGE'],
  thinkingConfig:{thinkingLevel:count===4?'HIGH':'MEDIUM',includeThoughts:false},
  imageConfig:{imageSize:'1K',imageOutputOptions:{mimeType:'image/png'}}
 }}
 let results
 if(mode==='--replay'){
  results=Array.from({length:count},(_,i)=>fs.readFileSync(join(cache,name+'-'+i+'.png')))
 }else{
  const key=process.env.ROUTEK_API_KEY
  assert(key,'Set ROUTEK_API_KEY in the environment')
  const response=await fetch(endpoint,{method:'POST',redirect:'error',signal:AbortSignal.timeout(600000),
   headers:{'Content-Type':'application/json','x-goog-api-key':key},body:JSON.stringify(body)})
  if(!response.ok)throw Error(name+' HTTP '+response.status)
  const json=await response.json()
  results=(json.candidates??[]).flatMap(c=>c.content?.parts??[])
   .filter(p=>!p.thought && p.inlineData?.mimeType==='image/png')
   .map(p=>Buffer.from(p.inlineData.data,'base64'))
 }
 assert.equal(results.length,count,name+' returned the wrong number of images')
 for(const [i,data] of results.entries()){
  write(name+'-'+i+'.png',data)
  if(count===4 && i===0)continue
  const meta=await sharp(data).metadata()
  const opacity=(await sharp(data).stats()).channels[3]
  assert(meta.format==='png' && meta.hasAlpha && Math.abs(meta.width/meta.height-16/15)<.02 &&
   opacity.min===0 && opacity.max>200, name+' invalid transparent layer')
 }
 return results
}
const register=data=>sharp(data).resize(640,600,{fit:'fill'}).png().toBuffer()
if(mode!=='--prepare'){
 const prompts=JSON.parse(fs.readFileSync(new URL('./hair-prompts-1.27.json',import.meta.url)))
 const layers=await request('decompose',['full',...groups].map(n=>read(n+'.png')),prompts.decompose,4)
 for(const [i,group] of groups.entries()){
  const reference=await register(layers[i+1])
  const [paint]=await request('paint_'+group,[reference],prompts[group],1)
  write(group+'-1.27.png',await sharp(paint).resize(640,600,{fit:'fill'}).png({compressionLevel:9}).toBuffer())
 }
}
