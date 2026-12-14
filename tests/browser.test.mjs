const deadlineISO = new Date(Date.now() + 14 * 86400000).toISOString().slice(0,10);
const deadlineText = deadlineISO.split('-').reverse().join('.');
import test,{before,after} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright-core';

let browser;
before(async()=>{browser=await chromium.launch({channel:process.env.CHROME_CHANNEL || 'chrome',executablePath:process.env.CHROME_PATH});});
after(async()=>{await browser?.close();});
const origin='https://skillflow.test';
const key='skillflow.demo.v1';
async function session(t){
  const context=await browser.newContext({viewport:{width:1440,height:900}});
  const page=await context.newPage();
  t.after(()=>context.close());
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  t.after(()=>assert.deepEqual(errors,[]));
  await page.context().route('**/*',async route=>{
    const url=new URL(route.request().url());
    if(url.origin!==origin) return route.abort();
    const asset=url.pathname.startsWith('/assets/');
    const file=asset?url.pathname:'/index.html';
    const type=file.endsWith('.woff2')?'font/woff2':file.endsWith('.js')?'application/javascript':file.endsWith('.css')?'text/css':'text/html';
    await route.fulfill({body:await readFile('dist'+file),contentType:type});
  });
  return page;
}
const button=(p,name)=>p.getByRole('button',{name,exact:true}).first();
async function go(p,path){await p.goto(origin+path);await p.waitForLoadState('networkidle');}
test('Четыре маршрута × шесть ширин × две темы',async t=>{
  const p=await session(t);
  for(const path of ['/','/app','/system','/pitch']){
    await go(p,path);
    if(path==='/')assert.equal(await p.evaluate(()=>performance.getEntriesByType('resource').some(r=>/recharts|vendor-charts|AreaChart/i.test(r.name))),false);
    if(await p.locator('html').evaluate(e=>e.classList.contains('dark')))await button(p,'Включить светлую тему').click();
    for(const dark of [false,true]){
      if(dark)await button(p,'Включить тёмную тему').click();
      for(const width of [320,390,768,1024,1440,1920]){
        await p.setViewportSize({width,height:900});
        assert.equal(await p.locator('html').evaluate(e=>e.scrollWidth),width,path+' '+width+' dark='+dark);
        assert.equal(await p.locator('html').evaluate(e=>e.classList.contains('dark')),dark);
      }
    }
  }
});
test('Назначение, дубликат, фокус, комментарий, навигация и сброс',async t=>{
  const p=await session(t);await go(p,'/app');
  const trigger=button(p,'Назначить обучение');
  await trigger.click();
  const dialog=p.getByRole('dialog');
  assert.ok(await dialog.evaluate(e=>e.contains(document.activeElement)));
  await p.keyboard.press('Shift+Tab');
  assert.ok(await dialog.evaluate(e=>e.contains(document.activeElement)));
  await p.keyboard.press('Escape');
  assert.equal(await dialog.count(),0);
  assert.ok(await trigger.evaluate(e=>document.activeElement===e));
  async function fill(course){
    await dialog.locator('select').nth(0).selectOption('emp-1');
    await dialog.locator('select').nth(1).selectOption(course);
    await dialog.locator('input').fill(deadlineISO);
    await dialog.locator('textarea').fill('Разобрать на встрече');
    await dialog.locator('[type=submit]').click();
  }
  await trigger.click();await fill('crs-1');await dialog.getByRole('alert').waitFor();
  await fill('crs-5');await dialog.waitFor({state:'hidden'});
  await go(p,'/system');await go(p,'/app');
  const data=()=>p.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  assert.equal((await data()).assignments.length,1);
  assert.equal((await data()).assignments[0].comment,'Разобрать на встрече');
  await button(p,'Сотрудники').click();
  const employee=button(p,'Алексей Смирнов');await employee.focus();await p.keyboard.press('Enter');
  await dialog.getByText('Комментарий: Разобрать на встрече').waitFor();await p.keyboard.press('Escape');
  assert.ok(await employee.evaluate(e=>document.activeElement===e));
  await button(p,'Сотрудник').click();
  await p.getByText('Комментарий: Разобрать на встрече').waitFor();
  await p.getByText('Срок: '+deadlineText,{exact:true}).waitFor();
  await button(p,'Продолжить урок').click();
  async function quiz(){
    const answers=p.locator('button').filter({has:p.locator('span').filter({hasText:/^A$/})});
    assert.equal(await answers.count(),3);
    for(const answer of await answers.all())await answer.click();
    await button(p,'Проверить ответы и завершить').click();
    await p.getByRole('status').getByText(/Прогресс курса обновлён|Повторная проверка/).waitFor();
  }
  await quiz();assert.equal((await data()).quizzes.length,1);
  await p.getByText('83%',{exact:true}).waitFor();
  await button(p,'Назад к курсам').click();await button(p,'Продолжить урок').click();await quiz();
  assert.equal((await data()).quizzes.length,1);
  const journal=await p.evaluate(()=>JSON.parse(sessionStorage.getItem('skillflow.analytics.session.v1')));
  assert.equal(journal.filter(e=>e.name==='course_assigned').length,1);
  assert.deepEqual(journal.filter(e=>e.name==='quiz_completed').map(e=>e.properties.credited),[true,false]);
  assert.deepEqual(journal.find(e=>e.name==='scenario_error').properties,{reason:'duplicate'});
  assert.ok(!JSON.stringify(journal).includes('Разобрать на встрече'));
  await p.reload();await p.getByRole('heading',{name:'Моё обучение'}).waitFor();
  await button(p,'Сбросить демоданные').waitFor();
  p.once('dialog',d=>d.dismiss());await button(p,'Сбросить демоданные').click();assert.ok(await data());
  p.once('dialog',d=>d.accept());await button(p,'Сбросить демоданные').click();await p.waitForFunction(k=>localStorage.getItem(k)===null,key);assert.equal(await data(),null);
});
test('Повреждённое сохранение сохраняется до явного сброса',async t=>{
  const p=await session(t);await go(p,'/app');await p.evaluate(k=>localStorage.setItem(k,'broken'),key);
  await p.reload();await p.getByRole('alert').waitFor();assert.equal(await p.evaluate(k=>localStorage.getItem(k),key),'broken');
});


test('Демоформа проверяет поля без передачи данных',async t=>{
  const p=await session(t);await go(p,'/');
  const form=p.locator('form');await form.locator('[type=submit]').click();
  assert.equal(await form.locator('[aria-invalid=true]').count(),3);
  const requests=[];p.on('request',r=>requests.push(r.url()));
  await form.getByLabel('Ваше имя').fill('Демо');
  await form.getByLabel('Корпоративный email').fill('demo@example.test');
  await form.getByLabel('Компания').fill('Пример');await form.locator('[type=submit]').click();
  await p.getByRole('status').getByText('Демонстрация завершена').waitFor();
  assert.deepEqual(requests,[]);
  const journal=await p.evaluate(()=>JSON.parse(sessionStorage.getItem('skillflow.analytics.session.v1')));
  assert.deepEqual(journal.map(e=>e.name),['landing_opened','scenario_error','demo_form_completed']);
  assert.deepEqual(journal.at(-1).properties,{});
});
test('Контраст токенов в восьми комбинациях и клавиатура диалогов',async t=>{
  const p=await session(t);await go(p,'/system');
  for(const dark of [false,true]){
    if(dark)await button(p,'Включить тёмную тему').click();
    for(const accent of ['Indigo','Emerald','Blue','Rose']){
      await button(p,accent).click();
      const ratios=await p.evaluate(()=>{
        const css=getComputedStyle(document.documentElement);
        const lum=hex=>{
          const short=hex.trim().slice(1);
          const full=short.length===3?[...short].map(x=>x+x).join(''):short;
          const [r,g,b]=full.match(/../g).map(c=>parseInt(c,16)/255).map(v=>v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4);
          return r*.2126+g*.7152+b*.0722;
        };
        function ratio(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}
        const token=k=>css.getPropertyValue(k);
        return ['--text-primary','--text-secondary','--text-muted','--accent-ink'].map(k=>ratio(token(k),token('--bg-surface'))).concat(ratio('#ffffff',token('--accent-primary')));
      });
      assert.ok(ratios.every(r=>r>=4.5),accent+' '+dark+' '+ratios);
    }
  }
  const open=button(p,'Открыть превью Modal');await open.click();
  await p.keyboard.press('Escape');assert.ok(await open.evaluate(e=>document.activeElement===e));
  await p.setViewportSize({width:320,height:750});await go(p,'/app');
  const menu=button(p,'Открыть меню');await menu.click();await p.getByRole('dialog',{name:'Меню SkillFlow'}).waitFor();
  await p.keyboard.press('Escape');assert.ok(await menu.evaluate(e=>document.activeElement===e));
});
test('Отказ записи сохраняет работу в памяти',async t=>{
  const p=await session(t);
  await p.addInitScript(()=>{Storage.prototype.setItem=()=>{throw new Error('quota');};});
  await go(p,'/app');await button(p,'Назначить обучение').click();
  const dialog=p.getByRole('dialog');await dialog.locator('select').nth(0).selectOption('emp-1');await dialog.locator('select').nth(1).selectOption('crs-5');
  await dialog.locator('input').fill(deadlineISO);await dialog.locator('[type=submit]').click();
  await p.getByRole('alert').getByText(/Сохранение недоступно/).waitFor();
  await button(p,'Назначить обучение').click();await dialog.locator('select').nth(0).selectOption('emp-1');await dialog.locator('select').nth(1).selectOption('crs-5');
  await dialog.locator('input').fill(deadlineISO);await dialog.locator('[type=submit]').click();
  await dialog.getByRole('alert').waitFor();
});

test('Две вкладки одновременно назначают разные курсы',async t=>{
  const first=await session(t);
  const second=await first.context().newPage();

  async function prepare(page,course){
    await go(page,'/app');
    await button(page,'Назначить обучение').click();
    const dialog=page.getByRole('dialog');
    await dialog.locator('select').nth(0).selectOption('emp-1');
    await dialog.locator('select').nth(1).selectOption(course);
    await dialog.locator('input').fill(deadlineISO);
    return dialog;
  }
  const dialogs=await Promise.all([prepare(first,'crs-5'),prepare(second,'crs-6')]);
  await Promise.all(dialogs.map(d=>d.locator('[type=submit]').click()));
  await Promise.all(dialogs.map(d=>d.waitFor({state:'hidden'})));
  const ids=await first.evaluate(k=>JSON.parse(localStorage.getItem(k)).assignments.map(a=>a.courseId),key);
  assert.deepEqual(ids.sort(),['crs-5','crs-6']);
});

test('Мобильные профили, скрытая Dev-панель и следующий урок', async t => {
  const p=await session(t);
  await p.setViewportSize({width:390,height:844});
  await go(p,'/app');
  assert.equal(await button(p,'Dev-панель').count(),0);
  await button(p,'Открыть список сотрудников').click();
  const title=p.getByRole('heading',{name:'Сотрудники и прогресс'});
  await p.waitForFunction(()=>document.activeElement?.textContent==='Сотрудники и прогресс');
  assert.ok(await title.isVisible());
  const search=p.getByRole('textbox',{name:'Поиск сотрудников'});
  await search.fill('несуществующий');
  await p.getByText('По выбранным фильтрам сотрудников нет').waitFor();
  await search.fill('Алексей Смирнов');
  await p.getByRole('combobox',{name:'Фильтр по статусу'}).selectOption('В процессе');
  const cards=p.getByRole('list',{name:'Сотрудники'});
  assert.equal(await cards.getByRole('listitem').count(),1);
  await cards.getByRole('button',{name:/Алексей Смирнов/}).click();
  await p.getByRole('dialog').waitFor();
  await p.keyboard.press('Escape');
  await p.getByRole('dialog').waitFor({state:'hidden'});
  await button(p,'Открыть меню').click();
  await button(p,'Сотрудник').click();
  await p.keyboard.press('Escape');
  await button(p,'Открыть следующий урок').click();
  const submit=button(p,'Проверить ответы и завершить');
  assert.ok(await submit.isDisabled());
  const nav=p.getByRole('navigation',{name:'Мобильная навигация'});
  assert.equal(await nav.getByRole('button',{name:'Прохождение урока'}).getAttribute('aria-current'),'page');
  await p.getByRole('link',{name:'Портфолио',exact:true}).click();
  await p.getByRole('navigation',{name:'Навигация по портфолио'}).getByRole('link',{name:'Система'}).click();
  await p.waitForURL('**/system');
});

test('A/B, пересчёт модели с клавиатуры и переход к выбранному тарифу',async t=>{
  const p=await session(t);
  await p.setViewportSize({width:360,height:800});
  await go(p,'/');
  await button(p,'UX-гипотеза эксперимента').click();
  await button(p,'B · Расчёт').click();
  await p.getByRole('link',{name:'Изменить расчёт'}).click();
  const sliders=p.getByRole('slider');
  for(const slider of await sliders.all())await slider.press('Home');
  const expected=Math.round(10*4*1.15*60000/168*1.6+10*0.12*60000*1.8);
  assert.ok((await p.locator('#roi').innerText()).replace(/\s/g,'').includes(expected+'₽/год'));
  await button(p,'Месяц').click();
  await p.getByText(/24\s900 ₽/).waitFor();
  await p.getByRole('link',{name:'Выбрать план «Старт»'}).click();
  await p.getByText('Демо тарифа «Старт»').waitFor();
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),360);
});

test('Графики, фильтр отдела, назначение из профиля и исправление срока на телефоне',async t=>{
  const p=await session(t);
  await p.setViewportSize({width:360,height:800});
  await go(p,'/app');
  await button(p,'За 6 месяцев').click();
  await p.locator('.recharts-area-curve').waitFor();
  await button(p,'По отделам').click();
  await p.locator('.recharts-bar-rectangle path').first().waitFor();
  await button(p,'Открыть список сотрудников').click();
  await p.getByLabel('Фильтр по отделу').selectOption('Разработка');
  await p.getByRole('list',{name:'Сотрудники'}).getByRole('button',{name:/Алексей Смирнов/}).click();
  await button(p,'Назначить дополнительный курс').click();
  const modal=p.getByRole('dialog');
  assert.equal(await modal.locator('select').first().inputValue(),'emp-1');
  await modal.locator('select').last().selectOption('crs-5');
  await modal.locator('input').fill('2000-01-01');
  await button(p,'Назначить курс').click();
  await modal.getByText('Выберите сегодняшнюю или будущую дату').waitFor();
  await modal.locator('input').fill(deadlineISO);
  await button(p,'Назначить курс').click();
  await modal.waitFor({state:'hidden'});
  await button(p,'Открыть меню').click();
  await button(p,'Сотрудник').click();
  await p.keyboard.press('Escape');
  await button(p,'Открыть следующий урок').click();
  await p.getByText('Управление инцидентами и SLA поддержки',{exact:true}).first().waitFor();
});

test('Десять слайдов, клавиатура, переход в продукт и медиапак',async t=>{
  const p=await session(t);
  await go(p,'/pitch');
  for(const width of [360,768,1440]){
    await p.setViewportSize({width,height:800});
    await p.getByRole('button',{name:/^Слайд 1 Титульный/}).click();
    for(let i=1;i<=10;i++){
      if(i>1)await p.keyboard.press('ArrowRight');
      await p.getByText(i+' / 10',{exact:true}).waitFor();
      assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width,'slide '+i);
    }
  }
  await p.getByRole('link',{name:'Раздел «Продукт»'}).click();
  await p.waitForURL('**/app');
  await go(p,'/pitch');
  await p.setViewportSize({width:360,height:800});
  await button(p,'Медиа-пак и маркетинг-креативы').click();
  await p.getByText(/Показать модульную сетку/).click();
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),360);
});

test('Dev-панель работает только на сервере разработки, ошибка допускает повтор',async t=>{
  const {createServer}=await import('vite');
  const server=await createServer({server:{host:'127.0.0.1',port:5173,hmr:false}});
  await server.listen();
  t.after(()=>server.close());
  const page=await browser.newPage({viewport:{width:390,height:844}});
  t.after(()=>page.close());
  await page.goto(server.resolvedUrls.local[0]+'app');
  const reviewer=button(page,'Dev-панель');
  await reviewer.focus();
  await page.keyboard.press('Enter');
  await button(page,'Loading').click();
  await page.locator('.animate-pulse').first().waitFor();
  await button(page,'Empty').click();
  await page.getByText('Данные по онбордингу ещё не собраны').waitFor();
  await button(page,'Error').click();
  await page.getByRole('alert').waitFor();
  await button(page,'Повторить').click();
  await page.getByText('Требуют внимания',{exact:true}).waitFor();
  await button(page,'Default').click();
  await button(page,'Свернуть Dev-панель').click();
  assert.equal(await reviewer.getAttribute('aria-expanded'),'false');
});
