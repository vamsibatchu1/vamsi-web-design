#!/usr/bin/env node
// Use the reviewed project's Playwright installation. No installs or server startup.
const fs = require('node:fs')
const path = require('node:path')
const {createRequire} = require('node:module')
const [base, ...paths] = process.argv.slice(2)
if (!base || base === '--help') {
  console.log('Usage: node capture.cjs http://127.0.0.1:3000/ / /about /work')
  process.exit(base ? 0 : 2)
}
const env = process.env
const origin = new URL(base)
if (origin.protocol !== 'http:' || !['localhost','127.0.0.1','[::1]'].includes(origin.hostname) || origin.username || origin.password)
  throw Error('Supply a loopback HTTP URL without credentials')
const urls = (paths.length ? paths : [base]).map(p => new URL(p, origin))
const allowed = url => url.origin === origin.origin && !url.username && !url.password
if (!urls.every(allowed)) throw Error('Every route must use the same local origin')
const sizes = new Map([[320,568],[375,812],[390,844],[430,932],[768,1024],[844,390],[1024,768],[1280,800],[1440,900],[1920,1080]])
const widths = env.WIDTHS ? env.WIDTHS.split(',').map(Number) : [...sizes.keys()]
if (!widths.every(w=>Number.isInteger(w) && w>=240 && w<=4096)) throw Error('Invalid WIDTHS')
const settle = Number(env.SETTLE_MS || (env.MOTION==='on' ? 1600 : 180))
if(!Number.isFinite(settle) || settle<0 || settle>60000) throw Error('Invalid SETTLE_MS')
const out = path.resolve(env.OUT || 'review-'+Date.now())
const projectRequire = createRequire(path.resolve('package.json'))
let chromium
for (const pkg of ['playwright','@playwright/test']) {
  try { chromium = projectRequire(pkg).chromium; break } catch(e) { if(e.code !== 'MODULE_NOT_FOUND') throw e }
}
if(!chromium) throw Error('Run from a project with Playwright and Chromium installed')
fs.mkdirSync(out,{recursive:true})
if(fs.readdirSync(out).length) throw Error('Choose an empty OUT folder')
const results = []
async function inspect(browser,url,index,width){
  const height=sizes.get(width) || (width<700 ? 844 : 900)
  const prefix=String(index+1).padStart(2,'0')+'-'+width
  const issues=new Set()
  const entry={route:url.pathname,width,height,prefix,issues:[]}
  results.push(entry)
  const page=await browser.newPage({viewport:{width,height}, hasTouch:width<=844,
    reducedMotion:env.MOTION==='on'?'no-preference':'reduce',serviceWorkers:'block'})
  page.setDefaultTimeout(15000)
  try {
    await page.route('**/*',route=>{
      const req=route.request()
      if(req.isNavigationRequest() && req.frame()===page.mainFrame() && !allowed(new URL(req.url()))){
        issues.add('Off-site navigation blocked')
        return route.abort()
      }
      return route.continue()
    })
    page.on('pageerror',err=>issues.add('Page error: '+err.message))
    page.on('console',msg=>{if(msg.type()==='error')issues.add('Console: '+msg.text().slice(0,240))})
    page.on('response',res=>{if(res.status()>=400) issues.add(res.status()+' '+new URL(res.url()).pathname)})
    await page.goto(url.href,{waitUntil:'load'})
    if(!allowed(new URL(page.url()))) throw Error('Off-site redirect')
    await page.evaluate(()=>document.fonts.ready)
    await page.waitForTimeout(settle)
    const snap=async(name,fullPage)=>page.screenshot({path:path.join(out,prefix+'-'+name+'.png'),fullPage})
    await snap('opening',false)
    await page.evaluate(async()=>{
      const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms))
      for(let y=0,step=0; y<document.documentElement.scrollHeight && step<60;y+=innerHeight*.8,step++){
        scrollTo({top:y,behavior:'instant'})
        await pause(95)
      }
      scrollTo({top:0,behavior:'instant'})
      await Promise.race([Promise.allSettled([...document.images].map(i=>i.decode())),pause(3000)])
    })
    await page.waitForTimeout(settle)
    const metrics=await page.evaluate(()=>({
      title:document.title, overflow:document.documentElement.scrollWidth-innerWidth,
      broken:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.alt || 'unnamed image')
    }))
    Object.assign(entry,metrics)
    if(metrics.overflow>1) issues.add('Horizontal overflow '+metrics.overflow+'px')
    if(metrics.broken.length) issues.add('Broken or pending images')
    if(!metrics.title.trim()) issues.add('Missing title')
    await snap('full',true)
  }catch(e){issues.add(e.message)}
  finally{
    await page.close()
    entry.issues=[...issues]
    console.log(prefix,entry.route,entry.issues.length?'CHECK '+entry.issues.join(', '):'OK')
    fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(results,null,2))
  }
}
async function run(){
 const browser=await chromium.launch({executablePath:env.CHROMIUM_PATH||undefined})
 try{
   for(const [i,url] of urls.entries()) for(const w of widths) await inspect(browser,url,i,w)
 }finally{await browser.close()}
 console.log('Saved',out)
 if(results.some(r=>r.issues.length)) process.exitCode=1
}
run().catch(err=>{console.error(err.message);process.exitCode=2})
