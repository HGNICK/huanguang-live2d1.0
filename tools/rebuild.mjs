// Huanguang 1.24 · Misakago LangCore Studio NB3 v3 comparison.
// Register the RouteK sheet on the bind grid, then rasterize rig masks in UV space.
import sharp from 'sharp'
import {neckline,feather,panels,lapels} from './seams.mjs'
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
async function sheet(file){
 const {data:d,info}=await sharp(file).ensureAlpha().raw().toBuffer({resolveWithObject:true})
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
async function head(r,lookup,tex,fresh){
 const face=lookup.face_base,map=r.head9Axis.parts
 // Pull the actual jaw to X=500, not the center of the hair silhouette.
 const skin=blank(),back=blank(),mid=blank(),rearCode=new Uint8Array(W*H),midCode=rearCode.slice()
 for(let j=0;j<H;j++){
  const y=(j+.5)/2
  // A single analytic cheek and chin contour avoids row-quantized skin edges.
  // The nose highlight maps to y=207 on the same axis as the mouth.
  const sy=curve(y,[[73,99],[136,390],[185,586],[207,696],[231,803],[253,935]])
  const f=Math.max(0,(y-158)/95)
  const span=y<158?73*Math.sqrt(Math.max(0,1-((158-y)/85)**2)):
    73*Math.pow(Math.max(0,1-f**2.62),.746)
  const sourceHalf=curve(sy,[[99,71],[170,224],[270,300],[370,332],[420,338],[520,326],[620,297],[720,267],[770,249],[820,217],[870,149],[920,46],[935,6]])
  const cy=89+(y-36)*830/251
  const my=curve(y,[[76,121],[125,314],[179,526],[221,698],[256,846],[283,951]])
  for(let i=0;i<W;i++){
   const x=(i+.5)/2-160,d=Math.abs(x),side=x>0?1:-1,k=j*W+i
   if(span>0&&d<span+.5){
    const slope=y>158?1.50*f**1.62*Math.max(.002,1-f**2.62)**(-.254):0
    const edge=(span-d)/Math.hypot(1,slope)
    const u=d/Math.max(1,span)
    const v=fresh(0,511.5+side*u*(sourceHalf-5),sy)
    const cheek=Math.exp(-((d-43)**2/430+(y-207)**2/112))
    const shade=ease((u-.68)/.32)*.15+.05*ease((y-224)/28)
    const line=1-ease((edge-.18)/.73)
    for(let c=0;c<3;c++){
     const tone=v[3]>246?v[c]:[255,231,216][c]
     const soft=lerp(tone,[232,144,136][c],shade+cheek*.114)
     v[c]=Math.round(lerp(soft,[161,97,96][c],line*.84))
    }
    v[3]=Math.round(255*ease((edge+.44)/.88))
    skin.set(v,4*k)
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
   if(y<78||y>283)continue
   // Register the new pointed locks under the unchanged fringe. Keep the
   // existing bob length, ear coverage and outer silhouette.
   const v=clamp((y-76)/207)
   const inner=curve(y,[[76,32],[104,41],[134,52],[164,60],[186,60],[209,55],[232,48],[262,38],[284,25]])
   const outer=curve(y,[[76,40],[101,77],[122,91],[156,100],[198,101],[219,97],[240,86],[258,67],[283,27]])
   const t=(d-inner)/(outer-inner)
   if(t<-.05||t>1.065)continue
   const a=curve(my,[[121,1410],[170,1296],[220,1249],[270,1213],[320,1187],[370,1168],[420,1149],[470,1131],[520,1117],[570,1109],[620,1110],[670,1125],[720,1163],[770,1189],[820,1228],[870,1297],[920,1375],[951,1422]])
   const b=curve(my,[[121,1418],[170,1404],[220,1374],[270,1353],[320,1336],[370,1321],[420,1310],[470,1299],[520,1294],[570,1294],[620,1302],[670,1322],[720,1334],[770,1354],[820,1370],[870,1386],[920,1411],[951,1430]])
   const u=lerp(b-3,a+2,t)
   // The highlight on the second lock has its own painted edge.
   const rightA=curve(my,[[121,1630],[170,1648],[220,1684],[270,1708],[320,1726],[370,1741],[420,1751],[470,1760],[520,1763],[570,1759],[620,1744],[670,1753],[720,1737],[770,1722],[820,1705],[870,1688],[920,1667],[951,1647]])
   const rightB=curve(my,[[121,1668],[170,1777],[220,1817],[270,1845],[320,1871],[370,1892],[420,1910],[470,1929],[520,1945],[570,1957],[620,1962],[670,1956],[720,1934],[770,1886],[820,1843],[870,1785],[920,1705],[951,1652]])
   const z=fresh(1,(side<0?u:lerp(rightA+4,rightB-3,t))-1024,my)
   const main=t<.67&&y>119&&y<234
   if(main&&z[3]<250){
    const q=fresh(1,lerp(b-4,a+3,Math.min(.59,Math.max(.05,t)))-1024,my)
    if(q[3]>246)z.splice(0,4,...q)
   }
   // One inner edge, smoothly shaded, with fine tapered streaks.
   const edge=ease((t+.045)/.056)*ease((1.05-t)/.09)
   const line=ease((.04-t)/.066)*ease((y-120)/50)
   const fine=Math.exp(-(((t-.32-.093*Math.sin(5*v))/.014)**2))*Math.sin(v*Math.PI)**2
   for(let c=0;c<3;c++)z[c]=Math.round(lerp(z[c],[145,66,90][c],line*.56+fine*.17))
   z[3]=Math.round(z[3]*edge*ease((y-81)/34)*ease((283-y)/6))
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
  ['body_shorts','Shorts and waistband','短裤与腰头',[500,700]],
  ['body_chest_R_skin','Right upper chest','右侧胸部皮肤',[453,410]],
  ['body_chest_L_skin','Left upper chest','左侧胸部皮肤',[547,410]]]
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
  if(j>=belt){
   set(5)
   // Preserve the source below the antialiased edge of the waistband.
   if(j<belt+8&&j<540&&ax<158)set(1,ease((belt+8-j)/feather))
   continue
  }
  const distance=neckline(x,j)
  const margin=Math.min(i-left,right-i)
  if(j<111||margin<0||distance<0){
   const armhole=ease((j-154)/16)*ease((236-j)/38)
   const depth=(i<416?i-282:555-i)
   set(0,1-armhole*(1-ease((depth-1)/12)))
   continue
  }
  // The upper-chest skin is owned by the two fitted meshes. The collar
  // and waist supply matching overlap on either side of the moving cuts.
  const cut=379-.0016*x*x
  const sep=(cut-j)/Math.hypot(1,.0032*x)
  const lip=hem
  if(distance<feather+5||margin<10||j<122)set(0)
  if(sep<20){
   if(sep<=feather+2)set(1)
   else{
    const q=4*(Math.round(cut-8)*w+i)
    layers[1].set(d.subarray(q,q+4),k)
    layers[1][k+3]=Math.round(d[k+3]*ease((20-sep)/feather))
   }
  }
  // Keep the clothed artwork underneath the shirt. The skin region extends
  // from the collar to the hem and tapers into the underlying waist.
  if(sep>0&&(distance<26||j>=lip-16)){
   const hidden=Math.max(ease((26-distance)/feather),ease((j-lip+16)/feather))
   const alpha=ease(distance/feather)*ease((j-111)/feather)*ease(margin/feather)*ease(sep/feather)*hidden
   if(x<=12)set(6,alpha*ease((12-x)/feather))
   if(x>=-6)set(7,alpha*ease((x+6)/feather))
  }
  if(j<lip+feather){
   const radius=Math.hypot(ax-59,j-258)
   const light=.42*ease((54-radius)/24)
   const a=ease((distance-6)/feather)*ease((j-111)/feather)*ease(margin/feather)
   set(4,a*(1-light)*ease((lip+feather-j)/feather))
  }
 }
 // Continue the dark lining beneath both free jacket edges, in the
 // original body coordinate system. Do not paint over the zipper itself.
 for(let j=174;j<542;j++){
  for(const sign of [-1,1]){
   const outer=curve(j,[[174,120],[203,135],[240,150],[286,154],[317,154],[338,148],[379,155],[420,161],[468,169],[510,177],[542,178]])
   const reach=ease((j-174)/27)*ease((542-j)/17)
   for(let dx=103;dx<outer;dx++){
    const k=4*(j*w+416+sign*dx)
    const a=ease((outer-dx)/4)*reach
    if(layers[0][k+3]===255||!a)continue
    const v=ease((dx-109)/62)
    const t=1-layers[0][k+3]/255
    const opacity=1-t*(1-a)
    for(let c=0;c<3;c++){
     const dark=lerp([31,31,45][c],[58,61,82][c],v)
     const shade=lerp([139,155,174][c],[198,209,219][c],ease((248-j)/64))
     const ink=lerp(shade,dark,ease((j-296)/45))
     layers[0][k+c]=Math.round((layers[0][k+c]*(1-t)+ink*a*t)/opacity)
    }
    layers[0][k+3]=Math.round(255*opacity)
   }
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
 return [0,1,6,7,2,3,4,5].map(i=>result[i])
}
async function eyes(r,l){
 // All lids and the cutout use one analytic opening. In particular the
 // moving pupil no longer leaves a transparent hole in a separate iris ring.
 const w=288,h=204
 // Shared Bezier endpoints keep the lash, lower lid and alpha mask together.
 const upper='M10 27 C28 15 63 12 86 35'
 const lower='C72 60 26 64 10 27'
 const shapes={
  sclera:'<defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#cebfcd"/><stop offset=".55" stop-color="#fff8f4"/></linearGradient></defs><path fill="url(#shade)" d="'+upper+' '+lower+'Z"/>',
  lashes_upper:'<path fill="#633e47" opacity=".62" d="M18 14 Q50 -1 78 21 Q47 2 18 14Z"/><path fill="#432a37" d="M87 36 C66 16 37 18 16 28 Q17 35 23 42 Q14 38 10 28 L0 17 Q10 20 18 17 Q13 14 12 9 Q17 15 26 14 Q23 12 22 8 Q28 13 34 12 Q57 7 78 26Z"/><path fill="#945660" d="M20 20 Q43 8 64 20 Q45 12 20 20Z"/>',
  lashes_lower:'<path fill="#a66065" d="M86 35 '+lower+' C26 66 72 62 86 35Z"/><path fill="#784954" d="M20 41 L16 40 L23 45 L20 47 L27 47 L26 50 L33 49 Q25 46 20 41"/>',
  closed:'<path fill="#452d38" d="M3 29 Q14 31 22 29 L16 24 Q24 29 30 28 Q57 24 86 37 C49 28 40 35 28 35 L22 40 L23 35 L12 38 L16 34Z"/><path fill="#b57872" d="M25 23 Q55 12 80 30 Q57 15 25 23Z"/>'}
 // Preserve the complete iris disk underneath both highlights. A cut pupil
 // or highlight must never open a skin-colored hole during gaze or dilation.
 const size=192
 const original=await sharp('source/routek-1.24.png').extract({left:225,top:1220,width:574,height:632})
  .ensureAlpha().resize(size,size,{fit:'fill'}).raw().toBuffer()
 const hi=Buffer.alloc(original.length)
 for(let i=0;i<original.length;i+=4){
  const x=(i/4%size+.5)/size,y=(Math.floor(i/4/size)+.5)/size
  const a=clamp((.493-Math.hypot(x-.5,y-.5))*size)
  if(a===0){original.fill(0,i,i+4);continue}
  original[i+3]=Math.round(255*a)
  original[i+1]=Math.min(original[i+1],original[i+2])
  const primary=x<.39&&y<.42
  const glint=primary||x>.72&&y>.6&&y<.82
  if(!glint)continue
  const strength=ease((original[i]-(primary?99:175))/(primary?116:63))
  if(!strength)continue
  hi.set([255,253,255,Math.round(strength*255)],i)
  for(let n=0;n<3;n++)original[i+n]=Math.round(lerp(original[i+n],(primary?[49,77,116]:[103,182,215])[n],strength))
 }
 for(const [side,sign] of [['R',-1],['L',1]]){
  const cx=500+sign*34.2,cy=185.92
  r['eye'+side+'Center']=[cx,cy]
  for(const key of ['iris','iris_catchlight','starry',...Object.keys(shapes)]){
   const id='eye_'+side+'_'+key,p=l[id]
   const lid=!!shapes[key]
   const bw=lid?55:24.2,bh=lid?41:25.7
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
 const l=Object.fromEntries(r.parts.map(p=>[p.id,p])),tex=await sheet('source/routek-1.23.jpg')
 const fresh=await sheet('source/routek-1.24.png')
 const [back,mid]=await head(r,l,tex,fresh)
 const torso=await body(l.body_inner)
 await panels(l)
 await lapels(l)
 await eyes(r,l)
 const parts=[]
 for(const p of r.parts){
  const id=p.id
  if(id.startsWith('arm_')){
   const side=id[4]
   p.grip={part:'sleeve_'+side,at:[side==='R'?346:654,499]}
  }
  if(id==='body_inner'){parts.push(...torso);continue}
  if(/^hair_(side|back)/.test(id)||/_iris_(limbal_ring|pupil)$/.test(id)||/^shoe_._(tongue|toe_cap)$/.test(id))continue
  if(/^shoe_.$/.test(id)){
   const buf=await sharp(p.src).composite([{input:l[id+'_tongue'].src},{input:l[id+'_toe_cap'].src}]).png().toBuffer()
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
