// Huanguang / Misakago LangCore NB3 v3. Quantify the head silhouette from
// the stock renderer on its fixed #eef2f8 matte. Ignore faint antialiasing.
import sharp from 'sharp'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
const [before,after]=process.argv.slice(2)
const table=['yaw,pitch,top_before,top_after,eye_y,crown_to_eye_before,crown_to_eye_after,interior_matte_before,interior_matte_after']
for(let i=0;i<15;i++){
 const metrics=[]
 for(const dir of [before,after]){
  const a=await sharp(dir+'/'+String(i).padStart(2,'0')+'.png').removeAlpha().raw().toBuffer()
  const matte=(x,y)=>{const k=3*(x+720*y);return Math.max(Math.abs(a[k]-238),Math.abs(a[k+1]-242),Math.abs(a[k+2]-248))<=8}
  let top=720,inside=0
  for(let y=0;y<390;y++){
   let l=0,r=719
   while(l<720&&matte(l,y))l++
   while(r>=0&&matte(r,y))r--
   if(r-l<24)continue
   top=Math.min(top,y)
   // Count pixels identical to the matte only inside the main hair envelope.
   if(y>180)for(let x=l+5;x<r-5;x++)if(matte(x,y))inside++
  }
  const row=fs.readFileSync(dir+'/turns.csv','utf8').split('\n')[i+1].split(',').map(Number)
  metrics.push({top,inside,row,eye:360+((row[4]+row[6])/2-164)*720*4.43/1530})
 }
 const [b,a]=metrics
 assert.ok(Math.abs(a.eye-b.eye)<.01 && a.top>b.top && a.top<170,'Changed face or crown height')
 table.push([a.row[0],a.row[1],b.top,a.top,a.eye.toFixed(2),(b.eye-b.top).toFixed(2),(a.eye-a.top).toFixed(2),b.inside,a.inside].join(','))
}
fs.writeFileSync(fileURLToPath(new URL('../logs/crown-1.25.csv',import.meta.url)),table.join('\n')+'\n')
