import {HuanguangCamera} from './src/engine/huanguangCamera'
// Render probe for the supplied Misakago LangCore Studio sources. Huanguang 1.27.
import {parseRigManifest} from './src/characters/parseRig'
import {Live2DWebGLRenderer} from './src/engine/webglRenderer'
import {createDefaultParams} from './src/types/live2d'
import {sampleGridInto} from './src/engine/gripBinding'
async function run(){
const r=new Live2DWebGLRenderer(document.querySelector('canvas')), get=async u=>(await fetch(u)).json()
const pack=await get('pack.json'),raw=await get(pack.rig)
const rig=parseRigManifest(raw,pack.id,{maxParts:128,maxCanvasDim:4096})
await r.loadRig(rig,pack.render)
const def=createDefaultParams()
if (raw.parts.length<101 || raw.parts.length>128) throw Error('Unexpected mesh count')
if (raw.parts.some(m=>m.id==='headphones' && (raw.deformers || m.visible))) throw Error('Headset')
if(r.parts.length!==raw.parts.length) throw Error('Incomplete runtime load')


const canvas=document.querySelector('canvas')
const target=document.createElement('canvas')
target.width=target.height=720
const copy=target.getContext('2d')
performance.now=()=>0
function point(id,xy){let pt=new Float32Array(2);sampleGridInto(r.partMap.get(id).grid,...xy,pt);return [...pt]}

const poses=[
 {},
 {ParamAngleX:24,ParamAngleY:-9,ParamHairSide1:.6,ParamHairSide2:-.25,ParamHairFront:.55,ParamEyeBallX:.6,ParamEyeJellyX:.21,ParamMouthOpenY:.57},
 {ParamAngleX:-16,ParamAngleY:9,ParamEyeLOpen:.75,ParamEyeROpen:.04},
 {ParamEyeLOpen:.04,ParamEyeROpen:1,ParamMouthOpenY:.5,ParamMouthPucker:.85},
 {ParamEyeLOpen:0,ParamEyeROpen:0,ParamAngleX:-22,ParamAngleY:-12},
 {ParamEyeLOpen:.5,ParamEyeROpen:.5,ParamEyeBallX:-.9,ParamEyeBallY:.6,ParamAngleX:-30},
 {ParamAngleX:30,ParamEyeBallX:1,ParamEyeBallY:1,ParamEyeJellyX:.6,ParamEyeJellyY:-.7},
 {ParamAngleX:-30,ParamEyeBallX:-1,ParamEyeBallY:-1,ParamEyeJellyX:-.6,ParamEyeJellyY:.7}
]
window.draw=i=>{
 const p={...def,ParamCheek:.17,ParamBreath:.5,...poses[i]}
 if(i===2){
  const camera=new HuanguangCamera()
  for(let k=0;k<30;k++)camera.step({...def},1/30,true,'webcam')
  camera.step(p,1/30,true,'webcam')
 }
 const zoom=4.8,focus=156
 r.render(p,{zoom,panY:zoom*(2*focus/1530-1),panX:0,backgroundStyle:'transparent',head9AxisEnabled:true})
 for(const m of r.parts)if(m.meta.visible&&!m.deformedPositions.every(Number.isFinite))throw Error(m.meta.id)
 const metrics=[i,p.ParamEyeLOpen,p.ParamEyeROpen,r.fLiveNeckBaseX]
 for(const side of ['R','L']){
  const id='eye_'+side,origin=raw['eye'+side+'Center']
  const iris=point(id+'_iris',origin),glint=point(id+(r.partMap.has(id+'_highlight_main')?'_highlight_main':'_iris_catchlight'),origin)
  metrics.push(glint[0]-iris[0],glint[1]-iris[1])
 }
 copy.fillStyle='#eef2f8';copy.fillRect(0,0,720,720);copy.drawImage(canvas,0,0)
 return {metrics,image:target.toDataURL(),error:r.gl.getError()}
}}
run().catch(e=>console.error(e.stack))
