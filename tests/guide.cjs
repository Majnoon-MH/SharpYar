// Run with Node.js, playwright-core and Chrome. No server or network is needed.
'use strict';
const assert = require('node:assert/strict');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright-core');
const root = pathToFileURL(path.resolve(__dirname, '../index.html')).href;
const errors = [];

async function verify(page) {
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(35000);
  await page.goto(root);
  await page.waitForSelector('.hero');
  assert.equal(await page.locator('.lesson-row').count(), 76);
  assert.equal(await page.locator('.chapter').count(), 15);
  assert.equal(await page.locator('.checkpoint').count(),15);
  await page.click('.checkpoint:visible summary >> nth=0');
  await page.waitForSelector('.checkpoint[open] h3:visible');
  await page.click('nav a[href="#grammar"]');
  await page.waitForSelector('#live-result');
  await page.selectOption('#var-name','pens');
  await page.selectOption('#var-value','9');
  assert.equal(await page.textContent('#live-result'),'10');
  assert.equal((await page.textContent('#live-pattern')).match(/pens/g).length,2);
  await page.click('nav a[href="#path"]');
  await page.click('.start');
  await page.fill('#code','Console.WriteLine("Shared");');
  await page.click('[data-do="star"][data-id="1"]');
  await page.click('[data-do="note"]');
  await page.fill('#note','first note');
  await page.click('[data-do="save-note"]');
  await page.click('.switch-lang');
  await page.waitForSelector('html[lang="en"] #code');
  assert.equal(await page.inputValue('#code'),'Console.WriteLine("Shared");');
  assert(await page.evaluate(()=>state.stars.includes(1) && state.notes[1]==='first note'));
  await page.click('[data-do="read-mode"]');
  await page.click('[data-do="read-next"]');
  await page.reload();
  await page.waitForSelector('.one-at-time .pattern-body');
  assert.equal(await page.inputValue('#code'),'Console.WriteLine("Shared");');
  assert.equal(await page.textContent('.read-counter'),'2 of 6');
  await page.click('[data-do="read-mode"]');
  await page.click('.independent');
  await page.waitForSelector('#intention');
  assert.equal(await page.inputValue('#code'),'');
  await page.fill('#code','Console.WriteLine("Mine");');
  await page.fill('#intention','Run once');
  await page.click('[data-do="reference"]');
  await page.click('[data-token="=>"]');
  assert(await page.locator('#pattern-results .definition[open]').count());
  await page.keyboard.press('Escape');
  await page.reload();
  await page.waitForSelector('#intention');
  assert.equal(await page.inputValue('#intention'),'Run once');
  assert.equal(await page.inputValue('#code'),'Console.WriteLine("Mine");');
  await page.click('.steps a:first-child');
  await page.waitForSelector('.intent-card');
  assert.equal(await page.inputValue('#code'),'Console.WriteLine("Shared");');
  await page.click('nav a[href="#saved"]');
  await page.click('.my-drafts a');
  assert.equal(await page.inputValue('#intention'),'Run once');
  await page.goto(root+'?lang=en#lesson/76');
  await page.check('[data-setup="0"]');
  await page.reload();
  assert(await page.isChecked('[data-setup="0"]'));
  const check = await page.evaluate(async () => {
    const issues=[];
    const run = async (label,src,expected) => {
      const area = document.querySelector('#code');
      area.value = src;
      area.dispatchEvent(new Event('input',{bubbles:true}));
      await runInEditor();
      const actual = document.querySelector('#result').textContent;
      if(actual!==expected) issues.push([label,actual,expected]);
    };
    async function runInEditor(){
      document.querySelector('[data-do="run"]').click();
      while(running) await new Promise(resolve=>setTimeout(resolve,30));
    }
    const show = (l,n)=>{lesson=l; step=n; lessonPage(l)};
    let examples=0;
    for (const l of lessons){
      show(l,0);
      if (l.language==='C#'){
        examples++;
        await run('Example '+l.id,l.code,l.output);
      }
      show(l,1);
      if(l.task.solution){
        await run('Solution '+l.id,l.task.solution,l.task.output);
      }else{
        document.querySelector('[data-choice="0"]').click();
      }
      show(l,2);
      document.querySelector('[data-choice="1"]').click();
      if(!document.querySelector('#feedback .error'))issues.push('Missing correction '+l.id);
      document.querySelector('[data-choice="0"]').click();
      if(!completed(l.id))issues.push('Incomplete '+l.id);
      if(l.next && findLesson(l.next).previous!==l.id)issues.push('Navigation '+l.id);
    }
    for (const c of challenges){
      codingChallenge(c);
      await run('Challenge '+c.id,c.solution,c.tests.map(t=>t[1]).join('\n'));
      if(!state.challenges.includes(c.id))issues.push('Challenge grading '+c.id);
    }
    for(let i=0;i<3;i++){journeyPage(i);await run('Stage '+i,stages[i][2],'60')}
    return {issues,examples,complete:finished(),challenges:state.challenges.length};
  });
  console.log(check);
  assert.deepEqual(check.issues,[]);
  assert.equal(check.examples,53);
  assert.equal(check.complete,76);
  assert.equal(check.challenges,10);
  for(const lang of ['fa','en']){
    await page.goto(root+'?lang='+lang+'#path');
    await page.reload();
    await page.waitForSelector('.hero');
    assert.equal(await page.evaluate(()=>finished()),76);
    assert.equal(await page.evaluate(()=>document.documentElement.dir),lang==='fa'?'rtl':'ltr');
    for(const width of [390,1280]){
      await page.setViewportSize({width,height:900});
      const issues=await page.evaluate(()=>{
        const issues=[];
        function check(where){
          const main=document.querySelector('main');
          if(document.documentElement.scrollWidth>innerWidth+2) issues.push('Overflow '+where);
          if(main.innerText.includes('undefined')) issues.push('Missing label '+where);
          if(english && /[\u0600-\u06ff]/.test(main.innerText)) issues.push('Untranslated '+where);
          if(main.querySelector('img:not([alt])')) issues.push('Missing alt '+where);
        }
        document.querySelectorAll('.chapter').forEach(el=>el.classList.add('open'));
        document.querySelectorAll('.checkpoint').forEach(el=>el.open=true);
        check('home');
        if (patterns.size!==76 || writingPrompts.size!==53) issues.push('Missing writing prompts');
        grammarPage();check('grammar');
        document.querySelectorAll('main details').forEach(el=>el.open=true);
        check('all grammar rules');
        for(let i=0;i<4;i++){journeyPage(i);check('stage '+i)}
        for(const l of lessons){
          lesson=l;
          for(step=0;step<3;step++){lessonPage(l);if(!step){document.querySelector(".intent-card details").open=true}check(l.id+'/'+step)}
          if(l.language==='C#'){step=3;lessonPage(l);check('scratch '+l.id)}
          if(!english && !/[\u0600-\u06ff]/.test(l.trace))issues.push('Trace '+l.id);
        }
        freeLab();check('lab');
        for(const c of challenges){codingChallenge(c);check('challenge '+c.id)}
        wordPage();check('glossary');
        return issues;
      });
      console.log(lang,width,issues);
      assert.deepEqual(issues,[]);
    }
  }
  assert.deepEqual(errors,[]);
}
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true});
  try {await verify(await browser.newPage({offline:true,reducedMotion:'reduce'}))}
  finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
