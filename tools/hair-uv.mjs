// Huanguang 1.25 / Misakago LangCore NB3 v3. Convert the keyed RouteK sheet
// to model-space coordinates. All three depth rows share the same 2x grid.
import sharp from 'sharp'
import {stack} from './forelocks.mjs'
const W=640,H=600
const clamp=x=>Math.max(0,Math.min(1,x))
const mix=(x,y,t)=>x+(y-x)*t
const soft=x=>clamp(x)**2*(3-2*clamp(x))
const band=(d,w=.65)=>soft(.5+d/w)
const tint=(c,b,t)=>c.map((v,i)=>i===3?v:mix(v,b[i],t))
function curve(y,v){
 let i=0
 while(i<v.length-2&&y>v[i+1][0])i++
 const [a,l]=v[i],[b,r]=v[i+1],p=v[Math.max(0,i-1)],q=v[Math.min(i+2,v.length-1)]
 const u=clamp((y-a)/(b-a)),m=(r-p[1])/(b-p[0]),n=(q[1]-l)/(q[0]-a)
 return mix(l,r,soft(u))+(b-a)*u*(1-u)*((1-u)*m-u*n)
}
async function source(){
 const data=await sharp('source/routek-hair-1.25.png').removeAlpha().raw().toBuffer()
 if(data.length!==2048*2048*3)throw Error('Hair atlas size')
 const buf=Buffer.alloc(2048*2048*4)
 for(let k=0;k<data.length;k+=3){
  const r=data[k],g=data[k+1],b=data[k+2],spill=g-Math.max(r,b),j=k/3*4
  const a=soft((207-spill)/183)
  if(!a)continue
  buf[j]=Math.min(255,r/Math.max(.56,1-Math.max(0,spill)/280))*a
  buf[j+2]=Math.min(255,b/Math.max(.56,1-Math.max(0,spill)/280))*a
  buf[j+1]=Math.min(g,(buf[j]+buf[j+2])/2/a+1)*a
  buf[j+3]=Math.round(255*a)
 }
 return (n,x,y)=>{
  x=Math.max(1,Math.min(1022,x));y=Math.max(1,Math.min(1022,y))
  let i=Math.floor(x),j=Math.floor(y),k=((j+(n>1?1024:0))*2048+i+(n%2?1024:0))*4
  const c=[0,1,2,3].map(a=>mix(mix(buf[k+a],buf[k+a+4],x-i),mix(buf[k+a+8192],buf[k+a+8196],x-i),y-j))
  for(let a=0;a<3;a++)c[a]=Math.min(255,c[a]*255/Math.max(1,c[3]))
  return c
 }
}
// Keep the solid part of each temple curl, excluding the detached outlines.
const temple=[
 [[195,443,500],[245,376,458],[295,330,433],[345,287,418],[395,263,389],[445,250,376],[495,242,363],[545,263,360],[595,265,366],[645,268,377],[695,272,393],[745,302,410],[795,366,425],[820,404,439],[845,449,454]],
 [[195,516,594],[245,551,660],[295,565,696],[345,572,734],[395,575,757],[445,602,770],[495,659,780],[545,661,765],[595,655,761],[645,645,751],[695,630,749],[745,612,721],[795,595,645],[820,582,613],[845,567,579]]
].map(v=>[v.map(([y,a])=>[y,a]),v.map(([y,,b])=>[y,b])])
const spans=[[145,501,540],[195,355,705],[245,296,766],[295,249,811],[345,216,831],[395,179,848],[445,151,872],[495,143,890],[545,129,890],[595,113,900],[645,133,905],[695,145,900],[745,170,848],[765,193,840]]
const ribs=[1,2].map(i=>spans.map(v=>[v[0],v[i]]))
const inner=[[67,22],[100,43],[134,55],[159,61],[183,60.5],[209,55],[231,48],[254,40],[271,32]]
const outer=[[67,27],[100,73],[134,94],[162,101],[194,100],[218,94],[241,81],[257,61],[271,32]]
const shell=[[66,36],[88,69],[120,93],[156,108],[190,116],[206,115],[224,109],[238,99],[249,86],[261,62]]
// Fine tapered filaments share UVs with the painted locks. Paired shadows and
// reflected light narrow at both ends. All positions are deterministic.
function filaments(c,t,v,side,count,strength){
 let shadow=0,shine=0
 for(let n=0;n<count;n++){
  const seed=(n+1)*13.43+side*.48
  const start=.05+.27*(1+Math.sin(seed*2.3))*.5
  const z=(v-start)/(.53+.15*Math.cos(seed*3.32))
  if(z<=0||z>=1)continue
  const taper=Math.sin(Math.PI*z)
  const path=(n+.55+.21*Math.cos(seed)+.32*Math.sin(4*v+seed*.41))/count
  const d=(t-path)*count/Math.max(.05,taper)
  shadow+=Math.exp(-((d/.084)**2))*taper
  shine+=Math.exp(-(((d-.14)/.089)**2))*taper
 }
 return tint(tint(c,[119,49,78],shadow*.25*strength),[255,253,249],shine*.42*strength)
}
const slots=[0,1,2,3,4,5,6,7,8,9].map(n=>stack.indexOf(n))
async function split(parts,pixels,labels,pad){
 for(const n of stack){
  const p=parts[n-1],b=Buffer.from(pixels)
  const mask=Buffer.alloc(W*H)
  for(let k=0;k<labels.length;k++)if(labels[k]===n)mask.fill(1,k-pad,k+pad+1)
  for(let k=0;k<labels.length;k++){
   if(labels[k]===n||!b[k*4+3])continue
   let keep=false
   if(slots[labels[k]]>slots[n]&&b[k*4+3]===255)
    for(let i=-pad;i<=pad;i++)if(mask[k+i*W]){keep=true;break}
   if(!keep)b.fill(0,k*4,4*k+4)
  }
  p.bounds={x:340,y:0,w:320,h:300}
  p.meshCols=40;p.meshRows=44
  await sharp(b,{raw:{width:W,height:H,channels:4}}).png({compressionLevel:9}).toFile(p.src)
 }
}
export async function fitHair(r){
 const sample=await source(),rows=['back','side','bangs'].map(id=>r.parts.filter(p=>p.id.startsWith('hair_'+id)).sort((a,b)=>a.name.localeCompare(b.name)))
 const pix=rows.map(()=>Buffer.alloc(W*H*4)),labels=rows.map(()=>Buffer.alloc(W*H))
 for(const [j,parts] of rows.entries()){
  if(parts.length!==9)throw Error('Incomplete row')
  for(const [n,p] of parts.entries()){
   const g=r.head9Axis.parts[p.id]
   for(const pose of Object.values(g)){pose.dx.fill(0);pose.dy.fill(0)}
   // A single unbound crown owns every hair root, including rows behind the face.
   if(j!==2)p.grip.part='hair_bangs'
   if(j===2){
    const [rx,ry,tx,ty]=[[0,68,0,84],[-59,108,-77,156],[-42,94,-58,158],[-28,88,-36,151],[-12,89,-20,165],[0,79,0,183],[17,88,25,148],[38,93,52,157],[58,107,76,157]][n]
    if(n)p.grip.at=[500+rx,ry]
    p.pivot=[500+tx,ty]
   }
   p.physicsScale=+(p.physicsScale*(j===0?.72:j===1?.77:.83)).toFixed(4)
  }
 }
 for(let j=0;j<H;j++){
  const y=(j+.5)/2
  const low=curve(y,inner),high=curve(y,outer),width=curve(y,shell)
  const s=195+650*clamp((y-67)/204),range=temple.map(a=>a.map(b=>curve(s,b)))
  const sy=curve(y,[[69,198],[122,380],[179,560],[218,670],[263,756]])
  const profile=ribs.map(b=>curve(sy,b))
  for(let i=0;i<W;i++){
   const x=(i+.5)/2-160,d=Math.abs(x),sign=x<0?-1:1,k=j*W+i
   const set=(row,n,c,a=1)=>{
    c[3]*=a
    if(c[3]<1)return
    labels[row][k]=row<2&&n>1&&sign>0?11-n:n
    for(let z=0;z<4;z++)pix[row][4*k+z]=Math.round(Math.min(255,Math.max(0,c[z])))
   }
   if(y>69&&y<264&&d<width+1){
    const t=d/width,h=clamp((y-144)/120)
    const ends=curve(d,[[0,218],[16,228],[30,255],[41,247],[52,258],[63,252],[75,250],[93,240],[108,230],[120,205]])
    // Arc the two visible tapered underlocks toward the nape.
    const drift=soft((y-193)/71)
    const cut=d+drift*17
    const tip=curve(cut,[[0,280],[64,282],[77,259],[86,245],[91,254],[98,244],[108,229],[111,242],[123,221],[140,200]])
    const a=band(width-d,1.18)*band(Math.min(ends,tip)-y,1.45)*soft((y-69)/17)
    let c=sample(0,mix(511,profile[sign<0?0:1],Math.min(1,t)),sy)
    if(c[3]<226)c=sample(0,mix(511,profile[sign<0?0:1],t*.956),sy-5)
    c=tint(c,[116,39,70],soft((y-135)/96)*(1-soft((t-.42)/.42))*.67)
    c=filaments(c,t,(y-80)/183,sign,13,.8)
    c=tint(c,[107,45,68],.56*soft((d-width+1.08)/1.1)+.29*soft((y-Math.min(ends,tip)+1.2)/1.2))
    const path=t-.065*Math.sin(3.4*h)
    set(0,y<108+24*t||d<24?1:path>.88?2:path>.793?3:path>.434?4:5,c,a)
   }
   if(y>67&&y<271&&d>low-1&&d<high+1){
    const t=clamp((d-low)/(high-low)),v=(y-67)/204
    const [a,b]=range[sign<0?0:1]
    let c=sample(sign<0?2:3,sign<0?mix(b,a,t):mix(a,b,t),s)
    if(c[3]<248)c=sample(sign<0?2:3,mix(a,b,.5),s)
    c=filaments(c,t,v,sign,7,1.06)
    c=tint(c,[125,57,79],.54*soft((low+1.05-d)/1.08)+.28*soft((d-high+1)/1.2))
    const path=t+.041*Math.sin(v*5.1)
    const end=curve(t,[[0,271],[.24,272],[.45,264],[.71,249],[1,223]])
    set(1,y<119+19*t?1:path>.78?2:path>.52?3:path>.27?4:5,c,band(d-low,1.25)*band(high-d,1.5)*soft((y-72)/24)*band(end-y,1.4))
   }
   if(y<45||y>196||d>112)continue
   const q=curve(y,[[47,199],[76,284],[114,396],[156,518],[190,624]])
   const u=511+x/(.345-.047*soft((y-94)/85))
   const c=sample(1,u,q)
   if(!c[3])continue
   const rim=soft((195-y)/21)*soft((95-d)/20)
   const sideFade=soft((175-y)/36)*soft((76-d)/22)
   const a=mix(rim,sideFade,soft((d-25)/13))
   const id=y<75+.003*x*x?1:x<-61?2:x<-46?3:x<-25?4:x<(-14+.14*(y-134))?5:x<13?6:x<39?7:x<60?8:9
   const f=.5+.5*x/Math.max(24,94*Math.sqrt(clamp((y-48)/83)))
   set(2,id,filaments(c,f,(y-45)/144,sign,23,1),a)
  }
 }
 for(let j=0;j<3;j++)await split(rows[j],pix[j],labels[j],j===2?10:14)
}
