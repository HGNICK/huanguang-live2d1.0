// Run with Node 24 and the location of the patched LangCore source.
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
const src=p=>import(pathToFileURL(resolve(process.argv[2],'src',p)))
const {HuanguangCamera}=await src('engine/huanguangCamera.ts')
const {createDefaultParams}=await src('types/live2d.ts')
for(const hz of [21,24,30,60,120]){
 const cam=new HuanguangCamera()
 const frame=(l=1,r=1,gaze=0,detected=true,source='webcam')=>{
  const p={...createDefaultParams(),ParamEyeLOpen:l,ParamEyeROpen:r,
   ParamEyeBallX:gaze,ParamEyeBallY:gaze*.5,ParamMouthOpenY:.46}
  cam.step(p,1/hz,detected,source)
  assert.equal(p.ParamMouthOpenY,.46)
  return [p.ParamEyeLOpen,p.ParamEyeROpen,p.ParamEyeBallX,p.ParamEyeBallY]
 }
 for(let n=0;n<hz;n++)frame()
 let rest
 for(let n=0;n<hz;n++)rest=frame(1,1,.7)
 assert(rest[2]>.2)
 for(let n=0;n<Math.floor(.12*hz);n++)assert.deepEqual(frame(0,0,-1),[0,0,...rest.slice(2)])
 assert.deepEqual(frame(1,1,.7),rest)
 for(let i=0;i<12;i++){
  const [l,r]=i%2?frame(.04,.71):frame(.71,.04)
  assert.equal(l,r)
 }
 let held
 for(let n=0;n<Math.ceil(.18*hz);n++)held=frame(.04,.74)
 assert(held[0]<.02 && held[1]>.7)
 assert.deepEqual(frame(1,0).slice(0,2),[1,0])
 for(let i=0;i<hz;i++)frame(1,1,.7)
 for(let i=0;i<hz;i++)held=frame(0,0,-1)
 assert.deepEqual(held,[0,0,0,0])
 for(let i=0;i<hz;i++)held=frame(1,1,.7,false)
 assert.deepEqual(held.slice(2),[0,0])
 assert.deepEqual(frame(1,1,.4,true,'iphone').slice(2),[0,0])
 console.log(hz,'Hz passed')
}
