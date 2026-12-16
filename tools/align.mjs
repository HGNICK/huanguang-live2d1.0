// Huanguang / Misakago LangCore Studio NB3 v3. Bind neutral landmarks in
// model space so disabling the optional pose grid cannot undo the alignment.
import sharp from 'sharp'
const round=x=>+x.toFixed(5)
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
function center(p,x,y,w=p.bounds.w,h=p.bounds.h){
  p.pivot=[round(x),round(y)]
  p.bounds={x:round(x-w/2),y:round(y-h/2),w:round(w),h:round(h)}
}
// Bake only the upper neck's bind correction into the torso UV layout.
// Body meshes cannot use the Studio head grid. The bind weights taper to
// zero at the outer hood edges and below the neckline, before bust motion.
async function neck(p,axis){
  const {data,info:{width:w,height:h}}=await sharp(p.src).ensureAlpha().raw().toBuffer({resolveWithObject:true})
  const b=p.bounds,scale=b.w/w, result=Buffer.from(data)
  for(let j=0;j<h;j++){
    const y=b.y+(j+.5)*b.h/h
    if(y>=358)break
    const depth=smooth((358-y)/65)
    const shift=8.0+3.6*smooth((y-251)/24)-6.3*smooth((y-277)/20)
    for(let i=0;i<w;i++){
      const x=b.x+(i+.5)*scale-axis
      const t=depth*smooth((158-Math.abs(x))/98)
      if(!t)continue
      const u=i+t*shift/scale,v=j-t*x*.042*smooth((y-225)/54)*h/b.h
      const a=Math.floor(u),c=Math.floor(v),s=u-a,f=v-c
      const k=(c*w+a)*4,d=(j*w+i)*4
      // The neck and both clavicles lie inside the opaque collar mesh.
      for(let m=0;m<4;m++)result[d+m]=Math.round((1-f)*((1-s)*data[k+m]+s*data[k+4+m])+f*((1-s)*data[k+4*w+m]+s*data[k+4*w+4+m]))
    }
  }
  p.src='parts/detail/torso-bind.png'
  await sharp(result,{raw:{width:w,height:h,channels:4}}).png({compressionLevel:9}).toFile(p.src)
}
export async function align(rig){
 const lookup=Object.fromEntries(rig.parts.map(p=>[p.id,p]))
 const axis=rig.neckPivot[0]
 if(axis!==rig.headPivot[0])throw Error('Head and neck must share one axis')
 for(const p of rig.parts.filter(p=>p.group==='face')){
  if(p.id.startsWith('mouth_')){center(p,axis,rig.mouthCenter[1]);continue}
  if(!p.id.includes('_R'))continue
  const q=lookup[p.id.replace('_R','_L')]
  if(!q)throw Error('Unpaired feature '+p.id)
  const y=(p.pivot[1]+q.pivot[1])/2, span=(q.pivot[0]-p.pivot[0])/2
  const w=(p.bounds.w+q.bounds.w)/2,h=(p.bounds.h+q.bounds.h)/2
  center(p,axis-span,y,w,h);center(q,axis+span,y,w,h)
 }
 rig.eyeLCenter=lookup.eye_L_iris.pivot;rig.eyeRCenter=lookup.eye_R_iris.pivot
 rig.mouthCenter=lookup.mouth_closed.pivot
 // Preserve turn deltas, removing the old correction exactly once.
 const grid=rig.head9Axis.groups.face
 const rest=structuredClone(grid.center)
 for(const [name,g] of Object.entries(grid)){
  if(name==='bounds')continue
  for(const d of ['dx','dy'])g[d]=g[d].map((v,i)=>round(v-rest[d][i]))
 }
 const face=lookup.face_base
 face.bounds.x-=4
 face.pivot[0]-=4
 for(const g of Object.values(rig.head9Axis.parts.face_base)){
  g.dx=g.dx.map(v=>round(v+4))
  g.dy=g.dy.map(v=>round(v+.21))
 }
 await neck(lookup.body_inner,axis)
 // Extend the covered end of each sleeve beneath the hood. Keep the
 // lower edge of the sleeve stationary at the cuff.
 for(const [part,lift] of [[lookup.arm_L,19],[lookup.arm_R,9]]){
  const b=part.bounds={...part.bounds}, anchor=376
  const scale=1+lift/(anchor-310)
  b.y=anchor+(b.y-anchor)*scale
  b.h*=scale
  if(part===lookup.arm_R){b.x=345+(b.x-345)*1.13;b.w*=1.13}
 }
}
