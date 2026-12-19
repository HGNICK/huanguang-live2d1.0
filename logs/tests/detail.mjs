// Huanguang compared with Misakago LangCore Studio NB3 v3. No network or camera required.
import {chromium} from 'playwright'
import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const root=process.argv[4]?path.resolve(process.argv[4]):fileURLToPath(new URL('../../',import.meta.url))
const studio=path.resolve(process.argv[2])
// Optional fifth argument is the player 0.8 ESM entry. Keep the Studio grid sampler.
const player=process.argv[5] && process.argv[5]!=='--no-shade' && path.resolve(process.argv[5])
const disableShade=process.argv.includes('--no-shade')
const plugins=player?[{name:'player',setup(b){
 b.onResolve({filter:/^\.\/src\/(characters\/parseRig|engine\/webglRenderer|types\/live2d)$/},()=>({path:player}))
}}]:[]
const probe=await build({plugins,stdin:{contents:fs.readFileSync(new URL('detail.ts',import.meta.url),'utf8'),loader:'ts',resolveDir:studio},bundle:true,write:false})
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage()
 // Freeze animation time while measuring the effect of disabling one layer.
 page.on('pageerror',console.error)
 page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
 await page.route('**/*',route=>{
  const u=new URL(route.request().url())
  if(u.origin!=='http://localhost')return route.abort()
  if(u.pathname.endsWith('/'))return route.fulfill({contentType:'text/html',body:'<canvas width="720" height="720"></canvas><script src="/probe.js"></script>'})
  if(u.pathname==='/probe.js')return route.fulfill({body:probe.outputFiles[0].text,contentType:'application/javascript'})
  const f=path.resolve(root,'.'+u.pathname)
  if(!f.startsWith(path.join(root,'characters')+path.sep)&&!f.startsWith(path.join(root,'plugins')+path.sep))return route.abort()
  if(disableShade && u.pathname==='/characters/huanguang/rig.json'){
   const r=JSON.parse(fs.readFileSync(f))
   r.parts.find(p=>p.id==='face_soft_shade').visible=false
   return route.fulfill({json:r})
  }
  return route.fulfill({path:f})
 })
 await page.goto('http://localhost/characters/huanguang/',{waitUntil:'domcontentloaded',timeout:60000})
 await page.waitForFunction(()=>window.draw!==undefined)
 const dir=process.argv[3]
 fs.mkdirSync(dir,{recursive:true})
 const rows=['pose,left_open,right_open,neck,glint_R_dx,glint_R_dy,glint_L_dx,glint_L_dy']
 for(let i=0;i<8;i++){
   const d=await page.evaluate(i=>window.draw(i),i)
   assert.equal(d.error,0)
   rows.push(d.metrics.map(v=>+v.toFixed(4)).join(','))
   fs.writeFileSync(dir+'/'+String(i).padStart(2,'0')+'.png',Buffer.from(d.image.split(',')[1],'base64'))
 }
 fs.writeFileSync(path.join(dir,'detail.csv'),rows.join('\n')+'\n')
}finally{await browser.close()}
