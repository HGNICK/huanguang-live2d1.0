// Huanguang compared with Misakago LangCore Studio NB3 v3. No network or camera required.
import {chromium} from 'playwright'
import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
const root=fileURLToPath(new URL('../',import.meta.url))
const portrait=process.argv.includes('--portrait')
const studio=path.resolve(process.argv[2])
const probe=await build({stdin:{contents:fs.readFileSync(path.join(root,'tools/preview.ts'),'utf8'),loader:'ts',resolveDir:studio},bundle:true,write:false})
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||undefined,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
 const page=await browser.newPage()
 // Freeze animation time while measuring the effect of disabling one layer.
 page.on('pageerror',console.error)
 page.on('console',m=>{if(m.type()==='error')console.error(m.text())})
 await page.route('**/*',route=>{
  const u=new URL(route.request().url())
  if(u.origin!=='http://localhost')return route.abort()
  if(u.pathname.endsWith('/'))return route.fulfill({contentType:'text/html',body:`<canvas width="${portrait?512:720}" height="${portrait?512:720}"></canvas><script src="/probe.js"></script>`})
  if(u.pathname==='/probe.js')return route.fulfill({body:probe.outputFiles[0].text,contentType:'application/javascript'})
  const f=path.resolve(root,'.'+u.pathname)
  if(!f.startsWith(path.join(root,'characters')+path.sep)&&!f.startsWith(path.join(root,'plugins')+path.sep))return route.abort()
  return route.fulfill({path:f})
 })
 await page.goto('http://localhost/characters/huanguang/',{waitUntil:'domcontentloaded',timeout:60000})
 await page.waitForFunction(()=>window.draw!==undefined)
 const dir=process.argv[3]
 fs.mkdirSync(dir,{recursive:true})
 const table=['frame,iris_dy,shirt_y,chest_y,waist_x,waist_y,eye_L_open,eye_R_open,skin_y']
 for(let i=0;i<(portrait?96:144);i++){
   const data=await page.evaluate(i=>window.draw(i),i)
   if(data.error)throw Error(data.error)
   table.push(data.metrics.map(v=>+v.toFixed(5)).join(','))
   fs.writeFileSync(dir+'/'+String(i).padStart(3,'0')+'.png',Buffer.from(data.image.split(',')[1],'base64'))
   if(i%15===0 || i===(portrait?95:143))console.log(i,JSON.stringify(data.pose))
 }
 fs.writeFileSync(path.join(root,'logs',portrait?'detail-motion-1.27.csv':'motion-1.27.csv'),table.join('\n')+'\n')
}finally{await browser.close()}
