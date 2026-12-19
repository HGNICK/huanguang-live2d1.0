// Huanguang 1.26 · Misakago / LangCore Studio NB3 v3. Work in the original bind frame.
import sharp from 'sharp'
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {frame} from './xy.mjs'
const dir='parts/segments/'
export async function segments(rig){
 fs.mkdirSync(dir,{recursive:true})
 const base=[], outfits=[]
 const pair=(key,left)=>[500+(left?1:-1)*frame.pairs[key][0],frame.pairs[key][1]]
 // Draw the neutral clay pieces separately. Local overlap at every hinge.
 async function piece(id,label,pivot,box,path,left=false,group='body'){
  const [x0,y,w,h]=box,x=left?1000-x0-w:x0
  const svg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w*2}" height="${h*2}" viewBox="${x0} ${y} ${w} ${h}">
  <defs><linearGradient id="clay" x1="0" x2="1" y1="0" y2=".13"><stop stop-color="#93aabf"/><stop offset=".21" stop-color="#cee0eb"/><stop offset=".54" stop-color="#e6eff5"/><stop offset=".85" stop-color="#c2d6e5"/><stop offset="1" stop-color="#99afc4"/></linearGradient></defs>
  <path d="${path}" fill="url(#clay)" stroke="#758ca3" stroke-width="1.8" stroke-linejoin="round"/></svg>`)
  const src=dir+id+'.png'
  await sharp(svg).flop(left).png({compressionLevel:9}).toFile(src)
  base.push({id,name:'Base · '+label,nameZh:'素体 · '+label,group,pivot,meshCols:24,meshRows:40,
   src,bounds:{x,y,w,h},opacity:1,visible:false})
 }
 for(const left of [false,true]){
  const s=left?'L':'R',joint=k=>pair(k,left)
  await piece('shoe_'+s+'_base','Foot '+s,joint('ankle'),[346,1308,110,205],
   'M378 1344 Q380 1320 400 1320 Q420 1320 422 1344 L427 1392 C431 1423 444 1440 442 1474 Q440 1501 417 1501 L383 1501 Q358 1501 358 1474 C356 1440 369 1423 373 1392 Z',left)
  await piece('leg_'+s+'_base_calf','Calf '+s,joint('knee'),[345,988,120,390],
   'M384 1037 C385 1000 437 1000 437 1037 C438 1100 444 1142 428 1211 L415 1344 C412 1373 388 1373 385 1344 L373 1211 C364 1147 378 1098 384 1037 Z',left)
  await piece('leg_'+s+'_base_thigh','Thigh '+s,joint('hip'),[327,678,175,410],
   'M354 758 C355 671 470 667 475 756 C480 829 445 927 437 1038 C433 1081 388 1081 384 1038 C379 945 346 837 354 758 Z',left)
  await piece('hand_'+s+'_base','Hand '+s,joint('wrist'),[175,689,110,145],
   'M226 718 Q240 696 260 727 C257 745 244 760 234 774 L219 792 Q210 802 203 789 C197 776 210 754 218 742 Z',left)
  await piece('sleeve_'+s+'_base','Forearm '+s,joint('elbow'),[207,485,170,277],
   'M323 519 C330 487 368 511 354 546 Q342 596 312 636 L262 733 C254 755 220 741 231 717 L274 612 Q302 560 323 519 Z',left)
  await piece('arm_'+s+'_base','Upper arm '+s,joint('shoulder'),[282,295,149,285],
   'M366 345 C375 312 419 315 414 360 C405 415 371 482 355 544 C346 576 308 555 320 518 Q356 420 366 345 Z',left)
 }
 await piece('body_base_pelvis','Pelvis',frame.centers.pelvis,[320,559,360,232],
 'M400 596 Q500 565 600 596 C617 632 665 681 659 740 Q650 777 583 763 Q500 739 417 763 Q350 777 341 740 C335 681 383 632 400 596 Z')
 await piece('body_base_waist','Waist',frame.centers.waist,[368,411,264,241],
 'M398 449 Q500 418 602 449 C583 521 584 539 610 604 Q500 652 390 604 C416 539 417 521 398 449 Z')
 await piece('body_base_neck','Neck',frame.centers.neck,[430,192,140,155],
 'M469 216 Q500 204 531 216 Q527 278 553 300 Q500 347 447 300 Q473 278 469 216 Z')
 await piece('body_base_chest','Thorax',frame.centers.sternum,[337,261,326,241],
 'M450 286 Q500 312 550 286 L620 310 Q660 325 637 365 Q613 404 604 461 Q500 492 396 461 Q387 404 363 365 Q340 325 380 310 Z')
 await piece('base_head','Head',frame.centers.head,[390,40,220,238],
 'M411 155 C407 40 593 40 589 155 C586 210 532 253 500 253 C468 253 414 210 411 155 Z',false,'head')
 // Consolidate only adjacent artwork with exactly the same motion, UV space and grips.
 const skip=new Set()
 for(const p of rig.parts){
  if(skip.has(p.id))continue
  if(/^(leg|shoe|hand|sleeve|jacket_torso|arm)_[LR]$/.test(p.id)){
   const parts=rig.parts.filter(q=>q.id===p.id||(q.id.startsWith(p.id+'_')&&!q.id.endsWith('_upper_arm')))
   for(const [i,q] of parts.entries()){
    assert.equal(q.zIndex,p.zIndex+i)
    for(const key of ['pivot','bounds','meshCols','meshRows','grip','physicsScale','opacity','visible'])assert.deepEqual(q[key],p[key])
    skip.add(q.id)
   }
   const src=dir+p.id+'_outfit.png'
   await sharp(p.src).composite(parts.slice(1).map(q=>({input:q.src}))).png({compressionLevel:9}).toFile(src)
   outfits.push({...p,src,name:'Outfit · '+p.name.split(' · ')[0],nameZh:'服装 · '+p.nameZh.split(' · ')[0]})
  }else outfits.push(p)
 }
 rig.parts=[...base,...outfits]
 rig.parts.forEach((p,i)=>p.zIndex=i)
 return base.map(p=>p.id)
}
