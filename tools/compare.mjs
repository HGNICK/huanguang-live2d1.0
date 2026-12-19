// Huanguang vs. Misakago LangCore NB3 v3. Composite only actual renderer output.
import sharp from 'sharp'
import {fileURLToPath} from 'node:url'
import fs from 'node:fs'
const [before,after,local]=process.argv.slice(2)
const logs=fileURLToPath(new URL('../logs/',import.meta.url))
const path=(dir,i)=>dir+'/'+String(i).padStart(3,'0')+'.png'
const label=(x,y,s,size=22,fill='#243148',weight=500)=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-size="'+size+'" font-weight="'+weight+'">'+s+'</text>'
for(const [dir,tag] of [[before,'1.23'],[after,'1.24'],[local,'1.24-patched']])fs.copyFileSync(dir+'/checks.csv',logs+'coverage-'+tag+'.csv')
async function layout(id,title,subtitle,names,inputs){
 const isEye=id==='eyes',width=1540,h=isEye?184:448,step=h+12,height=190+step*names.length+56
 const chunks=[]
 let s='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"><g font-family="Noto Sans CJK SC, sans-serif">'
 s+=label(38,48,title,32,'#24263d',700)+label(38,89,subtitle,20,'#716375')
 for(let k=0;k<2;k++)s+=label(218+k*650,146,k?'幻光 1.24   /   REVISED':'幻光 1.23   /   BEFORE',22,k?'#137372':'#994964',700)
 for(const [i,[zh,en]] of names.entries()){
  const y=166+i*step
  s+=label(38,y+h/2-2,zh,23,'#21273a',700)+label(38,y+h/2+31,en,17,'#647082')
  for(let j=0;j<2;j++){
   const crop=isEye?{left:44,top:262,width:632,height:h}:{left:44,top:125,width:632,height:h}
   const input=await sharp(path(j?after:before,inputs[i])).extract(crop).png().toBuffer()
   chunks.push({input,left:218+j*650,top:y})
  }
 }
 s+=label(38,height-27,'HGNICK    /    Huanguang Front     ·     Misakago / LangCore Live2D Studio    ·    语核酱 NB3 Live2D v3    /    WebGL 2',17,'#665e72')+'</g></svg>'
 chunks.push({input:Buffer.from(s)})
 await sharp({create:{width,height,channels:3,background:'#f8f7f5'}}).composite(chunks).webp({quality:96,smartSubsample:true}).toFile(logs+id+'-1.24.webp')
}
await layout('eyes','眼睑与睫毛   /   Eyelid and lash comparison','正视 • 同一组手动参数   /   Front view at identical eye-open and smile values', [['睁眼','100% open'],['轻合','75% open'],['半闭','50% open'],['近闭','25% open'],['自然闭合','Closed'],['微笑闭合','Closed smile']],[0,1,2,3,4,5])
await layout('skin','衣襟与皮肤   /   Jacket and chest comparison','深浅背景 • 左右交替抬臂   /   Matching arm, breath and chest inputs in the supplied Studio', [['静止','At rest'],['抬左臂','Left arm up'],['抬右臂','Right arm up']],[6,10,8])
