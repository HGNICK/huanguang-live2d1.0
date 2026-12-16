// Huanguang compared with Misakago LangCore Studio NB3 v3. No network or camera required.
import {chromium} from 'playwright'
import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const root=fileURLToPath(new URL('../',import.meta.url))
const studio=path.resolve(process.argv[2])
const probe=await build({stdin:{contents:fs.readFileSync(path.join(root,'tools/measure.ts'),'utf8'),loader:'ts',resolveDir:studio},bundle:true,write:false})
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage()
 // Freeze animation time while measuring the effect of disabling one layer.
 page.on('pageerror',console.error)
 page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
 await page.route('**/*',route=>{
  const u=new URL(route.request().url())
  if(u.origin!=='http://localhost')return route.abort()
  if(u.pathname.endsWith('/'))return route.fulfill({contentType:'text/html',body:'<canvas width="480" height="480"></canvas><script src="/probe.js"></script>'})
  if(u.pathname==='/probe.js')return route.fulfill({body:probe.outputFiles[0].text,contentType:'application/javascript'})
  const f=path.resolve(root,'.'+u.pathname)
  if(!f.startsWith(path.join(root,'characters')+path.sep)&&!f.startsWith(path.join(root,'plugins')+path.sep))return route.abort()
  return route.fulfill({path:f})
 })
 {
  await page.goto('http://localhost/characters/huanguang/',{waitUntil:"domcontentloaded",timeout:60000})
  await page.waitForFunction(()=>window.draw!==undefined)
  const pixels={}
  let mesh,camera
  for(const i of [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18,19,15]){
   const data=await page.evaluate(i=>window.draw(i),i)
   if(data.deltas)Object.assign(pixels,data.deltas)
   if(data.stats)mesh=data.stats
   if(data.camera)camera=data.camera
  }
  const rig=JSON.parse(fs.readFileSync(path.join(root,'characters/huanguang','rig.json')))
  const rows=['layer,enabled,renderer_role,vertices,max_vertex_travel,min_opacity,max_opacity,changed_pixels,mask,grip,texture']
  let tested=0
  for(const p of rig.parts){
   const m=mesh[p.id]
   if(!p.visible){assert.equal(p.id,'headphones');rows.push([p.id,0,'off','','','','','',p.clipBy,p.grip?.part,p.src].join(','));continue}
   assert.ok(m?.vertices>0&&Number.isFinite(m.shift)&&m.shift>0&&m.hi>0,p.id)
   assert.ok(pixels[p.id]>0,'No visible response to hiding '+p.id)
   rows.push([p.id,1,m.role,m.vertices,m.shift.toFixed(3),m.lo.toFixed(3),m.hi.toFixed(3),pixels[p.id],p.clipBy,p.grip?.part,p.src].join(','))
   tested++
  }
  assert.ok(tested>=100)
  assert.equal(camera.length,9)
  const grid=['angle_x,angle_y,neck_x,iris_R_x,iris_R_y,iris_L_x,iris_L_y,height_difference',
   ...camera.map(row=>row.map(x=>+x.toFixed(5)).join(','))]
  fs.writeFileSync(path.join(root,'logs','camera-1.21.csv'),grid.join('\n')+'\n')
  fs.writeFileSync(path.join(root,'logs','layers-1.21-front.csv'),rows.join('\n')+'\n')
  console.log('Front',tested,'visible layers, nine poses and return checked')
 }
}finally{await browser.close()}
