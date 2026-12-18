// Huanguang 1.23 / Misakago LangCore NB3 v3. Run with Node 24 + sharp 0.35.6.
// The source 1.18 rig and original PNGs remain intact. A region's children share
// the original mesh and joint space so the boundary follows the same deformation.
import fs from 'node:fs'
import sharp from 'sharp'
import {rebuild} from './rebuild.mjs'
import {align,register} from './align.mjs'
import {place} from './xy.mjs'
import {splitForelocks} from './forelocks.mjs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../characters/huanguang/',import.meta.url)))
const read=f=>JSON.parse(fs.readFileSync(f)),write=(f,v)=>fs.writeFileSync(f,JSON.stringify(v,null,2).replace(/\[[-\d\s,.e+]+\]/g,s=>s.replace(/\s/g,''))+'\n')
const rig=read('source/rig-1.18.json'), parts=[], map=rig.head9Axis.parts
const append=p=>parts.push({...p,zIndex:parts.length})
const out=id=>'parts/detail/'+id+'.png'
const png=(data,width,height)=>sharp(data,{raw:{width,height,channels:4}}).png({compressionLevel:9})
const clamp=x=>Math.max(0,Math.min(1,x))
function spec(id) {
 const L=id.includes('_L'),side=L?'L':'R'
 if(id.startsWith('arm_'))return [['short sleeve','fold','upper_arm'],(x,y)=>{
  if(L)x=271-x
  return y>254+.55*(x-155)?2:y>202+.64*(x-172)?1:0
 }]
 if(id.startsWith('sleeve_'))return [['sleeve fabric','elbow_band','teal_tab','stripe','wrist_cuff','elbow_pleat'],(x,y,r,g,b)=>{
   if(L)x=271-x
   if(y<51+(x-174)*.32)return g-r>22?2:1
   if(y>174&&g-r>26)return 3
   if(y>270+(x-50)*.58)return 4
   if(y<94+(x-162)*.41)return 5
   return 0
 }]
 if(id.startsWith('hand_'))return [['glove','thumb','index','folded_fingers','glove_binding'],(x,y)=>{
  if(L)x=271-x
  if(y<56+.52*(x-52))return 4
  if(x>=39&&x<65&&y>=113+(x-48)*.44&&y<150-(x-43)*.6)return 1
  if(y>=121+(x-21)*.36)return x<38+.19*(y-138)?2:3
  return 0
 }]
 if(id.startsWith('leg_'))return [['calf','thigh','stocking_band','knee','shorts_hem'],(x,y)=>{
   const d=L?x-279:x-206
   const top=L?197-.0018*d*d-.18*d:204-.0019*d*d-.01*d
   if(y<(L?76-.13*d-.0016*d*d:79+.10*d-.0011*d*d))return 4
   return y<top?1:y<top+23?2:y<(L?425:422)?3:0
 }]
 if(id.startsWith('shoe_'))return [['sneaker upper','tongue','bow','laces','toe_cap','sole','ankle_sock'],(x,y)=>{
   const u=x-(L?79:76),v=y+(L?8:0),w=Math.abs(u)
   if(v<42+.0018*u*u&&w<31)return 6
   if(v>194+Math.min(22,Math.max(0,w-17)*.86))return 5
   if(v>153-.002*u*u)return 4
   if(v>=77+.13*w&&v<99+.65*w)return 2
   if(v>=94&&w<22+.14*(v-94))return 3
   return w<30&&v<85?1:0
 }]
 if(id.startsWith('jacket_torso'))return [['jacket panel','zip_edge','hem','lapel'],(x,y)=>{
   const edge=L?65+.036*y:177-.19*Math.max(0,y-146)
   if(y>350+(L?-.20*(x-100):.24*(x-100)))return 2
   if(y<170)return 3
   return Math.abs(x-edge)<10?1:0
 }]
 if(id==='ribbon_waist_bow')return [['knot','left_loop','right_loop'],(x,y)=>y<67&&x>104&&x<123?0:x<114?1:2]
 if(id.startsWith('ribbon_drawstring'))return [['cord','aglet'],(x,y)=>y>(L?108:111)?1:0]
 if(id.startsWith('hair_side_')&&!id.endsWith('wisp')&&!id.endsWith('temple'))return [['side lock','pink_tip'],(x,y)=>y>311+.65*(L?x-340:70-x)?1:0]
 if(id.endsWith('_iris'))return [['iris','limbal_ring','pupil','catchlight'],(x,y,r,g,b)=>{
  const d=Math.hypot((x-22)*1.04,y-22)
  if(r>164&&g>169&&b>180&&y<23&&d<16)return 3
  if(d>16.4)return 1
  if(Math.hypot((x-22)*1.25,y-19)<10)return 2
  return 0
 }]
}
async function split(p, [names,select]){
 const {data,info:{width:w,height:h}}=await sharp(p.src).ensureAlpha().raw().toBuffer({resolveWithObject:true})
 register(p,data,w,h)
 const indices=new Uint8Array(w*h), n=names.length
 for(let j=0;j<w*h;j++)indices[j]=select(j%w,Math.floor(j/w),data[j*4],data[j*4+1],data[j*4+2])
 for(let k=0;k<n;k++){
  const buf=Buffer.from(data),id=p.id+(k?'_'+names[k]:'')
  let coverage=0
  for(let j=0;j<w*h;j++){
   const a=j*4+3
   if(!buf[a])buf.fill(0,a-3,a+1)
   if(indices[j]===k)coverage+=buf[a]/255
   // One texel of opaque seam allowance on the lower piece only.
   else if(!(buf[a]===255 && indices[j]>k && (indices[j-1]===k||indices[j+1]===k||indices[j-w]===k||indices[j+w]===k))) buf.fill(0,a-3,a+1)
  }
  if(coverage<5)throw Error(id+' '+coverage)
  const label=p.name+' · '+names[k].replaceAll('_',' ')
  const layer={...p,id,name:label,nameZh:p.nameZh+' · '+names[k].replaceAll('_',' '),src:out(id)}
  if(map[p.id] && k)map[id]=structuredClone(map[p.id])
  if(id.endsWith('_pink_tip'))layer.physicsScale+=.014
  if(id.endsWith('_aglet'))layer.physicsScale+=.009
  await png(buf,w,h).toFile(layer.src)
  append(layer)
 }
}
// Mouth atlas, generated for this character. Separate masks use the same
// registered frame. Keep the cavity opaque behind the moving teeth and tongue.
async function mouth(p){
 const {data,info:{width:w}}=await sharp('source/mouth-sprites.png').ensureAlpha().raw().toBuffer({resolveWithObject:true})
 const closed=p.id==='mouth_closed',round=p.id==='mouth_pout'
 const [x0,x1,y0,y1,W,H]=closed?[83,414,291,349,150,21]:round?[1175,1313,242,399,87,94]:[582,911,248,400,170,95]
 const layers=closed?['mouth_closed','mouth_closed_corner_L','mouth_closed_corner_R']:round?['mouth_pout','mouth_pout_tongue','mouth_pout_teeth']:['mouth_cavity','mouth_teeth','mouth_cavity_tongue','mouth_lip_open']
 const buffers=layers.map(()=>Buffer.alloc(216*168*4))
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const x=Math.round(x0+(x1-x0)*i/(W-1)),y=Math.round(y0+(y1-y0)*j/(H-1))
  const idx=(y*w+x)*4
  const [r,g,b]=data.subarray(idx,idx+3)
  const off=((Math.floor((168-H)/2)+j)*216+Math.floor((216-W)/2)+i)*4
  function set(k,c,alpha=255){buffers[k].set([...c,Math.round(alpha)],off)}
  const u=(i+.5)/W,v=(j+.5)/H
  if(closed){
   const a=clamp((247-g)/102)
   if(a>.02)set(u>.82?1:u<.18?2:0,[125,55,66],Math.min(255,a*345))
   else if(Math.abs(u-.5)<.06&&Math.abs(v-.84)<.059)set(0,[154,75,75],145)
   continue
  }
  const teeth=g>174&&r>202&&v<.32&&v>(round?.046:.055)+(u-.5)**2*(round?1.1:.55)&&Math.abs(u-.5)<(round?.29:.365)
  if(!teeth&&g>201)continue
  const tongue=r>181&&g>80&&v>.37
  const a=teeth?1:clamp((241-g)/70)
  if(!a)continue
  set(0,[130+Math.round(v*18),44+Math.round(v*16),60+Math.round(v*12)],255*a)
  if(teeth)set(round?2:1,[255,243,233],242)
  if(tongue)set(round?1:2,[238,134+Math.round((v-.5)*18),133],246)
  if(!round&&r<175&&g>41&&b<93&&!teeth&&!tongue)set(3,[118,54,61],172*a)
 }
 for(let k=0;k<layers.length;k++){
  const id=layers[k],l={...p,id,src:out(id),name:id.replaceAll('_',' '),nameZh:['休息唇线','左嘴角','右嘴角','口腔','上齿','内舌','唇缘','圆唇','圆唇舌尖','圆唇上齿'][['mouth_closed','mouth_closed_corner_L','mouth_closed_corner_R','mouth_cavity','mouth_teeth','mouth_cavity_tongue','mouth_lip_open','mouth_pout','mouth_pout_tongue','mouth_pout_teeth'].indexOf(id)]}
  if(!closed&&k)l.clipBy=p.id
  l.pivot=[505.084,230.145];l.bounds={x:491.584,y:219.645,w:27,h:21}
  await png(buffers[k],216,168).toFile(l.src);append(l)
 }
}
for(const p of rig.parts){
 if(p.id==='hair_bangs_wisp')continue
 if(p.id==='hair_bangs')await splitForelocks(rig,append,out)
 else if(p.id.startsWith('mouth_'))await mouth(p)
 else if(spec(p.id))await split(p,spec(p.id))
 else append(p)
}
rig.parts=parts
await align(rig)
place(rig)
rig.version='1.23.0'
rig.expressionAxes={openMouth:0,closedMouth:0}
rig.faceTurn={chinHeight:1.01}
rig.head9Axis.parallaxScale=0
for(const section of ['groups','parts'])for(const g of Object.values(rig.head9Axis[section])){
 for(const pose of Object.keys(g)){
  if(pose==='bounds')continue
  g[pose]=structuredClone(g.center)
  if(section==='groups'){
   // Match the neutral front mesh at every key. The renderer already
   // carries the head 0.035 eye spans horizontally on the neck joint.
   // Allow a small extra shift of the features inside the silhouette.
   // Counter part of the native 5.11-unit pitch lift, leaving a modest nod.
   const x=/left/i.test(pose)?-1:/right/i.test(pose)?1:0
   const y=/up/i.test(pose)?-1:/down/i.test(pose)?1:0
   const face=g===rig.head9Axis.groups.face
   g[pose].dx=g[pose].dx.map(d=>+(d+x*(face?1.1:.25)).toFixed(5))
   g[pose].dy=g[pose].dy.map(d=>+(d-y*(face?1.95:2.35)).toFixed(5))
  }
 }
}
await rebuild(rig)
write('rig.json',rig)
console.log(rig.parts.length+' meshes')
