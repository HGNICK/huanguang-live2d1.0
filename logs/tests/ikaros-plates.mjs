import sharp from 'sharp'
import fs from 'node:fs'
import path from 'node:path'
const src=process.argv[2],dest=process.argv[3]
const bg='#f4f1f1',ink='#322739'
const svg=(w,h,body)=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`)
const text=(x,y,size,str,fill=ink,weight=600)=>`<text x="${x}" y="${y}" fill="${fill}" font-family="DejaVu Sans" font-weight="${weight}" font-size="${size}">${str}</text>`
async function sheet(name,title,subtitle,tiles,w,n){
 const gap=16,edge=32,header=126,W=2*edge+n*w+(n-1)*gap,H=header+Math.ceil(tiles.length/n)*(w+gap+45)+edge-gap
 const pieces=[{left:0,top:0,input:svg(W,header,text(edge,36,15,'HUANGUANG     /     1.28     +     IKAROS','#a73d58',700)+text(edge,78,33,title)+text(edge,106,17,subtitle,'#68596b',400))}]
 for(const [i,[file,label]] of tiles.entries()){
  const left=edge+i%n*(w+gap),top=header+Math.floor(i/n)*(w+45+gap)
  const input=await sharp(path.join(src,file+'.png')).resize(w,w,{fit:'contain',background:'#ede6e8'}).flatten({background:'#fffafb'}).png().toBuffer()
  pieces.push({input,left,top},{input:svg(w,45,'<rect width="100%" height="100%" fill="#372d3c"/>'+text(15,28,16,label,'#fff8fa')),left,top:top+w})
 }
 await sharp({create:{width:W,height:H,channels:3,background:bg}}).composite(pieces).webp({quality:96}).toFile(path.join(dest,name+'.webp'))
}
await sheet('ikaros-1.28','Short hair and facial layers','The four views use the same pose, camera and scale.',[['rear','01    Rear hair'],['face','02    Face and expression'],['locks','03    Front hair'],['front','04    Assembled head']],510,2)
await sheet('ikaros-poses-1.28','Nine head positions','Columns vary yaw. Rows vary pitch. Both inputs are in degrees.',[30,0,-30].flatMap(y=>[-30,0,30].map(x=>['yaw'+x+'pitch'+y,'Yaw '+x+'    /    Pitch '+y])),355,3)
await sheet('ikaros-expression-1.28','Expression and motion','Eye closure, mouth shapes, gaze and the two limits of hair motion.',[['front','Rest'],['blink','Blink'],['wink','Wink and open mouth'],['round','Rounded mouth'],['gaze-1','Gaze left'],['gaze1','Gaze right'],['sway-1','Hair left'],['sway1','Hair right']],340,4)
await sheet('ikaros-roll-1.28','Manual head tilt','The neck stays on the center line. Values are the requested roll inputs.',[['roll-20','Roll -20'],['front','Neutral'],['roll20','Roll +20']],355,3)
