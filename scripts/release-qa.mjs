import {chromium} from 'playwright-core';
import {preview} from 'vite';
import {mkdir,writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';

const dir=process.argv[2] || 'design-qa/release';
await mkdir(dir,{recursive:true});
const sizes=[[360,800],[390,844],[430,932],[768,1024],[1024,768],[1280,720],[1366,768],[1440,900],[1920,1080],[2560,1440],[3440,1440]];
const server=await preview({preview:{host:'127.0.0.1',port:4173}});
const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||'chrome',executablePath:process.env.CHROME_PATH});
const errors=[],views=[],violations=[];
try {
  const page=await browser.newPage({reducedMotion:'reduce'});
  page.setDefaultTimeout(8000);
  page.on('console',m=>{if(['warning','error'].includes(m.type()))errors.push(m.text())});
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  for(const route of ['','app','system','pitch']){
    const name=route||'landing';
    await page.goto(server.resolvedUrls.local[0]+route);
    await page.locator('main').waitFor();
    await page.reload();
    await page.locator('main').waitFor();
    await page.evaluate(()=>document.fonts.ready);
    if (name==='app') {
      await page.setViewportSize({width:1200,height:630});
      await page.locator('.recharts-bar-rectangle path').first().waitFor();
      await page.screenshot({path:dir+'/skillflow.png'});
    }
    await page.addScriptTag({path:createRequire(import.meta.url).resolve('axe-core/axe.min.js')});
    for(const theme of ['light','dark']){
      if(await page.locator('html').evaluate(el=>el.classList.contains('dark'))!==(theme==='dark'))
        await page.getByRole('button',{name:/Включить .*тему/}).click();
      for(const [width,height] of sizes){
        await page.setViewportSize({width,height});
        await page.evaluate(()=>window.scrollTo(0,0));
        await page.waitForTimeout(route==='app'?450:110);
        const id=[name,theme,width].join('-');
        const info=await page.evaluate(()=>({
          overflow:document.documentElement.scrollWidth-innerWidth,
          clipped:[...document.querySelectorAll('main *,header *')].filter(e=>e.clientWidth>0 && e.scrollWidth>e.clientWidth+2 && ['hidden','clip'].includes(getComputedStyle(e).overflowX) && e.textContent.trim()).map(e=>e.textContent.slice(0,45)),
          fonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)
        }));
        views.push({id,...info});
        if(info.overflow||info.clipped.length)console.log(id,info);
        await page.screenshot({path:dir+'/'+id+'.png',animations:'disabled'});
        if(width===390||width===1440){
          const results=await page.evaluate(async()=> (await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>({rule:v.id,nodes:v.nodes.map(n=>[n.html,n.failureSummary])})));
          if(results.length)violations.push({id,results});
          await writeFile(dir+'/axe.json',JSON.stringify(violations,null,2));
        }
      }
      console.log(name,theme,views.length);
    }
  }
} finally {
  await browser.close();
  await server.close();
  await writeFile(dir+'/report.json',JSON.stringify({views,errors,violations},null,2));
  console.log(views.length,'views',violations.length,'views with axe findings',errors.length,'console/network issues');
  if(errors.length||violations.length||views.some(v=>v.overflow||v.clipped.length))process.exitCode=1;
}
