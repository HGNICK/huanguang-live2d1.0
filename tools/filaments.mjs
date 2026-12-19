// Huanguang 1.26 · Misakago / LangCore Studio NB3 v3
import sharp from 'sharp'
import fs from 'node:fs'
const dir='parts/segments/'
const png=(data,w,h,file)=>sharp(data,{raw:{width:w,height:h,channels:4}}).png({compressionLevel:9}).toFile(file)
async function split(p,index){
 const {data,info:{width:w,height:h}}=await sharp(p.src).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 const core=Buffer.from(data),edge=Buffer.alloc(data.length)
 const sign=p.pivot[0]<500?-1:1
 // Follow the opaque edge on each scanline. Keep a narrow overlap inside
 // solid paint only, so the antialiased silhouette is never double-exposed.
 for(let y=0;y<h;y++){
  const row=4*w*y
  let a=w,b=-1
  for(let x=0;x<w;x++)if(data[row+x*4+3]>65){a=Math.min(a,x);b=x}
  if(b-a<3)continue
  const t=Math.max(0,Math.min(1,(y/2-p.grip.at[1])/Math.max(12,p.pivot[1]-p.grip.at[1])))
  const width=Math.max(1,Math.round((b-a+1)*(.13+.13*t+.025*Math.sin(index+t*4))))
  for(let x=0;x<w;x++){
   const k=row+x*4,d=sign<0?x-a:b-x
   if(d>=width||data[k+3]===0)continue
   data.copy(edge,k,k,k+4)
   if(d<width-3||data[k+3]<254)core.fill(0,k,k+4)
  }
 }
 const fine={...p,id:p.id+'_fine26',name:p.name+' · filament',nameZh:p.nameZh+' · 细束',
  physicsScale:+(p.physicsScale*(1.055+.01*(index%4))).toFixed(6)}
 p.src=dir+p.id+'.png';fine.src=dir+fine.id+'.png'
 await Promise.all([png(core,w,h,p.src),png(edge,w,h,fine.src)])
 return fine
}
export async function refine(rig){
 const parts=[]
 let n=0
 for(const p of rig.parts){
  parts.push(p)
  if(p.group==='hair'&&p.physicsScale>0){
   const child=await split(p,n++)
   parts.push(child)
   rig.head9Axis.parts[child.id]=structuredClone(rig.head9Axis.parts[p.id])
  }
  if(p.id==='face_base'){
   // Remove the baked point and highlight. Feather the local skin across
   // the old mark, leaving the cheeks and jaw unchanged.
   const {data,info:{width:w,height:h}}=await sharp(p.src).ensureAlpha().raw().toBuffer({resolveWithObject:true})
   for(let y=374;y<452;y++)for(let x=290;x<350;x++){
    const f=Math.max(0,Math.min(1,(1-Math.hypot((x-320)/25,(y-414)/33))*3))
    for(let c=0;c<3;c++){
     const k=(y*w+x)*4+c, a=data[(y*w+294)*4+c],b=data[(y*w+346)*4+c]
     data[k]=Math.round(data[k]*(1-f)+f*(a+(b-a)*(x-294)/52))
    }
   }
   p.src=dir+'face.png';await png(data,w,h,p.src)
   const src=dir+'nose.png'
   await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="192" height="160" viewBox="0 0 24 20">
   <defs><radialGradient id="t"><stop stop-color="#f99a87" stop-opacity=".35"/><stop offset="1" stop-color="#f99a87" stop-opacity="0"/></radialGradient></defs>
   <ellipse cx="12" cy="10" rx="12" ry="9" fill="url(#t)"/>
   <path d="M9 9 Q9.7 6 12 6.5 Q12.6 7.3 9 9" fill="white" opacity=".79"/>
   <path d="M12.7 10.1 Q11.3 11.3 12 12.2 L13.8 12.8" stroke="#bc716e" stroke-width=".78" stroke-linecap="round" fill="none" opacity=".78"/></svg>`)).png().toFile(src)
   parts.push({id:'nose',name:'Nose',nameZh:'鼻尖',group:'face',pivot:[500,207],bounds:{x:488,y:197,w:24,h:20},src,meshCols:16,meshRows:16,visible:true,opacity:1,clipBy:'face_base'})
  }
  if(/^eye_[LR]_iris(_catchlight)?$/.test(p.id)){
   const light=p.id.endsWith('catchlight')
   const dest=dir+p.id+'.png'
   const ink=light?'<path d="M128 118 Q129 129 138 130 Q129 131 128 142 Q127 131 118 130 Q127 129 128 118" fill="#fff" opacity=".88"/><circle cx="83" cy="144" r="3" fill="#e4ffff"/>':'<path d="M47 112 Q96 183 145 112 Q129 158 96 159 Q63 158 47 112" fill="#b6faff" opacity=".32"/><ellipse cx="96" cy="91" rx="15" ry="24" fill="#16274e" opacity=".5"/>'
   await sharp(p.src).composite([{input:Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="192" height="192">${ink}</svg>`)}]).png().toFile(dest)
   p.src=dest
  }
  if(p.id.startsWith('mouth_')){
   const round=p.id.startsWith('mouth_pout'),closed=p.id.startsWith('mouth_closed')
   const w=round?31:closed?28:28.5,h=closed?22:round?20:19.6
   p.bounds={x:500-w/2,y:rig.mouthCenter[1]-h/2,w,h}
   if(p.id==='mouth_teeth')p.opacity=.88
   if(p.id==='mouth_lip_open')p.opacity=.78
  }
 }
 rig.parts=parts
 parts.forEach((p,i)=>p.zIndex=i)
 rig.version='1.26.0'
 if(parts.length!==128||n!==24)throw Error('Unexpected source rig')
}
