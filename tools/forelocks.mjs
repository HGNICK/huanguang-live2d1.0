// Huanguang / Misakago LangCore NB3 v3. Numbering follows the supplied hair
// study, in screen order. Coordinates below are on the 434 x 522 source.
// Preserve the IDs, names and authored gains. hair-uv.mjs supplies the new masks.
export const stack=[1,2,9,3,5,7,4,6,8]
const locks=[
 ['hair_bangs','顶发底层','Crown base',210,56,213,87,0],
 ['hair_bangs_screen_left','左外短束','Left edge',115,111,71,167,.58],
 ['hair_bangs_left_fine','左中碎发','Left fine lock',134,105,110,177,.76],
 ['hair_bangs_left_curve','左侧主弯束','Left curve',164,96,159,179,.87],
 ['hair_bangs_wisp','左内衬束','Inner wisp',159,159,199,279,1.06],
 ['hair_bangs_center','中央主刘海','Center lock',205,79,222,292,.94],
 ['hair_bangs_right_slant','右斜压束','Right diagonal',254,92,271,215,.81],
 ['hair_bangs_right_hook','右前长束','Right curve',284,98,303,172,.72],
 ['hair_bangs_screen_right','右外轮廓','Right edge',318,117,353,166,.52],
]
export async function splitForelocks(rig,append,out){
 const p=rig.parts.find(t=>t.id==='hair_bangs'),wisp=rig.parts.find(t=>t.id==='hair_bangs_wisp')
 const w=434,h=522
 const map=rig.head9Axis.parts
 for(const n of stack){
  const [id,zh,en,rx,ry,tx,ty,gain]=locks[n-1],src=n===5?wisp:p
  const toXY=(x,y)=>[+(src.bounds.x+x*src.bounds.w/w).toFixed(4),+(src.bounds.y+y*src.bounds.h/h).toFixed(4)]
  const item={...src,id,name:String(n).padStart(2,'0')+' · '+en,nameZh:String(n).padStart(2,'0')+' · '+zh,
   grip:{part:'hair_bangs',at:toXY(rx,ry)},pivot:toXY(tx,ty),physicsScale:gain,meshCols:28,meshRows:36}
  if(n===1)delete item.grip // Studio requires the shared crown to be unbound.
  item.src=out(id)
  map[id]=structuredClone(map[p.id])
  append(item)
 }
}
