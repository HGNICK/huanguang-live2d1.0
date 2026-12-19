// Render probe for the supplied Misakago LangCore Studio sources. Huanguang 1.26.
import {parseRigManifest} from './src/characters/parseRig'
import {Live2DWebGLRenderer} from './src/engine/webglRenderer'
import {createDefaultParams} from './src/types/live2d'
import {sampleGridInto} from './src/engine/gripBinding'
import {classifyPartRole,PartRole} from './src/engine/partRole'
import {parseDeclarativePluginManifest} from './src/plugins/declarativePlugins'
import {evaluateAgentKeyframes} from './src/engine/agentTimeline'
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
const base=id=>id==='base_head'||/^(body|arm_[LR]|sleeve_[LR]|hand_[LR]|shoe_[LR]|leg_[LR])_base/.test(id)
performance.now=()=>0
window.pose=({mode='default',params={},face=false})=>{
 const state={}
 for(const m of r.parts){
  const id=m.meta.id
  state[id]={visible:mode==='base'?base(id):mode==='both'?base(id)||original.get(id):original.get(id),opacity:m.meta.opacity}
 }
 r.updatePartState(state)
 const zoom=face?4.42:1
 canvas.width=face?660:800
 canvas.height=face?660:1224
 r.render({...def,ParamBreath:.5,ParamCheek:.17,...params},{zoom,panY:face?zoom*(2*164/1530-1):0,panX:0,backgroundStyle:'transparent',head9AxisEnabled:true})
 const points={}
 for(const m of r.parts)if(m.meta.visible){
  const a=m.deformedPositions
  if(!a.every(Number.isFinite))throw Error(m.meta.id)
  const sample=(x,y)=>{const pt=new Float32Array(2);sampleGridInto(m.grid,x,y,pt);return [...pt]}
  const sign=m.meta.id.includes('_L')?1:-1
  points[m.meta.id]=[...sample(...m.meta.pivot),...sample(500+sign*256,725),...sample(500+sign*174,534)]
 }
 return {points,grid:meshGrid,neck:r.fLiveNeckBaseX,image:canvas.toDataURL(),error:r.gl.getError()}
}
}
run().catch(e=>console.error(e.stack))
