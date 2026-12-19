import {HuanguangCamera} from './src/engine/huanguangCamera'
import {Live2DPhysicsEngine,hgDelays} from './src/engine/physics'
// Render probe for the supplied Misakago LangCore Studio sources. Huanguang 1.25.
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
const plugin=parseDeclarativePluginManifest(await get('../../plugins/camera.json'),{repo:{spec:'camera'},pluginId:'huanguang-camera',entryPath:'plugins/camera.json',pluginDir:'plugins',assetBaseUrl:''})
const def=createDefaultParams()
if (raw.parts.length<101 || raw.parts.length>128) throw Error('Unexpected mesh count')
if (raw.parts.find(m=>m.id==='headphones')?.visible!==false) throw Error('Headset')
if(r.parts.length!==raw.parts.length) throw Error('Incomplete runtime load')


const canvas=document.querySelector('canvas')
const ctx=canvas.getContext('webgl2')
const target=document.createElement('canvas')
target.width=target.height=720
const copy=target.getContext('2d')
performance.now=()=>0
function point(id,xy){let pt=new Float32Array(2);sampleGridInto(r.partMap.get(id).grid,...xy,pt);return [...pt]}
window.draw=i=>{
 const x=[0,15,30,-15,-30][i%5],y=[30,0,-30][Math.floor(i/5)]
 const p={...def,ParamCheek:.17,ParamBreath:.5,ParamAngleX:x,ParamAngleY:y}
 const zoom=4.43,focus=164
 r.render(p,{zoom,panY:zoom*(2*focus/1530-1),panX:0,backgroundStyle:'transparent',head9AxisEnabled:true,showMeshWireframe:false,showBounds:false,showPivots:false})
 const widths=['R','L'].map(s=>{
   const id='eye_'+s+'_sclera',[cx,cy]=raw['eye'+s+'Center']
   return point(id,[cx+14,cy])[0]-point(id,[cx-14,cy])[0]
 })
 if(x<0)widths.reverse()
 const metrics=[x,y,r.fLiveNeckBaseX,...point('eye_R_iris',raw.eyeRCenter),...point('eye_L_iris',raw.eyeLCenter),...point('face_base',[500,207]),...point('mouth_closed',raw.mouthCenter),...point('face_base',[500,253]),...widths]
 copy.fillStyle='#eef2f8';copy.fillRect(0,0,720,720);copy.drawImage(canvas,0,0)
 return {metrics,image:target.toDataURL(),error:r.gl.getError()}
}}
run().catch(e=>console.error(e.stack))
