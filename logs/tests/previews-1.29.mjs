// Huanguang 1.29 / Misakago LangCore Studio. Comparison sheets use full renderer output.
import sharp from 'sharp'
import {join} from 'node:path'
const [old,current]=process.argv.slice(2)
const svg=(w,h,s)=>Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'">'+s+'</svg>')
const text=(x,y,n,s,color='#242e49',bold=400)=>'<text x="'+x+'" y="'+y+'" font-family="DejaVu Sans" font-weight="'+bold+'" font-size="'+n+'" fill="'+color+'">'+s+'</text>'
async function draw(name,title,caption,tiles,w,count){
 const gap=16,margin=32,top=128,row=w+60
 const W=2*margin+count*(w+gap)-gap,H=top+Math.ceil(tiles.length/count)*row+margin-gap
 const pieces=[{input:svg(W,top,text(margin,38,16,'HUANGUANG     /     1.29     +     PORTRAIT','#863c62',700)+text(margin,80,34,title,'#192847',700)+text(margin,110,18,caption,'#4d5971')),left:0,top:0}]
 for(const [i,[key,label,dir=current]] of tiles.entries()){
  const x=margin+i%count*(w+gap),y=top+Math.floor(i/count)*row
  const input=await sharp(join(dir,key+'.png')).resize(w).flatten({background:'#eef1f9'}).png().toBuffer()
  pieces.push({input,left:x,top:y},{left:x,top:y+w,input:svg(w,44,'<rect width="100%" height="100%" fill="#253450"/>'+text(16,29,17,label,'#ffffff',600))})
 }
 await sharp({create:{width:W,height:H,channels:3,background:'#fdfcfa'}}).composite(pieces).webp({quality:97}).toFile('logs/'+name+'-1.29.webp')
}
await draw('portrait','Huanguang   /   Hair, eyes and nose','Same camera, expression and lighting in both renders.',[['front','1.27    /    Before',old],['front','1.29    /    Updated']],660,2)
await draw('expression','Expression and hair movement','Blink, wink and gaze checks with the new blue iris and separate catchlight layers.',[['front','Neutral'],['half','Half blink'],['blink','Blink'],['wink','Wink'],['gaze-1','Look left'],['gaze1','Look right'],['sway-1','Hair left'],['sway1','Hair right']],330,4)
await draw('turns','Nine head positions','Yaw changes from left to right. Pitch changes from top to bottom.',[30,0,-30].flatMap(y=>[-30,0,30].map(x=>['yaw'+x+'pitch'+y,'Yaw '+x+'    /    Pitch '+y])),360,3)
