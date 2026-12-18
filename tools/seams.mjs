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
 const input=await Promise.all(layers.map(p=>sharp(p.src).ensureAlpha().raw().toBuffer()))
 const output=input.map(()=>Buffer.alloc(w*h*4))
 // Match the shoulder, sleeve turn, lower cuff and elbow separately. Downsample
 // in premultiplied colour so the transparent side never contributes matte RGB.
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const k=(y*w+(mirror?w-1-x:x))*4,o=(y*old+(mirror?old-1-x:x))*4
  if(x<old)for(let n=0;n<3;n++)input[n].copy(output[n],k,o,o+4)
  if(y<86||y>373||x<169)continue
  const inner=interp(y,[[86,251],[96,266],[110,271],[138,265],[153,266],[194,256],[238,245],[268,248],[300,242],[322,236],[350,234]])
  // The original upper arm included a stray sliver of the elbow band.
  // Remove that sliver behind the independent sleeve before filling in.
  const cut=317+.326*(x-176)
  if(y>=cut)output[2].fill(0,k,k+4)
  const edge=feather+smooth((y-296)/12)*9
  const mix=Math.max(smooth((x-inner+edge)/edge),smooth((y-cut+feather)/feather))
  if(!mix)continue
  const v=interp(y,[[86,934],[207,1316],[252,1492],[301,1681],[340,1812],[372,1893]])
  const u=193+(x-151)*interp(y,[[86,3.73],[145,3.48],[206,3.55],[252,3.6],[296,3.58],[302,3.6]])+interp(y,[[301,0],[317,17],[330,20]])
  const rgba=[0,0,0,0]
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
   const t=4*((Math.round(v)+j)*2048+(mirror?2047:0)+sign*(Math.round(u)+i))
   const a=atlas[t+3]/255
   for(let n=0;n<3;n++)rgba[n]+=atlas[t+n]*a
   rgba[3]+=a
  }
  const ink=output.reduce((a,b)=>a+b[k+3],0)
  if(rgba[3]<.02)continue
  const piece=y>254+.55*(Math.min(236,x)-155)?2:y>202+.64*(Math.min(241,x)-172)?1:0
  const dest=output[piece]
  const opacity=rgba[3]/9
  const blend=ink?mix*opacity:1
  if(ink&&!dest[k+3])continue
  for(let n=0;n<3;n++)dest[k+n]=Math.round(dest[k+n]*(1-blend)+rgba[n]/rgba[3]*blend)
  dest[k+3]=Math.max(dest[k+3],Math.round(255*opacity*mix))
 }
 for(let n=0;n<layers.length;n++){
  const p=layers[n],b=p.bounds
  if(mirror)b.x-=b.w*(w-old)/old
  b.w*=w/old
  await write(output[n],w,h,p.src)
 }
}
