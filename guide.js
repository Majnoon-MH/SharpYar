'use strict';
// A reading aid for C# beginners. Fragments are labelled separately from runnable programs.
const signs=[
 [';',T('پایان دستورهایی مثل تعریف متغیر، فراخوانی یا بازگشت. بعد از هر خط نمی‌آید.','Ends statements such as declarations, calls and returns. A line break alone does not end a statement.'),'int n = 3;'],
 ['.',T('عضوی از یک نوع یا شیء را انتخاب می‌کند. اول ببین سمت چپ چیست.','Select a member. Look at the type or object on the left first.'),'title.Trim()'],
 ['( )',T('در تعریف، پارامترها و در فراخوانی، آرگومان‌ها را در بر می‌گیرد. در حساب اولویت را عوض می‌کند.','Holds parameters in a definition and arguments in a call. Also groups calculations.'),'Fee(2 + 1)'],
 ['{ }',T('مرز بلوک است. در متن دارای علامت دلار یک عبارت را درون متن قرار می‌دهد.','Groups statements into a block. Inside an interpolated string it marks an expression.'),'if (ready) { Send(); }'],
 ['[ ]',T('کنار نوع، آرایه و بعد از نام، دسترسی به عضو را نشان می‌دهد. بالای متد ممکن است صفت باشد.','Can declare an array, pick an item by index or attach an attribute above a method.'),'int[] ids = { 7 }; int id = ids[0];'],
 ['" "  \' \'',T('دو نقل‌قول برای رشته و تک‌نقل‌قول برای یک نویسهٔ ساده است.','Use double quotes for a string and single quotes for a single char.'),'string word = "A"; char initial = \'A\';'],
 ['$  { }',T('با دلار پیش از رشته، عبارت داخل آکولاد محاسبه و نتیجه در متن گذاشته می‌شود.','Prefix the string with $ to insert the result of an expression.'),'$"Total {price * count}"'],
 ['=  ==  !=',T('یکی مقدار می‌گذارد، دوتایی برابری را می‌سنجد و علامت تعجب با مساوی نابرابری را.','One equals sign stores a value. Two test equality. A bang and equals test inequality.'),'int n = 2; bool equal = n == 2;'],
 ['=>',T('در لامبدا ورودی را از بدنه جدا می‌کند. در متد کوتاه عبارت نتیجه و در شاخهٔ سوییچ نتیجهٔ الگو را نشان می‌دهد.','Separates lambda inputs from the body. Also introduces a short method body or the result of a switch arm.'),'x => x * 2'],
 ['<  >  <=  >=',T('در مقایسه، کوچکی و بزرگی را می‌سنجد. دور نام نوع، آرگومان نوع را مشخص می‌کند.','Compare values. Around a type name, angle brackets can supply a type argument.'),'List<int> ids = new(); bool empty = ids.Count < 1;'],
 ['+  -  *  /  %',T('ضرب، تقسیم و باقی‌مانده پیش از جمع و تفریق انجام می‌شوند. تقسیم دو عدد صحیح بخش کسری را حذف می‌کند.','Multiply, divide and find remainders before adding or subtracting. Integer division drops the fraction.'),'2 + 3 * 4'],
 ['++  --  +=  -=',T('یک واحد زیاد و کم کن یا مقدار معین را اضافه و کم کن. در رویداد دو مورد آخر برای ثبت و حذف شنونده‌اند.','Increase or decrease by one, or change by a given amount. With events, += and -= subscribe or unsubscribe.'),'count++; count += 2;'],
 ['&&  ||  !',T('و، یا، وارونه کردن. اگر طرف اول جواب را مشخص کند طرف دوم اجرا نمی‌شود.','And, or, logical negation. For && and || the second check runs only if needed.'),'active && !blocked'],
 ['?  ?.  ??',T('بعد از نوع، امکان تهی بودن. پیش از نقطه، دسترسی در صورت وجود. دوتایی، جایگزین هنگام تهی بودن.','After a type, allow null. Before a dot, skip access on null. A double question mark chooses a fallback on null.'),'string name = user?.Trim() ?? "Guest";'],
 ['?  :',T('اگر شرط درست بود مقدار اول وگرنه مقدار دوم را انتخاب می‌کند.','Pick the first value for true and the second for false.'),'stock > 0 ? "Yes" : "No"'],
 [',  :',T('ویرگول آرگومان‌ها را جدا می‌کند. دونقطه می‌تواند نام آرگومان، نوع پایه یا قالب نمایش را معرفی کند.','Separate arguments with commas. A colon can follow an argument name, introduce a base type or start a format.'),'Cost(3, rate: 4)'],
 ['//  /* */',T('توضیح تا انتهای خط یا بین دو نشانه. این بخش اجرا نمی‌شود.','Write a comment to the end of a line or between two markers. Comments do not run.'),'// one line\n/* two\n   lines */']
];
const basicRules=[
 [T("عبارت و دستور چه فرقی دارند؟","Expression or statement?"),T("عبارت چیزی است که می‌توانی حساب کنی، مثل ~2 + 3~. دستور یک گام کامل است، مثل ~int n = 2 + 3;~. حالا ~n~ مقدار ۵ را نگه می‌دارد. صرف نوشتن ~2 + 3;~ دستور مجاز سی‌شارپ نیست. نتیجه را ذخیره کن یا به ~Console.WriteLine~ بده.","An expression can produce a value, like ~2 + 3~. A statement is a complete step, like ~int n = 2 + 3;~. Now n holds 5. Writing ~2 + 3;~ alone is not a valid C# statement. Store the result or pass it to ~Console.WriteLine~.")],
 [T("کدام واژه را خودم انتخاب کنم؟","Which words can I choose?"),T("~int~ واژهٔ زبان است. ~Console~ و ~WriteLine~ نام‌های آمادهٔ دات‌نت‌اند. نام متغیرت را خودت بساز. برای شروع با حرف یا زیرخط آغاز کن و بعد حرف، رقم یا زیرخط بیاور. فاصله نگذار. ~books~ و ~Books~ دو نام‌اند. واژه‌هایی مثل ~class~ را برای نام معمولی به کار نبر.","The language defines ~int~. The .NET library supplies ~Console~ and ~WriteLine~. You choose the variable name. A simple safe rule is to start with a letter or underscore and continue with letters, digits or underscores. No spaces. ~books~ and ~Books~ are different. Avoid reserved words like ~class~.")],
 [T("چطور نوع را انتخاب کنم؟","Which type fits?"),T("برای تعداد ~int~، برای بله یا خیر ~bool~، برای متن ~string~ و برای قیمت ~decimal~ را امتحان کن. ~3~ عدد است ولی ~\"3\"~ متن است. ~3 + 2~ عدد ۵ و ~\"3\" + 2~ متن ۳۲ می‌دهد. با ~var~ کامپایلر نوع را از مقدار اول می‌فهمد و نوع بعداً ثابت می‌ماند.","Try ~int~ for a count, ~bool~ for yes or no, ~string~ for text and ~decimal~ for prices. ~3~ is a number. ~\"3\"~ is text. ~3 + 2~ gives 5. ~\"3\" + 2~ gives the text 32. With ~var~, the compiler infers a fixed type from the starting value.")],
 [T("کد از کجا اجرا می‌شود؟","What runs first?"),T("در فایل‌های سادهٔ این کتاب دستورهای سطح بالا از بالا به پایین اجرا می‌شوند. اول مقدار لازم را بساز، بعد آن را بخوان. تعریف تابع راه انجام کار را می‌گوید، فراخوانی آن کار را اجرا می‌کند. تورفتگی برای خوانایی است. آکولاد مرز بلوک را نشان می‌دهد. در این سبک تعریف کلاس را پس از دستورهای سطح بالا بگذار.","In this book’s simple files, top-level statements run in order. Give a variable a value before reading it. Defining a function describes work. Calling it runs that work. Indentation helps people read. Braces mark blocks. In this style, put class declarations after top-level statements.")],
 [T("اگر اجرا نشد چه کنم؟","How do I read a mistake?"),T("اولین خطا را بخوان. ~CS1002~ یعنی نقطه‌ویرگول را در این خط یا انتهای خط قبل بررسی کن. برای ~CS0103~ املا و محدودهٔ نام را نگاه کن. برای ~CS0029~ نوع دو طرف انتساب را مقایسه کن. فقط یک تغییر بده و دوباره اجرا کن. اگر کد اجرا شد و جواب غلط بود، مقدارهای وسط کار را چاپ کن.","Read the first error. For ~CS1002~ check the end of this line or the previous one for a missing semicolon. For ~CS0103~ check spelling and scope. For ~CS0029~ compare the types on each side of the assignment. Change one thing and rerun. If it runs but the answer is wrong, print intermediate values.")]
];
const stages=[
 [T('فقط حساب کن','Calculate'),T('صورت سؤال را با دو عدد بنویس. سه کتاب هرکدام ۲۰. حاصل ضرب اول محاسبه می‌شود، سپس چاپ می‌شود.','Three books cost 20 each. Write the numbers first. Multiplication runs before printing.'),'Console.WriteLine(3 * 20);'],
 [T('نام بده','Name'),T('دو عددی را که ممکن است عوض شوند نام‌گذاری کن. مقدار سوم به آن دو وابسته است.','Name the two values that may change. The third value depends on both.'), totalCode],
 [T('تابع بساز','Extract'),T('همان ضرب را داخل تابع بگذار تا هر بار دو عدد جدید به آن بدهی. نتیجه به محل فراخوانی برمی‌گردد.','Put the multiplication in a function so each call can supply new numbers. The result goes back to the caller.'),totalMethod+'\n\nConsole.WriteLine(Total(3, 20));'],
 [T('از وب بگیر','Serve'),T('همان تابع را نگه دار. این بار دو عدد از نشانی می‌آیند. تابع مقصد نتیجه را به مرورگر می‌دهد. این کد به پروژهٔ وب نیاز دارد.','Keep the same function. The numbers now come from the URL. The handler returns the answer to the browser. This code needs a web project.'),totalApi]
];

function exampleSnippet(code){
  return `<pre class="snippet" dir="ltr">${highlight(code)}</pre>`;
}
function patternBlock(l){
  const p=patterns.get(l.id);
  return `<div class="pattern-body">${exampleSnippet(p.code)}<p>${fmt(p.why)}</p></div>`;
}
function writeButton(l){
  return `<a class="source independent" href="#lesson/${l.id}/3">${ico('NotebookPen',18)} ${state.draft['own'+l.id]||state.intent[l.id]?T('ادامهٔ کد خودم','Resume my code'):T('از صفحهٔ خالی بنویس','Write from scratch')} ${ico("ArrowLeft",17)}</a>`;
}
function howToWrite(l){
  return `<div class="intent-card">
    <strong>${ico('Target',18)}${T("هدف من","My goal")} · ${esc(patterns.get(l.id).goal)}</strong>
    <details ${l.number<=4?'open':''}><summary>${T("چطور این کد را بسازم؟","How do I write it?")}</summary>
    ${patternBlock(l)}</details></div>`;
}
function referenceButton(){
  return `<button type="button" class="source help-grammar" data-do="reference">${ico("BookOpen",17)}${T("راهنمای دستور زبان و نشانه‌ها","Syntax and symbol reference")}</button>`;
}
function writePage(l){
  const p=patterns.get(l.id);
  return `<div class="workspace own"><article class="card reading">
    <div class="eyebrow">${ico('NotebookPen',17)}${T("نوشتن مستقل","Write from scratch")}</div>
    <h1>${esc(p.goal)}</h1>
    <p>${fmt(writingPrompts.get(l.id))}</p>
    ${l.input!==undefined?`<h3>${T("ورودی نمونه","Sample input")}</h3>${exampleSnippet(l.input)}`:''}
    <h3>${T("خروجی نمونه","Example output")}</h3>${exampleSnippet(l.output)}
    <label class="next-label" for="intention">${T("قدم بعدی من","My next step")}</label>
    <textarea id="intention" rows="2" dir="auto" placeholder="${T('مثلاً تعداد را در یک متغیر می‌گذارم','For example, store the count in a variable')}">${esc(state.intent[l.id]||'')}</textarea>
    <details class="hint"><summary>${T('راهنمای فکر کردن','Help me plan')}</summary><p>${fmt(l.trace)}</p></details>
    <details class="hint"><summary>${T('الگوی کد و دلیل آن','Show the pattern and why')}</summary>${patternBlock(l)}</details>
    <details class="hint"><summary>${T('مقایسه با کد اصلی','Compare with the example')}</summary>${exampleSnippet(l.code)}</details>
    <p class="selfcheck">${T("این بخش امتیاز ندارد. خروجی را مقایسه کن، یک مقدار را تغییر بده و قبل از اجرا نتیجه را توضیح بده. پیش‌نویس این صفحه جدا از مثال ذخیره می‌شود.","Self-check without points. Compare the output, change one value and explain the new result before running again. This draft is separate from the example.")}</p>
    <div class="actions">${btn('#lesson/'+l.id+'/0',T('بازگشت به درس','Back to lesson'))}<button class="subtle" data-do="download">${ico('Download',18)} Program.cs</button></div>
    </article><div class="example-panel">${editor('','own'+l.id,'C#',true,l.input)}${referenceButton()}</div></div>`;
}


const frames=[
 [T('تعریف متغیر','Declare a variable'),'〈type〉 〈name〉 = 〈expression〉;', 'int cost = price * count;',T('نوع، نام و عبارت مقداردهی را انتخاب کن. عبارت باید با نوع سازگار باشد.','Choose a type, a name and a starting expression compatible with that type.')],
 [T('تغییر مقدار','Assign a value'),'〈name〉 = 〈expression〉;', 'cost = cost + 5;',T('همان نام موجود را بنویس. مقدار قبلی قبل از ذخیرهٔ نتیجه خوانده می‌شود.','Reuse an existing name. The old value is read before the new result is stored.')],
 [T('فراخوانی','Call a method'),'〈method〉(〈arguments〉);','Console.WriteLine(cost);',T('آرگومان‌ها مقدارهایی هستند که به متد می‌دهی. اگر ورودی نمی‌خواهد فقط دو پرانتز بگذار.','Arguments are values you pass. Keep the parentheses even when there are no arguments.')],
 [T('تصمیم','Make a decision'),'if (〈condition〉) { 〈statements〉 }','if (cost > 0) { Pay(cost); }',T('شرط باید پاسخ منطقی بدهد. برای حالت نادرست می‌توانی بعد از بلوک، ~else~ و یک بلوک دیگر اضافه کنی.','The condition must give a bool. For the false case, you can add ~else~ and another block.')],
 [T('تکرار با شرط','Repeat while true'),'while (〈condition〉) { 〈statements〉 }','while (count > 0) { count--; }',T('پیش از هر دور شرط بررسی می‌شود. مشخص کن چه چیزی ممکن است آن را نادرست کند.','The condition is checked before each pass. Decide what can make it false.')],
 [T('تکرار برای اعضا','Loop over items'),'foreach (var 〈item〉 in 〈collection〉) { 〈statements〉 }','foreach (var id in ids) { Show(id); }',T('برای یک عضو نام انتخاب کن. در بدنه هر بار به یک عضو دسترسی داری.','Choose a name for one item. The body sees one item at a time.')],
 [T('تابع با نتیجه','Return a value'),'〈type〉 〈name〉(〈parameters〉) { return 〈expression〉; }','int Fee(int days) { return days * 2; }',T('نوع اول برای خروجی است. برای هر پارامتر نوع و نام بنویس. در فراخوانی، به جای تعریف پارامتر مقدار بفرست.','The first type describes the result. Give each parameter a type and name. In a call, supply values in their place.')],
 [T('تعریف نوع','Declare a type'),'class 〈name〉 { 〈members〉 }','class Book { public int Id { get; set; } }',T('اعضا ویژگی یا متدهای نوع هستند. در این مثال هر کتاب شناسهٔ صحیح خودش را دارد.','Members can be properties or methods. Each book here has its own integer ID.')],
 [T('تابع کوتاه','Write a lambda'),'〈input〉 => 〈expression〉','x => x * 2',T('در این شکل یک ورودی نام می‌گیرد و عبارت سمت راست خروجی را می‌سازد. آن را مثلاً داخل ~Select~ بگذار.','This form names one input. The expression on the right produces the result. Use it inside a call such as ~Select~.')]
];
// Preserve punctuation such as -- when matching a symbol.
function grammarKey(value){return norm(value.replaceAll('-', '−'))}
function frameIndex(needle){
  const matches=frames.filter(row=>row.some(s=>grammarKey(s).includes(needle)));
  if(!matches.length)return '';
  return `<details class="rule-group" ${needle?'open':''}><summary>${T('الگوهای ساخت جمله در سی‌شارپ','C# sentence patterns')}</summary>
    <p>${fmt(T('واژه‌های بین ~〈 〉~ جای خالی هستند. آن‌ها و دو نشانهٔ دورشان را با انتخاب خودت عوض کن. بقیهٔ شکل را نگه دار. خط دوم یک نمونه است.','Replace each label inside ~〈 〉~ including both marks. Keep the other punctuation. The second line shows an example.'))}</p>
    ${matches.map(([title,shape,sample,why])=>`<details class="definition"><summary>${title}</summary><pre class="shape" dir="ltr">${esc(shape)}</pre>${exampleSnippet(sample)}<p>${fmt(why)}</p></details>`).join('')}</details>`;
}

function referenceSearch(){
  return `<div class="filter card">${ico('Search')}<input id="pattern-filter" type="search" dir="auto" aria-label="${T('جستجوی الگو','Search patterns')}" placeholder="${T('مثلاً شرط، ذخیره، حلقه، => یا ??','Try store, loop, return, => or ??')}"></div>
    <div class="symbols" dir="ltr">${[';', '()', '{}', '[]', '.', '=', '==', '=>', '??', '?.', '$', '&&', '++', ':'].map(symbol=>`<button data-do="symbol" data-token="${esc(symbol)}">${esc(symbol)}</button>`).join('')}</div>
    <div id="pattern-results"></div>`;
}
function searchPatterns(term=''){
  const needle=grammarKey(term);
  const hits=signs.filter(row=>row.some(s=>grammarKey(s).includes(needle)));
  hits.sort((a,b)=>Number(grammarKey(b[0]).includes(needle))-Number(grammarKey(a[0]).includes(needle)));
  const entry=([key,why,code],i)=>`<details class="definition" ${needle&&i===0&&grammarKey(key).includes(needle)?'open':''}>
      <summary><code dir="ltr">${esc(key)}</code> ${esc(why.split(/[.؟]/)[0])}</summary>
      ${exampleSnippet(code)}<p>${esc(why)}</p></details>`;
  const groups=chapters.map(g=>{
    const found=g.items.map(findLesson).filter(l=>{
      const p=patterns.get(l.id);
      return [p.goal,p.code,p.why,...l.searchTitles].some(s=>grammarKey(s).includes(needle));
    });
    if(!found.length)return '';
    return `<details class="rule-group" ${needle?'open':''}><summary>${num(g.id)} · ${esc(g.title)}</summary>
      ${found.map(l=>`<details class="definition"><summary>${esc(patterns.get(l.id).goal)}</summary>
      ${patternBlock(l)}<a class="source" href="#lesson/${l.id}">${T('درس','Lesson')} ${num(l.number)} · ${esc(l.title)} ${ico('ArrowLeft',16)}</a></details>`).join('')}</details>`;
  }).join('');
  $('#pattern-results').scrollTop=0;
  $('#pattern-results').innerHTML=(hits.length?`<details class="rule-group" ${needle?'open':''}><summary>${T('معنی نشانه‌ها','Symbols and punctuation')}</summary>${hits.map(entry).join('')}</details>`:'')+frameIndex(needle)+groups||`<p>${T("عبارت کوتاه‌تری را امتحان کن.","Try a shorter word or a single symbol.")}</p>`;
}
function openReference(){
  dialog(T('دستور زبان سی‌شارپ','C# grammar'),referenceSearch());
  searchPatterns();
  $('#pattern-filter').focus();
}
function updateSentence(){
  const name=$('#var-name').value,amount=Number($('#var-value').value);
  $('#live-pattern').innerHTML=`<span>int</span> <b>${esc(name)}</b> = <em>${amount}</em>;<br>Console.WriteLine(<b>${esc(name)}</b> + 1);`;
  $('#live-result').textContent=String(amount+1);
}
function grammarPage(){
  app.innerHTML=pageIntro('BookOpen',T('دستور زبان سی‌شارپ','C# grammar'),T("از کاری که می‌خواهی انجام بدهی شروع کن. لازم نیست شکل همهٔ دستورها را حفظ باشی.","Start with what you want to do. Look up the spelling whenever you need it."))+
    `<div class="grammar-grid"><section class="card reading grammar-start"><h2>${T("از یک فکر تا یک دستور","From an idea to a statement")}</h2>
      <p>${T("می‌خواهم تعداد کتاب‌ها را نگه دارم و یکی بیشتر نشان بدهم. برای شروع چهار جایگاه را بخوان.","I want to store a book count and show one more. Read the four parts from left to right.")}</p>
      <div class="parts" dir="ltr">${[['int',T('نوع','type')],['books',T('نام','name')],['= 3',T('مقدار اولیه','initial value')],[';',T('پایان','end')]].map(([token,label])=>`<div><code>${token}</code><small>${label}</small></div>`).join('')}</div>
      <div class="slot-choices">${[[T('نام را انتخاب کن','Choose a name'),'var-name',['books','pens','tickets']],[T('عدد را تغییر بده','Change the number'),'var-value',[3,0,9,21]]].map(([label,id,items])=>`<label>${label}<select id="${id}" dir="ltr">${items.map(item=>`<option>${item}</option>`).join('')}</select></label>`).join('')}</div>
      <pre class="snippet" id="live-pattern" dir="ltr"></pre>
      <div class="live-answer">${T("خروجی","Output")} <output id="live-result" aria-live="polite"></output></div>
      <p>${fmt(T("نام انتخابی در هر دو خط یکسان است. ~int~ یعنی عدد صحیح. ~=~ مقدار سمت راست را در متغیر می‌گذارد. خط دوم یکی بیشتر چاپ می‌کند. خود متغیر تغییر نمی‌کند، چون مقدار تازه را در آن ذخیره نکردیم.","Your name appears in both lines. ~int~ means a whole number. ~=~ stores the value on the right. Line two prints one more. The variable still holds its original number because we never assigned the new result to it."))}</p>
      <a class="source" href="#journey/0">${ico('Layers',18)}${T("یک محاسبه از کنسول تا وب","One calculation from console to web")}${ico("ArrowLeft",17)}</a>
      </section>
      <section class="card reading handbook"><h2>${T("چه می‌خواهم بنویسم؟","What do I want to write?")}</h2>
      <p>${T("یک نشانه را انتخاب کن یا هدفت را جست‌وجو کن. الگوها تکه‌های کد هستند. برای برنامهٔ کامل به درس مربوط برو.","Pick a symbol or search by goal. Patterns show fragments. Open the linked lesson for context.")}</p>${referenceSearch()}</section>
      <section class="card reading foundations"><h2>${T("پنج قانون برای شروع","Five rules to start with")}</h2>
      ${basicRules.map(([title,text])=>`<details class="definition"><summary>${title}</summary><p>${fmt(text)}</p></details>`).join('')}
      ${ext('https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/',T('مرجع رسمی سی‌شارپ','C# language reference'))}</section></div>`;
  updateSentence();searchPatterns();
}
function journeyPage(i){
  const [,desc,source]=stages[i];
  app.innerHTML=pageIntro('Layers',T('یک محاسبه از کنسول تا وب','One calculation from console to web'),T("سه کتاب با قیمت ۲۰ چقدر می‌شود؟","What do three books at 20 each cost?"))+
  `<div class="stage-nav">${stages.map(([label],n)=>`<a href="#journey/${n}" ${n===i?'aria-current="step"':''}>${num(n+1)} · ${label}</a>`).join('')}</div>
   <div class="workspace"><article class="card reading"><h2>${stages[i][0]}</h2><p>${desc}</p>
    ${i<3?`<p>${T("نتیجهٔ اولیه ۶۰ است. فقط تعداد را از ۳ به ۴ تغییر بده. چرا پاسخ ۸۰ شد؟","Expect 60 at first. Change only the quantity from 3 to 4. Why do you now see 80?")}</p>`:
     `<p>${fmt(T("در پوشهٔ خالی و در ترمینال این دو فرمان را اجرا کن. سپس محتوای فایل ~Program.cs~ پروژهٔ جدید را با کد نمونه عوض کن.","In a fresh folder run these two terminal commands. Replace the new project’s ~Program.cs~ with the example code."))}</p>
      ${exampleSnippet("dotnet new web -n TotalsWeb\ncd TotalsWeb")}
      <p>${T("ذخیره کن و در ترمینال اجرا کن.","Save and run in the terminal.")}</p>
      ${exampleSnippet("dotnet run --urls http://127.0.0.1:5187")}
      <p>${fmt(T("این نشانی را در مرورگر باز کن. بخش پس از ~?~ مقادیر دو پارامتر را می‌دهد. پاسخ ۶۰ است. تعداد را ۴ بگذار تا ۸۰ بگیری. با ~Ctrl+C~ سرور را ببند.","Open this address in your browser. The part after ~?~ supplies the two parameters. Expect 60. Change quantity to 4 for 80. Stop the server with ~Ctrl+C~."))}</p>
      ${exampleSnippet("http://127.0.0.1:5187/total?quantity=3&price=20")}`}
    <div class="actions">${i<3?btn('#journey/'+(i+1),T("گام بعدی","Next stage")):btn('#lesson/76',T("راه‌اندازی وی‌اس کد","Set up VS Code"))}
    <a href="#grammar">${T('دستور زبان','Grammar')}</a></div></article>
    <div>${editor(source,'journey'+i,'C#',i<3)}${referenceButton()}</div></div>`;
  syncCode();
}

function readingControls(){
  return `<div class="read-tools">
    <button class="subtle" data-do="read-mode"></button>
    <div class="read-buttons">
      <button data-do="read-back" aria-label="${T('بخش قبلی','Previous part')}">${ico('ChevronRight',18)}</button>
      <span class="read-counter" aria-live="polite"></span>
      <button data-do="read-next" aria-label="${T('بخش بعدی','Next part')}">${ico('ChevronLeft',18)}</button>
    </div></div>`;
}
function applyReading(id,offset=0){
  const area=$('.reading:has(.read-tools)');
  if(!area)return;
  const pattern=area.querySelector('.intent-card details');
  const chunks=[...area.querySelectorAll(':scope > p, .setup-step, :scope > .tip')];
  chunks.splice(1,0,pattern);
  const position=Math.max(0,Math.min((state.readPart[id]||0)+offset,chunks.length-1));
  if(offset){state.readPart[id]=position;save()}
  const focus=state.readMode;
  area.classList.toggle('one-at-time',focus);
  const toggle=area.querySelector('[data-do="read-mode"]');
  toggle.setAttribute('aria-pressed',String(focus));
  toggle.innerHTML=ico('ListChecks',16)+(focus?T('نمایش تمام متن','Show all text'):T('هر بار یک بخش','Read one part at a time'));
  area.querySelector('.read-buttons').hidden=!focus;
  area.querySelector('.read-counter').textContent=num(position+1)+' '+T('از','of')+' '+num(chunks.length);
  area.querySelector('[data-do="read-back"]').disabled=position===0;
  area.querySelector('[data-do="read-next"]').disabled=position===chunks.length-1;
  chunks.forEach((el,i)=>el.hidden=focus&&i!==position);
  area.querySelector('.walk').hidden=area.querySelector('.walk+p').hidden;
  if(focus)pattern.open=position===1;
  else if(offset===0)pattern.open=findLesson(id).number<=4;
}
function draftList(){
  const mine=lessons.filter(l=>l.language==='C#'&&(state.draft['own'+l.id]||state.intent[l.id]));
  if(!mine.length)return '';
  return `<section class="card reading my-drafts"><h2>${T("کدهای خودم","My drafts")}</h2>
   ${mine.map(l=>`<a href="#lesson/${l.id}/3"><b>${num(l.number)} · ${esc(l.title)}</b>
    <span dir="auto">${esc(state.intent[l.id]||patterns.get(l.id).goal)}</span></a>`).join('')}</section>`;
}
