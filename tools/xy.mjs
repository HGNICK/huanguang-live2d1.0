// Misakago LangCore Studio NB3 v3 comparison. Huanguang screen space in px.
// A single bind frame drives all body parts, including split texture siblings.
const round=v=>+v.toFixed(5)
export const frame={
 canvas:[1000,1530],origin:'top left',positiveX:'right',positiveY:'down',axis:500,floor:1502,
 centers:{head:[500,266],neck:[500,280],sternum:[500,410],waist:[500,554],belt:[500,638],pelvis:[500,700]},
 pairs:{collar:[108,310],shoulder:[128,350],chest:[47,410],jacket:[116,452],elbow:[174,534],
  wrist:[256,725],hip:[90,770],thigh:[94,890],knee:[96,1038],ankle:[100,1344],sole:[100,1502]}
}
const move=(a,d)=>[round(a[0]+d),round(a[1])]
const pair=(name,sign)=>[frame.axis+sign*frame.pairs[name][0],frame.pairs[name][1]]
export function place(rig){
 const dx=frame.axis-rig.neckPivot[0]
 for(const id of ['eyeLCenter','eyeRCenter','mouthCenter','headPivot','neckPivot'])rig[id]=move(rig[id],dx)
 for(const g of Object.values(rig.head9Axis.groups))if(g.bounds)g.bounds.x+=dx
 rig.bust.left=pair('chest',1);rig.bust.right=pair('chest',-1)
 for(const p of rig.parts){
  const sign=p.id.match(/_L(_|$)/)?1:-1
  // Each split piece owns its coordinates. Never translate a shared grip twice.
  p.bounds={...p.bounds,x:round(p.bounds.x+dx)}
  p.pivot=move(p.pivot,dx)
  if(p.grip)p.grip={...p.grip,at:move(p.grip.at,dx)}
  if(p.id==='headphones'){
   p.group='accessory';p.attach='head';p.visible=false
   p.name='Head accessory · Headphones';p.nameZh='头部配件 · 耳机'
   p.pivot=[500,35];p.grip={part:'face_base',at:[500,151]}
   // The old grid contained a tilted headband correction. Use a rigid frame.
   const g=rig.head9Axis.parts.headphones
   for(const v of Object.values(g)){v.dx.fill(0);v.dy.fill(0)}
   p.bounds.x=372.1
  }
  if(p.group!=='body')continue
  const id=p.id
  if(id==='body_inner')p.pivot=frame.centers.pelvis.slice()
  if(/^(arm|sleeve|hand)_/.test(id)){
   p.pivot=pair('shoulder',sign)
   if(p.grip)p.grip.at=pair(id.startsWith('hand_')?'wrist':'collar',sign)
  }else if(id.startsWith('jacket_torso_')){
   p.pivot=pair('jacket',sign).map((v,i)=>i?701:v+sign*33)
   p.grip.at=pair('jacket',sign)
   // Level both hems at the same y while keeping the upper seam in place.
   if(sign>0){
    const s=296.4/303.1
    p.bounds.y=404.3+(p.bounds.y-402.6)*s;p.bounds.h*=s
   }
  }else if(id.startsWith('leg_')){
   p.pivot=pair('thigh',sign)
   p.grip.at=pair('hip',sign)
   p.bounds.x+=sign<0?5:-.3
  }else if(id.startsWith('shoe_')){
   p.pivot=pair('ankle',sign)
   const [w,h,outer,inner,last]=sign<0?[155,250,13,135,228]:[169,250,21,149,226]
   const b=p.bounds
   b.x=p.pivot[0]-(outer+inner+1)/2*b.w/w
   b.y=frame.floor-(last+.5)*b.h/h
  }else if(id.startsWith('ribbon_')){
   p.bounds.x+=4.6
   p.grip.at=frame.centers.belt.slice()
   p.pivot=id.includes('drawstring')?[500+sign*12,706]:[500,673]
  }
  for(const k in p.bounds)p.bounds[k]=round(p.bounds[k])
 }
}
