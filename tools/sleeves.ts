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
window.draw=i=>{
 const p={...def,ParamCheek:.17,ParamBreath:.5}
 const eye=false,level=1
 const t=[0,1,-1,0,1,-1][i]??0
 const zoom=2.86
 const focus=471
 if(eye)Object.assign(p,{ParamEyeLOpen:level,ParamEyeROpen:level,ParamEyeLSmile:i===5?1:0,ParamEyeRSmile:i===5?1:0})
 else Object.assign(p,{ParamBustY:t*.74,ParamBustX:t*.34,ParamArmL:t*.86,ParamArmR:-t*.82,ParamSkirtSway:t*.45})
 r.render(p,{zoom,panY:zoom*(2*focus/1530-1),panX:0,backgroundStyle:'transparent',head9AxisEnabled:true,showMeshWireframe:false,showBounds:false,showPivots:false})
 const gl=r.gl,buf=new Uint8Array(720*720*4)
 gl.readPixels(0,0,720,720,gl.RGBA,gl.UNSIGNED_BYTE,buf)
 function rect(x0,y0,x1,y1){
   const px=x=>Math.round(360+(x-500)*720*zoom/1530)
   const py=y=>Math.round(360+(y-focus)*720*zoom/1530)
   let n=0,min=255
   for(let y=py(y0);y<py(y1);y++)for(let x=px(x0);x<px(x1);x++){
    let a=buf[4*((719-y)*720+x)+3]
    if(a<245)n++
    min=Math.min(min,a)
   }
   return [n,min]
 }
 const metrics=[i,t,...rect(405,306,595,510),...rect(378,375,624,443),...rect(378,485,622,604)]
 // The foreground sleeve must equal its isolated color where it occludes the jacket.
 function pass(visible){
  for(const m of r.parts)m.meta.visible=visible(m.meta.id)
  r.render(p,{zoom,panY:zoom*(2*focus/1530-1),panX:0,backgroundStyle:'transparent',head9AxisEnabled:true})
  const b=new Uint8Array(buf.length)
  gl.readPixels(0,0,720,720,gl.RGBA,gl.UNSIGNED_BYTE,b)
  return b
 }

 copy.fillStyle=i<3?'#201d27':'#fff'
 copy.fillRect(0,0,720,720);copy.drawImage(canvas,0,0)
 const prev=r.parts.map(m=>m.meta.visible)
 const sleeve=pass(id=>!id.endsWith('_base')&&/^(arm|sleeve)_/.test(id)),jacket=pass(id=>id.startsWith('jacket_torso_'))
 for(let side=0;side<2;side++){
  let overlap=0,bad=0
  for(let k=0;k<buf.length;k+=4){
   if(Number((k/4)%720>=360)!==side||sleeve[k+3]<254||jacket[k+3]<220)continue
   overlap++
   if(Math.max(...[0,1,2].map(c=>Math.abs(sleeve[k+c]-buf[k+c])))>3)bad++
  }
  metrics.push(overlap,bad)
 }
 r.parts.forEach((m,i)=>m.meta.visible=prev[i])
 return {metrics,image:target.toDataURL(),error:gl.getError()}
}}
run().catch(e=>console.error(e.stack))
