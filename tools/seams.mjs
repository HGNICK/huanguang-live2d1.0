// Huanguang vs. Misakago LangCore NB3 v3. All distances below are source pixels.
// The feather affects artificial skin cuts only. Painted edges stay intact.
import sharp from 'sharp'
import assert from 'node:assert/strict'
export const feather=6
export const smooth=v=>{const t=Math.max(0,Math.min(1,v));return t*t*(3-2*t)}
export function neckline(x,y){
 const slope=.0132*x
 return (y-145.5+.0066*x*x)/Math.hypot(1,slope)
}
const write=(b,w,h,path)=>sharp(b,{raw:{width:w,height:h,channels:4}}).png({compressionLevel:9}).toFile(path)
export async function panels(parts){
 const {data:atlas,info}=await sharp('source/routek-panels-1.23.png').ensureAlpha().raw().toBuffer({resolveWithObject:true})
 assert.deepEqual([info.width,info.height],[2048,2048])
 // Preserve the matte's 50% contour. Unmix only the spill in the boundary.
 for(let k=0;k<atlas.length;k+=4){
  const [r,g,b]=atlas.subarray(k,k+3)
  const spill=g-Math.max(r,b)
  if(spill<6)continue
  const a=Math.min(1,Math.max(0,1-spill/255))
  if(a<.04){atlas.fill(0,k,k+4);continue}
  const rgb=[r/a,(g-255*(1-a))/a,b/a]
  rgb[1]=Math.min(rgb[1],(rgb[0]+rgb[2])/2+3)
  for(let n=0;n<3;n++)atlas[k+n]=Math.max(0,Math.min(255,Math.round(rgb[n])))
  atlas[k+3]=Math.round(a*255)
 }
 for(const [side,origin] of [['R',200],['L',1237]]){
  const circle=Buffer.alloc(610*610*4)
  for(let y=0;y<610;y++){
   const k=((y+194)*2048+origin)*4
   atlas.copy(circle,y*610*4,k,k+610*4)
  }
  await write(circle,610,610,'reference/panel-'+side+'.png')
  await write(Buffer.concat([Buffer.alloc(310*610*4),circle]),610,920,'parts/detail/body_chest_'+side+'.png')
  await arm(parts,side,atlas)
 }
}
function interp(x,points){
 for(let i=1;i<points.length;i++){
  const [a,b]=points[i-1],[c,d]=points[i]
  if(x<=c)return b+(d-b)*Math.max(0,(x-a)/(c-a))
 }
 return points.at(-1)[1]
}
async function arm(parts,side,atlas){
 const mirror=side==='L',old=272,w=304,h=740,sign=mirror?-1:1
 const layers=['','_fold','_upper_arm'].map(end=>parts['arm_'+side+end])
 const output=layers.map(()=>Buffer.alloc(w*h*4))
 // Match the shoulder, sleeve turn, lower cuff and elbow separately. Downsample
 // in premultiplied colour so the transparent side never contributes matte RGB.
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const k=(y*w+(mirror?w-1-x:x))*4

  if(y<82||y>376||x<142)continue
  // Use a single registered source all the way through the fold.
  // Splicing two versions along the inner edge left a notch in the cuff.
  const v=interp(y,[[82,919],[86,934],[207,1316],[252,1492],[301,1681],[340,1812],[372,1893]])
  // Seat the reconstructed elbow inside the forearm band as it turns.
  const taper=smooth((y-309)/52)
  const u=193+(x-151)*3.55+interp(y,[[86,46],[128,31],[176,10],[207,0],[259,0],[302,7],[320,22],[340,39],[370,65]])+(x-199)*taper*.55
  const rgba=[0,0,0,0]
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const t=4*((Math.round(v)+j)*2048+(mirror?2047:0)+sign*(Math.round(u)+i))
   const a=atlas[t+3]/255
   for(let n=0;n<3;n++)rgba[n]+=atlas[t+n]*a
   rgba[3]+=a
  }
  if(rgba[3]<.05)continue
  const cuff=202+.64*(Math.min(241,x)-172)
  const elbow=254+.55*(Math.min(236,x)-155)
  const rgb=rgba.slice(0,3).map(c=>Math.round(c/rgba[3]))
  // Let the sewn shoulder join disappear under the hood while keeping
  // the outer contour, rolled cuff and elbow fully in the foreground.
  const shoulder=smooth((y-90)/34)
  const opacity=Math.round(255*rgba[3]/9*shoulder)
  const region=y>elbow?2:y>cuff?1:0
  output[region].set([...rgb,opacity],k)
  if(region>0&&opacity===255&&y-(region===2?elbow:cuff)<4)output[region-1].set([...rgb,255],k)
 }
 for(let n=0;n<layers.length;n++){
  const p=layers[n],b=p.bounds
  if(mirror)b.x-=b.w*(w-old)/old
  b.w*=w/old
  await write(output[n],w,h,p.src)
 }
}

// Fade the abrupt flat tops into the backing fabric. Keep the low hems at
// their painted coordinates and let the zipper enter along the torso edge.
export async function lapels(parts){
 for(const side of ['R','L'])for(const suffix of ['','_lapel','_zip_edge','_hem']){
  const p=parts['jacket_torso_'+side+suffix]
  const {data,info:{width:w,height:h}}=await sharp(p.src).ensureAlpha().raw().toBuffer({resolveWithObject:true})
  const dest=Buffer.alloc(data.length)
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const ramp=smooth((y-49)/67)
   const shift=(side==='L'?14:-1.5)*(1-smooth((y-125)/145))
   const u=x-shift,i=Math.floor(u),t=u-i
   if(i<0||i>w-2)continue
   const k=4*(y*w+x),j=4*(y*w+i),a=data[j+3]*(1-t),b=data[j+7]*t
   if(!(a+b))continue
   for(let c=0;c<3;c++)dest[k+c]=Math.round((data[j+c]*a+data[j+c+4]*b)/(a+b))
   dest[k+3]=Math.round((a+b)*ramp)
  }
  await write(dest,w,h,p.src)
 }
}
