// Huanguang compared with Misakago LangCore NB3 v3. Only renderer frames enter the sheet.
import fs from 'node:fs'
import sharp from 'sharp'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
const dir=process.argv[2],out=fileURLToPath(new URL('../logs/',import.meta.url))
const check=(condition,note)=>assert.ok(condition,note)
const rows=fs.readFileSync(dir+'/turns.csv','utf8').trim().split('\n').slice(1).map(s=>s.split(',').map(Number))
assert.equal(rows.length,15)
for(const [k,a] of rows.entries()){
 const [x,y,n,rx,ry,lx,ly,nx,ny,mx,my,cx,cy,near,far]=a
 const b=rows.find(v=>v[0]===-x&&v[1]===y)
 check(a.every(Number.isFinite)&&Math.abs(n-500)<.01,'Neck anchor')
 check(Math.max(Math.abs(nx+ b[7]-1000),Math.abs(mx+b[9]-1000),Math.abs(cx+b[11]-1000),Math.abs(rx+b[5]-1000),Math.abs(ry-b[6]))<.01,'Asymmetric turn '+k)
 check(Math.max(Math.abs(nx-mx), Math.abs(cx-mx))<.5 && my>ny && cy>my,'Face centerline '+k)
 check(Math.abs(ry-ly)<(x*y===0?.01:.9),'Eye line '+k)
 check(x===0?Math.abs(near-far)<.01:far<near && far>near*.62,'Eye foreshortening '+k)
 if(k%5===2)check(far<rows[k-1][14]&&rows[k-1][14]<rows[k-2][14],'Intermediate eye width')
 if(k>=5)check(cy-my<rows[k-5][12]-rows[k-5][10],'Chin pitch '+k)
}
fs.copyFileSync(dir+'/turns.csv',out+'turns-1.24.csv')
const label=(x,y,s,size=24,fill='#283246',weight=500,anchor='start')=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-size="'+size+'" font-weight="'+weight+'" text-anchor="'+anchor+'">'+s+'</text>'
const width=2000,height=1396
let title='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'" font-family="Noto Sans CJK SC, sans-serif">'
title+=label(48,65,'幻光 · 头部九点对比    /    Head turns and pitch',40,'#252b3b',700)
title+=label(1950,59,'FRONT    /    1.24     •     WEBGL 2',22,'#9a4258',700,'end')
title+=label(48,110,'同一绑定，颈根固定在 X = 500     /     One rig, fixed neck root. Values below are Studio inputs.',23,'#576578')
const layers=[]
for(const [col,i] of [4,3,0,1,2].entries()){
 const x=162+col*362
 title+=label(x+176,172,['−30','−15','正面   /   0','+15','+30'][col],25,'#146860',700,'middle')
 for(let row=0;row<3;row++){
  const y=196+row*364
  if(!col)title+=label(44,y+164,['抬头','平视','低头'][row],28,'#283246',700)+label(44,y+209,['Up  +30','Level  0','Down  −30'][row],20,'#8b435a')
  const input=await sharp(dir+'/'+String(i+5*row).padStart(2,'0')+'.png').resize(352).png().toBuffer()
  layers.push({input,left:x,top:y})
 }
}
title+=label(48,1345,'HGNICK    /    Huanguang Front      ·      Misakago / LangCore Live2D Studio      ·      语核酱 NB3 Live2D v3',20,'#596175')+'</svg>'
layers.push({input:Buffer.from(title)})
await sharp({create:{width,height,channels:3,background:'#fbfaf8'}}).composite(layers).webp({quality:96,smartSubsample:true}).toFile(out+'turns-1.24.webp')
