// Huanguang / Misakago LangCore NB3 v3. Numbering follows the supplied hair
// study, in screen order. Coordinates below are on the 434 x 522 source.
import sharp from 'sharp'
export const stack=[1,2,9,3,5,7,4,6,8]
const locks=[
 ['hair_bangs','顶发底层','Crown base',210,56,213,87,0],
 ['hair_bangs_screen_left','左外短束','Left edge',115,111,71,167,.58],
 ['hair_bangs_left_fine','左中碎发','Left fine lock',134,105,110,177,.76],
 ['hair_bangs_left_curve','左侧主弯束','Left curve',164,96,159,179,.87],
 ['hair_bangs_wisp','左内衬束','Inner wisp',159,159,199,279,1.06],
 ['hair_bangs_center','中央主刘海','Center lock',205,79,222,292,.94],
 ['hair_bangs_right_slant','右斜压束','Right diagonal',254,92,271,215,.81],
 ['hair_bangs_right_hook','右前长束','Right curve',284,98,303,172,.72],
 ['hair_bangs_screen_right','右外轮廓','Right edge',318,117,353,166,.52],
]
// The crown follows a shallow arch. Follow painted seams instead of equal
// vertical strips. 05 is a separate source painting, not copied from 06.
export function region(x,y){
 if(y<74+.00205*(x-207)**2)return 1
 const t=Math.max(-.25,Math.min(1,(y-84)/110))
 if(x<127-40*t+5*t*t)return 2
 if(x<150-29*t+11*t*t)return 3
 if(x<179-14*t+24*t*t-3*Math.max(0,y-191)/10)return 4
 if(x<247+14*t-1.5*t*t-.16*Math.max(0,y-180))return 6
 if(x<274+13*t)return 7
 if(x<309+24*t-4*t*t)return 8
 return 9
}
export async function splitForelocks(rig,append,out){
 const p=rig.parts.find(t=>t.id==='hair_bangs'),wisp=rig.parts.find(t=>t.id==='hair_bangs_wisp')
 const {data,info:{width:w,height:h}}=await sharp(p.src).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 if(w!==434||h!==522)throw Error('Unexpected fringe source size')
 // Taper paired light and shadow strokes along the existing lock directions.
 // Draw in the uncut UVs so strand boundaries retain identical shading.
 const curves=[[201,52,173,107,190,176,211,199],[182,58,145,94,143,151,146,179],
  [222,47,250,72,267,132,272,178],[227,64,254,119,238,214,221,289],
  [242,62,266,71,292,113,303,164],[161,56,126,75,103,114,96,159],
  [202,95,206,171,190,214,224,289],[269,61,304,85,317,121,326,144]]
 const stroke=curves.map(([x,y,a,b,c,d,e,f],i)=>
  '<path d="M'+x+' '+y+' C'+a+' '+b+' '+c+' '+d+' '+e+' '+f+' Q'+(c+2)+' '+d+' '+x+' '+y+'" fill="'+(i%2?'#b68b98':'#fffdf4')+'" opacity="'+(i%2?.16:.39)+'"/>').join('')
 const detail=await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="434" height="522">'+stroke+'</svg>')).ensureAlpha().raw().toBuffer()
 for(let k=0;k<data.length;k+=4)if(data[k+3]&&detail[k+3]){
  const t=detail[k+3]/255
  for(let n=0;n<3;n++)data[k+n]=Math.round((1-t)*data[k+n]+t*detail[k+n])
 }
 const labels=Uint8Array.from({length:w*h},(_,j)=>region(j%w,Math.floor(j/w)))
 const map=rig.head9Axis.parts
 for(const n of stack){
  const [id,zh,en,rx,ry,tx,ty,gain]=locks[n-1],src=n===5?wisp:p
  const toXY=(x,y)=>[+(src.bounds.x+x*src.bounds.w/w).toFixed(4),+(src.bounds.y+y*src.bounds.h/h).toFixed(4)]
  const item={...src,id,name:String(n).padStart(2,'0')+' · '+en,nameZh:String(n).padStart(2,'0')+' · '+zh,
   grip:{part:'hair_bangs',at:toXY(rx,ry)},pivot:toXY(tx,ty),physicsScale:gain,meshCols:28,meshRows:36}
  if(n===1)delete item.grip // Studio requires the shared crown to be unbound.
  if(n!==5){
   // Underpaint only underneath a higher opaque lock. Avoid increasing alpha
   // at the translucent perimeter or duplicating the silhouette.
   const buf=Buffer.from(data)
   const mask=Uint8Array.from(labels,v=>v===n?1:0)
   // Expand the mask by eight source texels. Alpha is white-inside.
   for(let y=0;y<h;y++){
    let last=-100
    for(let x=0;x<w;x++){
     const j=y*w+x
     if(labels[j]===n)last=x
     if(x-last<=8)mask[j]=1
     if(x+8<w&&labels[j+8]===n)mask.fill(1,j,j+8)
    }
   }
   const row=mask.slice()
   for(let y=8;y<h-8;y++)for(let x=0;x<w;x++)if(row[y*w+x]){
    for(let v=-8;v<=8;v++)mask[(y+v)*w+x]=1
   }
   for(let i=0;i<labels.length;i++){
    if(labels[i]===n)continue
    if(mask[i]&&stack.indexOf(labels[i])>stack.indexOf(n)&&data[i*4+3]===255)continue
    buf.fill(0,i*4,i*4+4)
   }
   item.src=out(id)
   await sharp(buf,{raw:{width:w,height:h,channels:4}}).png({compressionLevel:9}).toFile(item.src)
   map[id]=structuredClone(map[p.id])
  }
  append(item)
 }
}
