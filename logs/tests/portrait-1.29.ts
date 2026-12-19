// Render probe for the supplied Misakago LangCore Studio sources. Huanguang 1.29.
import {parseRigManifest} from './src/characters/parseRig'
import {Live2DWebGLRenderer} from './src/engine/webglRenderer'
import {createDefaultParams} from './src/types/live2d'
import {sampleGridInto} from './src/engine/gripBinding'
async function run(){
const r=new Live2DWebGLRenderer(document.querySelector('canvas')), get=async u=>(await fetch(u)).json()
const pack=await get('pack.json'),raw=await get(pack.rig)
const rig=parseRigManifest(raw,pack.id,{maxParts:128,maxCanvasDim:4096})
await r.loadRig(rig,pack.render)
// Store the actual renderer grid, including extra breaks at grip points.
const meshGrid=Object.fromEntries(r.parts.map(m=>{
 const g=m.grid,breaks=(start,size,n,values)=>Array.from({length:n+1},(_,i)=>+(start+size*(values?values[i]:i/n)).toFixed(6))
 return [m.meta.id,{x:breaks(g.x,g.w,g.cols,g.uBreaks),y:breaks(g.y,g.h,g.rows,g.vBreaks),
  pivot:m.meta.pivot,grip:m.meta.grip??null,group:m.meta.group,z:m.meta.zIndex}]
}))
const def=createDefaultParams(),canvas=document.querySelector('canvas')
const original=new Map(raw.parts.map(p=>[p.id,p.visible]))
performance.now=()=>0
window.eyeTest=()=>{
 const gl=r.gl,rows=[]
 canvas.width=canvas.height=480
 const view={zoom:5.6,panY:5.6*(2*186/1530-1),panX:0,backgroundStyle:'transparent',head9AxisEnabled:true}
 const render=(p,filter)=>{
   for(const m of r.parts)m.meta.visible=filter(m.meta.id)
   r.render(p,view)
   const pixels=new Uint8Array(480*480*4)
   gl.readPixels(0,0,480,480,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
   if(gl.getError())throw Error('Eye test rendering error')
   return pixels
 }
 for(const open of [0,.25,.5,1])for(const gaze of [-1,0,1]){
   const p={...def,ParamEyeROpen:open,ParamEyeLOpen:open,ParamEyeBallX:gaze,ParamEyeBallY:-gaze,ParamAngleX:gaze*26,ParamAngleY:-gaze*20}
   render(p,id=>original.get(id))
   const mask=render(p,id=>/^eye_[LR]_sclera$/.test(id))
   const ink=render(p,id=>/^eye_[LR]_(iris|iris_catchlight|sclera)$/.test(id))
   let leaks=0,left=0,right=0
   for(let i=0;i<mask.length;i+=4){
    if(mask[i+3]<10&&ink[i+3]>64)leaks++
    if(ink[i+3]>64&&mask[i]-ink[i]>24){
     if((i/4)%480<240+gaze*40)left++;else right++
    }
   }
   rows.push([open,gaze,left,right,leaks])
 }
 return rows
}
window.pose=({mode='default',params={},face=false})=>{
 const state={}
 for(const m of r.parts){
  const id=m.meta.id
  state[id]={visible:original.get(id)&& (mode==='default'||(mode==='face'&&['head','face'].includes(m.meta.group))||(mode==='rear'&&id.startsWith('hair_back'))||(mode==='locks'&&m.meta.group==='hair'&&!id.startsWith('hair_back'))),opacity:m.meta.opacity}
 }
 r.updatePartState(state)
 const zoom=face?4.45:1
 canvas.width=face?660:800
 canvas.height=face?660:1224
 r.render({...def,ParamBreath:.5,ParamCheek:.17,...params},{zoom,panY:face?zoom*(2*149/1530-1):0,panX:0,backgroundStyle:'transparent',head9AxisEnabled:true})
 const points={}
 for(const m of r.parts)if(m.meta.visible){
  const a=m.deformedPositions
  if(!a.every(Number.isFinite))throw Error(m.meta.id)
  const sample=(x,y)=>{const pt=new Float32Array(2);sampleGridInto(m.grid,x,y,pt);return [...pt]}

  const parent=m.meta.grip&&r.partMap.get(m.meta.grip.part)
  const anchor=new Float32Array(2)
  if(parent)sampleGridInto(parent.grid,...m.meta.grip.at,anchor)
  points[m.meta.id]=[...sample(...m.meta.pivot),...sample(...(m.meta.grip?.at??m.meta.pivot)),...sample(500,252),...anchor]
 }
 return {points,grid:meshGrid,neck:r.fLiveNeckBaseX,image:canvas.toDataURL(),error:r.gl.getError()}
}
}
run().catch(e=>console.error(e.stack))
