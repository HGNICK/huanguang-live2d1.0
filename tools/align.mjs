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
  register(p,result,w,h)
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
}

// Inverse UV registration in source space. Keep all downstream cuts on
// identical coordinates. Use premultiplied alpha at the silhouette.
export function register(p,data,w,h){
 const arm=/^arm_[LR]$/.test(p.id),body=p.id==='body_inner'
 if(!arm&&!body)return
 const src=Buffer.from(data),b=p.bounds
 const fall=(x,r)=>1-smooth(Math.abs(x)/r)
 for(let j=0;j<h;j++){
  const y=b.y+(j+.5)*b.h/h
  for(let i=0;i<w;i++){
   const x=b.x+(i+.5)*b.w/w-504
   let sx=0,sy=0
   if(arm){
    // Lift the shoulder cap under the hood, taper before the folded cuff.
    sy=21*smooth((387-y)/88)
    sx=Math.sign(x)*7*smooth((409-y)/70)
   }else{
    const mid=1-smooth((Math.abs(x)-22)/94)
    sx=mid*(-5.5*fall(y-557,118)-4.6*fall(y-643,103))
    sy=Math.min(132,Math.max(-132,x))*(-.042*fall(y-454,106)+.04*fall(y-613,97)-.034*fall(y-763,95))
   }
   if(!sx&&!sy)continue
   const u=i+sx*w/b.w,v=j+sy*h/b.h,a=Math.floor(u),c=Math.floor(v),s=u-a,t=v-c
   if(a<0||c<0||a>=w-1||c>=h-1)continue
   const k=(c*w+a)*4,d=(j*w+i)*4
   const A=(1-t)*(1-s)*src[k+3],B=(1-t)*s*src[k+7],C=t*(1-s)*src[k+4*w+3],D=t*s*src[k+4*w+7],alpha=A+B+C+D
   data[d+3]=Math.round(alpha)
   for(let m=0;m<3;m++)data[d+m]=alpha?Math.round((A*src[k+m]+B*src[k+4+m]+C*src[k+4*w+m]+D*src[k+4*w+4+m])/alpha):0
   // Retire the rectangular skin overscan under the outer shorts hems.
   if(body&&y>724&&Math.abs(x)>105){
    const hem=x>0?791-27*smooth((x-105)/55)-5*smooth((x-161)/4)+7*smooth((x-171)/8)
                  :792-16*smooth((-x-114)/43)
    data[d+3]=Math.round(data[d+3]*smooth((hem-y)/3))
   }
  }
 }
}
