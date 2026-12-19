// Compare the WebGL renders produced by render.mjs and tools/turns.mjs.
import sharp from 'sharp'
import fs from 'node:fs'
const [old,now,turns]=process.argv.slice(2)
async function plate(file,cols,w,h,entries){
 const layers=[]
 for(const [i,[name,path]] of entries.entries()){
  const left=i%cols*w,top=Math.floor(i/cols)*(h+48)
  const input=await sharp(path).resize(w,h,{fit:'contain',background:'#eff3f8'}).flatten({background:'#eff3f8'}).png().toBuffer()
  const title=Buffer.from(`<svg width="${w}" height="48" xmlns="http://www.w3.org/2000/svg"><text x="${w/2}" y="32" font-family="DejaVu Sans" font-size="19" text-anchor="middle" fill="#253b55">${name}</text></svg>`)
  layers.push({input,left,top:top+48},{input:title,left,top})
 }
 await sharp({create:{width:w*cols,height:(h+48)*Math.ceil(entries.length/cols),channels:3,background:'#fff'}}).composite(layers).webp({quality:94}).toFile(new URL('../'+file+'-1.26.webp',import.meta.url).pathname)
}
await plate('base',4,400,612,[['1.25 · Front',old+'/rest.png'],['1.26 · Mannequin',now+'/base.png'],['1.26 · Mannequin + outfit',now+'/under.png'],['1.26 · Default',now+'/rest.png']])
await plate('elbows',4,400,612,[['Right · Base',now+'/baseR.png'],['Right · Dressed',now+'/defaultR.png'],['Left · Base',now+'/baseL.png'],['Left · Dressed',now+'/defaultL.png']])
await plate('face',4,420,420,[old,now].flatMap((d,i)=>['front','wink','round','blink'].map(k=>['1.'+(25+i)+' · '+k,d+'/'+k+'.png'])))
await plate('turns',3,420,420,[4,0,2,9,5,7,14,10,12].map((id,i)=>[['Left','Center','Right'][i%3]+' / '+['Up','Level','Down'][Math.floor(i/3)],turns+'/'+String(id).padStart(2,'0')+'.png']))
