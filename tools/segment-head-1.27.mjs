// Huanguang • aligned P2-style API pass. No local segmentation or texture writes.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import {join, resolve} from 'node:path'
import {createHash} from 'node:crypto'
import sharp from 'sharp'

const [mode,portrait,dir]=process.argv.slice(2)
assert(['--generate','--replay'].includes(mode) && dir,'--generate|--replay FRONT.png EXTERNAL_DIRECTORY')
const source=fs.readFileSync(portrait)
const sha256=data=>createHash('sha256').update(data).digest('hex')
assert.equal(sha256(source),'9f76d8345a99b7cef2df0e57e19de7d4d1ea913022b5a5f6c681f620ba3a0588','Expected the reviewed neutral 1.27 portrait')
const file=i=>join(dir,'decompose-'+i+'.png')
if(mode==='--generate'){
 const key=process.env.ROUTEK_API_KEY
 assert(key,'Set ROUTEK_API_KEY privately')
 assert(!resolve(dir).startsWith(process.cwd()+'/'),'Keep raw responses outside the checkout')
 fs.mkdirSync(dir,{mode:0o700})
 const text='Perform image segmentation only on the attached front-facing Huanguang head. Preserve the exact position scale colors and identity of every feature and all transparent padding. Do not change any visible shapes, do not redesign or rescale anything. Return FIVE separate transparent full-canvas registered PNG images in this exact order. 0: residual image with all hair, neck and clothing and no facial features. 1: the bare FACE BASE with exactly its original chin contour, peach skin shading, no eyes, mouth, nose, eyebrows or hair, completing the hidden forehead and cheeks under the other layers. 2: both eyebrows only. 3: both eyes together with whites, all lashes, blue irises and eye highlights only, nothing else. 4: nose tip and closed lip marks only, no skin fill. The 5 images must each be their own aligned transparent layer on the same 1:1 square. Never draw a collage, sheet of thumbnails, labels, checkerboard or extra ears. This is for measuring the original character, not a repaint.'
 const j={contents:[{role:'user',parts:[{inlineData:{mimeType:'image/png',data:source.toString('base64')}},{text}]}],generationConfig:{responseModalities:['TEXT','IMAGE'],thinkingConfig:{thinkingLevel:'MINIMAL',includeThoughts:false},imageConfig:{imageSize:'1K',aspectRatio:'1:1',imageOutputOptions:{mimeType:'image/png'}}}}
 const res=await fetch('https://api-cn.routek.ai/v1beta/models/gemini-nano-banana-3:generateContent',{
  method:'POST',redirect:'error',headers:{'x-goog-api-key':key,'Content-Type':'application/json'},
  body:JSON.stringify(j),signal:AbortSignal.timeout(600000)})
 assert(res.ok,'Segmentation HTTP '+res.status)
 const parts=(await res.json()).candidates[0].content.parts
 const images=parts.filter(p=>!p.thought).map(p=>p.inlineData??p.inline_data).filter(Boolean)
 assert.equal(images.length,5)
 images.forEach((p,i)=>fs.writeFileSync(file(i),Buffer.from(p.data,'base64'),{flag:'wx',mode:0o600}))
}
// Measure alpha extents, never crop layers or sample the private capture.
const layers={}
for(const [i,id] of ['outer','face','brows','eyes','noseLips'].entries()){
 const buf=fs.readFileSync(file(i))
 const {width,height,hasAlpha,format}=await sharp(buf).metadata()
 assert(format==='png' && hasAlpha && width===1024 && height===width,id)
 const alpha=await sharp(buf).extractChannel('alpha').raw().toBuffer()
 let left=width,top=height,right=-1,bottom=-1,count=0
 for(let k=0;k<alpha.length;k++)if(alpha[k]>96){
  const x=k%width,y=Math.floor(k/width)
  left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);count++
 }
 assert(count>0 && count<width*height*.55,id)
 layers[id]={left,top,right,bottom,count}
}
const {outer,face,brows,eyes,noseLips}=layers
assert(outer.top<face.top && face.top<brows.top && brows.bottom<eyes.top &&
 eyes.bottom<noseLips.top && noseLips.bottom<face.bottom && face.bottom<outer.bottom)
for(const p of [face,eyes,brows,noseLips])assert(Math.abs((p.left+p.right+1)/2-512)<6)
console.log(JSON.stringify({portrait:sha256(source),size:1024,layers},null,2))
