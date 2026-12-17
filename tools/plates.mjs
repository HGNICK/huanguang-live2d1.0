// Huanguang vs. Misakago LangCore NB3 v3. Technical plates from the actual
// masks, coordinates and a 1000 x 1530 neutral frame from Studio.
import sharp from 'sharp'
import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import {region,stack} from './forelocks.mjs'
const portrait=fs.readFileSync(process.argv[2])
process.chdir(fileURLToPath(new URL('../characters/huanguang/',import.meta.url)))
const rig=JSON.parse(fs.readFileSync('rig.json')),grid=JSON.parse(fs.readFileSync('xy-grid.json'))
const ink='#1d2438',muted='#5c6574',teal='#136f75',berry='#af3e60',paper='#faf9f6',rule='#dadbdc'
const W=1800,H=1280
const rect=(x,y,w,h,c,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>'
const line=(x,y,x2,y2,c='#ced1d8',w=1,d='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="'+c+'" stroke-width="'+w+'" stroke-dasharray="'+(d||'none')+'"/>'
const label=(x,y,msg,size=22,c=ink,b=400,a='start')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'" font-weight="'+b+'" text-anchor="'+a+'">'+msg+'</text>'
const dot=(x,y,r,c,s='#ffffff',w=2)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const n2=i=>String(i).padStart(2,'0')
const badge=(x,y,i,c=ink)=>dot(x,y,21,c)+label(x,y+6,n2(i),18,'#fff',700,'middle')
const image=(src,x,y,w,h)=>'<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" xlink:href="data:image/png;base64,'+src.toString('base64')+'"/>'
const header=(n,cn,en)=>'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1800" height="1280" font-family="Noto Sans CJK SC">'+rect(0,0,W,H,paper)+label(54,53,'HUANGUANG     /     MODEL STUDY     '+n2(n),19,berry,700)+label(54,120,'幻光 · '+cn,49,ink,700)+label(1746,116,en,28,muted,500,'end')+line(54,153,1746,153,rule,2)
const footer=line(54,1208,1746,1208,rule,2)+label(54,1251,'HGNICK     /     Huanguang Front     1.22',19,ink,600)+label(1746,1251,'Source comparison     /     Misakago · langcore-live2d-studio     /     语核酱 LangCore NB3 v3',18,muted,400,'end')+'</svg>'
const save=async(s,name)=>sharp(Buffer.from(s+footer)).webp({quality:96,smartSubsample:true}).toFile('reference/'+name+'.webp')
const locks=rig.parts.filter(p=>p.id.startsWith('hair_bangs')).sort((a,b)=>a.name.localeCompare(b.name))
const montage=await sharp({create:{width:434,height:522,channels:4,background:'#00000000'}})
 .composite(stack.map(i=>({input:locks[i-1].src}))).png().toBuffer()
const rgba=await sharp('parts/runtime/hair_bangs.png').ensureAlpha().raw().toBuffer()
const X=x=>77+(x-35)*2.57,Y=y=>260+(y-15)*2.57
let s=header(1,'前发拆分图','FRONT HAIR     /     01 + 08')
s+=rect(54,187,979,987,'#e8e5e4',22)+label(87,239,'正面视图    /    SCREEN LEFT → RIGHT',21,ink,700)+label(998,239,'434 × 522 px',20,muted,400,'end')
s+=image(montage,X(0),Y(0),434*2.57,522*2.57)
let edges='',arc=''
for(let y=15;y<312;y++)for(let x=36;x<395;x++){
 if(rgba[(y*434+x)*4+3]<120)continue
 const a=region(x,y),b=region(x-1,y)
 if(a!==b&&a!==1&&b!==1)edges+='M'+X(x)+' '+Y(y)+'v2.8'
}
for(let x=70;x<=360;x++)arc+=(x===70?'M':'L')+X(x)+' '+Y(74+.00205*(x-207)**2)
for(const [d,w,c] of [[edges,3.8,'#ffffff'],[edges,1.95,'#535068'],[arc,3.4,'#ffffff'],[arc,2,teal]])s+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" '+(d===arc?'stroke-dasharray="9 8"':'')+'/>'
const markers=[[210,56],[80,155],[115,135],[156,120],[165,208],[215,177],[268,151],[299,133],[347,154]]
const colors=[ink,'#266479','#217672','#355891','#95612e',berry,'#813e7d','#584588','#235b74']
markers.forEach(([x,y],i)=>{s+=badge(X(x),Y(y),i+1,colors[i])})
s+=line(96,1070,151,1070,teal,3,'9 6')+label(169,1078,'发根重叠 / Root overlap',20)+line(540,1070,595,1070,'#535068',3)+label(613,1078,'分束边界 / Cut line',20)
s+=label(96,1133,'05 为独立原画层。  /  Lock 05 uses its own original texture.',21,muted)
s+=label(1081,228,'1 片顶发底层  +  8 束刘海',32,ink,700)+label(1745,228,'X, Y  /  px',20,muted,500,'end')
for(const [i,p] of locks.entries()){
 const a=p.grip?.at??p.pivot, y=258+i*89
 s+=line(1083,y,1745,y,rule)+badge(1106,y+44,i+1,colors[i])+label(1150,y+38,p.nameZh.slice(5),24,ink,700)+label(1150,y+66,p.name.slice(5),19,muted)
 const thumb=await sharp(p.src).trim({threshold:4}).resize(116,71,{fit:'contain',background:'#00000000'}).png().toBuffer()
 s+=rect(1378,y+6,120,77,'#d5d3d6',8)+image(thumb,1380,y+9,116,71)
 s+=label(1741,y+38,a.map(x=>x.toFixed(1)).join(' , '),22,ink,600,'end')+label(1741,y+66,i?'根点 / Root   × '+p.physicsScale.toFixed(2):'固定 / Fixed pivot',17,muted,400,'end')
}
s+=rect(1078,1068,668,106,'#f1e5e8',14)+label(1105,1108,'叠放顺序    /    BACK TO FRONT',18,berry,700)+label(1105,1151,stack.map(n2).join('   →   '),21,ink,600)
await save(s,'forelocks-xy')
const meta=await sharp(portrait).metadata()
if(meta.width!==1000||meta.height!==1530)throw Error('Use a 1000 × 1530 neutral frame')
const px=x=>206+x*.62,py=y=>219+y*.62
s=header(2,'正面站姿坐标图','UPRIGHT STANCE     /     X–Y')
s+=rect(54,187,929,997,'#eef2f5',20)
for(let i=0;i<=1000;i+=50){
 s+=line(px(i),py(0),px(i),py(1530),i%100?'#e1e7ec':'#cdd9e4')
 if(i%200===0)s+=label(px(i),210,i,16,muted,500,'middle')
}
for(let i=0;i<=1500;i+=50){
 s+=line(px(0),py(i),px(1000),py(i),i%100?'#e1e7ec':'#cdd9e4')
 if(i%100===0)s+=label(px(0)-15,py(i)+6,i,15,muted,400,'end')
}
s+=image(portrait,px(0),py(0),620,948.6)+line(px(500),py(0),px(500),py(1530),berry,1.6,'9 7')+line(px(0),py(1502),px(1000),py(1502),ink,2)
const cn=['领口','肩部','胸部','外套','肘部','手腕','髋部','大腿','膝部','脚踝','鞋底']
s+=label(1037,230,'人体定位    /    BIND POINTS',29,ink,700)+label(1742,228,'1000 × 1530 px',21,muted,400,'end')
for(const [x,l] of [[1040,'部位 / Joint'],[1390,'左 X'],[1535,'右 X'],[1693,'Y']])s+=label(x,287,l,21,muted,600,x===1040?'start':'middle')
Object.entries(grid.pairs).forEach(([name,[d,y]],i)=>{
 const l=grid.axis-d,r=grid.axis+d,row=338+57*i
 s+=line(1040,row-35,1745,row-35,rule)+label(1040,row+2,cn[i]+'   '+name[0].toUpperCase()+name.slice(1),22,ink,500)
 s+=label(1390,row+2,l,22,teal,700,'middle')+label(1535,row+2,r,22,teal,700,'middle')+label(1693,row+2,y,22,ink,600,'middle')
 s+=line(px(l),py(y),px(r),py(y),teal,1.5,'4 5')+dot(px(l),py(y),5.5,teal)+dot(px(r),py(y),5.5,teal)
 s+=label(845,py(y)+6,cn[i],17,teal,500)
})
for(const [x,y] of Object.values(grid.centers))s+=dot(px(x),py(y),5.5,berry)
s+=rect(1035,970,711,208,'#e6efed',17)+label(1061,1015,'正中线  X = 500     /     鞋底  Y = 1502',26,teal,700)
s+=label(1061,1060,'左上角为原点，向右为 +X，向下为 +Y。左右按画面方向。',21,ink)
s+=label(1061,1105,'Screen left and right share Y. Each pair is centered at X = 500.',19,ink)
s+=label(1061,1149,'耳机为头部配件，默认隐藏。   /   Head accessory off.',20,muted)
await save(s,'body-xy')
