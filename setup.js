'use strict';
// A single calculation, from the first line through a local web project.
const totalCode = 'int quantity = 3;\nint price = 20;\nint total = quantity * price;\nConsole.WriteLine(total);';
const totalMethod = 'int Total(int quantity, int price)\n{\n    return quantity * price;\n}';
const totalApi = 'var app = WebApplication.CreateBuilder(args).Build();\n\n'+totalMethod+'\n\napp.MapGet("/total", (int quantity, int price)\n    => Total(quantity, price));\napp.Run();';
const setupTitle = T("شروع برنامه‌نویسی در وی‌اس کد","Start coding in VS Code");
addLesson(setupTitle,25,
 T("اکنون می‌خواهی بدون ویرایشگر این سایت پروژه بسازی. هدف این درس یک پوشهٔ واقعی با برنامه‌ای است که هزینهٔ خرید سه کتاب را حساب می‌کند. دستورهای ترمینال را در پنجرهٔ فرمان اجرا کن و کد سی‌شارپ را در فایل بنویس. مراحل انجام‌شده را علامت بزن تا جای توقف یادت بماند.",
 "Make a real project on your computer. You will calculate the cost of three books and watch a variable change. Put terminal commands in the terminal and C# in the source file. Check off the steps as you go so you can come back later."),
 totalCode,
 T("اگر نتیجهٔ قدیمی را می‌بینی، فایل را با ~Ctrl+S~ ذخیره کن و مطمئن شو ترمینال در پوشهٔ دارای ~FirstShelf.csproj~ است. اگر فرمان ~dotnet~ پیدا نشد، پس از نصب بستهٔ توسعه، وی‌اس کد را ببند و دوباره باز کن.",
 "If you see an old result, save with ~Ctrl+S~ and check that your terminal is in the folder containing ~FirstShelf.csproj~. If the terminal cannot find dotnet, restart VS Code after installing the SDK."),
 gap(T("در پوشهٔ دارای فایل پروژه، دستور ساخت و اجرای برنامه را کامل کن.","Finish the command that builds and runs your saved project from its folder."),"dotnet ___",["run","new console","restore"],T("پروژه از قبل وجود دارد. می‌خواهی نتیجه را ببینی.","The project exists. You want to see its output.")),
 q(T("در نقطهٔ توقف روی خط محاسبه، چه زمانی مقدار تازهٔ ~total~ را بررسی می‌کنی؟","At a breakpoint on the calculation, when can you check the new value of ~total~?"),
 T(["بعد از اجرای خط با ~F10~","پیش از اجرای خط محاسبه","با بستن فایل"],["After stepping over the line with ~F10~","Before the calculation runs","When you close the file"]),
 T("خط مشخص‌شده دستور بعدی است. با اجرای آن مقدار در متغیر ذخیره می‌شود.","The highlighted line is the next instruction. Stepping over it stores the result.")), "Program.cs");
const setupLesson = lessons.at(-1);
setupLesson.trace=T("حالا بدون نگاه به نمونه برای چهار دفتر با قیمت ۱۵ برنامه بنویس. پاسخ هنوز ۶۰ است. تعداد را به ۵ عوض کن. اگر پاسخ ۷۵ شد، توضیح بده چرا لازم نبود فرمول را عوض کنی.",
 "Without looking at the sample, calculate the price of four notebooks at 15 each. You still get 60. Change the count to 5. If you see 75, explain why the formula stayed the same.");
setupLesson.number=lessons.length;
setupLesson.searchTitles=["VS Code .NET SDK C# Dev Kit debug terminal","نصب محیط برنامه‌نویسی ترمینال اشکال‌زدایی ویژوال استودیو کد"];
setupLesson.previous=lessons.at(-2).id;
lessons.at(-2).next=setupLesson.id;
byId.set(setupLesson.id,setupLesson);

const setupSteps=[
 [T("ابزارها را بررسی کن","Check the tools"),
  T("وی‌اس کد ویرایشگر است و بستهٔ توسعهٔ دات‌نت برنامه را می‌سازد. اگر از قبل نصب‌اند از این مرحله بگذر. در پاورشل دستور زیر را اجرا کن. برای هماهنگی با پروژه‌های کتاب دنبال سطری با ~10.0~ بگرد. اگر نیست، بستهٔ توسعهٔ نسخهٔ ۱۰ را نصب کن. محیط اجرای تنها کافی نیست.",
    "VS Code edits files. The .NET SDK builds your program. Skip installs you already have. In PowerShell run the command below. Look for a line starting with ~10.0~ for the projects in this book. If missing, install the .NET 10 SDK. The runtime alone cannot build a program."),
  'dotnet --list-sdks', [['https://code.visualstudio.com/download','VS Code'],['https://dotnet.microsoft.com/en-us/download/dotnet/10.0','.NET 10 SDK']]],
 [T("افزونه را آماده کن","Set up the extension"),
  T("در وی‌اس کد با ~Ctrl+Shift+X~ بخش افزونه‌ها را باز کن. ~C# Dev Kit~ از Microsoft را پیدا کن و اگر نصب نیست ~Install~ را بزن. اگر ورود به حساب خواسته شد مراحل آن را دنبال کن. برای اجرای دستورهای ترمینال خود بستهٔ توسعه کافی است.",
    "Open VS Code. Press ~Ctrl+Shift+X~ for Extensions. Find ~C# Dev Kit~ by Microsoft. If missing, choose Install. Complete sign-in if prompted. The SDK alone is enough for the terminal commands."),
  '',[['https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csdevkit','C# Dev Kit']]],
 [T("یک پروژهٔ تازه بساز","Create a project"),
  T("با ~File → Open Folder~ پوشهٔ خالی تازه‌ای را که خودت ساخته‌ای باز کن. از ~Terminal → New Terminal~ ترمینال بگیر. دو فرمان را جدا اجرا کن. اولی پوشه و فایل‌های پروژه را می‌سازد. دومی وارد آن می‌شود. اگر پوشه از قبل هست پروژهٔ قبلی را باز کن یا نام تازه‌ای انتخاب کن.",
    "Use ~File → Open Folder~ to open a new empty folder you created. Choose ~Terminal → New Terminal~. Run each line separately. The first creates a folder with project files. The second enters it. If that folder exists, reopen your work or choose a fresh name."),
  'dotnet new console -n FirstShelf\ncd FirstShelf'],
 [T("فایل را خودت بنویس","Write the file yourself"),
  T("با ~File → Open Folder~ این بار خود ~FirstShelf~ را باز کن. فایل ~.csproj~ تنظیمات ساخت است. در ~Program.cs~ تازه، دستور پیش‌فرض چاپ را با کد زیر جایگزین کن. اول تعداد و قیمت، بعد محاسبه، بعد چاپ. با ~Ctrl+S~ ذخیره کن.",
   "Now open ~FirstShelf~ itself with ~File → Open Folder~. The ~.csproj~ file holds project settings. In the new ~Program.cs~ replace the starter print line with these statements. Type the count and price, calculate, then print. Save with ~Ctrl+S~."),totalCode],
 [T("اجرا و نتیجه را بررسی کن","Run and check the result"),
  T("در ترمینال تازهٔ همین پروژه اجرا کن. انتظار ۶۰ داری. تعداد را از ۳ به ۴ تغییر بده، ذخیره کن و فرمان را تکرار کن. باید ۸۰ ببینی. اگر پروژه پیدا نشد با ~dir~ در پاورشل بررسی کن در پوشهٔ درست هستی.",
   "Open a new terminal in this project and run the command. Expect 60. Change the count from 3 to 4, save and repeat. Expect 80. If the project is missing, use ~dir~ in PowerShell to check the folder."),'dotnet run'],
 [T("هنگام اجرا به مقدارها نگاه کن","Pause and inspect the values"),
  T("در ~Program.cs~ کنار شمارهٔ خط ~int total~ کلیک کن تا نقطهٔ قرمز بیاید. ~F5~ را بزن و در صورت درخواست پروژهٔ سی‌شارپ را انتخاب کن. قبل از اجرای خط، نشانگر را روی ~quantity~ ببر. با ~F10~ همین خط را اجرا و ~total~ را در بخش ~Variables~ ببین. ~F5~ ادامه می‌دهد. برای برداشتن نقطه دوباره روی آن کلیک کن.",
    "Click beside the line number of ~int total~ in ~Program.cs~ to set a red breakpoint. Press ~F5~ and select the C# project if asked. Before that line runs, hover over ~quantity~. Press ~F10~ to step over it. Inspect ~total~ in Variables. Press ~F5~ to continue. Click the red dot again to remove it."),'',
    [['https://code.visualstudio.com/docs/csharp/debugging',T('راهنمای اشکال‌زدایی','Debugging in VS Code')]]]
];
function setupGuide(){
  return '<div class="setup">'+setupSteps.map(([title,text,sample,links],i)=>
    `<section class="setup-step"><label><input type="checkbox" data-setup="${i}" ${state.setup[i]?'checked':''}><b>${num(i+1)} · ${title}</b></label><p>${fmt(text)}</p>
      ${sample?`<pre class="snippet" dir="ltr">${highlight(sample)}</pre>`:''}
      <div class="setup-links">${(links||[]).map(([url,t])=>ext(url,t)).join('')}</div></section>`).join('')+'</div>';
}
