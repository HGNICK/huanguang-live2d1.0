// Huanguang 1.23 · Misakago LangCore Studio NB3 v3 comparison.
// Register the RouteK sheet on the bind grid, then rasterize rig masks in UV space.
import sharp from 'sharp'
import {neckline,feather,panels} from './seams.mjs'
import {stack} from './forelocks.mjs'
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>clamp(x)**2*(3-2*clamp(x))
const lerp=(a,b,t)=>a+(b-a)*t
function curve(y,points){
 for(let i=1;i<points.length;i++){
  const [a,b]=points[i-1],[c,d]=points[i]
  if(y<=c)return lerp(b,d,clamp((y-a)/(c-a)))
 }
 return points.at(-1)[1]
}
const raw=(data,width,height)=>sharp(data,{raw:{width,height,channels:4}})
const dump=(data,w,h,src)=>raw(data,w,h).png({compressionLevel:9}).toFile(src)
const out=id=>'parts/detail/'+id+'.png'
function sample(d,w,x,y){
 const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,k=(j*w+i)*4
 return [0,1,2,3].map(c=>Math.round(lerp(lerp(d[k+c],d[k+c+4],a),lerp(d[k+c+4*w],d[k+c+4*w+4],a),b)))
}
async function sheet(){
 const {data:d,info}=await sharp('source/routek-1.23.jpg').ensureAlpha().raw().toBuffer({resolveWithObject:true})
 if(info.width!==2048||info.height!==2048)throw Error('Wrong art sheet')
 // Edge pixels are JPEG subsampled. Suppress spill, then unmix the matte.
 for(let k=0;k<d.length;k+=4){
  const r=d[k],g=d[k+1],b=d[k+2],a=ease((131-g+Math.max(r,b))/117)
  if(a<.01){d.fill(0,k,k+4);continue}
  d[k+1]=Math.min(g,(r+b)/2+2)
  d[k+3]=Math.round(255*a)
 }
 return (q,x,y)=>sample(d,2048,(q%2)*1024+Math.min(1022,Math.max(0,x)),(q>>1)*1024+Math.min(1022,Math.max(0,y)))
}
const W=640,H=600,B={x:340,y:0,w:320,h:300}
const neutral=grid=>Object.fromEntries(Object.entries(grid).map(([k,g])=>[k,{dx:g.dx.map(()=>0),dy:g.dy.map(()=>0)}]))
const blank=()=>Buffer.alloc(W*H*4)
async function head(r,lookup,tex){
 const face=lookup.face_base,map=r.head9Axis.parts
 // Pull the actual jaw to X=500, not the center of the hair silhouette.
 const skin=blank(),back=blank(),mid=blank(),rearCode=new Uint8Array(W*H),midCode=rearCode.slice()
 for(let j=0;j<H;j++){
  const y=(j+.5)/2
  const sy=202+(y-76)*577/180

  // Keep the original nose. Use a common jaw profile on both sides.
  let width=0,center=514
  if(sy>=202&&sy<=780){
   let l=296,h=731
   while(l<h&&tex(2,l,sy)[3]<125)l++
   while(h>l&&tex(2,h,sy)[3]<125)h--
   width=(h-l)/2;center=(l+h)/2
  }
  const cy=89+(y-36)*830/251
  const my=163+(y-76)*756/207
  for(let i=0;i<W;i++){
   const x=(i+.5)/2-160,d=Math.abs(x),side=x>0?1:-1,k=j*W+i
   if(width>0){
    const span=width*.352
    // Recenter the skull by row below the cheeks, avoiding the skew of the sheet's chin.
    const a=tex(2,514+d/.352,sy),b=tex(2,514-d/.352,sy)
    if(d<span+1){
     const nose=ease((sy-548)/42)*ease((676-sy)/47)*ease((29-d)/16)
     const v=tex(2,lerp(center,493,nose)+side*d/.352,sy)
     if(d>span-2.2&&width>1){
      const t=clamp((d-span+1.4)/1.1)
      const inside=tex(2,center+side*Math.max(0,width-8),sy)
      for(let c=0;c<3;c++)v[c]=Math.round(lerp(inside[c]||[255,224,210][c],[128,80,79][c],t))
      v[3]=Math.round(255*clamp((span+.1-d)*1.9))
     }else if(d>span-6&&v[3]<255)v.splice(0,4,252,224,207,255)
     if(sy<567&&d<span-6&&d>8)for(let c=0;c<3;c++)v[c]=Math.round(lerp(v[c],(a[c]+b[c])/2,ease((d-8)/15)*.86))
     skin.set(v,4*k)
    }
   }
   if(cy>83&&cy<921){
    // Recess the central liner behind the jaw. The side silhouette remains free.
    const sx=lerp(477,516,ease((cy-132)/414))+x*3.12
    const v=tex(0,sx,cy)
    const bottom=curve(d,[[0,219],[20,232],[27,254],[41,263],[56,266],[68,245],[78,240],[95,252],[109,250],[155,260]])
    v[3]=Math.round(v[3]*ease((bottom-y)/1.3))
    if(v[3]){
     back.set(v,k*4)
     const u=clamp((y-108)/156)
     const t=d+.00165*(y-180)**2-6-6*Math.sin(u*3)
     let code=y<78+.0034*d*d||d<23?1:t>113?2:t>91?3:t>66?4:5
     rearCode[k]=code>1&&side>0?11-code:code
    }
   }
   if(my<152||my>925)continue
   // Use independent painted temple strands. Interpolate the inner edges by
   // row so the two eye corners have equal clearance, including during a nod.
   const v=clamp((y-76)/207)
   const inner=curve(y,[[76,32],[104,41],[134,52],[164,59],[186,60],[209,55],[232,48],[262,38],[284,25]])
   const outer=curve(y,[[76,40],[101,77],[122,91],[156,100],[198,101],[219,97],[240,86],[258,67],[283,27]])
   const t=(d-inner)/(outer-inner)
   if(t<-.04||t>1.06)continue
   const lo=side<0?curve(my,[[163,428],[195,350],[260,293],[325,261],[390,244],[455,236],[520,230],[585,222],[650,216],[715,214],[780,223],[845,280],[904,321]]):
    curve(my,[[163,580],[195,601],[260,632],[325,653],[390,669],[455,681],[520,693],[585,703],[650,675],[715,654],[780,630],[845,596],[918,518]])
   const hi=side<0?curve(my,[[163,430],[195,408],[260,383],[325,369],[390,361],[455,360],[520,348],[585,345],[650,349],[715,326],[780,320],[845,321],[904,337]]):
    curve(my,[[163,583],[195,629],[260,699],[325,746],[390,779],[455,787],[520,789],[585,788],[650,781],[715,765],[780,739],[845,696],[918,522]])
   const vTex=side<0?1-t:t
   const z=tex(1,lerp(lo,hi,vTex),my)
   // Extend the inner margin behind flyaways instead of leaving breaks at
   // the ear line. Keep the actual tips and hairline anti-aliased.
   if(y>138&&y<224&&t>.02&&t<.23&&z[3]<240){
    const f=tex(1,lerp(lo,hi,side<0?.76:.24),my)
    if(f[3]===255)z.splice(0,4,...f)
   }
   if(!z[3])continue
   z[3]=Math.round(z[3]*ease((t+.04)/.055)*ease((1.06-t)/.06)*ease((y-81)/34))
   if(!z[3])continue
   mid.set(z,k*4)
   const arc=t+.095*Math.sin(v*4.25)+.02*side
   const code=y<116+21*t?1:arc>.77?2:arc>.54?3:arc>.26?4:5
   midCode[k]=code>1&&side>0?11-code:code
  }
 }
 face.src=out('face_clean');face.bounds={...B};face.pivot=[500,255];map.face_base=neutral(map.face_base)
 await dump(skin,W,H,face.src)
 for(const id of Object.keys(map))if(/^hair_(side|back)/.test(id))delete map[id]
 // Neutral coordinates for the new art. Retain the front registration on
 // its own grids, so a new section never inherits the old tilted silhouette.
 const hair=r.head9Axis.groups.hair,refHair=structuredClone(hair.center)
 for(const id of Object.keys(map))if(id.startsWith('hair_bangs')){
  for(const key in map[id])for(const axis of ['dx','dy']){
   const a=map[id][key][axis],g=hair.center[axis]
   // Retain the original front registration in model space.
   for(let i=0;i<a.length;i++)a[i]+=g[i]*.6
  }
 }
 for(const key in hair)if(key!=='bounds')for(const axis of ['dx','dy']){
  hair[key][axis]=hair[key][axis].map((v,i)=>v-refHair[axis][i])
 }
 const cuts=async(src,labels,backRow)=>{
  const items=[]
  for(const n of stack){
   const col=Math.min(n,11-n),sgn=n<6?-1:1,side=sgn<0?'R':'L'
   const letter=backRow?'B':'M',tag=letter+String(n).padStart(2,'0')
   const id=backRow?(n===1?'hair_back_core':'hair_back_'+side+'_'+tag):
    n===1?'hair_side_R_root':('hair_side_'+side+(col===3?'':'_'+tag))
   const [root,tip,ry,ty,gain]=(backRow?
    [[0,0,72,80,0],[113,124,142,224,.43],[98,106,129,242,.49],[79,85,119,251,.54],[55,53,111,253,.46]]:
    [[0,0,98,106,0],[84,78,136,229,.38],[76,64,133,249,.45],[68,56,129,254,.51],[60,47,125,246,.42]])[col-1]
   const name=tag+' · '+(backRow?'Back ':'Temple ')+(n===1?'base':side+' lock '+(col-1))
   const item={id,name,nameZh:tag+' · '+(backRow?'后发':'中发')+(n===1?'底层':(sgn<0?'画面左':'画面右')+(col-1)),group:'hair',
    src:out(id),meshCols:32,meshRows:36,bounds:{...B},pivot:[500+sgn*tip,ty],opacity:1,visible:true,
    physicsScale:gain,grip:{part:'face_base',at:[500+sgn*root,ry]}}
   const mask=Buffer.alloc(W*H)
   // Overpaint only under a nearer opaque piece, up to 6 bind pixels.
   for(let k=0;k<mask.length;k++)if(labels[k]===n)mask.fill(1,Math.max(0,k-12),k+13)
   const buf=Buffer.from(src)
   for(let k=0;k<labels.length;k++){
    if(labels[k]===n)continue
    if(src[k*4+3]===255&&stack.indexOf(labels[k])>stack.indexOf(n)){
     let overlap=false
     for(let j=k-12*W;j<=k+12*W;j+=W)if(mask[j]){overlap=true;break}
     if(overlap)continue
    }
    buf.fill(0,k*4,k*4+4)
   }
   await dump(buf,W,H,item.src)
   map[id]=neutral(map.face_base)
   items.push(item)
  }
  return items
 }
 return [await cuts(back,rearCode,true),await cuts(mid,midCode,false)]
}
async function body(p){
 // The fitted collar and armholes come from the aligned original. Both
 // clothed chest panels extend behind a separately fitted shirt and hem.
 const {data:d,info:{width:w,height:h}}=await sharp(p.src).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 const specs=[
  ['body_inner','Neck, hood and jacket lining','颈部、兜帽与外套内衬',[500,280]],
  ['body_torso','Torso and waist','躯干与腰部',[500,554]],
  ['body_chest_R','Right chest panel','右胸支撑片',[453,410]],
  ['body_chest_L','Left chest panel','左胸支撑片',[547,410]],
  ['body_shirt','Fitted shirt','上衣',[500,315]],
  ['body_shorts','Shorts and waistband','短裤与腰头',[500,700]]]
 const layers=specs.map(()=>Buffer.alloc(d.length))
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
  const k=4*(j*w+i)
  if(!d[k+3])continue
  const x=i-416,ax=Math.abs(x)
  const belt=511-.00136*x*x-.045*x
  const left=curve(j,[[115,340],[145,344],[161,343],[180,334],[205,316],[230,300],[250,293],[270,289],[290,291],[320,297],[350,327],[390,334],[425,319],[455,302],[488,286]])
  const right=curve(j,[[115,486],[154,487],[182,500],[205,516],[232,531],[254,537],[278,539],[302,536],[324,531],[350,516],[395,503],[432,524],[464,544],[489,550]])
  const hem=curve(i,[[300,346],[326,333],[336,327],[346,323],[356,321],[376,320],[415,320],[443,319],[468,319],[481,321],[496,326],[511,333],[530,347]])
  const set=(n,alpha=1)=>{
   layers[n].set(d.subarray(k,k+4),k)
   layers[n][k+3]=Math.round(d[k+3]*alpha)
  }
  if(j>=belt){set(5);continue}
  const distance=neckline(x,j)
  const margin=Math.min(i-left,right-i)
  if(j<111||margin<0||distance<0){set(0);continue}
  // Identical straight RGB on both sides of the feather. Retain the original
  // underlying skin for a further eight pixels of overlap at both shoulders.
  if(distance<=feather+8||margin<9||j<126)set(0)
  const lip=Math.min(hem,350+.13*ax)
  if(j>=lip-13){
   if(j<lip-1){
    // Continue the local skin tone under the shirt to cover upward movement.
    const q=4*(Math.round(lip+2+Math.min(5,(lip-1-j)*.5))*w+i)
    layers[1].set(d.subarray(q,q+4),k)
    layers[1][k+3]=Math.round(d[k+3]*ease((j-lip+13)/feather))
   }else set(1)
  }
  if(j<lip+feather){
   // Fit the two full discs behind the original fabric. Leave the painted
   // perimeter, neckline, sleeve joins, and lower fold at full opacity.
   const radius=Math.hypot(ax-59,j-258)
   const light=.42*ease((54-radius)/24)
   const a=ease(distance/feather)*ease((j-111)/feather)*ease(margin/feather)
   set(4,a*(1-light)*ease((lip+feather-j)/feather))
  }
 }
 const result=[]
 for(const [n,[id,name,nameZh,pivot]] of specs.entries()){
  const layer={...p,id,name,nameZh,pivot,src:out(id),meshCols:46,meshRows:52}
  if(n)layer.grip={part:'body_inner',at:n===5?[500,638]:n===1?[500,520]:[500,302]}
  // Keep the neck parent full-size because it hosts arm and hip grips.
  // Compact children retain the same model-space UV scale and shared edges.
  if(n===2||n===3){
   // Render the native cutout at a uniform scale. Only the placement changes.
   const b=p.bounds,diameter=121*b.w/w
   layer.bounds={x:b.x+(416+(n===2?-59:59))*b.w/w-diameter/2,y:b.y+258*b.h/h-diameter/2,w:diameter,h:diameter}
   // Extend UVs up to the stationary neck grip. Preserve uniform UV scale.
   const pad=310*diameter/610
   layer.bounds.y-=pad;layer.bounds.h+=pad
   layer.meshCols=32;layer.meshRows=48
  }else if(n){
   const [left,top,width,height]=n===5?[168,400,496,350]:n===1?[252,288,328,256]:[260,110,312,285]
   const b=p.bounds
   layer.bounds={x:b.x+left*b.w/w,y:b.y+top*b.h/h,w:width*b.w/w,h:height*b.h/h}
   layer.meshCols=n===5?32:40;layer.meshRows=n===5?22:38
   await raw(layers[n],w,h).extract({left,top,width,height}).png({compressionLevel:9}).toFile(layer.src)
  }else await dump(layers[n],w,h,layer.src)
  result.push(layer)
 }
 return result
}
async function eyes(r,l){
 // All lids and the cutout use one analytic opening. In particular the
 // moving pupil no longer leaves a transparent hole in a separate iris ring.
 const w=288,h=204
 // Shared Bezier endpoints keep the lash, lower lid and alpha mask together.
 const upper='M10 31 C24 11 63 10 86 35'
 const lower='C71 63 24 64 10 31'
 const shapes={
  sclera:'<defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#dfdbe4"/><stop offset=".53" stop-color="#fff9f6"/></linearGradient></defs><path fill="url(#shade)" d="'+upper+' '+lower+'Z"/>',
  lashes_upper:'<path fill="#4c3034" d="M87 36 Q82 31 76 29 C56 16 30 15 19 29 Q14 36 20 44 L12 35 Q8 33 8 29 Q3 27 1 21 Q7 25 13 22 Q10 18 10 13 Q15 20 21 17 Q26 15 23 9 Q27 14 33 13 C55 8 78 18 87 36Z"/><path fill="#88565b" d="M23 18 Q39 9 60 15 Q41 11 23 18"/>',
  lashes_lower:'<path fill="#b27672" d="M86 35 '+lower+' C24 65.9 72 64.8 86 35Z"/>',
  closed:'<path fill="#56373c" d="M9 26 Q15 31 20 31 L15 24 Q37 40 60 35 Q73 30 85 32 Q77 32 63 38 Q42 46 23 36 L16 40 L20 35 Q11 33 9 26Z"/>'}
 // Preserve the complete iris disk underneath both highlights. A cut pupil
 // or highlight must never open a skin-colored hole during gaze or dilation.
 const size=192
 const original=await sharp('source/routek-iris-1.23.jpg').extract({left:32,top:32,width:960,height:960})
  .ensureAlpha().resize(size,size).raw().toBuffer()
 const hi=Buffer.alloc(original.length)
 for(let i=0;i<original.length;i+=4){
  const x=(i/4%size+.5)/size,y=(Math.floor(i/4/size)+.5)/size
  const a=clamp((.494-Math.hypot(x-.5,y-.5))*size)
  if(a===0){original.fill(0,i,i+4);continue}
  original[i+3]=Math.round(255*a)
  const main=x>.26&&x<.49&&y>.23&&y<.45
  const sub=x>.59&&x<.71&&y>.705&&y<.83
  if(!main&&!sub)continue
  const strength=ease((original[i]-(main?105:213))/(main?125:37))
  if(!strength)continue
  hi.set([255,255,255,Math.round(strength*255)],i)
  for(let n=0;n<3;n++)original[i+n]=Math.round(lerp(original[i+n],(main?[46,82,129]:[175,219,238])[n],strength))
 }
 for(const [side,sign] of [['R',-1],['L',1]]){
  const cx=500+sign*34.2,cy=187.02
  r['eye'+side+'Center']=[cx,cy]
  for(const key of ['iris','iris_catchlight','starry',...Object.keys(shapes)]){
   const id='eye_'+side+'_'+key,p=l[id]
   const lid=!!shapes[key]
   const bw=lid?53:23.8,bh=lid?42:29.8
   p.pivot=lid?[cx,183.99]:[cx,cy]
   p.bounds={x:+(cx-bw/2).toFixed(4),y:+(p.pivot[1]-bh/2).toFixed(4),w:bw,h:bh}
   p.meshCols=32;p.meshRows=24
   if(key==='starry')continue
   p.src=out(id)
   if(lid){
    const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 96 68"><g transform="'+(side==='R'?'':'translate(96 0) scale(-1 1)')+'">'+shapes[key]+'</g></svg>'
    await sharp(Buffer.from(svg)).png().toFile(p.src)
   }else await dump(key==='iris'?original:hi,size,size,p.src)
  }
  // Same brow stroke, mirrored around the grid rather than the texture margin.
  const b=l['brow_'+side],src=await sharp('parts/runtime/brow_L.png').ensureAlpha()
  b.src=out(b.id)
  await (side==='R'?src.flop():src).png().toFile(b.src)
 }
}
export async function rebuild(r){
 const l=Object.fromEntries(r.parts.map(p=>[p.id,p])),tex=await sheet()
 const [back,mid]=await head(r,l,tex)
 const torso=await body(l.body_inner)
 await panels(l)
 await eyes(r,l)
 const parts=[]
 for(const p of r.parts){
  const id=p.id
  if(id==='body_inner'){parts.push(...torso);continue}
  if(/^hair_(side|back)/.test(id)||/_iris_(limbal_ring|pupil)$/.test(id)||/^shoe_._tongue$/.test(id))continue
  if(/^shoe_.$/.test(id)){
   const buf=await sharp(p.src).composite([{input:l[id+'_tongue'].src}]).png().toBuffer()
   p.src=out(id+'_upper')
   await sharp(buf).png().toFile(p.src)
  }
  if(id==='face_base')parts.push(...back)
  if(id==='hair_bangs')parts.push(...mid)
  if(id==='hair_bangs_wisp'){
   const {data,info:{width,height}}=await sharp(p.src).ensureAlpha().raw().toBuffer({resolveWithObject:true})
   for(let j=0;j<height;j++)for(let i=0;i<width;i++){
    const k=(j*width+i)*4
    data[k+3]=Math.round(data[k+3]*ease((252-j)/32))
   }
   p.src=out(id)
   p.pivot=[480,160]
   await dump(data,width,height,p.src)
  }
  if(id==='headphones'){
   // Equalize cup centers at native resolution. Taper out before the hoop.
   const {data,info:{width,height}}=await sharp(p.src).ensureAlpha().raw().toBuffer({resolveWithObject:true})
   const fitted=Buffer.from(data)
   for(let j=1;j<height-6;j++)for(let i=0;i<width-1;i++){
    const v=ease((j-173)/98)*(i<250?4.5:-4.5)
    fitted.set(sample(data,width,i,j+v),4*(j*width+i))
   }
   p.src=out('headphones-fit')
   await dump(fitted,width,height,p.src)
   // Calibrate the actual painted band center, not the padded texture center.
   p.bounds={x:373.4046,y:-12.75,w:265.35,h:282.95}
   p.pivot=[500,24];p.grip.at=[500,181]
  }
  parts.push(p)
 }
 r.bust={left:[547,410],right:[453,410],radius:[84,102],amount:.68}
 r.parts=parts.map((p,zIndex)=>({...p,zIndex}))
 if(r.parts.length!==128)throw Error('Part budget '+r.parts.length)
}
