// Huanguang vs. Misakago LangCore NB3 v3. Measure native UVs before mesh interpolation.
import sharp from 'sharp'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {neckline,feather,smooth} from './seams.mjs'
process.chdir(fileURLToPath(new URL('../characters/huanguang/',import.meta.url)))
const read=name=>sharp(name).ensureAlpha().raw().toBuffer()
const layer=name=>read('parts/detail/'+name+'.png')
const [src,under,waist,api]=await Promise.all([layer('torso-bind'),layer('body_inner'),layer('body_torso'),read('source/routek-panels-1.23.png')])
const rows=['side,columns,partial_alpha_texels,max_rgb_delta,max_composite_delta,contour_mismatches,disc_pixels,extended_arm_pixels,lower_partial_alpha']
assert.equal(feather,6)
for(const [side,origin] of [['R',200],['L',1237]]){
 const disc=await read('reference/panel-'+side+'.png'),mesh=await layer('body_chest_'+side)
 assert.ok(disc.equals(mesh.subarray(310*610*4)))
 // Compare the complete binary support with the input atlas at half coverage.
 let changed=0,count=0,extra=0
 for(let y=0;y<610;y++){
  let crossings=0,last=false
  for(let x=0;x<610;x++){
   const a=4*((y+194)*2048+x+origin),k=4*(y*610+x)
   const before=api[a+1]-Math.max(api[a],api[a+2])<=127,after=disc[k+3]>=128
   if(after!==before)changed++
   if(after)count++
   if(last!==after)crossings++
   last=after
  }
  assert.ok(crossings===0||crossings===2,'Panel row '+y)
 }
 assert.equal(changed,0)
 assert.ok(count>280000)
 for(const suffix of ['','_fold','_upper_arm']){
  const b=await layer('arm_'+side+suffix)
  assert.equal(b.length,304*740*4)
  for(let y=0;y<740;y++)for(let x=0;x<304;x++){
   if(b[(y*304+(side==='R'?x:303-x))*4+3]<128)continue
   if(x>=272||y>346)extra++
  }
 }
 assert.ok(extra>900,'No restored shoulder or elbow')
 const shirt=await layer('body_chest_'+side+'_skin')
 let delta=0,gap=0,partial=0,lower=0
 // Inspect the complete exposed cut. Beyond the sampled span the jacket
 // meets the shirt and the armhole has its own six-pixel overlap.
 for(let n=0;n<60;n++){
  const x=416+(side==='R'?-n-1:n)
  let previous=0,samples=0
  for(let y=110;y<159;y++){
   const j=4*(y*832+x),k=4*((y-110)*312+x-260),v=neckline(x-416,y)
   if(v<0||v>feather)continue
   const alpha=shirt[k+3]
   assert.equal(alpha,Math.round(src[j+3]*smooth(v/feather)))
   assert.ok(alpha>=previous,'Nonmonotone ramp')
   previous=alpha
   if(!alpha||alpha===255)continue
   samples++
   assert.equal(under[j+3],255)
   for(let c=0;c<3;c++){
    delta=Math.max(delta,Math.abs(shirt[k+c]-src[j+c]),Math.abs(under[j+c]-src[j+c]))
    for(const bg of [0,128,255]){
     const base=bg+(under[j+c]-bg)*under[j+3]/255
     const output=Math.round(base+(shirt[k+c]-base)*alpha/255)
     gap=Math.max(gap,Math.abs(src[j+c]-output))
    }
   }
  }
  assert.ok(samples>=5 && samples<=8,'Alpha strip at '+x)
  partial+=samples
 }
 // Match the lower chest/abdomen cut to its independent stationary backing.
 for(let n=0;n<70;n++){
  const x=416+(side==='R'?-n-1:n)
  for(let y=360;y<381;y++){
   const v=(379-.0016*(x-416)**2-y)/Math.hypot(1,.0032*(x-416))
   if(v<=0||v>=6)continue
   const k=((y-110)*312+x-260)*4,j=(y*832+x)*4,b=((y-288)*328+x-252)*4
   assert.equal(shirt[k+3],Math.round(255*smooth(v/6)))
   assert.equal(waist[b+3],255)
   if(!shirt[k+3]||shirt[k+3]===255)continue
   for(let c=0;c<3;c++)delta=Math.max(delta,Math.abs(waist[b+c]-src[j+c]),Math.abs(shirt[k+c]-src[j+c]))
   lower++
  }
 }
 assert.ok(lower>360)
 assert.equal(delta+gap,0)
 rows.push([side,60,partial,delta,gap,changed,count,extra,lower].join(','))
}
console.log(rows.join('\n'))
fs.writeFileSync('../../logs/seams-1.25.csv',rows.join('\n')+'\n')
