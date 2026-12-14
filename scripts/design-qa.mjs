const deadlineISO = new Date(Date.now() + 14 * 86400000).toISOString().slice(0,10);
const deadlineText = deadlineISO.split('-').reverse().join('.');
import {chromium} from 'playwright-core';
import {readFile,mkdir,writeFile,readdir} from 'node:fs/promises';
const dir=process.argv[2] || 'design-qa';
await mkdir(dir,{recursive:true});
const browser=await chromium.launchPersistentContext('',{viewport:{width:1440,height:940},channel:'chrome',executablePath:process.env.CHROME_PATH});
try {
 const page=await browser.newPage();
 await page.route('**/*',async r=>{
  const u=new URL(r.request().url());if(u.origin!=='https://skillflow.test')return r.abort();
  const file=u.pathname.startsWith('/assets/')?u.pathname:'/index.html';
  await r.fulfill({body:await readFile('dist'+file),contentType:file.endsWith('.woff2')?'font/woff2':file.endsWith('.js')?'application/javascript':file.endsWith('.css')?'text/css':'text/html'});
 });
 const settings=await browser.newPage(); await settings.goto('chrome://settings/appearance');
 const images=[];
 const zoomChecks=[];
 async function capture(name){await page.screenshot({path:dir+'/'+name+'.png',animations:'disabled'});images.push(name);}
 for(const route of ['','app','system','pitch']){
  await page.goto('https://skillflow.test/'+route);await page.waitForLoadState('networkidle');
  if(route==='app')await page.locator('.recharts-bar-rectangle path').first().waitFor({state:'visible'});
  for(const dark of [false,true]){
   if(await page.locator('html').evaluate(e=>e.classList.contains('dark'))!==dark)await page.getByRole('button',{name:/Включить .*тему/}).click();
   for(const width of [1440,390]){
    await page.setViewportSize({width,height:width===390?844:940});
    await capture((route||'landing')+'-'+width+'-'+(dark?'dark':'light'));
   }
  }
  await page.setViewportSize({width:1440,height:940});
  await settings.evaluate(()=>chrome.settingsPrivate.setDefaultZoom(2)); await page.waitForFunction(()=>devicePixelRatio===2);
  const zoom=await page.evaluate(()=>({viewport:innerWidth,content:document.documentElement.scrollWidth}));
  zoomChecks.push({route:'/'+route,...zoom});
  if(zoom.content>zoom.viewport)throw Error('Horizontal overflow at 200%: /'+route);
  await capture((route||'landing')+'-zoom2');
  await settings.evaluate(()=>chrome.settingsPrivate.setDefaultZoom(1)); await page.waitForFunction(()=>devicePixelRatio===1);
 }
 await page.getByRole('button',{name:'Включить светлую тему'}).click();
 await page.emulateMedia({media:'print'});
 await page.getByRole('table',{name:'Иллюстративная динамика по неделям'}).getByText('94%').waitFor({state:'visible'});
 await page.pdf({path:dir+'/pitch.pdf',preferCSSPageSize:true,printBackground:true});
 const pdf=await readFile(dir+'/pitch.pdf');const pdfPages=pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
 if(pdfPages!==10)throw Error('Unexpected PDF page count: '+pdfPages);
 console.log('PDF pages',pdfPages);
 for(const slide of await page.locator('.print-slide-page').all()){
    const content=await slide.innerText(); if(content.trim().length<50)throw Error('Empty print slide');
 }
 await montagePrint();
 async function montagePrint(){
   const printSheet=await browser.newPage();
   await printSheet.setViewportSize({width:1280,height:800});
   await printSheet.route('**/*',r=>r.abort());
   await printSheet.setContent(await page.content());
   await printSheet.emulateMedia({media:'print'});
   const inlineCss=await Promise.all((await readdir('dist/assets')).filter(n=>n.endsWith('.css')).map(n=>readFile('dist/assets/'+n,'utf8')));
   for(const content of inlineCss)await printSheet.addStyleTag({content});
   await printSheet.addStyleTag({content:'.print-slide-page{break-after:auto!important}'});
   await printSheet.screenshot({path:dir+'/print-layout.png',fullPage:true,animations:'disabled'});
   await printSheet.close();
 }
 await page.emulateMedia({media:'screen'});
 const btn=(name)=>page.getByRole('button',{name,exact:true}).first();
 await page.goto('https://skillflow.test/app');await page.waitForLoadState('networkidle');
 if(await btn('Dev-панель').count())throw Error('Dev panel in production');
 await btn('Сотрудники').click();
 await page.setViewportSize({width:390,height:844});
 await capture('employees-mobile');
 await btn('Включить тёмную тему').click();
 await capture('employees-mobile-dark');
 await btn('Назначить обучение').click();
 await capture('assignment-mobile-dark');
 await page.keyboard.press('Escape');
 await btn('Включить светлую тему').click();
 await btn('Назначить обучение').click();
 await capture('assignment-mobile');
 await page.keyboard.press('Escape');
 await page.setViewportSize({width:1440,height:940});
 await btn('Алексей Смирнов').hover();await capture('employees-hover');
 await btn('Алексей Смирнов').focus();await page.keyboard.press('Enter');await capture('employee-focus');
 await page.keyboard.press('Escape');
 await btn('Назначить обучение').click();
 const modal=page.getByRole('dialog');await modal.locator('select').nth(0).selectOption('emp-1');await modal.locator('select').nth(1).selectOption('crs-5');
 await modal.locator('input').fill(deadlineISO);await modal.locator('[type=submit]').click();await page.getByRole('status').first().waitFor();await capture('assignment-success');

 await page.setViewportSize({width:390,height:844});
 await btn('Открыть меню').click();
 await btn('Сотрудник').click();
 await page.keyboard.press('Escape');
 await page.getByRole('dialog',{name:'Меню SkillFlow'}).waitFor({state:'hidden'});
 const assigned=page.locator('.sf-card').filter({has:page.getByRole('heading',{name:'Управление инцидентами и SLA поддержки'})});
 await assigned.evaluate(card=>card.scrollIntoView({block:'center'}));
 const deadline=assigned.getByText('Срок: '+deadlineText,{exact:true});
 await deadline.waitFor({state:'visible'});
 await capture('assigned-course-mobile');
 await page.evaluate(()=>window.scrollTo(0,0));
 await capture('employee-mobile-light');
 await btn('Включить тёмную тему').click();
 await capture('employee-mobile-dark');
 await page.setViewportSize({width:1440,height:940});
 await capture('employee-desktop-dark');
 await btn('Включить светлую тему').click();
 await capture('employee-desktop-light');
 await page.setViewportSize({width:390,height:844});
 const nextLesson=btn('Открыть следующий урок');
 if(await nextLesson.isVisible())await nextLesson.click();
 else await assigned.getByRole('button',{name:'Продолжить урок'}).click();
 await page.getByRole('heading',{name:/квиз/i}).first().evaluate(el=>el.scrollIntoView({block:'start'}));
 await capture('quiz-mobile');
 await btn('Включить тёмную тему').click();
 await capture('quiz-mobile-dark');
 await btn('Включить светлую тему').click();
 const answers=page.locator('button').filter({has:page.locator('span').filter({hasText:/^A$/})});
 for(const answer of await answers.all()) await answer.click();
 await btn('Проверить ответы и завершить').click();
 await page.getByRole('status').getByText(/Прогресс курса обновлён|Повторная проверка/).waitFor();
 await capture('quiz-result-mobile');
 const sheet=await browser.newPage(); await sheet.setViewportSize({width:1200,height:900});
 async function montage(files,name,columns){
  const cards=await Promise.all(files.map(async file=>'<figure><img src="data:image/png;base64,'+(await readFile(file)).toString('base64')+'"><figcaption>'+file.split('/').pop()+'</figcaption></figure>'));
  await sheet.setContent('<style>body{display:grid;grid-template-columns:repeat('+columns+',1fr);background:#d9dce1;gap:8px;font:12px Arial}figure{margin:0}img{width:100%;height:230px;object-fit:contain;background:white}figcaption{text-align:center}</style>'+cards.join(''));
  await sheet.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
  await sheet.screenshot({path:dir+'/'+name+'.png',fullPage:true});
 }
 await montage(images.map(n=>dir+'/'+n+'.png'),'overview',4);
 const behance='behance-export/slides-v2';
 try {await montage((await readdir(behance)).filter(n=>n.endsWith('.png')).sort().map(n=>behance+'/'+n),'behance',5);}catch(e){if(e.code!=='ENOENT')throw e;}
 await writeFile(dir+'/captures.json',JSON.stringify({images,zoomChecks,pdfPages},null,2));
}finally{await browser.close();}
