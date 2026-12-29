'use strict';
const $=s=>document.querySelector(s), app=$('#app'), modal=$('#modal');
const fa=n=>Number(n).toLocaleString('fa-IR');
function ico(name,size=20,cls=''){
  return `<svg class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>esc(s).replace(/~([^~]*)~/g,'<code dir="ltr">$1</code>');
const minutes=items=>items.reduce((sum,id)=>sum+lessons[id-1].min,0);
const duration=n=>n<60?fa(n)+' دقیقه':fa(Math.floor(n/60))+' ساعت'+(n%60?' و '+fa(n%60)+' دقیقه':'');
const norm=s=>s.toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\u064B-\u065F\s\u200C-]/g,'');
const findLesson=id=>lessons[Number(id)-1];
const today=(offset=0)=>{let d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const storeKey='sharpyar-1';
let state={theme:'light',challenges:[],stars:[],practiced:[],passed:[],days:[],daily:[],draft:{},notes:{},resume:1,step:0};
let persistent=true;
try{Object.assign(state,JSON.parse(localStorage.getItem(storeKey)||'{}'))}catch{persistent=false}
function save(){
  try{localStorage.setItem(storeKey,JSON.stringify(state))}
  catch{if(persistent)toast('ذخیره در مرورگر در دسترس نیست.');persistent=false}
}
const completed=id=>state.practiced.includes(id)&&state.passed.includes(id);
const finished=()=>lessons.filter(l=>completed(l.id)).length;
const nextId=()=>!completed(state.resume)?state.resume:lessons.find(l=>!completed(l.id))?.id||1;
let expanded=new Set([findLesson(nextId()).group.id]);
let timer,lesson,step,route='',homeScroll=0,activeDaily,codeContext;
function toast(message){clearTimeout(timer);$('#toast').textContent=message;$('#toast').className='show';timer=setTimeout(()=>$('#toast').className='',2600)}
function track(key,val){
  if(!state[key].includes(val))state[key].push(val);
  if(!state.days.includes(today()))state.days.push(today());
  save();
}
function streak(){let start=state.days.includes(today())?0:1,n=0;while(state.days.includes(today(-start-n)))n++;return n}
function setTheme(){document.documentElement.dataset.theme=state.theme}
function iconButton(action,icon,title,more='',cls=''){
  return `<button type="button" class="iconbtn ${cls}" data-do="${action}" title="${title}" aria-label="${title}" ${more}>${ico(icon,20)}</button>`
}
const tabs=[['path','Map','مسیر یادگیری'],['lab','CodeXml','محیط کدنویسی'],['saved','Bookmark','نشان‌شده‌ها'],['words','BookOpen','واژه‌نامه']];
function header(){
  let current=route==='lesson'?'path':route==='challenge'?'lab':route;
  $('#header').innerHTML=`<div class="wrap top">
    <a class="brand" href="#path"><img src="assets/mark.svg" alt="" width="42" height="42"><span>شارپ<span>‌یار</span></span></a>
    <nav aria-label="منوی اصلی">${tabs.map(([r,i,t])=>`<a href="#${r}" ${r===current?'aria-current="page"':''}>${ico(i,19)}${t}</a>`).join('')}</nav>
    <div class="tools"><button class="searchbtn" data-do="search" aria-label="جستجو در درس‌ها">${ico('Search',19)}<span>جستجو در درس‌ها</span><kbd>/</kbd></button>
    ${iconButton('theme',state.theme==='dark'?'Sun':'Moon',state.theme==='dark'?'حالت روشن':'حالت تاریک')}</div>
  </div>`
}
const sectionNames=['اول','دوم','سوم','چهارم','پنجم','ششم','هفتم','هشتم'];
function markBtn(id){
  const has=state.stars.includes(id);
  return iconButton('star','Bookmark',has?'حذف نشان':'نشان کردن درس',`data-id="${id}" aria-pressed="${has}"`,has?'marked':'mark')
}
function lessonRow(id,compact=false){
  const l=findLesson(id), done=completed(id),active=id===nextId()&&!done;
  const icon=done?ico('Check',14):active?ico('Play',12):'';
  return `<div class="lesson-row ${active?'current':''} ${done?'complete':''}">
     <a href="#lesson/${id}" class="row-main"><span class="node">${icon}</span><span class="rowtitle">${esc(l.title)}${compact?`<small>فصل ${sectionNames[l.group.id-1]} · ${esc(l.group.title)}</small>`:''}</span>
     ${state.notes[id]?.trim()?ico('NotebookPen',16):''}
     <span class="rowtime">${ico('Clock',15)} ${fa(l.min)} دقیقه</span></a>${markBtn(id)}
    </div>`
}
function chapterCard(g){
  const open=expanded.has(g.id);
  return `<section class="chapter card ${open?'open':''}" id="chapter-${g.id}">
   <button class="chapter-head" data-do="expand" data-id="${g.id}" aria-expanded="${open}">
     <span class="tile ${g.color}">${ico(g.icon,26)}</span>
     <span class="chaptername"><small>فصل ${sectionNames[g.id-1]}</small><b>${g.title}</b></span>
     <span class="chaptermeta">${g.items.every(completed)?ico('CircleCheck',18):''}${fa(g.items.length)} درس <i></i> ${duration(minutes(g.items))}</span>
     ${ico('ChevronDown',21,'chev')}
   </button>
   <div class="rowlist" ${open?'':'hidden'}>${g.items.map(id=>lessonRow(id)).join('')}</div>
  </section>`
}
function progress(){
  let n=finished(),pct=Math.round(n*100/lessons.length);
  return `<section class="card progress">
    <div class="progress-top"><div><h2>${ico('ChartNoAxesColumnIncreasing',24)}پیشرفت من</h2>
      <p><b>${fa(n)}</b> از ${fa(lessons.length)} درس تکمیل شده</p></div>
      <div class="ring" style="--pct:${pct}%"><b>${fa(pct)}٪</b></div></div>
    <div class="stats"><div><span class="stat-icon orange">${ico('Flame',22)}</span><div><b>${fa(streak())} روز</b><small>یادگیری پیاپی</small></div></div>
    <div><span class="stat-icon gold">${ico('Trophy',21)}</span><div><b>${fa(n*10+state.daily.length*5)} امتیاز</b><small>امتیازهای من</small></div></div></div>
  </section>`
}
const dailyList=[
 ['int x = 4;\nx += 3;\nConsole.WriteLine(x * 2);',['14','10','8'],'ابتدا مقدار متغیر به ۷ می‌رسد و سپس در ۲ ضرب می‌شود.'],
 ['string s = "CSharp";\nConsole.WriteLine(s.Length);',['6','5','7'],'طول این رشته برابر با تعداد شش حرف آن است.'],
 ['int[] a = { 5, 3, 7 };\nConsole.WriteLine(a[1]);',['3','5','7'],'شمارش از صفر شروع می‌شود و شمارهٔ یک به دومین عدد می‌رسد.'],
 ['Console.WriteLine(17 % 5);',['2','3','12'],'با تقسیم ۱۷ بر ۵، سه گروه کامل و دو واحد باقی می‌ماند.'],
 ['int n = 1;\nfor (int i = 0; i < 3; i++) n *= 2;\nConsole.WriteLine(n);',['8','6','4'],'عدد یک در سه دور متوالی دو برابر می‌شود.'],
 ['string? title = null;\nConsole.WriteLine(title ?? "Book");',['Book','null','title'],'هنگام تهی بودن عنوان، متن جایگزین چاپ می‌شود.'],
 ['int[] a = { 1, 2, 3, 4 };\nConsole.WriteLine(a.Count(x => x > 2));',['2','3','4'],'فقط عدد ۳ و عدد ۴ از دو بزرگ‌تر هستند.'],
 ['Console.WriteLine(9 / 2 + 1);',['5','5.5','6'],'در تقسیم صحیح ۹ بر ۲، بخش کسری حذف می‌شود و سپس یک واحد اضافه می‌شود.'],
 ['int x = 3;\nConsole.WriteLine(x == 3 && x > 5);',['False','True','3'],'در عملگر «و» هر دو شرط باید درست باشند. شرط دوم نادرست است.'],
 ['string s = "A";\nConsole.WriteLine(s + 2 + 3);',['A23','A5','5A'],'عملیات از سمت چپ شروع می‌شود. وقتی طرف اول رشته باشد، عدد به متن می‌چسبد.']
];
function dailyCard(){
  const done=state.daily.includes(today());
  return `<section class="card daily">
   <div class="bolt"><svg width="86" height="84" viewBox="0 0 86 84" aria-hidden="true"><defs><linearGradient id="bolt" x1="0" x2=".7" y1="0" y2="1"><stop stop-color="#ffe772"/><stop offset="1" stop-color="#ffac0b"/></linearGradient></defs>
    <g transform="rotate(10 42 40)"><path d="M47 8L18 43Q16 49 23 51L36 51 31 71Q33 78 39 76L69 39Q71 34 65 32L51 31 55 12Q54 7 47 8" fill="#ec8411"/><path d="M46 7L17 43Q15 47 19 47H36L30 70Q30 74 34 72L65 36Q68 31 63 31H46L52 9Q52 4 46 7" fill="url(#bolt)" stroke="#ffbf13"/><path d="M22 41L46 12" stroke="#fff9ac" stroke-width="3" stroke-linecap="round"/></g><path fill="#fabc31" d="M15 7l2 6 6 2-6 2-2 6-2-6-6-2 6-2zm54 45 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm-4-38 1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/></svg></div>
    <h2>چالش روزانه</h2><p>${done?'امتیاز امروزت را گرفتی!':'با حل یک سؤال، ۵ امتیاز بگیر.'}</p>
    <button data-do="daily" class="daily-link">${done?'مرور پاسخ امروز':'شروع چالش'} ${ico('ArrowLeft',18)}</button></section>`
}
const ext=(url,t)=>`<a href="${url}" target="_blank" rel="noopener noreferrer"><span>${t}</span>${ico('ExternalLink',16)}</a>`;
function home(){
  const all=expanded.size===chapters.length, count=finished();
  const start=count===lessons.length?'مرور دوره':state.started?'ادامه‌ی یادگیری':'شروع یادگیری';
  const next=nextId(),startStep=next===state.resume&&!completed(next)?state.step:0;
  app.innerHTML=`<section class="hero"><div class="art"></div><div class="hero-copy">
    <h1>مسیر یادگیری سی‌شارپ</h1>
    <p>از اولین خط کد تا ساخت وب‌سرویس با <bdi dir="ltr">ASP.NET Core</bdi></p>
    <div class="hero-meta"><span>${ico('Layers',19)}${fa(chapters.length)} فصل</span><i></i><span>${ico('BookOpen',19)}${fa(lessons.length)} درس</span><i></i><span>${ico('Clock',18)}${duration(minutes(lessons.map(l=>l.id)))}</span></div>
    <a class="btn start" href="#lesson/${next}/${startStep}">${start} ${ico('ArrowLeft',21)}</a></div>
  </section>
  <div class="dashboard"><div><div class="section-title"><h2>سرفصل‌های دوره</h2>
    <button class="subtle" data-do="all">${ico(all?'ChevronsDownUp':'ChevronsUpDown',18)}${all?'بستن همه':'باز کردن همه'}</button>
    </div><div id="outline">${chapters.map(chapterCard).join('')}</div></div>
    <aside>${progress()}${dailyCard()}<section class="card links">
    <h2>${ico('LibraryBig',22)}منابع یادگیری</h2>
    ${ext('https://github.com/moientajik/aspnetcore-developer-roadmap','نقشهٔ راه <bdi dir="ltr">ASP.NET Core</bdi>')}
    ${ext(ms+'dotnet/csharp/','مستندات سی‌شارپ')}
    ${ext('https://dotnet.microsoft.com/en-us/download/dotnet/10.0','دریافت <bdi dir="ltr">.NET 10 SDK</bdi>')}
    <a href="project/Library.Api/Program.cs" target="_blank">کد پروژهٔ پایانی${ico('FileCode2',17)}</a>
    </section>
    <p class="savetip">${ico('Info',16)} ${persistent?'پیشرفتت در همین مرورگر ذخیره می‌شود.':'ذخیره در این مرورگر در دسترس نیست.'}</p></aside></div>`
}
function pageIntro(icon,title,desc){return `<div class="pageintro"><span class="tile purple">${ico(icon,26)}</span><div><h1>${title}</h1><p>${desc}</p></div></div>`}
function savedPage(){
  const rows=lessons.filter(l=>state.stars.includes(l.id)||state.notes[l.id]?.trim());
  app.innerHTML=pageIntro('Bookmark','نشان‌شده‌ها','درس‌های نشان‌شده و یادداشت‌هایت را اینجا پیدا می‌کنی.')+(rows.length?
    `<div class="card saved">${rows.map(l=>lessonRow(l.id,true)+(state.notes[l.id]?.trim()?`<p class="my-note" dir="auto">${esc(state.notes[l.id])}</p>`:'')).join('')}</div>`:
    `<div class="empty card">${ico('Bookmark',38)}<h2>هنوز درسی نشان نکرده‌ای</h2><p>برای ذخیرهٔ هر درس، روی علامت نشان در کنار آن بزن.</p><a class="btn" href="#path">سرفصل‌های دوره ${ico('ArrowLeft',18)}</a></div>`)
}
function wordPage(){
  app.innerHTML=pageIntro('BookOpen','واژه‌نامه','مفهوم‌های کلیدی سی‌شارپ را با مثال هر درس مرور کن.')+`<div class="filter card">${ico('Search')}<input id="word-filter" type="search" aria-label="جستجو در واژه‌ها" placeholder="جستجوی فارسی یا انگلیسی..." autocomplete="off"></div><div id="words"></div>`
  filterWords('');
}
function filterWords(value){
  const result=words.filter(w=>norm(w.join(' ')).includes(norm(value)));
  $('#words').innerHTML=result.map(([term,title,desc,id])=>`<a class="card word" href="#lesson/${id}"><h3>${title}<code dir="ltr">${esc(term)}</code></h3><p>${desc}</p><small>درس ${fa(id)} · ${findLesson(id).title} ${ico('ChevronLeft',15)}</small></a>`).join('')||'<p>واژه‌ای پیدا نشد.</p>'
}

function highlight(text){
  return text.split('\n').map(line=>line.split(/(\/\/.*|(?:\$?"(?:[^"\\]|\\.)*")|(?:'[^']*')|\b(?:class|static|string|int|double|float|var|decimal|using|return|for|in|foreach|while|if|else|switch|new|bool|true|false|out|public|private|readonly|void|virtual|override|null|try|catch|finally|interface|record|async|await|ref|is|and|or|not|with|this|get|set|long|char)\b|\b[A-Z]\w*\b|\b\d+(?:\.\d+)?[mdf]?\b)/g).map((w,i)=>{
    if(!(i%2))return esc(w);
    const kind=w.startsWith('//')?'comment':/^[$"']/.test(w)?'string':/^\d/.test(w)?'number':/^[A-Z]/.test(w)?'type':'keyword';
    return `<span class="hl-${kind}">${esc(w)}</span>`
  }).join('')).join('\n')
}
function editor(code,key,lang='C#',editable=true,input,expected){
  const draft=editable?state.draft[key]??code:code;
  codeContext={code,key,input,expected};
  return `<div class="editor ${editable?'editable':''}">
    <div class="editor-bar"><div dir="ltr">${ico('FileCode2',17)}<bdi>${lang==='C#'?'Program.cs':lang}</bdi></div>
    <div>${iconButton('copy','Copy','کپی کد') }${editable?iconButton('reset','RotateCcw','بازگردانی نمونه'):''}</div></div>
    <div class="codearea" dir="ltr" style="--lines:${Math.min(18,Math.max(key==='lab'?14:6,draft.split('\n').length+2))}">
      <div id="gutter"></div><pre dir="ltr" id="highlight">${highlight(draft)}</pre>
      ${editable?`<textarea id="code" dir="ltr" aria-label="ویرایش کد سی‌شارپ" autocomplete="off" autocapitalize="off" spellcheck="false" wrap="off">${esc(draft)}</textarea>`:''}
    </div>
    ${editable?`<details class="stdin" ${input!==undefined?'open':''}><summary>ورودی برنامه <span dir="ltr">Console.ReadLine()</span></summary><textarea id="stdin" rows="2" dir="ltr" aria-label="ورودی کنسول" placeholder="هر ورودی در یک خط">${esc(state.draft[key+'-input']??input??'')}</textarea></details>
    <div class="runbar"><button class="btn run" data-do="run">${ico('Play',16)} ${expected!=null?'اجرا و بررسی':'اجرای کد'}</button>
    <kbd dir="ltr">Ctrl + Enter</kbd></div>
    <div class="output" aria-live="polite"><b>خروجی</b><pre id="result" dir="ltr" class="muted" aria-label="نتیجهٔ اجرا">بعد از اجرا، نتیجه اینجا نمایش داده می‌شود.</pre></div>`:''}
  </div>`
}
function syncCode(){
  const area=$('#code'), text=area?area.value:codeContext.code;
  $('#gutter').textContent=text.split('\n').map((_,i)=>i+1).join('\n');
  if(area){$('#highlight').innerHTML=highlight(text)+'\n';syncScroll()}
}
function syncScroll(){
  const area=$('#code');$('#highlight').scrollTop=area.scrollTop;$('#highlight').scrollLeft=area.scrollLeft;$('#gutter').scrollTop=area.scrollTop;
}

const challenges=[
  {id:1,title:'ساخت برچسب کتاب',ref:3,
   task:'تابع باید عنوان و شمارهٔ قفسه را با الگوی ~Title / 3~ در یک رشته برگرداند. فاصله‌های اضافهٔ دو طرف عنوان را حذف کن.',
   start:'string Label(string title, int shelf)\n{\n    return "";\n}',
   tests:[['Label("Dune", 3)','Dune / 3'],['Label("  Emma ", 7)','Emma / 7'],['Label("Atlas", 12)','Atlas / 12']],
   solution:'string Label(string title, int shelf)\n{\n    return $"{title.Trim()} / {shelf}";\n}',
   hint:'با ~Trim~ دو طرف عنوان را پاک کن و با یک رشتهٔ درون‌یابی‌شده مقدارها را کنار هم قرار بده.'},
  {id:2,title:'جریمهٔ دیرکرد',ref:10,
   task:'دو روز اول دیرکرد رایگان است. برای هر روز اضافه ۳ واحد جریمه بگیر. جریمه نباید بیشتر از ۱۲ یا کمتر از صفر شود.',
   start:'int Fee(int days)\n{\n    return 0;\n}',
   tests:[['Fee(-1)','0'],['Fee(2)','0'],['Fee(3)','3'],['Fee(5)','9'],['Fee(10)','12']],
   solution:'int Fee(int days)\n{\n    if (days <= 2) return 0;\n    int amount = (days - 2) * 3;\n    return Math.Min(amount, 12);\n}',
   hint:'اول حالت رایگان را بررسی کن. پس از کم کردن دو روز، مبلغ را حساب کن. با ~Math.Min~ مقدار کوچک‌تر از بین مبلغ و سقف را برگردان.'},
  {id:3,title:'شمارش کتاب‌های موجود',ref:15,
   task:'هر عدد تعداد نسخه‌های یک عنوان است. تعداد عنوان‌هایی را برگردان که دست‌کم یک نسخه دارند. اگر آرایه خالی بود جواب صفر است.',
   start:'int Available(int[] counts)\n{\n    return 0;\n}',
   tests:[['Available([0, 3, 5])','2'],['Available([])','0'],['Available([1, 0, 0])','1'],['Available([4, 2, 6, 8])','4']],
   solution:'int Available(int[] counts)\n{\n    int total = 0;\n    foreach (int count in counts)\n        if (count > 0) total++;\n    return total;\n}',
   hint:'برای هر مقدار مثبت فقط یک واحد اضافه کن. عبارت ~counts.Count(x => x > 0)~ هم همین کار را می‌کند. در تست‌ها ~[1, 2]~ شکل کوتاه ساخت آرایه است.'},
  {id:4,title:'تبدیل نتیجه به پاسخ وب',ref:26,
   task:'درخواست جست‌وجو یک شناسه دارد. برای شناسهٔ صفر و منفی، ۴۰۰ برگردان. اگر شناسه در آرایه موجود بود پاسخ ۲۰۰ و در غیر این صورت پاسخ ۴۰۴ است.',
   start:'int Status(int[] ids, int id)\n{\n    return 0;\n}',
   tests:[['Status([1, 4], 4)','200'],['Status([1, 4], 2)','404'],['Status([], 1)','404'],['Status([0, 1], 0)','400'],['Status([], -1)','400']],
   solution:'int Status(int[] ids, int id)\n{\n    if (id <= 0) return 400;\n    return ids.Contains(id) ? 200 : 404;\n}',
   hint:'قبل از جست‌وجو اعتبار شناسه را بررسی کن. با ~ids.Contains(id)~ می‌توانی وجود آن را در آرایه بسنجی.'},
  {id:5,title:'اعتبارسنجی پیش از ثبت',ref:36,
   task:'قانون پروژهٔ کتابخانه را بنویس. عنوان پس از حذف فاصله‌های ابتدا و انتها باید بین ۲ و ۸۰ واحد متنی داشته باشد. مقدار تهی را رد کن.',
   start:'bool Valid(string? title)\n{\n    return false;\n}',
   tests:[['Valid(null)','False'],['Valid(" A ")','False'],['Valid(" AB ")','True'],['Valid("Dune")','True'],["Valid(new string('x', 80))",'True'],["Valid(new string('x', 81))",'False']],
   solution:'bool Valid(string? title)\n{\n    if (title is null) return false;\n    int n = title.Trim().Length;\n    return n >= 2 && n <= 80;\n}',
   hint:'اول تهی بودن عنوان را بررسی کن. سپس طول ~title.Trim()~ را بسنج. در دو تست آخر یک حرف چندین بار تکرار شده است.'}
];
function challengeList(){
  return `<section class="card practice-menu"><div class="section-title"><h2>چالش‌های کدنویسی</h2><small>${fa(state.challenges.length)} از ${fa(challenges.length)} حل شده</small></div>
  ${challenges.map(c=>`<a href="#challenge/${c.id}">${ico(state.challenges.includes(c.id)?'CircleCheck':'CodeXml',20)}<b>${c.title}</b><small>${fa(c.tests.length)} تست</small>${ico('ChevronLeft',17)}</a>`).join('')}</section>`
}
function codingChallenge(c){
  app.innerHTML=`<div class="crumb"><div><a href="#lab">${ico('ArrowRight',18)}محیط کدنویسی</a>${ico('ChevronLeft',15)} چالش ${fa(c.id)}</div><a href="#lesson/${c.ref}">مرور درس ${fa(c.ref)}</a></div>
    <div class="workspace challenge"><article class="card reading">
    <h1>${c.title}</h1><p>${fmt(c.task)}</p>
    <p>بدنهٔ تابع را کامل کن. مقدار را با <code dir="ltr">return</code> برگردان. برنامه خودش تابع را برای هر ردیف صدا می‌زند و نتیجه را چاپ می‌کند.</p>
    <table><thead><tr><th>فراخوانی</th><th>انتظار</th><th>نتیجه</th></tr></thead><tbody>
    ${c.tests.map(([call,expected])=>`<tr><td dir="ltr">${esc(call)}</td><td dir="ltr">${esc(expected)}</td><td class="test-state">–</td></tr>`).join('')}</tbody></table>
    </article>
    <div class="example-panel">${editor(c.start,'challenge'+c.id,'C#',true,undefined,c.tests.map(t=>t[1]).join('\n'))}
    <div id="feedback" aria-live="polite">${state.challenges.includes(c.id)?feedback(true,'قبلاً این چالش را حل کرده‌ای.'):''}</div>
    <details class="hint"><summary>${ico('Lightbulb',17)} راهنمایی</summary><p>${fmt(c.hint)}</p></details>
    <details class="hint"><summary>${ico('CodeXml',17)} مشاهدهٔ راه‌حل</summary><pre class="snippet" dir="ltr">${highlight(c.solution)}</pre></details>
    <div class="actions" id="continue">${challengeNext(c)}</div></div></div>`;
  codeContext.challenge=c;
  codeContext.append='\n'+c.tests.map(([expr])=>'Console.WriteLine('+expr+');').join('\n');
  $('.stdin').hidden=true;
  syncCode()
}
function challengeNext(c){
  return c.id===challenges.length?btn('#lab','بازگشت به محیط کدنویسی'):btn('#challenge/'+(c.id+1),'چالش بعدی')
}
function gradeChallenge(c,text){
  const outputs=text.split('\n');let correct=0;
  document.querySelectorAll('.test-state').forEach((el,i)=>{
    const ok=outputs[i]===c.tests[i][1];
    if(ok)correct++;
    el.textContent=ok?'درست':(outputs[i]?.slice(0,20)||'بدون خروجی');
    el.style.color=ok?'var(--green)':'var(--red)';
  });
  const all=correct===c.tests.length&&outputs.length===c.tests.length;
  if(all)track('challenges',c.id);
  $('#feedback').innerHTML=feedback(all,all?'همهٔ تست‌ها درست بودند. چالش حل شد!':fa(correct)+' از '+fa(c.tests.length)+' تست درست بود. مقدارهای ستون نتیجه را بررسی کن و فقط مقدار تابع را برگردان.');
}

function freeLab(){
  app.innerHTML=pageIntro('CodeXml','محیط کدنویسی','کد کنسولی سی‌شارپ را ویرایش و در همین مرورگر اجرا کن.')+
  `<div class="workspace"><section class="card reading"><h2>تمرین آزاد</h2>
  <p>یک نمونه انتخاب کن یا کد خودت را بنویس. انتخاب نمونه، متن و ورودی فعلی را جایگزین می‌کند.</p>
  <a class="source practice-cta" href="#challenge/1">${ico('Target',19)} حل پنج چالش کدنویسی ${ico('ArrowLeft',16)}</a>
  <label for="example">نمونه‌های درس‌ها</label><select id="example"><option value="">انتخاب نمونه...</option>${lessons.filter(l=>l.language==='C#').map(l=>`<option value="${l.id}">${fa(l.id)}. ${l.title}</option>`).join('')}</select>
  <p>برای خواندن داده با <code dir="ltr">Console.ReadLine()</code> بخش «ورودی برنامه» را باز کن و هر مقدار را در یک خط بنویس.</p>
  <div class="tip">${ico('Info')}<span>اجرای محلی با دات‌نت در مرورگر انجام می‌شود. در این محیط به شبکه، فایل‌های رایانه و سرور وب دسترسی نداری. اجرای اول کمی زمان می‌برد.</span></div>
  <button class="btn ghost" data-do="download">${ico('Download',18)} دریافت <bdi>Program.cs</bdi></button></section>
  <div>${editor(lessons[0].code,'lab')}</div></div>${challengeList()}`;
  syncCode()
}
const btn=(href,title,icon='ArrowLeft')=>`<a class="btn" href="${href}">${title}${ico(icon,18)}</a>`;
function lessonPage(l){
  const {id,group:g,task:t}=l, has=completed(id);
  const links=['درس‌نامه','تمرین','آزمون'];
  let body;
  if(step===0){
    body=`<div class="workspace"><article class="card reading">
       <div class="eyebrow">${ico('BookOpen',18)} درس ${fa(id)} از ${fa(lessons.length)}</div><h1>${esc(l.title)}</h1>
       ${l.text.split(/(?<!\|)\|(?!\|)/).map(p=>`<p>${fmt(p)}</p>`).join('')}
       <div class="tip">${ico('Lightbulb',21)}<span>${fmt(l.tip)}</span></div>
       <div class="actions">${btn('#lesson/'+id+'/1','حل تمرین')}${ext(g.url,g.ref)}</div>
       </article><div class="example-panel">
       ${editor(l.code,'ex'+id,l.language,l.language==='C#',l.input)}
       <p class="savetip">${ico('Info',16)}${l.language==='C#'?'این کد را می‌توانی همین‌جا تغییر بدهی و اجرا کنی.':'این نمونه را در پروژه یا ترمینال رایانه امتحان کن.'}</p>
       ${id>=37?`<a class="source" href="project/Library.Api/Program.cs" target="_blank">${ico('FolderOpen',18)} مشاهدهٔ کد پروژهٔ همراه</a>`:(id===29||id===30)?`<a class="source" href="data-example/Program.cs" target="_blank">${ico('FolderOpen',18)} کد نمونهٔ کار با داده</a>`:''}</div></div>`
  }else if(step===1){
    const solved=state.practiced.includes(id);
    body=`<div class="${t.output!=null?'workspace':'narrow'}"><article class="card reading">
      <div class="eyebrow">${ico('SquareTerminal',19)} تمرین درس ${fa(id)}</div><h1>${esc(l.title)}</h1>
      <p>${fmt(t.prompt)}</p>
      ${t.output!=null?`<h3>خروجی مورد انتظار</h3><pre class="snippet" dir="ltr">${esc(t.output)}</pre>`:
      `<pre class="snippet" dir="ltr">${highlight(t.line)}</pre>${choices(t.choices,id,'gap')}`}
      <details class="hint"><summary>${ico('Lightbulb',17)} راهنمایی</summary><p>${fmt(t.hint)}</p></details>
      ${t.output!=null?`<details class="hint"><summary>${ico('CodeXml',17)} مشاهدهٔ راه‌حل</summary><pre class="snippet" dir="ltr">${highlight(t.solution)}</pre></details>`:''}
      <div id="feedback" aria-live="polite">${solved?feedback(true,'این تمرین را با موفقیت حل کرده‌ای.'):''}</div>
      <div class="actions" id="continue">${solved?nextAction():''}</div></article>
      ${t.output!=null?`<div class="example-panel">${editor(l.code,'work'+id,'C#',true,l.input,t.output)}</div>`:''}</div>`
  }else{
    body=`<div class="narrow"><article class="card reading">
     <div class="eyebrow">${ico('CircleQuestionMark',20)} آزمون درس ${fa(id)}</div>
     <h1>${fmt(l.quiz.question)}</h1>${choices(l.quiz.choices,id+2,'quiz')}
     <div id="feedback" aria-live="polite">${state.passed.includes(id)?feedback(true,fmt(l.quiz.why)):''}</div>
     <div class="actions" id="continue">${state.passed.includes(id)?nextAction():''}</div></article></div>`
  }
  app.innerHTML=`<div class="crumb"><div><a href="#path">${ico('ArrowRight',18)}مسیر یادگیری</a>${ico('ChevronLeft',15)}<span>فصل ${sectionNames[g.id-1]}</span>${ico('ChevronLeft',15)}<b>${l.title}</b></div>
    <div>${iconButton('note','NotebookPen','یادداشت من','',state.notes[id]?.trim()?'has-note':'')}${markBtn(id)}</div></div>
    <div class="steps">${links.map((title,i)=>`<a href="#lesson/${id}/${i}" class="${step===i?'on':''}" ${step===i?'aria-current="step"':''}><span>${(i===1&&state.practiced.includes(id))||(i===2&&state.passed.includes(id))?ico('Check',15):fa(i+1)}</span>${title}</a>`).join('')}</div>
    ${body}
    <div class="lessonfoot"><a href="${id>1?'#lesson/'+(id-1):'#path'}">${ico('ChevronRight',18)} ${id>1?'درس قبلی':'سرفصل‌ها'}</a>
    ${has?'<b>✓ درس تکمیل شد</b>':''}<a href="${id<lessons.length?'#lesson/'+(id+1):'#path'}">${id<lessons.length?'درس بعدی':'سرفصل‌ها'} ${ico('ChevronLeft',18)}</a></div>`
  if($('#gutter'))syncCode();
}
function choices(items,seed,type){
  let order=[[1,0,2],[0,2,1],[2,1,0],[1,2,0],[0,1,2],[2,0,1]][(seed*5+Math.floor(seed/4))%6];
  return `<div class="options">${order.map(i=>`<button data-do="${type}" data-choice="${i}"><span></span><bdi>${fmt(items[i])}</bdi></button>`).join('')}</div>`
}
function feedback(good,msg){return `<div class="feedback ${good?'success':'error'}">${ico(good?'CircleCheck':'CircleAlert',20)}<div>${msg}</div></div>`}
function nextAction(){
  let id=lesson.id;
  if(!state.practiced.includes(id))return btn('#lesson/'+id+'/1','تکمیل تمرین');
  if(!state.passed.includes(id))return btn('#lesson/'+id+'/2','رفتن به آزمون');
  if(finished()===lessons.length)return btn('#path','پایان دوره','Trophy');
  const target=id<lessons.length?id+1:nextId();
  return btn('#lesson/'+target, 'درس بعدی')+`<a href="#path">مسیر یادگیری</a>`
}
function answer(good,msg){
  const id=lesson.id,was=completed(id);
  if(good){
    track(step===1?'practiced':'passed',id);
    const completedNow=completed(id);
    if(!was&&completedNow){
      msg+='<br><b>درس تکمیل شد. ۱۰ امتیاز گرفتی!</b>';
      expanded.add(findLesson(nextId()).group.id);
    }
    if(completedNow&&!$('.lessonfoot b'))$('.lessonfoot a').insertAdjacentHTML('afterend','<b>✓ درس تکمیل شد</b>');
    const indicator=$('.steps .on span');if(indicator)indicator.innerHTML=ico('Check',15);
    $('#continue').innerHTML=nextAction();
  }
  $('#feedback').innerHTML=feedback(good,msg);
}
function pick(el,kind){
  const correct=el.dataset.choice==='0';
  if(correct){el.parentElement.querySelectorAll('button').forEach(b=>b.disabled=true)}
  el.classList.add(correct?'right':'wrong');
  if(!correct)el.disabled=true;
  if(kind==='daily-answer'){
    if(correct){track('daily',activeDaily.date);home()}
    $('#daily-feedback').innerHTML=feedback(correct,correct?fmt(activeDaily.item[2]):'هنوز درست نیست. یک بار دیگر متغیرها را قدم‌به‌قدم دنبال کن.');
  }else if(kind==='gap'){
    answer(correct,correct?`درست است. <code dir="ltr">${esc(lesson.task.choices[0])}</code> این دستور را کامل می‌کند.`:fmt(lesson.task.hint)+' دوباره امتحان کن.');
    if(correct)$('.snippet').textContent=lesson.task.line.replace('___',lesson.task.choices[0]);
  }else{
    answer(correct,correct?'<b>درست است.</b> '+fmt(lesson.quiz.why):'این گزینه درست نیست. '+fmt(lesson.quiz.why)+' دوباره انتخاب کن.')
  }
}
function dialog(title,content){
  modal.innerHTML=`<div class="modal-head"><h2 id="modal-heading">${title}</h2>${iconButton('close','X','بستن')}</div>${content}`;
  modal.showModal();
}
function daily(){
  const date=today(),seed=Math.floor(Date.UTC(...date.split('-').map((v,i)=>+v-(i===1?1:0)))/86400000);
  const item=dailyList[seed%dailyList.length];
  activeDaily={date,item};
  dialog('چالش روزانه',`<p>خروجی این کد چیست؟</p><pre dir="ltr" class="snippet">${highlight(item[0])}</pre>${choices(item[1],seed,'daily-answer')}<div id="daily-feedback" aria-live="polite"></div>`);
  if(state.daily.includes(date)){
    modal.querySelectorAll('.options button').forEach(b=>{b.disabled=true;if(b.dataset.choice==='0')b.className='right'});
    $('#daily-feedback').innerHTML=feedback(true,fmt(item[2]))
  }
}
function showSearch(){
  dialog('جستجو در درس‌ها',`<div class="filter card">${ico('Search')}<input type="search" dir="auto" placeholder="عنوان، موضوع یا دستور سی‌شارپ" aria-label="جستجو در درس‌ها" id="query" autocomplete="off"></div><div id="hits"></div>`)
  search('');$('#query').focus()
}
function search(term){
  let needle=norm(term);
  const rank=l=>[l.title,l.group.title,words.filter(w=>w[3]===l.id).map(w=>w[0]).join(' '),l.text,l.code].findIndex(x=>norm(x).includes(needle));
  const result=lessons.filter(l=>rank(l)>-1).sort((a,b)=>rank(a)-rank(b));
  $('#hits').innerHTML=result.map(l=>`<a href="#lesson/${l.id}"><span class="tile ${l.group.color}">${ico(l.group.icon,19)}</span><div>${l.title}<small>فصل ${sectionNames[l.group.id-1]} · درس ${fa(l.id)}</small></div>${ico('ChevronLeft',17)}</a>`).join('')||'<p>درسی پیدا نشد. واژهٔ دیگری را امتحان کن.</p>'
}
function note(){
  dialog('یادداشت من',`<p>${lesson.title}</p><textarea id="note" dir="auto" placeholder="نکته‌ای که می‌خواهی به خاطر بسپاری..." aria-label="یادداشت">${esc(state.notes[lesson.id]||'')}</textarea><div class="actions"><button class="btn" data-do="save-note">ذخیرهٔ یادداشت</button></div>`);
  $('#note').focus()
}

let engineLoad,worker,running=false,limitTimer,runs=0,serial=0;
function loadEngine(){
  if(!engineLoad)engineLoad=new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='assets/engine.js';script.onload=resolve;script.onerror=reject;document.head.appendChild(script)
  });
  return engineLoad
}
function stopWorker(){serial++;clearTimeout(limitTimer);worker?.terminate();worker=null;running=false;runs=0}
function endRun(){
  clearTimeout(limitTimer);running=false;
  $('[data-do="run"]').innerHTML=ico('Play',16)+(codeContext.expected!=null?'اجرا و بررسی':'اجرای کد');
}
function output(text,kind=''){
  const res=$('#result');res.textContent=text;res.className=kind;res.dir=kind==='muted'?'rtl':'ltr';
}
const diagnostics={CS1002:'در پایان دستور علامت ; را بررسی کن.',CS0103:'نام متغیر یا متد و حروف بزرگ و کوچک آن را بررسی کن.',CS0029:'نوع مقدار با نوع متغیر هماهنگ نیست.',CS1513:'یک آکولاد بسته لازم است.',CS1026:'پرانتز بسته را بررسی کن.',CS1010:'علامت نقل‌قول پایان متن را بررسی کن.',CS0019:'این عملگر با نوع داده‌های دو طرف آن سازگار نیست.',CS1061:'این عضو برای این نوع پیدا نشد.'};
function cancelRun(msg='اجرا متوقف شد.'){
  if(!running)return;
  stopWorker();endRun();output(msg,'muted');
}
async function run(){
  if(running)return cancelRun();
  const src=$('#code').value+(codeContext.append||''), input=$('#stdin').value;
  if(codeContext.challenge)document.querySelectorAll('.test-state').forEach(el=>{el.textContent='–';el.style.color=''})
  if(runs>=25)stopWorker();
  const token=++serial;
  running=true;
  $('[data-do="run"]').innerHTML=ico('Square',15)+'توقف اجرا';
  output(worker?'در حال اجرا…':'در حال آماده‌سازی کامپایلر سی‌شارپ…','muted');
  limitTimer=setTimeout(()=>cancelRun('زمان اجرا تمام شد. شرط حلقه‌ها و زمان انتظار را بررسی کن.'),worker?9000:25000);
  try{
    await loadEngine();if(token!==serial)return;
    if(!worker)worker=window.makeWorker();
    runs++;
    worker.onerror=()=>cancelRun('اجرای کد ممکن نشد. راهنما را با نسخهٔ جدید کروم یا اج باز کن.');
    worker.onmessage=({data})=>{
      if(token!==serial)return;
      endRun();
      if(typeof data!=='string'||data.startsWith('fatal')){
        stopWorker();output('خطا در اجرای برنامه. کد را بررسی و دوباره تلاش کن.','muted');return
      }
      const good=data.startsWith('ok\n'), text=data.slice(data.indexOf('\n')+1).replaceAll('\r','').replace(/\n$/,'');
      if(!good){
        const help=diagnostics[text.match(/CS\d+/)?.[0]];
        output((help?help+'\n':'')+text,'bad-output');
        if(codeContext.challenge)$('#feedback').innerHTML=feedback(false,'خطای کد را بررسی کن.');
        else if(codeContext.expected!=null)answer(false,'اول خطای برنامه را در بخش خروجی بررسی کن.');
      }else{
        output(text||'کد بدون خروجی اجرا شد.',text?'':'muted');
        if(codeContext.challenge)gradeChallenge(codeContext.challenge,text);
        else if(codeContext.expected!=null){
          const ok=text===codeContext.expected;
          answer(ok,ok?'آفرین! خروجی با نتیجهٔ مورد انتظار یکسان است.':'هنوز خروجی متفاوت است. مقدارها، فاصله‌ها و ترتیب خط‌ها را بررسی کن.');
          if(window.innerWidth<=820)$('#feedback').scrollIntoView({block:'center'});
        }
      }
    };
    worker.postMessage({src,input})
  }catch{cancelRun('کامپایلر بارگذاری نشد. وجود فایل assets/engine.js را بررسی کن.');engineLoad=null}
}
function setCode(code,input=''){
  cancelRun();$('#code').value=code;$('#stdin').value=input;
  if(input)$('#stdin').parentElement.open=true;
  state.draft[codeContext.key]=code;state.draft[codeContext.key+'-input']=input;save();syncCode();output('کد آمادهٔ اجراست.','muted');
}
function resetEditor(){
  const {code,input}=codeContext;
  if($('#code').value===code&&$('#stdin').value===(input||''))return;
  dialog('بازگردانی نمونه','<p>تغییرهای این ویرایشگر پاک می‌شود و کد اولیه برمی‌گردد.</p><div class="actions"><button data-do="confirm-reset" class="btn">بازگردانی</button><button data-do="close" class="subtle">انصراف</button></div>')
}
async function copyCode(){
  const text=$('#code')?.value??codeContext.code;
  try{await navigator.clipboard.writeText(text);toast('کد کپی شد.')}
  catch{const box=document.createElement('textarea');document.body.appendChild(box);box.value=text;box.select();const ok=document.execCommand('copy');box.remove();toast(ok?'کد کپی شد.':'کد را انتخاب کن و کلیدهای Ctrl+C را بزن.')}
}
function download(){
  const href=URL.createObjectURL(new Blob([$('#code').value],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');link.download='Program.cs';link.href=href;link.click();setTimeout(()=>URL.revokeObjectURL(href),3000)
}
document.addEventListener('click',e=>{
  if(e.target.closest('#hits a'))modal.close();
  if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}
  const el=e.target.closest('button[data-do]');if(!el)return;
  const action=el.dataset.do, id=Number(el.dataset.id);
  switch(action){
    case 'theme': state.theme=state.theme==='dark'?'light':'dark';setTheme();save();header();break;
    case 'all':expanded=expanded.size===chapters.length?new Set():new Set(chapters.map(g=>g.id));home();break;
    case 'expand':{
      const open=!expanded.has(id);if(open)expanded.add(id);else expanded.delete(id);
      const box=el.closest('.chapter');box.classList.toggle('open',open);el.setAttribute('aria-expanded',open);
      box.querySelector('.rowlist').hidden=!open;
      const all=expanded.size===chapters.length;
      $('[data-do="all"]').innerHTML=ico(all?'ChevronsDownUp':'ChevronsUpDown',18)+(all?'بستن همه':'باز کردن همه');
      break;
    }
    case 'star':{
      const was=state.stars.includes(id);
      state.stars=was?state.stars.filter(v=>v!==id):[...state.stars,id];save();
      if(route==='saved')savedPage();else el.outerHTML=markBtn(id);
      toast(was?'نشان درس برداشته شد.':'درس به نشان‌شده‌ها اضافه شد.');break;
    }
    case 'search':showSearch();break;
    case 'daily':daily();break;
    case 'note': note();break;
    case 'save-note':state.notes[lesson.id]=$('#note').value.trim();save();modal.close();$('[data-do="note"]').classList.toggle('has-note',!!state.notes[lesson.id]);toast('یادداشت به‌روز شد.');break;
    case 'quiz':case 'gap':case 'daily-answer':pick(el,action);break;
    case 'close':modal.close();break;
    case 'copy':copyCode();break;
    case 'run':run();break;
    case 'download':download();break;
    case 'reset':resetEditor();break;
    case 'confirm-reset':setCode(codeContext.code,codeContext.input);modal.close();break;
  }
});
document.addEventListener('input',e=>{
  const {id,value}=e.target;
  if(id==='query')search(value);
  if(id==='word-filter')filterWords(value);
  if(id==='code'||id==='stdin'){
    if(running)cancelRun();
    state.draft[codeContext.key+(id==='code'?'':'-input')]=value;save();
    if(id==='code')syncCode();
  }
});
document.addEventListener('scroll',e=>{if(e.target.id==='code')syncScroll()},true);
document.addEventListener('change',e=>{
  if(e.target.id==='example'&&e.target.value){
    const l=findLesson(e.target.value);setCode(l.code,l.input);e.target.value='';
  }
});
document.addEventListener('keydown',e=>{
  if(modal.open){
    if(e.key==='Enter'&&e.target.id==='query')$('#hits a')?.click();
    return;
  }
  if(e.key==='/'&&!e.target.matches('input,textarea,select')){e.preventDefault();showSearch()}
  if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&$('#code')){e.preventDefault();run()}
  if(e.target.id==='code'&&e.key==='Tab'&&!e.shiftKey){
    e.preventDefault();const a=e.target;a.setRangeText('    ',a.selectionStart,a.selectionEnd,'end');a.dispatchEvent(new Event('input',{bubbles:true}))
  }
});
function render(){
  if(modal.open)modal.close();
  if(running)stopWorker();
  if(route==='path')homeScroll=window.scrollY;
  const [name,id,n]=location.hash.slice(1).split('/');
  route=name==='challenge'&&challenges[+id-1]?'challenge':name==='lesson'&&findLesson(id)?'lesson':tabs.some(t=>t[0]===name)?name:'path';
  header();let title=tabs.find(t=>t[0]===route)?.[2];
  if(route==='lesson'){
    lesson=findLesson(id);step=[0,1,2].includes(+n)?+n:0;
    state.started=true;state.resume=lesson.id;state.step=step;save();
    expanded.add(lesson.group.id);
    lessonPage(lesson);title=lesson.title
  }else if(route==='path')home();
  else if(route==='saved')savedPage();
  else if(route==='lab')freeLab();
  else if(route==='challenge'){title=challenges[+id-1].title;codingChallenge(challenges[+id-1])}
  else if(route==='words')wordPage();
  document.title=title+' | شارپ‌یار';
  window.scrollTo(0,route==='path'?homeScroll:0);
}
setTheme();history.scrollRestoration='manual';
window.addEventListener('hashchange',render);render();
