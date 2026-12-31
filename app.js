'use strict';
const $=s=>document.querySelector(s), app=$('#app'), modal=$('#modal');
const num=n=>Number(n).toLocaleString(T('fa-IR','en-US'));
function ico(name,size=20,cls=''){
  if(english)name=({ArrowLeft:'ArrowRight',ArrowRight:'ArrowLeft',ChevronLeft:'ChevronRight',ChevronRight:'ChevronLeft'})[name]||name;
  return `<svg class="icon ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>esc(s).replace(/~([^~]*)~/g,'<code dir="ltr">$1</code>');
const minutes=items=>items.reduce((sum,id)=>sum+findLesson(id).min,0);
const duration=n=>n<60?num(n)+T(" دقیقه"," min"):num(Math.floor(n/60))+T(" ساعت"," hr")+(n%60?T(" و "," ")+num(n%60)+T(" دقیقه"," min"):'');
const norm=s=>s.toLowerCase().replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/[\u064B-\u065F\s\u200C-]/g,'');
const findLesson=id=>byId.get(Number(id));
const today=(offset=0)=>{let d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),d.getMonth()+1,d.getDate()].join('-')};
const storeKey='sharpyar-1';
let state={theme:'light',challenges:[],stars:[],practiced:[],passed:[],days:[],daily:[],draft:{},notes:{},setup:{},intent:{},readPart:{},readMode:false,resume:1,step:0};
let persistent=true;
try{Object.assign(state,JSON.parse(localStorage.getItem(storeKey)||'{}'))}catch{persistent=false}
function save(){
  try{localStorage.setItem(storeKey,JSON.stringify(state))}
  catch{if(persistent)toast(T("ذخیره در مرورگر در دسترس نیست.","Browser storage is unavailable."));persistent=false}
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
const tabs=[['path','Map',T("مسیر یادگیری","Learning path")],['grammar','BookOpen',T('دستور زبان','Grammar')],['lab','CodeXml',T("محیط کدنویسی","Code lab")],['saved','Bookmark',T("نشان‌شده‌ها","Saved")],['words','LibraryBig',T("واژه‌نامه","Glossary")]];
function header(){
  let current=route==='journey'?'grammar':route==='lesson'?'path':route==='challenge'?'lab':route;
  $('#header').innerHTML=`<div class="wrap top">
    <a class="brand" href="#path"><img src="assets/mark.svg" alt="" width="42" height="42"><span>${T("شارپ","Sharp")}<span>${T("‌یار","Yar")}</span></span></a>
    <nav aria-label="${T("منوی اصلی","Main navigation")}">${tabs.map(([r,i,t])=>`<a href="#${r}" ${r===current?'aria-current="page"':''}>${ico(i,19)}${t}</a>`).join('')}</nav>
    <div class="tools"><button class="switch-lang" data-do="language" lang="${T('en','fa')}" aria-label="${T('Switch to English','تغییر زبان به فارسی')}">${ico("Globe",17)}${T('English','فارسی')}</button><button class="searchbtn" data-do="search" aria-label="${T("جستجو در درس‌ها","Search lessons")}">${ico('Search',19)}<span>${T("جستجو در درس‌ها","Search lessons")}</span><kbd>/</kbd></button>
    ${iconButton('theme',state.theme==='dark'?'Sun':'Moon',state.theme==='dark'?T("حالت روشن","Light mode"):T("حالت تاریک","Dark mode"))}</div>
  </div>`
}
const sectionNames=chapters.map(g=>num(g.id));
function markBtn(id){
  const has=state.stars.includes(id);
  return iconButton('star','Bookmark',has?T("حذف نشان","Remove bookmark"):T("نشان کردن درس","Bookmark lesson"),`data-id="${id}" aria-pressed="${has}"`,has?'marked':'mark')
}
function lessonRow(id,compact=false){
  const l=findLesson(id), done=completed(id),active=id===nextId()&&!done;
  const icon=done?ico('Check',14):active?ico('Play',12):'';
  return `<div class="lesson-row ${active?'current':''} ${done?'complete':''}">
     <a href="#lesson/${id}" class="row-main"><span class="node">${icon}</span><span class="rowtitle">${esc(l.title)}${compact?`<small>${T("فصل","Chapter")} ${sectionNames[l.group.id-1]} · ${esc(l.group.title)}</small>`:''}</span>
     ${state.notes[id]?.trim()?ico('NotebookPen',16):''}
     <span class="rowtime">${ico('Clock',15)} ${num(l.min)} ${T("دقیقه","min")}</span></a>${markBtn(id)}
    </div>`
}
function chapterCard(g){
  const open=expanded.has(g.id);
  return `<section class="chapter card ${open?'open':''}" id="chapter-${g.id}">
   <button class="chapter-head" data-do="expand" data-id="${g.id}" aria-expanded="${open}">
     <span class="tile ${g.color}">${ico(g.icon,26)}</span>
     <span class="chaptername"><small>${T("فصل","Chapter")} ${sectionNames[g.id-1]}</small><b>${g.title}</b></span>
     <span class="chaptermeta">${g.items.every(completed)?ico('CircleCheck',18):''}${num(g.items.length)} ${T("درس","lessons")} <i></i> ${duration(minutes(g.items))}</span>
     ${ico('ChevronDown',21,'chev')}
   </button>
   <div class="rowlist" ${open?'':'hidden'}>${g.items.map(id=>lessonRow(id)).join('')}</div>
   ${chapterProject(g)}
  </section>`
}
function progress(){
  let n=finished(),pct=Math.round(n*100/lessons.length);
  return `<section class="card progress">
    <div class="progress-top"><div><h2>${ico('ChartNoAxesColumnIncreasing',24)}${T("پیشرفت من","My progress")}</h2>
      <p><b>${num(n)}</b> ${T("از","of")} ${num(lessons.length)} ${T("درس تکمیل شده","lessons complete")}</p></div>
      <div class="ring" style="--pct:${pct}%"><b>${num(pct)}${T("٪","%")}</b></div></div>
    <div class="stats"><div><span class="stat-icon orange">${ico('Flame',22)}</span><div><b>${num(streak())} ${T("روز",streak()===1?"day":"days")}</b><small>${T("یادگیری پیاپی","Study streak")}</small></div></div>
    <div><span class="stat-icon gold">${ico('Trophy',21)}</span><div><b>${num(n*10+state.daily.length*5)} ${T("امتیاز","points")}</b><small>${T("امتیازهای من","Total earned")}</small></div></div></div>
  </section>`
}
const dailyList=[
 ['int x = 4;\nx += 3;\nConsole.WriteLine(x * 2);',['14','10','8'],T("ابتدا مقدار متغیر به ۷ می‌رسد و سپس در ۲ ضرب می‌شود.","First add 3 to get 7. Then multiply by 2.")],
 ['string s = "CSharp";\nConsole.WriteLine(s.Length);',['6','5','7'],T("طول این رشته برابر با تعداد شش حرف آن است.","There are six letters in this string.")],
 ['int[] a = { 5, 3, 7 };\nConsole.WriteLine(a[1]);',['3','5','7'],T("شمارش از صفر شروع می‌شود و شمارهٔ یک به دومین عدد می‌رسد.","Counting starts at zero, so index 1 gives the second item.")],
 ['Console.WriteLine(17 % 5);',['2','3','12'],T("با تقسیم ۱۷ بر ۵، سه گروه کامل و دو واحد باقی می‌ماند.","Five fits into seventeen three times with two left over.")],
 ['int n = 1;\nfor (int i = 0; i < 3; i++) n *= 2;\nConsole.WriteLine(n);',['8','6','4'],T("عدد یک در سه دور متوالی دو برابر می‌شود.","Start at one and double it three times.")],
 ['string? title = null;\nConsole.WriteLine(title ?? "Book");',['Book','null','title'],T("هنگام تهی بودن عنوان، متن جایگزین چاپ می‌شود.","The title is null, so the fallback text is printed.")],
 ['int[] a = { 1, 2, 3, 4 };\nConsole.WriteLine(a.Count(x => x > 2));',['2','3','4'],T("فقط عدد ۳ و عدد ۴ از دو بزرگ‌تر هستند.","Only 3 and 4 are greater than 2.")],
 ['Console.WriteLine(9 / 2 + 1);',['5','5.5','6'],T("در تقسیم صحیح ۹ بر ۲، بخش کسری حذف می‌شود و سپس یک واحد اضافه می‌شود.","Integer division drops the fraction before you add one.")],
 ['int x = 3;\nConsole.WriteLine(x == 3 && x > 5);',['False','True','3'],T("در عملگر «و» هر دو شرط باید درست باشند. شرط دوم نادرست است.","Both conditions must be true. The second one is false.")],
 ['string s = "A";\nConsole.WriteLine(s + 2 + 3);',['A23','A5','5A'],T("عملیات از سمت چپ شروع می‌شود. وقتی طرف اول رشته باشد، عدد به متن می‌چسبد.","Operations run from left to right here. Adding to a string joins text.")]
];
function dailyCard(){
  const done=state.daily.includes(today());
  return `<section class="card daily">
   <div class="bolt"><svg width="86" height="84" viewBox="0 0 86 84" aria-hidden="true"><defs><linearGradient id="bolt" x1="0" x2=".7" y1="0" y2="1"><stop stop-color="#ffe772"/><stop offset="1" stop-color="#ffac0b"/></linearGradient></defs>
    <g transform="rotate(10 42 40)"><path d="M47 8L18 43Q16 49 23 51L36 51 31 71Q33 78 39 76L69 39Q71 34 65 32L51 31 55 12Q54 7 47 8" fill="#ec8411"/><path d="M46 7L17 43Q15 47 19 47H36L30 70Q30 74 34 72L65 36Q68 31 63 31H46L52 9Q52 4 46 7" fill="url(#bolt)" stroke="#ffbf13"/><path d="M22 41L46 12" stroke="#fff9ac" stroke-width="3" stroke-linecap="round"/></g><path fill="#fabc31" d="M15 7l2 6 6 2-6 2-2 6-2-6-6-2 6-2zm54 45 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm-4-38 1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/></svg></div>
    <h2>${T("چالش روزانه","Daily challenge")}</h2><p>${done?T("امتیاز امروزت را گرفتی!","You earned today's points!"):T("با حل یک سؤال، ۵ امتیاز بگیر.","Solve one question for 5 points.")}</p>
    <button data-do="daily" class="daily-link">${done?T("مرور پاسخ امروز","Review answer"):T("شروع چالش","Start challenge")} ${ico('ArrowLeft',18)}</button></section>`
}
const ext=(url,t)=>`<a href="${url}" target="_blank" rel="noopener noreferrer"><span>${t}</span>${ico('ExternalLink',16)}</a>`;
function home(){
  const all=expanded.size===chapters.length, count=finished();
  const start=count===lessons.length?T("مرور دوره","Review course"):state.started?T("ادامه‌ی یادگیری","Continue learning"):T("شروع یادگیری","Start learning");
  const next=nextId(),startStep=next===state.resume&&!completed(next)?state.step:0;
  app.innerHTML=`<section class="hero"><div class="art"></div><div class="hero-copy">
    <h1>${T("مسیر یادگیری سی‌شارپ","Learn C# step by step")}</h1>
    <p>${T("از اولین خط کد تا ساخت وب‌سرویس با","From your first line of code to an API with")} <bdi dir="ltr">ASP.NET Core</bdi></p>
    <div class="hero-meta"><span>${ico('Layers',19)}${num(chapters.length)} ${T("فصل","chapters")}</span><i></i><span>${ico('BookOpen',19)}${num(lessons.length)} ${T("درس","lessons")}</span><i></i><span>${ico('Clock',18)}${duration(minutes(lessons.map(l=>l.id)))}</span></div>
    <a class="btn start" href="#lesson/${next}/${startStep}">${start} ${ico('ArrowLeft',21)}</a></div>
  </section>
  <div class="guide-banner">
    <div><b>${T('هدف دوره · از فکر تا کد','Your goal · From an idea to your own code')}</b>
    <p>${T('اول بگو چه می‌خواهی، ورودی و خروجی را مشخص کن و یک خط بنویس. هر جا لازم شد شکل دستور را ببین.','Say what you want, choose inputs and outputs, then write one line. Look up the syntax as you go.')}</p></div>
    <a class="source" href="#grammar">${ico("BookOpen",19)}${T('دستور زبان سی‌شارپ','C# grammar')} ${ico('ArrowLeft',17)}</a>
  </div>
  <div class="dashboard"><div><div class="section-title"><h2>${T("سرفصل‌های دوره","Course outline")}</h2>
    <button class="subtle" data-do="all">${ico(all?'ChevronsDownUp':'ChevronsUpDown',18)}${all?T("بستن همه","Collapse all"):T("باز کردن همه","Expand all")}</button>
    </div><div id="outline">${chapters.map(chapterCard).join('')}</div></div>
    <aside>${state.step===3?`<div class="card resume-draft">${writeButton(findLesson(state.resume))}<p>${esc(state.intent[state.resume]||findLesson(state.resume).title)}</p></div>`:''}${progress()}${dailyCard()}<section class="card links">
    <h2>${ico('LibraryBig',22)}${T("منابع یادگیری","Resources")}</h2>
    ${ext('https://github.com/moientajik/aspnetcore-developer-roadmap',T("نقشهٔ راه <bdi dir=\"ltr\">ASP.NET Core</bdi>","Roadmap for <bdi dir=\"ltr\">ASP.NET Core</bdi>"))}
    ${ext(ms+'dotnet/csharp/',T("مستندات سی‌شارپ","C# documentation"))}
    ${ext('https://dotnet.microsoft.com/en-us/download/dotnet/10.0',T("دریافت <bdi dir=\"ltr\">.NET 10 SDK</bdi>","Download <bdi dir=\"ltr\">.NET 10 SDK</bdi>"))}
    <a href="project/Library.Api/Program.cs" target="_blank">${T("کد پروژهٔ پایانی","Final project source")}${ico('FileCode2',17)}</a>
    </section>
    <p class="savetip">${ico('Info',16)} ${persistent?T("پیشرفتت در همین مرورگر ذخیره می‌شود.","Your progress is saved in this browser."):T("ذخیره در این مرورگر در دسترس نیست.","This browser cannot save progress.")}</p></aside></div>`
}
function pageIntro(icon,title,desc){return `<div class="pageintro"><span class="tile purple">${ico(icon,26)}</span><div><h1>${title}</h1><p>${desc}</p></div></div>`}
function savedPage(){
  const drafts=draftList();
  const rows=lessons.filter(l=>state.stars.includes(l.id)||state.notes[l.id]?.trim());
  app.innerHTML=pageIntro('Bookmark',T("نشان‌شده‌ها","Saved"),T("کدهای خودت، درس‌های نشان‌شده و یادداشت‌هایت را اینجا پیدا می‌کنی.","Resume your code or find your bookmarked lessons and notes."))+drafts+(rows.length?
    `<div class="card saved">${rows.map(l=>lessonRow(l.id,true)+(state.notes[l.id]?.trim()?`<p class="my-note" dir="auto">${esc(state.notes[l.id])}</p>`:'')).join('')}</div>`:
    drafts?'':`<div class="empty card">${ico('Bookmark',38)}<h2>${T("هنوز درسی نشان نکرده‌ای","No bookmarks yet")}</h2><p>${T("برای ذخیرهٔ هر درس، روی علامت نشان در کنار آن بزن.","Use the bookmark icon next to a lesson to save it.")}</p><a class="btn" href="#path">${T("سرفصل‌های دوره","Course outline")} ${ico('ArrowLeft',18)}</a></div>`)
}
function wordPage(){
  app.innerHTML=pageIntro('BookOpen',T("واژه‌نامه","Glossary"),T("مفهوم‌های کلیدی سی‌شارپ را با مثال هر درس مرور کن.","Find a C# term and jump to a lesson with an example."))+`<div class="filter card">${ico('Search')}<input id="word-filter" type="search" aria-label="${T("جستجو در واژه‌ها","Search terms")}" placeholder="${T("جستجوی فارسی یا انگلیسی...","Search in English or Persian…")}" autocomplete="off"></div><div id="words"></div>`
  filterWords('');
}
function filterWords(value){
  const result=words.filter(w=>norm(w.join(' ')+' '+wordSearch.get(w[0])).includes(norm(value)));
  $('#words').innerHTML=result.map(([term,title,desc,id])=>`<a class="card word" href="#lesson/${id}"><h3>${title}<code dir="ltr">${esc(term)}</code></h3><p>${desc}</p><small>${T("درس","Lesson")} ${num(findLesson(id).number)} · ${findLesson(id).title} ${ico('ChevronLeft',15)}</small></a>`).join('')||T("<p>واژه‌ای پیدا نشد.</p>","<p>No matching term.</p>")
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
    <div>${iconButton('copy','Copy',T("کپی کد","Copy code")) }${editable?iconButton('reset','RotateCcw',T("بازگردانی نمونه","Reset example")):''}</div></div>
    <div class="codearea" dir="ltr" style="--lines:${Math.min(18,Math.max(key==='lab'?14:6,draft.split('\n').length+2))}">
      <div id="gutter"></div><pre dir="ltr" id="highlight">${highlight(draft)}</pre>
      ${editable?`<textarea id="code" dir="ltr" aria-label="${T("ویرایش کد سی‌شارپ","C# editor")}" autocomplete="off" autocapitalize="off" spellcheck="false" wrap="off">${esc(draft)}</textarea>`:''}
    </div>
    ${editable?`<details class="stdin" ${input!==undefined?'open':''}><summary>${T("ورودی برنامه","Program input")} <span dir="ltr">Console.ReadLine()</span></summary><textarea id="stdin" rows="2" dir="ltr" aria-label="${T("ورودی کنسول","Console input")}" placeholder="${T("هر ورودی در یک خط","One value per line")}">${esc(state.draft[key+'-input']??input??'')}</textarea></details>
    <div class="runbar"><button class="btn run" data-do="run">${ico('Play',16)} ${expected!=null?T("اجرا و بررسی","Run and check"):T("اجرای کد","Run code")}</button>
    <kbd dir="ltr">Ctrl + Enter</kbd></div>
    <div class="output" aria-live="polite"><b>${T("خروجی","Output")}</b><pre id="result" dir="ltr" class="muted" aria-label="${T("نتیجهٔ اجرا","Program output")}">${T("بعد از اجرا، نتیجه اینجا نمایش داده می‌شود.","Run the code to see the result here.")}</pre></div>`:''}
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
  {id:1,title:T("ساخت برچسب کتاب","Make a book label"),ref:3,
   task:T("تابع باید عنوان و شمارهٔ قفسه را با الگوی ~Title / 3~ در یک رشته برگرداند. فاصله‌های اضافهٔ دو طرف عنوان را حذف کن.","Return the title and shelf number in the form ~Title / 3~. Remove extra spaces around the title."),
   start:'string Label(string title, int shelf)\n{\n    return "";\n}',
   tests:[['Label("Dune", 3)','Dune / 3'],['Label("  Emma ", 7)','Emma / 7'],['Label("Atlas", 12)','Atlas / 12']],
   solution:'string Label(string title, int shelf)\n{\n    return $"{title.Trim()} / {shelf}";\n}',
   hint:T("با ~Trim~ دو طرف عنوان را پاک کن و با یک رشتهٔ درون‌یابی‌شده مقدارها را کنار هم قرار بده.","Call ~Trim~ on the title and use string interpolation to build the label.")},
  {id:2,title:T("جریمهٔ دیرکرد","Late fees"),ref:10,
   task:T("دو روز اول دیرکرد رایگان است. برای هر روز اضافه ۳ واحد جریمه بگیر. جریمه نباید بیشتر از ۱۲ یا کمتر از صفر شود.","The first two late days are free. Charge 3 for each extra day. The fee must stay between 0 and 12."),
   start:'int Fee(int days)\n{\n    return 0;\n}',
   tests:[['Fee(-1)','0'],['Fee(2)','0'],['Fee(3)','3'],['Fee(5)','9'],['Fee(10)','12']],
   solution:'int Fee(int days)\n{\n    if (days <= 2) return 0;\n    int amount = (days - 2) * 3;\n    return Math.Min(amount, 12);\n}',
   hint:T("اول حالت رایگان را بررسی کن. پس از کم کردن دو روز، مبلغ را حساب کن. با ~Math.Min~ مقدار کوچک‌تر از بین مبلغ و سقف را برگردان.","Handle free days first. Subtract two days and multiply. Use ~Math.Min~ to stop at the limit.")},
  {id:3,title:T("شمارش کتاب‌های موجود","Count available titles"),ref:15,
   task:T("هر عدد تعداد نسخه‌های یک عنوان است. تعداد عنوان‌هایی را برگردان که دست‌کم یک نسخه دارند. اگر آرایه خالی بود جواب صفر است.","Each number is the stock of one title. Count titles with one or more copies. An empty array should give zero."),
   start:'int Available(int[] counts)\n{\n    return 0;\n}',
   tests:[['Available([0, 3, 5])','2'],['Available([])','0'],['Available([1, 0, 0])','1'],['Available([4, 2, 6, 8])','4']],
   solution:'int Available(int[] counts)\n{\n    int total = 0;\n    foreach (int count in counts)\n        if (count > 0) total++;\n    return total;\n}',
   hint:T("برای هر مقدار مثبت فقط یک واحد اضافه کن. عبارت ~counts.Count(x => x > 0)~ هم همین کار را می‌کند. در تست‌ها ~[1, 2]~ شکل کوتاه ساخت آرایه است.","Add one for each positive number. ~counts.Count(x => x > 0)~ does this too. In the tests, ~[1, 2]~ creates an array.")},
  {id:4,title:T("تبدیل نتیجه به پاسخ وب","Choose a web response"),ref:26,
   task:T("درخواست جست‌وجو یک شناسه دارد. برای شناسهٔ صفر و منفی، ۴۰۰ برگردان. اگر شناسه در آرایه موجود بود پاسخ ۲۰۰ و در غیر این صورت پاسخ ۴۰۴ است.","Return 400 for an ID of zero or less. For a positive ID, return 200 if it appears in the array or 404 if it is missing."),
   start:'int Status(int[] ids, int id)\n{\n    return 0;\n}',
   tests:[['Status([1, 4], 4)','200'],['Status([1, 4], 2)','404'],['Status([], 1)','404'],['Status([0, 1], 0)','400'],['Status([], -1)','400']],
   solution:'int Status(int[] ids, int id)\n{\n    if (id <= 0) return 400;\n    return ids.Contains(id) ? 200 : 404;\n}',
   hint:T("قبل از جست‌وجو اعتبار شناسه را بررسی کن. با ~ids.Contains(id)~ می‌توانی وجود آن را در آرایه بسنجی.","Check the ID before searching. Use ~ids.Contains(id)~ to look for it.")},
  {id:5,title:T("اعتبارسنجی پیش از ثبت","Check a new title"),ref:36,
   task:T("قانون پروژهٔ کتابخانه را بنویس. عنوان پس از حذف فاصله‌های ابتدا و انتها باید بین ۲ و ۸۰ واحد متنی داشته باشد. مقدار تهی را رد کن.","Write the library rule. After trimming spaces, the title must have 2 to 80 text units. Reject null."),
   start:'bool Valid(string? title)\n{\n    return false;\n}',
   tests:[['Valid(null)','False'],['Valid(" A ")','False'],['Valid(" AB ")','True'],['Valid("Dune")','True'],["Valid(new string('x', 80))",'True'],["Valid(new string('x', 81))",'False']],
   solution:'bool Valid(string? title)\n{\n    if (title is null) return false;\n    int n = title.Trim().Length;\n    return n >= 2 && n <= 80;\n}',
   hint:T("اول تهی بودن عنوان را بررسی کن. سپس طول ~title.Trim()~ را بسنج. در دو تست آخر یک حرف چندین بار تکرار شده است.","Check for null first, then check ~title.Trim().Length~. The last two tests repeat one letter many times.")},
  {id:6,ref:4,title:T('خواندن تعداد نسخه‌ها','Read a copy count'),
    task:T('متن را به عدد تبدیل کن. برای ورودی تهی، نامعتبر یا منفی مقدار صفر بده.','Read a whole number from text. Return zero for missing, invalid or negative input.'),
    start:'int Copies(string? input)\n{\n    return 0;\n}',
    tests:[['Copies("12")','12'],['Copies(" 3 ")','3'],['Copies(null)','0'],['Copies("-2")','0'],['Copies("lots")','0']],
    hint:T('اول از ~int.TryParse~ استفاده کن. وقتی تبدیل موفق شد خود مقدار را هم بررسی کن.','Try ~int.TryParse~ first. If conversion works, check the sign of the number.'),
    solution:'int Copies(string? input)\n{\n    if (!int.TryParse(input, out int n)) return 0;\n    return Math.Max(0, n);\n}'},
  {id:7,ref:51,title:T('یادآوری بدون تکرار','Send one reminder per reader'),
    task:T('شناسه‌های مثبت و یکتا را بشمار. هر خواننده فقط یک یادآوری می‌گیرد.','Count unique positive IDs. Each reader should receive only one reminder.'),
    start:'int Reminders(int[] ids)\n{\n    return ids.Length;\n}',
    tests:[['Reminders([4,4,9])','2'],['Reminders([0,-1])','0'],['Reminders([])','0'],['Reminders([3,5,3,7])','3']],
    hint:T('یک مجموعه بساز و در حلقه فقط شناسه‌های بزرگ‌تر از صفر را اضافه کن.','Use a set. In a loop add only IDs greater than zero.'),
    solution:'int Reminders(int[] ids)\n{\n    var seen = new HashSet<int>();\n    foreach (var id in ids)\n        if (id > 0) seen.Add(id);\n    return seen.Count;\n}'},
  {id:8,ref:55,title:T('صفحهٔ نتایج','A page of results'),
    task:T('شناسه‌ها را صعودی مرتب کن. هر صفحه دو عضو دارد و شماره از ۱ شروع می‌شود. عددها را با ممیز انگلیسی جدا کن. برای صفحهٔ خالی ~none~ بده.','Sort IDs in ascending order. Each page holds two IDs. Start from page 1. Join the IDs with a comma and no spaces. Return ~none~ for an empty page.'),
    start:'string Page(int[] ids, int page)\n{\n    return "none";\n}',
    tests:[['Page([8,2,4], 1)','2,4'],['Page([8,2,4], 2)','8'],['Page([1], 3)','none'],['Page([], 1)','none']],
    hint:T('نتیجهٔ ~Skip~ و ~Take~ را آرایه کن و طول آن را پیش از اتصال بررسی کن.','Use Skip and Take, then ToArray. Check Length before joining the numbers.'),
    solution:'string Page(int[] ids, int page)\n{\n    var rows = ids.OrderBy(x => x)\n        .Skip((page - 1) * 2).Take(2).ToArray();\n    return rows.Length == 0 ? "none" : string.Join(",", rows);\n}'},
  {id:9,ref:63,title:T('تاریخ سررسید','Return date'),
    task:T('تعداد روزهای امانت را به روز شروع اضافه کن و تاریخ را در قالب ~yyyy-MM-dd~ برگردان. تاریخ ورودی همین قالب را دارد.','Add the loan length to the start date. Read and return dates in the format ~yyyy-MM-dd~.'),
    start:'string Due(string start, int days)\n{\n    return start;\n}',
    tests:[['Due("2024-02-28", 1)','2024-02-29'],['Due("2025-02-28", 1)','2025-03-01'],['Due("2026-12-30", 3)','2027-01-02']],
    hint:T('از ~DateOnly.ParseExact~ برای خواندن قالب مشخص و ~AddDays~ برای حرکت در تقویم استفاده کن.','Use ~DateOnly.ParseExact~ to read the format. Let AddDays handle month and year changes.'),
    solution:'string Due(string start, int days)\n{\n    var date = DateOnly.ParseExact(start, "yyyy-MM-dd", System.Globalization.CultureInfo.InvariantCulture);\n    return date.AddDays(days).ToString("yyyy-MM-dd", System.Globalization.CultureInfo.InvariantCulture);\n}'},
  {id:10,ref:74,title:T('کنترل اندازهٔ صفحهٔ وب','Validate an API page size'),
    task:T('برای ورودی تهی ۱۰ برگردان. اندازهٔ ۱ تا ۵۰ را نگه دار و برای بقیه منفی یک بده.','Return 10 for a missing size. Keep values from 1 through 50. For anything else return -1.'),
    start:'int Size(int? value)\n{\n    return 0;\n}',
    tests:[['Size(null)','10'],['Size(0)','-1'],['Size(1)','1'],['Size(50)','50'],['Size(51)','-1']],
    hint:T('با ~??~ مقدار جایگزین را تعیین کن. سپس دو طرف مرز را بررسی کن.','Use ~??~ to fill in the default. Then check both limits.'),
    solution:'int Size(int? value)\n{\n    int size = value ?? 10;\n    return size is >= 1 and <= 50 ? size : -1;\n}'}
];
function challengeList(){
  return `<section class="card practice-menu"><div class="section-title"><h2>${T("چالش‌های کدنویسی","Coding challenges")}</h2><small>${num(state.challenges.length)} ${T("از","of")} ${num(challenges.length)} ${T("حل شده","solved")}</small></div>
  ${challenges.map(c=>`<a href="#challenge/${c.id}">${ico(state.challenges.includes(c.id)?'CircleCheck':'CodeXml',20)}<b>${c.title}</b><small>${num(c.tests.length)} ${T("تست","tests")}</small>${ico('ChevronLeft',17)}</a>`).join('')}</section>`
}
function codingChallenge(c){
  app.innerHTML=`<div class="crumb"><div><a href="#lab">${ico('ArrowRight',18)}${T("محیط کدنویسی","Code lab")}</a>${ico('ChevronLeft',15)} ${T("چالش","Challenge")} ${num(c.id)}</div><a href="#lesson/${c.ref}">${T("مرور درس","Review lesson")} ${num(findLesson(c.ref).number)}</a></div>
    <div class="workspace challenge"><article class="card reading">
    <h1>${c.title}</h1><p>${fmt(c.task)}</p>
    <p>${T("بدنهٔ تابع را کامل کن. مقدار را با","Complete the function. Use")} <code dir="ltr">return</code> ${T("برگردان. برنامه خودش تابع را برای هر ردیف صدا می‌زند و نتیجه را چاپ می‌کند.","to send back the result. The lab calls it once per row and prints each answer.")}</p>
    <table><thead><tr><th>${T("فراخوانی","Call")}</th><th>${T("انتظار","Expected")}</th><th>${T("نتیجه","Result")}</th></tr></thead><tbody>
    ${c.tests.map(([call,expected])=>`<tr><td dir="ltr">${esc(call)}</td><td dir="ltr">${esc(expected)}</td><td class="test-state">–</td></tr>`).join('')}</tbody></table>
    </article>
    <div class="example-panel">${editor(c.start,'challenge'+c.id,'C#',true,undefined,c.tests.map(t=>t[1]).join('\n'))}
    <div id="feedback" aria-live="polite">${state.challenges.includes(c.id)?feedback(true,T("قبلاً این چالش را حل کرده‌ای.","You already solved this challenge.")):''}</div>
    <details class="hint"><summary>${ico('Lightbulb',17)} ${T("راهنمایی","Hint")}</summary><p>${fmt(c.hint)}</p></details>
    <details class="hint"><summary>${ico('CodeXml',17)} ${T("مشاهدهٔ راه‌حل","Show solution")}</summary><pre class="snippet" dir="ltr">${highlight(c.solution)}</pre></details>
    <div class="actions" id="continue">${challengeNext(c)}</div></div></div>`;
  codeContext.challenge=c;
  codeContext.append='\n'+c.tests.map(([expr])=>'Console.WriteLine('+expr+');').join('\n');
  $('.stdin').hidden=true;
  syncCode()
}
function challengeNext(c){
  return c.id===challenges.length?btn('#lab',T("بازگشت به محیط کدنویسی","Back to code lab")):btn('#challenge/'+(c.id+1),T("چالش بعدی","Next challenge"))
}
function gradeChallenge(c,text){
  const outputs=text.split('\n');let correct=0;
  document.querySelectorAll('.test-state').forEach((el,i)=>{
    const ok=outputs[i]===c.tests[i][1];
    if(ok)correct++;
    el.textContent=ok?T("درست","Pass"):(outputs[i]?.slice(0,20)||T("بدون خروجی","No output"));
    el.style.color=ok?'var(--green)':'var(--red)';
  });
  const all=correct===c.tests.length&&outputs.length===c.tests.length;
  if(all)track('challenges',c.id);
  $('#feedback').innerHTML=feedback(all,all?T("همهٔ تست‌ها درست بودند. چالش حل شد!","All tests passed. Challenge complete!"):num(correct)+T(" از "," of ")+num(c.tests.length)+T(" تست درست بود. مقدارهای ستون نتیجه را بررسی کن و فقط مقدار تابع را برگردان."," tests passed. Check the result column. Return only the value of the function."));
}

function freeLab(){
  app.innerHTML=pageIntro('CodeXml',T("محیط کدنویسی","Code lab"),T("کد کنسولی سی‌شارپ را ویرایش و در همین مرورگر اجرا کن.","Edit and run C# console programs in your browser."))+
  `<div class="workspace"><section class="card reading"><h2>${T("تمرین آزاد","Free practice")}</h2>
  <p>${T("یک نمونه انتخاب کن یا کد خودت را بنویس. انتخاب نمونه، متن و ورودی فعلی را جایگزین می‌کند.","Write your own code or choose an example. Loading an example replaces your current code and input.")}</p>
  <a class="source practice-cta" href="#challenge/1">${ico('Target',19)} ${T("حل چالش‌های کدنویسی","Try the coding challenges")} ${ico('ArrowLeft',16)}</a>
  <label for="example">${T("نمونه‌های درس‌ها","Lesson examples")}</label><select id="example"><option value="">${T("انتخاب نمونه...","Choose an example…")}</option>${lessons.filter(l=>l.language==='C#').map(l=>`<option value="${l.id}">${num(l.number)}. ${l.title}</option>`).join('')}</select>
  <p>${T("برای خواندن داده با","To read values with")} <code dir="ltr">Console.ReadLine()</code> ${T("بخش «ورودی برنامه» را باز کن و هر مقدار را در یک خط بنویس.","open Program input and put each value on its own line.")}</p>
  <div class="tip">${ico('Info')}<span>${T("اجرای محلی با دات‌نت در مرورگر انجام می‌شود. در این محیط به شبکه، فایل‌های رایانه و سرور وب دسترسی نداری. اجرای اول کمی زمان می‌برد.","The first run takes a few seconds. This lab runs .NET in the browser. Use the separate desktop projects for files on your computer, network requests and web servers.")}</span></div>
  <button class="btn ghost" data-do="download">${ico('Download',18)} ${T("دریافت","Download")} <bdi>Program.cs</bdi></button></section>
  <div>${editor(lessons[0].code,'lab')}${referenceButton()}</div></div>${challengeList()}`;
  syncCode()
}
const btn=(href,title,icon='ArrowLeft')=>`<a class="btn" href="${href}">${title}${ico(icon,18)}</a>`;
function lessonTools(l){
  const terms=words.filter(w=>w[3]===l.id);
  const related=challenges.filter(c=>c.ref===l.id);
  return `<div class="lesson-tools">
   ${referenceButton()}${l.language==='C#'?writeButton(l):''}
   ${l.output!=null?`<details class="hint"><summary>${ico("Terminal",17)} ${T("خروجی نمونه را حدس بزن و بررسی کن","Predict the output, then check")}</summary><p>${T("این خروجی کد اولیه با ورودی پیش‌فرض است. پس از ویرایش، نتیجهٔ خودت را مقایسه کن.","This is the original example with its default input. Compare it with your result after editing the code.")}</p><pre class="snippet" dir="ltr">${esc(l.output)}</pre></details>`:''}
   ${terms.length?`<details class="hint"><summary>${ico("BookOpen",17)} ${T("واژه‌های این درس","Terms in this lesson")}</summary>${terms.map(([term,_,desc])=>`<p><code dir="ltr">${esc(term)}</code> ${esc(desc)}</p>`).join('')}</details>`:''}
   ${related.map(c=>`<a href="#challenge/${c.id}" class="source">${ico("Target",17)} ${T("چالش بیشتر","Extra challenge")} · ${esc(c.title)}</a>`).join('')}
  </div>`;
}

function lessonPage(l){
  const {id,group:g,task:t}=l, has=completed(id);
  const links=[T("درس‌نامه","Lesson"),T("تمرین","Practice"),T("آزمون","Quiz")];
  let body;
  if(step===0){
    body=`<div class="workspace"><article class="card reading">
       <div class="eyebrow">${ico('BookOpen',18)} ${T("درس","Lesson")} ${num(findLesson(id).number)} ${T("از","of")} ${num(lessons.length)}</div><h1>${esc(l.title)}</h1>
       ${readingControls()}${howToWrite(l)}
       ${l.text.split(/(?<!\|)\|(?!\|)/).map(p=>`<p>${fmt(p)}</p>`).join('')}
       ${l===setupLesson?setupGuide():''}
       <h3 class="walk">${ico("ListChecks",20)}${T("کد را دنبال کن","Follow the code")}</h3><p>${fmt(l.trace)}</p>
       <div class="tip">${ico('Lightbulb',21)}<span>${fmt(l.tip)}</span></div>
       <div class="actions">${btn('#lesson/'+id+'/1',T("حل تمرین","Try the exercise"))}${l===setupLesson?ext('https://code.visualstudio.com/docs/csharp/get-started',T('راهنمای نصب','VS Code guide')):ext(g.url,g.ref)}</div>
       </article><div class="example-panel">
       ${editor(l.code,'ex'+id,l.language,l.language==='C#',l.input)}
       <p class="savetip">${ico('Info',16)}${l.language==='C#'?T("این کد را می‌توانی همین‌جا تغییر بدهی و اجرا کنی.","Edit and run this example here."):T("این نمونه را در پروژه یا ترمینال رایانه امتحان کن.","Try this example in the matching project or terminal on your computer.")}</p>
       ${lessonTools(l)}
       ${((id>=37&&id<=40)||id===71)?`<a class="source" href="project/Library.Api/Program.cs" target="_blank">${ico('FolderOpen',18)} ${T("مشاهدهٔ کد پروژهٔ همراه","View the project code")}</a>`:(id===29||id===30)?`<a class="source" href="data-example/Program.cs" target="_blank">${ico('FolderOpen',18)} ${T("کد نمونهٔ کار با داده","View the data example")}</a>`:''}</div></div>`
  }else if(step===3){
    body=writePage(l);
  }else if(step===1){
    const solved=state.practiced.includes(id);
    body=`<div class="${t.output!=null?'workspace':'narrow'}"><article class="card reading">
      <div class="eyebrow">${ico('SquareTerminal',19)} ${T("تمرین درس","Practice for lesson")} ${num(findLesson(id).number)}</div><h1>${esc(l.title)}</h1>
      <p>${fmt(t.prompt)}</p>
      ${t.output!=null?`<h3>${T("خروجی مورد انتظار","Expected output")}</h3><pre class="snippet" dir="ltr">${esc(t.output)}</pre>`:
      `<pre class="snippet" dir="ltr">${highlight(t.line)}</pre>${choices(t.choices,id,'gap')}`}
      <details class="hint"><summary>${ico('Lightbulb',17)} ${T("راهنمایی","Hint")}</summary><p>${fmt(t.hint)}</p></details>
      ${t.output!=null?`<details class="hint"><summary>${ico('CodeXml',17)} ${T("مشاهدهٔ راه‌حل","Show solution")}</summary><pre class="snippet" dir="ltr">${highlight(t.solution)}</pre></details>`:''}
      ${referenceButton()}
      <div id="feedback" aria-live="polite">${solved?feedback(true,T("این تمرین را با موفقیت حل کرده‌ای.","You have solved this exercise.")):''}</div>
      <div class="actions" id="continue">${solved?nextAction():''}</div></article>
      ${t.output!=null?`<div class="example-panel">${editor(l.code,'work'+id,'C#',true,l.input,t.output)}</div>`:''}</div>`
  }else{
    body=`<div class="narrow"><article class="card reading">
     <div class="eyebrow">${ico('CircleQuestionMark',20)} ${T("آزمون درس","Quiz for lesson")} ${num(findLesson(id).number)}</div>
     <h1>${fmt(l.quiz.question)}</h1>${choices(l.quiz.choices,id+2,'quiz')}
     <div id="feedback" aria-live="polite">${state.passed.includes(id)?feedback(true,fmt(l.quiz.why)):''}</div>
     <div class="actions" id="continue">${state.passed.includes(id)?nextAction():''}</div></article></div>`
  }
  app.innerHTML=`<div class="crumb"><div><a href="#path">${ico('ArrowRight',18)}${T("مسیر یادگیری","Learning path")}</a>${ico('ChevronLeft',15)}<span>${T("فصل","Chapter")} ${sectionNames[g.id-1]}</span>${ico('ChevronLeft',15)}<b>${l.title}</b></div>
    <div>${iconButton('note','NotebookPen',T("یادداشت من","My note"),'',state.notes[id]?.trim()?'has-note':'')}${markBtn(id)}</div></div>
    <div class="steps">${links.map((title,i)=>`<a href="#lesson/${id}/${i}" class="${step===i?'on':''}" ${step===i?'aria-current="step"':''}><span>${(i===1&&state.practiced.includes(id))||(i===2&&state.passed.includes(id))?ico('Check',15):num(i+1)}</span>${title}</a>`).join('')}</div>
    ${body}
    <div class="lessonfoot"><a href="${l.previous?'#lesson/' +l.previous:'#path'}">${ico('ChevronRight',18)} ${l.previous?T("درس قبلی","Previous lesson"):T("سرفصل‌ها","Outline")}</a>
    ${has?T("<b>✓ درس تکمیل شد</b>","<b>✓ Lesson complete</b>"):''}<a href="${l.next?'#lesson/'+l.next:'#path'}">${l.next?T("درس بعدی","Next lesson"):T("سرفصل‌ها","Outline")} ${ico('ChevronLeft',18)}</a></div>`
  if(step===0)applyReading(l.id);
  if($('#gutter'))syncCode();
}
function choices(items,seed,type){
  let order=[[1,0,2],[0,2,1],[2,1,0],[1,2,0],[0,1,2],[2,0,1]][(seed*5+Math.floor(seed/4))%6];
  return `<div class="options">${order.map(i=>`<button data-do="${type}" data-choice="${i}"><span></span><bdi>${fmt(items[i])}</bdi></button>`).join('')}</div>`
}
function feedback(good,msg){return `<div class="feedback ${good?'success':'error'}">${ico(good?'CircleCheck':'CircleAlert',20)}<div>${msg}</div></div>`}
function nextAction(){
  let id=lesson.id;
  if(!state.practiced.includes(id))return btn('#lesson/'+id+'/1',T("تکمیل تمرین","Finish practice"));
  if(!state.passed.includes(id))return btn('#lesson/'+id+'/2',T("رفتن به آزمون","Take the quiz"));
  if(finished()===lessons.length)return btn('#path',T("پایان دوره","Finish course"),'Trophy');
  const target=lesson.next||nextId();
  return btn('#lesson/'+target, T("درس بعدی","Next lesson"))+`<a href="#path">${T("مسیر یادگیری","Learning path")}</a>`
}
function answer(good,msg){
  const id=lesson.id,was=completed(id);
  if(good){
    track(step===1?'practiced':'passed',id);
    const completedNow=completed(id);
    if(!was&&completedNow){
      msg+=T("<br><b>درس تکمیل شد. ۱۰ امتیاز گرفتی!</b>","<br><b>Lesson complete. You earned 10 points!</b>");
      expanded.add(findLesson(nextId()).group.id);
    }
    if(completedNow&&!$('.lessonfoot b'))$('.lessonfoot a').insertAdjacentHTML('afterend',T("<b>✓ درس تکمیل شد</b>","<b>✓ Lesson complete</b>"));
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
    $('#daily-feedback').innerHTML=feedback(correct,correct?fmt(activeDaily.item[2]):T("هنوز درست نیست. یک بار دیگر متغیرها را قدم‌به‌قدم دنبال کن.","Try again. Follow the value of each variable step by step."));
  }else if(kind==='gap'){
    answer(correct,correct?`${T("درست است.","Correct.")} <code dir="ltr">${esc(lesson.task.choices[0])}</code> ${T("این دستور را کامل می‌کند.","completes this line.")}`:fmt(lesson.task.hint)+T(" دوباره امتحان کن."," Try again."));
    if(correct)$('.snippet').textContent=lesson.task.line.replace('___',lesson.task.choices[0]);
  }else{
    answer(correct,correct?T("<b>درست است.</b> ","<b>Correct.</b> ")+fmt(lesson.quiz.why):T("این گزینه درست نیست. ","That choice is incorrect. ")+fmt(lesson.quiz.why)+T(" دوباره انتخاب کن."," Choose again."))
  }
}
function dialog(title,content){
  modal.innerHTML=`<div class="modal-head"><h2 id="modal-heading">${title}</h2>${iconButton('close','X',T("بستن","Close"))}</div>${content}`;
  modal.showModal();
}
function daily(){
  const date=today(),seed=Math.floor(Date.UTC(...date.split('-').map((v,i)=>+v-(i===1?1:0)))/86400000);
  const item=dailyList[seed%dailyList.length];
  activeDaily={date,item};
  dialog(T("چالش روزانه","Daily challenge"),`<p>${T("خروجی این کد چیست؟","What does this code print?")}</p><pre dir="ltr" class="snippet">${highlight(item[0])}</pre>${choices(item[1],seed,'daily-answer')}<div id="daily-feedback" aria-live="polite"></div>`);
  if(state.daily.includes(date)){
    modal.querySelectorAll('.options button').forEach(b=>{b.disabled=true;if(b.dataset.choice==='0')b.className='right'});
    $('#daily-feedback').innerHTML=feedback(true,fmt(item[2]))
  }
}
function showSearch(){
  dialog(T("جستجو در درس‌ها","Search lessons"),`<div class="filter card">${ico('Search')}<input type="search" dir="auto" placeholder="${T("عنوان، موضوع یا دستور سی‌شارپ","Title, topic or C# command")}" aria-label="${T("جستجو در درس‌ها","Search lessons")}" id="query" autocomplete="off"></div><div id="hits"></div>`)
  search('');$('#query').focus()
}
function search(term){
  let needle=norm(term);
  const rank=l=>[l.title,l.group.title,...l.searchTitles,patterns.get(l.id).goal,words.filter(w=>w[3]===l.id).map(w=>w[0]).join(' '),l.text,l.code,l.trace].findIndex(x=>norm(x).includes(needle));
  const result=lessons.filter(l=>rank(l)>-1).sort((a,b)=>rank(a)-rank(b));
  $('#hits').innerHTML=result.map(l=>`<a href="#lesson/${l.id}"><span class="tile ${l.group.color}">${ico(l.group.icon,19)}</span><div>${l.title}<small>${T("فصل","Chapter")} ${sectionNames[l.group.id-1]} · ${T("درس","Lesson")} ${num(l.number)}</small></div>${ico('ChevronLeft',17)}</a>`).join('')||T("<p>درسی پیدا نشد. واژهٔ دیگری را امتحان کن.</p>","<p>No matching lesson. Try a different term.</p>")
}
function note(){
  dialog(T("یادداشت من","My note"),`<p>${lesson.title}</p><textarea id="note" dir="auto" placeholder="${T("نکته‌ای که می‌خواهی به خاطر بسپاری...","Write something to remember…")}" aria-label="${T("یادداشت","Note")}">${esc(state.notes[lesson.id]||'')}</textarea><div class="actions"><button class="btn" data-do="save-note">${T("ذخیرهٔ یادداشت","Save note")}</button></div>`);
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
  $('[data-do="run"]').innerHTML=ico('Play',16)+(codeContext.expected!=null?T("اجرا و بررسی","Run and check"):T("اجرای کد","Run code"));
}
function output(text,kind=''){
  const res=$('#result');res.textContent=text;res.className=kind;res.dir=kind==='muted'?document.documentElement.dir:'ltr';
}
const diagnostics={CS1002:T("در پایان دستور علامت ; را بررسی کن.","Check for a semicolon at the end of the statement."),CS0103:T("نام متغیر یا متد و حروف بزرگ و کوچک آن را بررسی کن.","Check the name and the upper and lower case letters."),CS0029:T("نوع مقدار با نوع متغیر هماهنگ نیست.","Check that the value matches the type of the variable."),CS1513:T("یک آکولاد بسته لازم است.","Add the missing closing brace."),CS1026:T("پرانتز بسته را بررسی کن.","Check the closing parenthesis."),CS1010:T("علامت نقل‌قول پایان متن را بررسی کن.","Check the final quotation mark in your string."),CS0019:T("این عملگر با نوع داده‌های دو طرف آن سازگار نیست.","This operator cannot work with these types."),CS1061:T("این عضو برای این نوع پیدا نشد.","This type has no matching member.")};
function cancelRun(msg=T("اجرا متوقف شد.","Execution stopped.")){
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
  $('[data-do="run"]').innerHTML=ico('Square',15)+T("توقف اجرا","Stop");
  output(worker?T("در حال اجرا…","Running…"):T("در حال آماده‌سازی کامپایلر سی‌شارپ…","Preparing the C# compiler…"),'muted');
  limitTimer=setTimeout(()=>cancelRun(T("زمان اجرا تمام شد. شرط حلقه‌ها و زمان انتظار را بررسی کن.","Time limit reached. Check the loop conditions or delay.")),worker?9000:25000);
  try{
    await loadEngine();if(token!==serial)return;
    if(!worker)worker=window.makeWorker();
    runs++;
    worker.onerror=()=>cancelRun(T("اجرای کد ممکن نشد. راهنما را با نسخهٔ جدید کروم یا اج باز کن.","Could not run the code. Try a recent version of Chrome or Edge."));
    worker.onmessage=({data})=>{
      if(token!==serial)return;
      endRun();
      if(typeof data!=='string'||data.startsWith('fatal')){
        stopWorker();output(T("خطا در اجرای برنامه. کد را بررسی و دوباره تلاش کن.","The program failed. Check your code and try again."),'muted');return
      }
      const good=data.startsWith('ok\n'), text=data.slice(data.indexOf('\n')+1).replaceAll('\r','').replace(/\n$/,'');
      if(!good){
        const help=diagnostics[text.match(/CS\d+/)?.[0]];
        output((help?help+'\n':'')+text,'bad-output');
        if(codeContext.challenge)$('#feedback').innerHTML=feedback(false,T("خطای کد را بررسی کن.","Check the error in the output."));
        else if(codeContext.expected!=null)answer(false,T("اول خطای برنامه را در بخش خروجی بررسی کن.","Fix the error shown in the output first."));
      }else{
        output(text||T("کد بدون خروجی اجرا شد.","Code ran without output."),text?'':'muted');
        if(codeContext.challenge)gradeChallenge(codeContext.challenge,text);
        else if(codeContext.expected!=null){
          const ok=text===codeContext.expected;
          answer(ok,ok?T("آفرین! خروجی با نتیجهٔ مورد انتظار یکسان است.","Well done! Your output matches the expected result."):T("هنوز خروجی متفاوت است. مقدارها، فاصله‌ها و ترتیب خط‌ها را بررسی کن.","The output is different. Check the values, spaces and order of lines."));
          if(window.innerWidth<=820)$('#feedback').scrollIntoView({block:'center'});
        }
      }
    };
    worker.postMessage({src,input})
  }catch{cancelRun(T("کامپایلر بارگذاری نشد. وجود فایل assets/engine.js را بررسی کن.","Compiler failed to load. Check that assets/engine.js is present."));engineLoad=null}
}
function setCode(code,input=''){
  cancelRun();$('#code').value=code;$('#stdin').value=input;
  if(input)$('#stdin').parentElement.open=true;
  state.draft[codeContext.key]=code;state.draft[codeContext.key+'-input']=input;save();syncCode();output(T("کد آمادهٔ اجراست.","Ready to run."),'muted');
}
function resetEditor(){
  const {code,input}=codeContext;
  if($('#code').value===code&&$('#stdin').value===(input||''))return;
  dialog(T("بازگردانی نمونه","Reset example"),T("<p>تغییرهای این ویرایشگر پاک می‌شود و کد اولیه برمی‌گردد.</p><div class=\"actions\"><button data-do=\"confirm-reset\" class=\"btn\">بازگردانی</button><button data-do=\"close\" class=\"subtle\">انصراف</button></div>","<p>This will replace your changes with the original code.</p><div class=\"actions\"><button data-do=\"confirm-reset\" class=\"btn\">Reset</button><button data-do=\"close\" class=\"subtle\">Cancel</button></div>"))
}
async function copyCode(){
  const text=$('#code')?.value??codeContext.code;
  try{await navigator.clipboard.writeText(text);toast(T("کد کپی شد.","Code copied."))}
  catch{const box=document.createElement('textarea');document.body.appendChild(box);box.value=text;box.select();const ok=document.execCommand('copy');box.remove();toast(ok?T("کد کپی شد.","Code copied."):T("کد را انتخاب کن و کلیدهای Ctrl+C را بزن.","Select the code and press Ctrl+C."))}
}
function download(){
  const href=URL.createObjectURL(new Blob([$('#code').value],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');link.download='Program.cs';link.href=href;link.click();setTimeout(()=>URL.revokeObjectURL(href),3000)
}
document.addEventListener('click',e=>{
  if(e.target.closest('#hits a, #pattern-results a')&&modal.open)modal.close();
  if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}
  const el=e.target.closest('button[data-do]');if(!el)return;
  const action=el.dataset.do, id=Number(el.dataset.id);
  switch(action){
    case 'read-mode':state.readMode=!state.readMode;save();applyReading(lesson.id);break;
    case 'read-back':case 'read-next':applyReading(lesson.id,action==='read-next'?1:-1);break;
    case 'reference':openReference();break;
    case 'symbol':{
      const field=$('#pattern-filter');
      field.value=field.value===el.dataset.token?'':el.dataset.token;
      searchPatterns(field.value);break;
    }
    case 'language':switchLanguage();break;
    case 'theme': state.theme=state.theme==='dark'?'light':'dark';setTheme();save();header();break;
    case 'all':expanded=expanded.size===chapters.length?new Set():new Set(chapters.map(g=>g.id));home();break;
    case 'expand':{
      const open=!expanded.has(id);if(open)expanded.add(id);else expanded.delete(id);
      const box=el.closest('.chapter');box.classList.toggle('open',open);el.setAttribute('aria-expanded',open);
      box.querySelector('.rowlist').hidden=!open;
      const all=expanded.size===chapters.length;
      $('[data-do="all"]').innerHTML=ico(all?'ChevronsDownUp':'ChevronsUpDown',18)+(all?T("بستن همه","Collapse all"):T("باز کردن همه","Expand all"));
      break;
    }
    case 'star':{
      const was=state.stars.includes(id);
      state.stars=was?state.stars.filter(v=>v!==id):[...state.stars,id];save();
      if(route==='saved')savedPage();else el.outerHTML=markBtn(id);
      toast(was?T("نشان درس برداشته شد.","Bookmark removed."):T("درس به نشان‌شده‌ها اضافه شد.","Lesson saved."));break;
    }
    case 'search':showSearch();break;
    case 'daily':daily();break;
    case 'note': note();break;
    case 'save-note':state.notes[lesson.id]=$('#note').value.trim();save();modal.close();$('[data-do="note"]').classList.toggle('has-note',!!state.notes[lesson.id]);toast(T("یادداشت به‌روز شد.","Note updated."));break;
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
  if(id==='pattern-filter')searchPatterns(value);
  if(id==='intention'){state.intent[lesson.id]=value;save()}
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
  if(e.target.id==='var-name'||e.target.id==='var-value')updateSentence();
  if(e.target.hasAttribute('data-setup')){state.setup[e.target.dataset.setup]=e.target.checked;save()}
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
  route=name==='journey'?'journey':name==='challenge'&&challenges[+id-1]?'challenge':name==='lesson'&&findLesson(id)?'lesson':tabs.some(t=>t[0]===name)?name:'path';
  header();let title=tabs.find(t=>t[0]===route)?.[2];
  if(route==='lesson'){
    lesson=findLesson(id);step=+n===3&&lesson.language==='C#'?3:[0,1,2].includes(+n)?+n:0;
    state.started=true;state.resume=lesson.id;state.step=step;save();
    expanded.add(lesson.group.id);
    lessonPage(lesson);title=lesson.title
  }else if(route==='path')home();
  else if(route==='saved')savedPage();
  else if(route==='lab')freeLab();
  else if(route==='challenge'){title=challenges[+id-1].title;codingChallenge(challenges[+id-1])}
  else if(route==='words')wordPage();
  else if(route==='grammar')grammarPage();
  else if(route==='journey'){title=T('یک محاسبه از کنسول تا وب','One calculation from console to web');journeyPage([0,1,2,3].includes(+id)?+id:0)}
  document.title=title+T(" | شارپ‌یار"," | SharpYar");
  window.scrollTo(0,route==='path'?homeScroll:0);
}
setTheme();history.scrollRestoration='manual';
window.addEventListener('hashchange',render);render();
