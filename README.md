<p align="center">
  <img src="assets/mark.svg" width="64" alt="نشان شارپ‌یار">
</p>

<h1 align="center">شارپ‌یار | SharpYar</h1>

<p align="center" dir="rtl">
  <strong>سی‌شارپ را با ساختن یک کتابخانه یاد بگیر</strong><br>
  ۸ فصل · ۴۰ درس تعاملی · ۵ چالش کدنویسی · یک پروژهٔ وب با ASP.NET Core
</p>

<p align="center" dir="ltr">
  Learn C# in Persian, run code offline in your browser, and build a library API with ASP.NET Core.
</p>

![صفحهٔ اصلی شارپ‌یار با سرفصل‌ها، پیشرفت یادگیری و چالش روزانه](docs/screenshots/dashboard.png)

<div dir="rtl" lang="fa">

## شروع در سه گام

۱. از منوی **Code** در گیت‌هاب، **Download ZIP** را انتخاب کن و تمام فایل‌ها را از حالت فشرده بیرون بیاور. اگر مخزن را با Git گرفته‌ای، مستقیم به گام بعد برو.

۲. فایل [index.html](index.html) را از پوشهٔ پروژه در Chrome یا Edge باز کن. فایل‌های کنار آن و پوشهٔ `assets` را کنار هم نگه دار. برای درس‌ها و اجرای کد کنسولی در مرورگر به اینترنت یا نصب دات‌نت نیاز نداری.

۳. روی **شروع یادگیری** بزن. در اولین درس، متن داخل `Console.WriteLine` را عوض کن و با `Ctrl+Enter` نتیجه را ببین. اولین اجرا چند ثانیه طول می‌کشد.

</div>

<details>
<summary><strong>English quick start</strong></summary>

Download and extract the entire project, then open [index.html](index.html) in Chrome or Edge. Choose **شروع یادگیری** to start the first lesson or **محیط کدنویسی** to open the C# playground. Press `Ctrl+Enter` to run a console program. Lessons and exercises work offline. The interface and explanations are in Persian.

The separate EF Core sample and library API require the [.NET 10 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/10.0). Run the commands below from the repository root. The first NuGet restore needs an internet connection.

</details>

<div dir="rtl" lang="fa">

## از اولین متغیر تا وب‌سرویس

در درس‌های اول، نام و تعداد کتاب‌ها را در متغیرها نگه می‌داری. بعد تابعی برای محاسبهٔ جریمه می‌نویسی و کتاب‌ها را با شناسه پیدا می‌کنی. در پروژهٔ آخر، همین جست‌وجو را به یک مسیر وب تبدیل می‌کنی که برای کتاب موجود پاسخ `200` و برای کتاب پیدا‌نشده پاسخ `404` می‌دهد.

| فصل | مهارت سی‌شارپ | کاربرد در کتابخانه |
| --- | --- | --- |
| ۱ | متغیرها، رشته‌ها و تبدیل نوع | دریافت تعداد کتاب از کاربر |
| ۲ | شرط، حلقه و متد | محاسبهٔ جریمهٔ دیرکرد |
| ۳ | آرایه، فهرست، دیکشنری و LINQ | جست‌وجو و مرتب‌سازی کتاب‌ها |
| ۴ | کلاس، سازنده، رابط و رکورد | مدل‌سازی کتاب و کنترل موجودی |
| ۵ | مقادیر تهی، JSON و برنامه‌نویسی ناهمگام | ساخت گزارش کتاب‌های قابل امانت |
| ۶ | اعتبارسنجی، تزریق وابستگی و EF Core | خواندن و ویرایش داده‌ها در SQLite |
| ۷ | Minimal API، میان‌افزار و کش | ثبت و دریافت کتاب از طریق HTTP |
| ۸ | اصول طراحی، تست و انتشار | آزمایش و آماده‌سازی سرویس برای انتشار |

## تمرین و بازخورد

هر درس سه بخش دارد. ابتدا مثال را بخوان، سپس تمرین را حل کن و در پایان به سؤال آزمون پاسخ بده. با تکمیل تمرین و آزمون، درس به‌عنوان تمام‌شده ثبت می‌شود و ۱۰ امتیاز می‌گیری.

در **درس ۱۵** شرط فیلتر را تغییر می‌دهی تا عدد ۸ هم وارد گزارش شود. ویرایشگر کد را اجرا می‌کند و خروجی واقعی را با نتیجهٔ مورد انتظار می‌سنجد.

![تمرین درس ۱۵ با کد سی‌شارپ، خروجی LINQ و تأیید پاسخ درست](docs/screenshots/exercise.png)

در **محیط کدنویسی** می‌توانی یک نمونه را تغییر بدهی، از صفر کد بنویسی یا فایل `Program.cs` را بگیری. در پنج چالش مستقل، هر تابع با چند ورودی بررسی می‌شود. برای مثال، در چالش دیرکرد می‌بینی تابع برای روز منفی، پایان مهلت رایگان و رسیدن به سقف جریمه چه برمی‌گرداند.

<details>
<summary><strong>نمایش چالش جریمهٔ دیرکرد در حالت تاریک</strong></summary>

![تابع محاسبهٔ جریمه و نتیجهٔ هر پنج تست در حالت تاریک](docs/screenshots/challenge.png)

</details>

### ابزارهای یادگیری

- با کلید `/` بین درس‌ها جست‌وجو کن. از واژه‌نامه هم می‌توانی به درس مربوط به هر اصطلاح بروی.
- برای <code dir="ltr">Console.ReadLine()</code> قسمت «ورودی برنامه» را باز کن و هر مقدار را در یک خط بنویس. هنگام اجرا، دکمهٔ «توقف اجرا» برنامه را متوقف می‌کند.
- با آیکون دفترچه یادداشت بنویس. در «نشان‌شده‌ها» هم درس‌های ذخیره‌شده را می‌بینی و هم یادداشت‌هایت را.

**محل ذخیرهٔ پیشرفت** همان مرورگری است که راهنما را با آن باز می‌کنی. تغییر مرورگر یا مسیر فایل و پاک کردن داده‌های مرورگر ممکن است دسترسی به پیشرفت، یادداشت‌ها و کدهای ذخیره‌شده را از بین ببرد.

### نمای موبایل

<p align="center">
  <img src="docs/screenshots/mobile.png" width="31%" alt="مسیر یادگیری روی موبایل">
  <img src="docs/screenshots/quiz.png" width="31%" alt="آزمون درس سوم و توضیح پاسخ درست">
  <img src="docs/screenshots/glossary.png" width="31%" alt="واژه‌نامهٔ فارسی و انگلیسی با پیوند به درس‌ها">
</p>

## اجرای پروژه‌های همراه

برای دو نمونهٔ زیر [بستهٔ توسعهٔ دات‌نت ۱۰](https://dotnet.microsoft.com/en-us/download/dotnet/10.0) را نصب کن و ترمینال را در پوشه‌ای باز کن که `index.html` داخل آن است. بار اول برای دریافت بسته‌های NuGet به اینترنت نیاز داری.

### درس‌های ۲۹ و ۳۰ · از LINQ تا SQL

[کد مثال EF Core](data-example/Program.cs) کتاب‌های موجود را از SQLite می‌خواند، دستور SQL تولیدشده را نشان می‌دهد و نام یک کتاب را عوض می‌کند. با هر اجرا، پایگاه داده در حافظه از نو ساخته می‌شود.

</div>

```sh
dotnet run --project data-example
```

<div dir="rtl" lang="fa">

### فصل آخر · ساخت API کتابخانه

دستور اول [هشت تست واحد و یکپارچه](project/Library.Tests/Tests.cs) را اجرا می‌کند. دستور دوم [سرویس کتابخانه](project/Library.Api/Program.cs) را روی رایانهٔ خودت راه می‌اندازد.

</div>

```sh
dotnet test project/Library.slnx
dotnet run --project project/Library.Api --urls http://127.0.0.1:5182
```

<div dir="rtl" lang="fa">

[فهرست کتاب‌ها](http://127.0.0.1:5182/books) را در مرورگر باز کن. برای امتحان کردن درخواست‌های بیشتر از فایل [requests.http](project/requests.http) استفاده کن.

| درخواست | نتیجهٔ مورد انتظار |
| --- | --- |
| `GET /books` | فهرست کتاب‌ها |
| `GET /books/1` | کتاب اولیه با عنوان Dune |
| `GET /books/9999` | پاسخ `404` برای شناسهٔ ناموجود |
| `POST /books` با بدنهٔ `{"title":"Emma"}` | پاسخ `201` و نشانی کتاب جدید |

سرویس را با `Ctrl+C` متوقف کن. این پروژه کتاب‌ها را در حافظهٔ برنامه نگه می‌دارد و با توقف سرویس داده‌های تازه پاک می‌شوند. برای تمرین بیشتر، در درس ۴۰ مسیر حذف کتاب را اضافه کن و برای آن تست بنویس.

## راهنمای فایل‌ها

| فایل یا پوشه | کاربرد |
| --- | --- |
| [index.html](index.html) و [style.css](style.css) | صفحهٔ اصلی و ظاهر واکنش‌گرا |
| [course.js](course.js) | محتوای درس‌ها، تمرین‌ها، آزمون‌ها و واژه‌نامه |
| [app.js](app.js) | نمایش درس‌ها، اجرای تمرین‌ها و ذخیرهٔ پیشرفت |
| [compiler](compiler/) | کد کامپایلر سی‌شارپ در مرورگر با Roslyn و WebAssembly |
| [assets](assets/) | کامپایلر آماده، قلم‌ها، آیکون‌ها، تصویر جلد و مجوزهای وابستگی‌ها |
| [data-example](data-example/) و [project](project/) | نمونهٔ EF Core، وب‌سرویس کتابخانه و تست‌های آن |

## منابع و اعتبارها

سرفصل‌ها از [نقشهٔ راه توسعه‌دهندهٔ ASP.NET Core](https://github.com/moientajik/aspnetcore-developer-roadmap) با تمرکز بر یادگیری سی‌شارپ انتخاب شده‌اند. طراحی درس‌های کوتاه و بازخورد فوری از معرفی عمومی [فینکا](https://finca.ir/) الهام گرفته است.

برای مطالعهٔ بیشتر، راهنماهای مایکروسافت دربارهٔ [زبان سی‌شارپ](https://learn.microsoft.com/en-us/dotnet/csharp/)، [دسترسی به داده](https://learn.microsoft.com/en-us/ef/core/get-started/overview/first-app)، [ساخت Minimal API](https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api?view=aspnetcore-10.0) و [تست یکپارچه](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0) را ببین.

مجوزهای [دات‌نت](assets/dotnet-LICENSE.txt)، [Roslyn](assets/Roslyn-LICENSE.txt)، [وزیرمتن](assets/Vazirmatn-LICENSE.txt)، [JetBrains Mono](assets/JetBrainsMono-LICENSE.txt) و [Lucide](assets/Lucide-LICENSE.txt) همراه پروژه‌اند. [متن درخواست ساخت تصویر جلد](assets/cover-prompt.txt) و [تصاویر محیط برنامه](docs/screenshots/) هم در مخزن قرار دارند.

</div>
