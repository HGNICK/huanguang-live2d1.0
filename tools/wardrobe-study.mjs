// Huanguang 1.25 compared with 1.24 / Misakago LangCore NB3 v3.
// Inputs are the full-resolution head and jacket probes from both revisions.
import sharp from 'sharp'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
const [oldHair,hair,oldCoat,coat,local]=process.argv.slice(2)
const logs=fileURLToPath(new URL('../logs/',import.meta.url))
const label=(x,y,s,size=22,fill='#243148',weight=500)=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-size="'+size+'" font-weight="'+weight+'">'+s+'</text>'
for(const [dir,name] of [[oldCoat,'1.24'],[coat,'1.25'],[local,'1.25-patched']]){
 const src=fs.readFileSync(dir+'/checks.csv','utf8')
 const rows=src.trim().split('\n').slice(1).map(line=>line.split(',').map(Number))
 assert.equal(rows.length,6)
 if(dir!==oldCoat)for(const r of rows){
  assert.ok(r[8]+r[10]>0 && r[9]+r[11]===0,'Sleeve hidden in '+dir)
  assert.equal(Math.min(r[3],r[5],r[7]),255,'Interior coverage in '+dir)
 }
 fs.writeFileSync(logs+'sleeves-'+name+'.csv',src)
}
for(const head of [true,false]){
 const width=1540, h=head?560:451,step=h+15,height=234+step*3
 const names=head?[['正面','Front'],['斜上方','Up and left'],['斜下方','Down and right']]:[['静止','At rest'],['左臂','Left arm'],['右臂','Right arm']]
 const layers=[]
 let s='<svg xmlns="http://www.w3.org/2000/svg" width="'+width+'" height="'+height+'"><g font-family="Noto Sans CJK SC, sans-serif">'
 s+=label(36,56,head?'短发与发顶对比    /    Bob silhouette and crown':'袖口与翻领对比    /    Sleeve overlap',34,'#22263d',700)
 s+=label(36,95,head?'同一视角与镜头   /   Same camera and pose in both builds':'同一手臂与衣物参数   /   Identical arm and cloth parameters',21,'#57566b')
 for(let col=0;col<2;col++){
  const left=196+col*659
  s+=label(left,147,col?'幻光 1.25   /   REVISED':'幻光 1.24   /   BEFORE',23,col?'#136966':'#994964',700)
  for(const [row,[zh,en]] of names.entries()){
   const top=169+row*step
   if(!col)s+=label(25,top+h/2,zh,24,'#21273a',700)+label(25,top+h/2+34,en,17,'#647082')
   const f=head?[oldHair,hair][col]+'/'+['05','04','12'][row]+'.png':[oldCoat,coat][col]+'/'+['000','004','002'][row]+'.png'
   const input=await sharp(f).extract({left:37,top:head?51:119,width:646,height:h}).png().toBuffer()
   layers.push({input,left,top})
  }
 }
 s+=label(36,height-26,'HGNICK    /    Huanguang Front     ·     Misakago / LangCore Live2D Studio    ·    语核酱 NB3 Live2D v3    /    WebGL 2',17,'#665e72')+'</g></svg>'
 layers.push({input:Buffer.from(s)})
 await sharp({create:{width,height,channels:3,background:'#fbf9f7'}}).composite(layers).webp({quality:95,smartSubsample:true}).toFile(logs+(head?'hair':'sleeves')+'-1.25.webp')
}
