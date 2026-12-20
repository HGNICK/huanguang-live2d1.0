import {HuanguangCamera} from './src/engine/huanguangCamera'
import {Live2DPhysicsEngine,hgDelays} from './src/engine/physics'
// Render probe for the supplied Misakago LangCore Studio sources. Huanguang 1.27. Validate eye height against the diagonal keys from 4dc9619.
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
if (raw.parts.some(m=>m.id==='headphones')) throw Error('Headset')
if(r.parts.length!==raw.parts.length) throw Error('Incomplete runtime load')

const camera=new HuanguangCamera(),engine=new Live2DPhysicsEngine()
const cfg={enabled:true,hairStiffness:1,hairDamping:.72,eyeJellyIntensity:1,clothIntensity:1,earBounce:1,bustIntensity:1,bustSoftness:1,breathEnabled:true,breathSpeed:1,breathAmp:1,autoBlink:false,ledPulse:false}
const opts={zoom:3.1,panY:-2.18,panX:0,backgroundStyle:'transparent',head9AxisEnabled:true,showMeshWireframe:false,showBounds:false,showPivots:false}
const result=document.createElement('canvas')
const size=document.querySelector('canvas').width
result.width=result.height=size
const ctx=result.getContext('2d')
let ms=0
performance.now=()=>ms
window.draw=i=>{
 let data
 for(let k=0;k<2;k++){
  const t=(i*2+k)/48
  ms=1000*t
  const wave=(start,length)=>t<=start||t>=start+length?0:Math.sin(Math.PI*(t-start)/length)**2
  const x=wave(.55,1.48)-wave(1.95,1.63)+.75*wave(4.08,1.67)
  const y=wave(1.2,1.58)-wave(2.9,1.5)
  const blink=1-Math.max(wave(.69,.27),wave(3.87,.26))
  const wink=1-Math.min(1,1.35*wave(2.15,.56))
  const p={...def,ParamAngleX:3.5+26*x,ParamAngleY:4+24*y,ParamAngleZ:22*x,
    ParamBodyAngleZ:10*x,ParamBodyPosX:x,ParamEyeBallX:.84*x,ParamEyeBallY:.55*y,ParamEyeLOpen:blink,ParamEyeROpen:blink*wink,ParamArmL:.48*wave(3.5,1.1),ParamArmR:.34*wave(4.36,1.21),
    ParamMouthOpenY:.56*wave(.74,.44)+.31*wave(1.20,.33)+.41*wave(2.45,.52),ParamMouthFunnel:.87*wave(2.45,.52),ParamMouthForm:.3,ParamCheek:.18}
  camera.step(p,1/48,t<5.36,'webcam')
  data=engine.update(1/48,p,cfg,false)
 }
 const view=Math.max(0,Math.min(1,(i-62)/17))
 const q=view*view*(3-2*view)
 const zoom=size===512?4.7:4.8-2.57*q,panY=1-zoom+.055
 r.render(data,{...opts,zoom,panY})
 function at(id,x,y){
  const a=new Float32Array(2)
  sampleGridInto(r.partMap.get(id).grid,x,y,a)
  return [...a]
 }
 const l=at('eye_L_iris',...raw.eyeLCenter)
 const right=at('eye_R_iris',...raw.eyeRCenter)
 const sc=at('body_shirt',547,410),support=at('body_chest_L',547,410)
 const surface=at('body_chest_L_skin',547,410)
 const waist=at('body_torso',500,554)
 const metrics=[i,l[1]-right[1],sc[1],support[1],waist[0],waist[1],data.ParamEyeLOpen,data.ParamEyeROpen,surface[1]]
 if(!metrics.every(Number.isFinite)||Math.abs(metrics[1]-3.5575*hgDelays.get(data)[16]*hgDelays.get(data)[17]/900)>.045||Math.abs(sc[1]-support[1])>.12||Math.abs(sc[1]-surface[1])>.12||Math.abs(waist[0]-500)>.02)throw Error('motion check '+metrics)
 ctx.fillStyle='#eff4fc';ctx.fillRect(0,0,size,size)
 ctx.drawImage(document.querySelector('canvas'),0,0)
 return {metrics,pose:Array.from(hgDelays.get(data).slice(14,18)),image:result.toDataURL(),error:r.gl.getError()}
}}
run().catch(e=>console.error(e.stack))
