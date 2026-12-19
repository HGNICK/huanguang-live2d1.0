// Huanguang compared with Misakago LangCore Studio NB3 v3. No network or camera required.
import {chromium} from 'playwright'
import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const root=process.argv[4]?path.resolve(process.argv[4]):fileURLToPath(new URL('../../',import.meta.url))
const studio=path.resolve(process.argv[2])
const probe=await build({stdin:{contents:fs.readFileSync(new URL('portrait-1.29.ts',import.meta.url),'utf8'),loader:'ts',resolveDir:studio},bundle:true,write:false})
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
  return route.fulfill({path:f})
 })
 await page.goto('http://localhost/characters/huanguang/',{waitUntil:'domcontentloaded',timeout:60000})
 await page.waitForFunction(()=>window.pose!==undefined)
 const dir=process.argv[3];fs.mkdirSync(dir,{recursive:true})
 const rows={}
 for(const [name,mode,params,face] of [
  ['front','default',{},true],
  ['blink','default',{ParamEyeLOpen:0,ParamEyeROpen:0},true],
  ['wink','default',{ParamEyeROpen:0,ParamMouthOpenY:.76},true],
  ['round','default',{ParamMouthOpenY:.84,ParamMouthFunnel:.9,ParamMouthPucker:.8},true],
  ...[-1,1].flatMap(d=>[
   ['gaze'+d,'default',{ParamEyeBallX:d,ParamEyeBallY:.45*d},true],
   ['sway'+d,'default',{ParamHairFront:d,ParamHairSide1:d,ParamHairSide2:d,ParamHairBack1:d,ParamHairBack2:d,ParamAhoge:d},true]
  ]),
  ...[30,0,-30].flatMap(y=>[-30,0,30].map(x=>['yaw'+x+'pitch'+y,'default',{ParamAngleX:x,ParamAngleY:y},true])),
  ['face','face',{},true],['rear','rear',{},true],['locks','locks',{},true],
  ['half','default',{ParamEyeLOpen:.5,ParamEyeROpen:.5},true],['star','default',{ParamEyeStarry:1},true],
  ['rest','default',{}]
 ].slice(0,Number(process.argv[5]||99))){
  const d=await page.evaluate(u=>window.pose(u),{mode,params,face})
  assert.equal(d.error,0)
  assert.equal(d.neck,500)
  if(name==='front')fs.writeFileSync(dir+'/grid.json',JSON.stringify(d.grid))
  fs.writeFileSync(dir+'/'+name+'.png',Buffer.from(d.image.split(',')[1],'base64'))
  rows[name]={neck:d.neck,points:d.points}
 }
 if(!process.argv[5]){
  const eyes=await page.evaluate(()=>window.eyeTest())
  for(const [open,gaze,a,b,leaks] of eyes){
   assert.equal(leaks,0)
   assert(open?a>15&&b>15:a===0&&b===0,'eye visibility '+[open,gaze,a,b])
  }
  fs.writeFileSync(dir+'/eyes.csv',['open,gaze,left,right,leaks',...eyes.map(row=>row.join(','))].join('\n')+'\n')
 }
 fs.writeFileSync(dir+'/poses.json',JSON.stringify(rows))
}finally{await browser.close()}
