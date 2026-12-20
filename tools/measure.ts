// Render probe for the supplied Misakago LangCore Studio sources. Huanguang 1.27 (4dc9619 and later).
import {parseRigManifest} from './src/characters/parseRig'
import {Live2DWebGLRenderer} from './src/engine/webglRenderer'
import {createDefaultParams} from './src/types/live2d'
import {sampleGridInto} from './src/engine/gripBinding'
import {PartRole} from './src/engine/partRole'
import {parseDeclarativePluginManifest} from './src/plugins/declarativePlugins'
import {evaluateAgentKeyframes} from './src/engine/agentTimeline'
async function run(){
const r=new Live2DWebGLRenderer(document.querySelector('canvas')), get=async u=>(await fetch(u)).json()
const pack=await get('pack.json'),raw=await get(pack.rig)
const rig=parseRigManifest(raw,pack.id,{maxParts:128,maxCanvasDim:4096})
await r.loadRig(rig,pack.render)
const plugin=parseDeclarativePluginManifest(await get('../../plugins/camera.json'),{repo:{spec:'camera'},pluginId:'huanguang-camera',entryPath:'plugins/camera.json',pluginDir:'plugins',assetBaseUrl:''})
const def=createDefaultParams()
if (raw.parts.length<101 || raw.parts.length>128) throw Error('Unexpected mesh count')
if (raw.parts.some(m=>m.id==='headphones')) throw Error('Headset')
if(r.parts.length!==raw.parts.length) throw Error('Incomplete runtime load')
// Store the actual renderer grid, including extra breaks at grip points.
const meshGrid=Object.fromEntries(r.parts.map(m=>{
 const g=m.grid,breaks=(start,size,n,values)=>Array.from({length:n+1},(_,i)=>+(start+size*(values?values[i]:i/n)).toFixed(6))
 return [m.meta.id,{x:breaks(g.x,g.w,g.cols,g.uBreaks),y:breaks(g.y,g.h,g.rows,g.vBreaks),
  pivot:m.meta.pivot,grip:m.meta.grip??null,group:m.meta.group,z:m.meta.zIndex}]
}))
const follow=plugin.motions.find(m=>m.id==='front')
for(let k=0;k<=120;k++){
 const p=evaluateAgentKeyframes(follow.keyframes,k/120)
 for(const id of ['AngleX','AngleY','EyeBallX','EyeBallY','EyeLOpen','EyeROpen','MouthOpenY','MouthForm'])
  if('Param'+id in p)throw Error('Blocked camera channel '+id)
 for(const id of ['AngleZ','BodyAngleX','BodyAngleY','BodyAngleZ','BodyPosX','BodyPosY','BodyPosZ','EyeBallDiffX','EyeBallDiffY','MouthX'])
  if(p['Param'+id]!==0)throw Error('Off center '+id)
}
function point(id,xy){let pt=new Float32Array(2);sampleGridInto(r.partMap.get(id).grid,...xy,pt);return [...pt]}
const ref={},stats={},camera=[],locks=[],motion=[],eyes=[]
const poses=[[0,.25,0,0],[.95,.45,0,0],[.34,1,0,0],[.45,.15,.45,.92],[.65,.85,0,0],[.82,.05,.95,.48],[.13,0,0,0],[.21,.2,0,0]]
performance.now=()=>1000
window.portrait=()=>{
 const c=document.querySelector('canvas')
 c.width=1000;c.height=1530
 r.render({...def,ParamBreath:.5,ParamCheek:.17},{zoom:1,panX:0,panY:0,backgroundStyle:'transparent',head9AxisEnabled:true})
 if(r.gl.getError()!==r.gl.NO_ERROR)throw Error('WebGL error in neutral pose')
 return c.toDataURL()
}
window.draw=(i)=>{
 const [op,f,fu,pu]=poses[i]||[.05,.2,0,0]
 let p={...def,ParamMouthOpenY:op,ParamMouthForm:f,ParamMouthFunnel:fu,ParamMouthPucker:pu,ParamCheek:.17}
 if(i===8||i===9||i===12||i===13){
 const [x,y,z]=[[22.4,17.6,.2],[21,16.6,-2.2],[26.9,19.2,13.8],[-3.7,18.3,-23.1]][[8,9,12,13].indexOf(i)]
 Object.assign(p,{ParamAngleX:x,ParamAngleY:y,ParamAngleZ:z,ParamBodyAngleX:x*.36,ParamBodyAngleY:y*.22,ParamBodyAngleZ:z*.4,ParamEyeBallX:-.6,ParamEyeBallY:-.25,ParamEyeLOpen:.74,ParamEyeROpen:.65})
 }
 if(i===10)Object.assign(p,{ParamAngleX:-29,ParamAngleY:18,ParamArmL:.7,ParamArmR:-.4,ParamEyeStarry:1,ParamEyeBallX:1,ParamHairSide1:.6,ParamHairSide2:-.4,ParamHairFront:.55,ParamHairBack1:.25,ParamHairBack2:-.41,ParamBustY:.55,ParamCheek:.7,ParamSkirtSway:.3,ParamRibbonSway:-.45,ParamBreath:.78})
 if(i===11)Object.assign(p,{ParamEyeLOpen:0,ParamEyeROpen:0,ParamEyeLSmile:1,ParamEyeRSmile:1,ParamAngleX:24,ParamAngleY:-20,ParamArmL:-.6,ParamArmR:.9,ParamCheek:1,ParamBodyAngleZ:-2,ParamBodyPosX:.27})
 if(i===14)Object.assign(p,{ParamAngleX:20,ParamAngleY:17,ParamAngleZ:22,ParamMouthOpenY:.44},evaluateAgentKeyframes(follow.keyframes,.3))
 const full=(i>=10&&i<=13)||i>=15
 const opts={zoom:full?.96:3.7,panY:full?0:-2.81,panX:0,backgroundStyle:'transparent',head9AxisEnabled:true,showMeshWireframe:false,showBounds:false,showPivots:false}
 if(i>=15){
  Object.assign(p,{ParamMouthOpenY:i===15?0:.92,ParamMouthFunnel:i===17?.95:0,ParamCheek:.9,ParamEyeStarry:i===18?1:0})
  if(i===19)Object.assign(p,{ParamEyeLOpen:0,ParamEyeROpen:0,ParamEyeLSmile:1,ParamEyeRSmile:1})

  const gl=r.gl
  const buffer=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4)
  const snap=()=>{r.render(p,opts);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,buffer);return buffer}
  const base=snap().slice(), deltas={}
  if(snap().some((v,i)=>v!==base[i]))throw Error('Unstable control render '+i)
  for(const m of r.parts){
   const id=m.meta.id
   if(!m.meta.visible)continue
   let t=id.startsWith('mouth_pout')?17:id.startsWith('mouth_')&&!id.startsWith('mouth_closed')?16:id.endsWith('_starry')?18:id.startsWith('eye_')&&id.endsWith('_closed')?19:15
   if(i!==t)continue
   m.meta.visible=false
   const change=snap()
   let n=0
   for(let k=0;k<change.length;k+=4)if(Math.abs(change[k+3]-base[k+3])+Math.abs(change[k+2]-base[k+2])+Math.abs(change[k+1]-base[k+1])+Math.abs(change[k]-base[k])>3)n++
   m.meta.visible=true
   deltas[id]=n
  }
  return {deltas,image:null}
 }
 if(i===0){
  // Level bind pose must survive toggling the optional nine-axis grid.
  for(const enabled of [false,true]){
   r.render(p,{...opts,head9AxisEnabled:enabled})
   const [a,b]=['R','L'].map(side=>point('eye_'+side+'_iris',raw['eye'+side+'Center']))
   const mid=(a[0]+b[0])/2
   if(Math.abs(a[1]-b[1])>.02 || Math.abs(mid-r.fLiveNeckBaseX)>.02)
    throw Error('Eye line or neck center changed '+enabled)
   if(r.gl.getError()!==r.gl.NO_ERROR)throw Error('WebGL error')
  }
  const strands=r.parts.filter(m=>m.meta.group==='hair')
  if(strands.length!==51)throw Error('Expected a base and sixteen moving pieces per row')
  const rest=new Map(strands.map(m=>[m.meta.id,point(m.meta.id,m.meta.pivot)]))
  const anchors=[['body_shirt',453,410],['body_shirt',547,410],['body_chest_R',453,410],['body_chest_L',547,410],
   ['body_chest_R_skin',453,410],['body_chest_L_skin',547,410],['body_inner',500,280],['body_torso',500,554],['body_shorts',500,638],['body_shorts',500,700]]
  const initial=anchors.map(([id,x,y])=>point(id,[x,y]))
  for(const sway of [-1,1]){
   r.render({...p,ParamHairFront:sway,ParamHairSide1:sway,ParamHairSide2:sway,ParamHairBack1:sway,ParamHairBack2:sway},opts)
   for(const {meta:m} of strands){
    const start=rest.get(m.id),end=point(m.id,m.pivot)
    const travel=Math.hypot(end[0]-start[0],end[1]-start[1])
    let error=0
    if(m.grip){
     const a=point(m.id,m.grip.at),b=point(m.grip.part,m.grip.at)
     error=Math.hypot(a[0]-b[0],a[1]-b[1])
    }
    if(!Number.isFinite(error+travel)||error>.005||(m.physicsScale>0?travel<.01:travel>.001))throw Error('Hair motion '+m.id+' '+error+' '+travel)
    locks.push([m.id,sway,+error.toFixed(6),+travel.toFixed(5)])
   }
   r.render({...p,ParamBustY:sway*.5,ParamBustX:sway*.25},opts)
   const offsets=anchors.map(([id,x,y],k)=>{
    const [u,v]=point(id,[x,y]), dx=u-initial[k][0],dy=v-initial[k][1]
    if(!Number.isFinite(dx+dy)||(k<6?dy*sway<1:Math.hypot(dx,dy)>.01))throw Error('Chest isolation '+id+' '+dx+' '+dy)
    motion.push([id,x,y,sway*.5,sway*.25,+dx.toFixed(5),+dy.toFixed(5)])
    return [dx,dy]
   })
   for(let i=0;i<4;i++)if(Math.hypot(...offsets[i%2].map((v,k)=>v-offsets[2+i][k]))>.05)throw Error('Shirt slip')
  }
  // Test actual alpha from isolated sclera and clipped iris draws. Keep
  // identical head transforms and the original full rig loaded throughout.
  const prev=r.parts.map(m=>m.meta.visible)
  const gl=r.gl,w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
  const eyeView=opts
  function sample(params,iris){
   for(const m of r.parts)m.meta.visible=/^eye_[LR]_sclera$/.test(m.meta.id)||(iris&&/^eye_[LR]_iris$/.test(m.meta.id))
   r.render(params,eyeView)
   const a=new Uint8Array(w*h*4)
   gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a)
   return a
  }
  for(const open of [0,.2,.25,.5,.75,1,1.08])for(const gaze of [-1,0,1]){
   const q={...p,ParamEyeLOpen:open,ParamEyeROpen:open,ParamAngleX:gaze*26,ParamAngleY:-gaze*20,
    ParamEyeBallX:gaze,ParamEyeBallY:-gaze,ParamEyeJellyX:.6*gaze,ParamEyeJellyY:-.7*gaze}
   // Warm every mesh before hiding layers. Studio skips hidden vertices when the pose changes.
   r.parts.forEach((m,i)=>m.meta.visible=prev[i])
   r.render(q,eyeView)
   const white=sample(q,false),all=sample(q,true)
   let leak=0,counts=[0,0],sy=[0,0],gaps=0,peak=[0,0]
   for(let x=0;x<w;x++){
    // Split at the projected bridge so the near iris never straddles the counter.
    const side=Number(x>=w/2+gaze*23*w*eyeView.zoom/1530)
    let on=false,off=false,num=0
    for(let y=0;y<h;y++){
     const k=(y*w+x)*4
     const ink=all[k+3]>64&&white[k]-all[k]>24
     // Count a break only if there is no meaningful iris contribution.
     // A slanted antialiased edge can cross the 24-level core threshold twice.
     if(!ink){if(on && (all[k+3]<=64 || white[k]-all[k]<10))off=true;continue}
     if(off)gaps++
     if(white[k+3]<10)leak++
     counts[side]++;sy[side]+=y;num++;on=true
    }
    peak[side]=Math.max(peak[side],num)
   }
   // The diagonal keys in 4dc9619 place L 3.5575 units below R at (+30,+30).
   // WebGL reads rows bottom first. Compare the signed centroid residual.
   const projection=3.5575*q.ParamAngleX*q.ParamAngleY/900*w*eyeView.zoom/1530
   const dy=counts[0]&&counts[1]?Math.abs(sy[0]/counts[0]-sy[1]/counts[1]-projection):0
   if(leak||gaps||!counts.every(n=>open?n>15:n===0)||dy>1.5)throw Error('Eye mask '+[open,gaze,counts,leak,gaps,dy])
   eyes.push([open,gaze,...counts,...peak,leak,gaps,+dy.toFixed(4)])
  }
  r.parts.forEach((m,i)=>m.meta.visible=prev[i])
  const grid=[]
  for(const y of [-30,0,30])for(const x of [-30,0,30]){
   const tracked={...p,ParamAngleX:x,ParamAngleY:y,ParamAngleZ:x,ParamBodyPosX:1,ParamBodyAngleZ:12,
    ParamEyeBallDiffY:.8,...evaluateAgentKeyframes(follow.keyframes,.5)}
   r.render(tracked,opts)
   const [a,b]=['R','L'].map(side=>point('eye_'+side+'_iris',raw['eye'+side+'Center']))
   const expected=-3.5575*x*y/900
   if(Math.abs(a[1]-b[1]-expected)>.02 || Math.abs(r.fLiveNeckBaseX-raw.neckPivot[0])>.02)throw Error('Tilt or neck drift')
   for(const [id,y] of [['body_inner',410],['body_inner',638],['body_inner',700]]){
    const [x0]=point(id,[500,y])
    if(!Number.isFinite(x0)||Math.abs(x0-500)>.02)throw Error('Spine drift '+x0)
   }
   for(const id of ['arm','leg','shoe']){
    const [l,rgt]=['R','L'].map(s=>point(id+'_'+s,meshGrid[id+'_'+s].pivot))
    if(!l.concat(rgt).every(Number.isFinite)||Math.abs(l[1]-rgt[1])>.05||Math.abs(l[0]+rgt[0]-1000)>.05)
     throw Error('Uneven joint '+id+' '+l+' / '+rgt)
   }
   camera.push([x,y,r.fLiveNeckBaseX,...a,...b,Math.abs(a[1]-b[1])])
   grid.push([(a[0]+b[0])/2,(a[1]+b[1])/2])
  }

  for(let n=0;n<9;n++){
   const [x,y]=grid[n], [cx,cy]=grid[4]
   if(!Number.isFinite(x+y)||Math.abs(x-cx)>30 || Math.abs(y-cy)>13.10)throw Error('Excess camera travel')
   if((n%3!==1 && (n%3-1)*(x-cx)<26) || (Math.floor(n/3)!==1 && (1-Math.floor(n/3))*(y-cy)<11))
    throw Error('Missing directional response')
  }
  for(const direction of [-1,1]){
   r.render({...p,ParamEyeBallX:direction,ParamEyeBallY:-direction},opts)
   const [a,b]=['R','L'].map(side=>point('eye_'+side+'_iris',raw['eye'+side+'Center']))
   if(Math.abs(a[1]-b[1])>.02 || Math.abs(b[0]-a[0]-raw.eyeLCenter[0]+raw.eyeRCenter[0])>.02)
    throw Error('Uneven gaze')
   if(direction*(a[0]-raw.eyeRCenter[0])<.1)throw Error('Frozen gaze')
  }
  r.render(p,opts)
  for(const side of ['R','L']){
   const [x,y]=point('eye_'+side+'_iris',raw['eye'+side+'Center'])
   if(Math.abs(y-grid[4][1])>.02 || Math.abs(x-raw['eye'+side+'Center'][0])>.02)throw Error('Failed to recenter')
  }
 }
 r.render(p,opts)
 for(const m of r.parts){
  const id=m.meta.id
  if(!m.meta.visible)continue
  const g=m.deformedPositions
  if(!ref[id])ref[id]=g.slice()
  const q=stats[id]??={role:Object.keys(PartRole).find(k=>PartRole[k]===m.role),vertices:g.length/2,shift:0,lo:1,hi:0}
  for(let j=0;j<g.length;j+=2)q.shift=Math.max(q.shift,Math.hypot(g[j]-ref[id][j],g[j+1]-ref[id][j+1]))
  q.lo=Math.min(q.lo,m.liveOpacity);q.hi=Math.max(q.hi,m.liveOpacity)
 }
 return {camera:i===0?camera:null,meshGrid:i===0?meshGrid:null,locks:i===0?locks:null,eyes:i===0?eyes:null,motion:i===0?motion:null,stats:i===14?stats:null}
}}
run().catch(e=>console.error(e.stack))
