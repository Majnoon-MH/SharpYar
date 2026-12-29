'use strict';
// Extra modules come in pairs with the original chapters. IDs are permanent.

chapter(T("عدد، متن و نوع داده","Numbers, strings and types"),'Binary','blue',T('راهنمای مایکروسافت','Microsoft Learn'),ms+'dotnet/csharp/language-reference/builtin-types/');

// 41
addLesson(T("خواندن یک فایل سی‌شارپ","Read a C# file"),9,
  T("پروژه مجموعهٔ فایل‌هایی است که با هم ساخته می‌شوند. خروجی کامپایل یک اسمبلی حاوی کد دات‌نت است. فضای نام اجازه می‌دهد دو کتابخانه کلاس‌های هم‌نام داشته باشند.|با ~using System;~ می‌توانی نام کوتاه ~Console~ را بنویسی. آزمایشگاه چند فضای نام معمول را از قبل وارد می‌کند. در کد سطح بالا، کامپایلر خودش متد شروع برنامه را برایت می‌سازد.","A project groups files that build together. The compiler builds an assembly, a unit of .NET code. A namespace groups related names so two libraries can both have a class called Book.|An import like ~using System;~ lets you write ~Console~ instead of ~System.Console~. The lab already imports common names. At the top level, the compiler puts your statements in a starting method for you."),
  "// Print one label\nSystem.Console.Write(\"Shelf \");\nConsole.WriteLine(\"A\");",
  T("وارد کردن فضای نام کتابخانه را نصب نمی‌کند. ارجاع پروژه کد کتابخانه را در دسترس قرار می‌دهد.","Importing names does not install a library. A project reference supplies the code."),
  edit(T("در یک خط عبارت ~Shelf B~ را چاپ کن.","Print Shelf B on one line."),"Shelf B",T("متد ~Write~ به خط بعد نمی‌رود. رشتهٔ آخر را تغییر بده.","Write leaves the cursor on this line. Edit the last string."),["\"A\"","\"B\""]),
  q(T("فضای نام چه چیزی را گروه‌بندی می‌کند؟","What does a namespace group?"),T(["نام نوع‌های مرتبط","خروجی کنسول","کارهای در حال اجرا"],["Related type names","Console output","Running tasks"]),T("فضای نام برای نظم دادن به نام‌ها است و برنامه را اجرا نمی‌کند.","A namespace organizes names. It does not start a program.")));
lessons.at(-1).trace=T("هر دو دستور از یک نوع استفاده می‌کنند. خطی که با دو ممیز آغاز شده توضیح برنامه‌نویس است و اجرا نمی‌شود.","Both calls use the same type. The line starting with two slashes is a comment, so the compiler ignores it.");
lessons.at(-1).searchTitles=["Read a C# file","خواندن یک فایل سی‌شارپ"];

// 42
addLesson(T("دقت عددها و سرریز","Prices, precision and overflow"),10,
  T("نوع ~int~ بازهٔ محدودی دارد. برای عدد صحیح بزرگ‌تر از ~long~ استفاده کن. برای اندازه‌گیری علمی ~double~ دامنهٔ وسیعی دارد اما بعضی کسرها در آن تقریبی‌اند.|برای قیمت از ~decimal~ استفاده کن. پسوند ~m~ نوع عدد را مشخص می‌کند. قالب ~F2~ دو رقم اعشار نمایش می‌دهد و مقدار ذخیره‌شده را تغییر نمی‌دهد.","An ~int~ has a limited range. Use ~long~ for larger whole numbers. For scientific measurements ~double~ can represent a wide range, but some fractions are only approximate.|Use ~decimal~ for prices in base ten. The suffix ~m~ tells C# the literal is decimal. Format the result with ~F2~ to show two decimal places. Formatting changes the display only."),
  "decimal price = 2.50m;\nint count = 3;\nConsole.WriteLine($\"{price * count:F2}\");",
  T("برای این آزمایش از متغیر استفاده کن. سرریز عبارت ثابت ممکن است همان هنگام کامپایل خطا بدهد.","Use a variable for this test. Overflow of a constant expression may fail at compile time."),
  edit(T("قیمت هر یک از سه کتاب را ۱٫۲۵ بگذار.","Set the unit price to 1.25 for three books."),"3.75",T("پسوند عدد اعشاری را نگه دار.","Keep the decimal suffix."),["2.50m","1.25m"]),
  q(T("قالب ~F2~ چه تغییری می‌دهد؟","What does F2 change?"),T(["تعداد رقم‌های اعشار نمایشی","قیمت اصلی","نوع متغیر"],["The displayed decimal places","The original price","The variable type"]),T("قالب‌بندی یک رشته تولید می‌کند.","Formatting produces a string.")));
lessons.at(-1).trace=T("سه نسخه با قیمت ۲٫۵۰ جمعاً ۷٫۵۰ می‌شود. در انتها ~int n = int.MaxValue;~ و بعد ~Console.WriteLine(checked(n + 1));~ را بیفزا. سرریز یعنی پاسخ در نوع عدد جا نمی‌شود.","Three copies at 2.50 cost 7.50. Try ~int n = int.MaxValue;~ followed by ~Console.WriteLine(checked(n + 1));~. Overflow means the answer cannot fit.");
lessons.at(-1).searchTitles=["Prices, precision and overflow","دقت عددها و سرریز"];

// 43
addLesson(T("پاک‌سازی و مقایسهٔ متن","Clean and compare text"),9,
  T("در مقایسهٔ دقیق متن حتی یک فاصله اهمیت دارد. با ~Trim~ فاصله‌های دو طرف را بردار. رشته تغییرناپذیر است و باید نتیجهٔ تازه را نگه داری یا به متد بعدی بدهی.|برای کد شناسایی از ~OrdinalIgnoreCase~ استفاده می‌کنیم تا بزرگی حروف اثری نداشته باشد. مقایسهٔ نام واقعی افراد گاهی به قواعد زبان خودشان نیاز دارد.","Every extra space matters to an exact text comparison. Normalize the edges with Trim. A string is immutable, so store the returned value or pass it to the next call.|For a machine identifier, ~OrdinalIgnoreCase~ compares without letter case and without language-specific sorting. User-facing names may need culture-aware comparison instead."),
  "string key = \" ab12 \";\nstring clean = key.Trim();\nConsole.WriteLine(clean.Equals(\"AB12\", StringComparison.Ordinal));",
  T("هر ~char~ یک واحد از متن UTF-16 است. یک شکلک می‌تواند چند واحد بگیرد.","~char~ is one UTF-16 unit. An emoji can use more than one unit."),
  edit(T("کد را بدون توجه به بزرگی حروف مقایسه کن.","Accept either letter case in the identifier."),"True",T("حالت مقایسهٔ بدون حساسیت به حروف را انتخاب کن.","Select the comparison mode that ignores case."),["StringComparison.Ordinal","StringComparison.OrdinalIgnoreCase"]),
  q(T("کدام مقدار هنوز فاصله دارد؟","Which value still contains spaces?"),T(["key","clean","هر دو خالی‌اند"],["key","clean","Both are empty"]),T("متد پاک‌سازی رشتهٔ دیگری ساخته است.","Trim created a second string.")));
lessons.at(-1).trace=T("رشتهٔ تمیز چهار حرف دارد ولی دو فاصله هنوز در رشتهٔ اصلی هستند. طول هر دو را چاپ کن.","The cleaned text has four characters. The original still includes both spaces. Try printing both lengths.");
lessons.at(-1).searchTitles=["Clean and compare text","پاک‌سازی و مقایسهٔ متن"];

// 44
addLesson(T("تبدیل نوع و بسته‌بندی مقدار","Conversions and boxing"),10,
  T("عدد صحیح گاهی بدون تغییر در نوع بزرگ‌تر جا می‌گیرد. مسیر برگشت ممکن است بخشی از مقدار را از دست بدهد. با تبدیلی مثل ~(int)~ این انتخاب را آشکار می‌کنی.|متغیر ~object~ می‌تواند نسخه‌ای بسته‌بندی‌شده از یک مقدار داشته باشد. برای بیرون آوردن آن ابتدا باید نوع اصلی را بنویسی. این تبدیل با خواندن عدد از متن فرق دارد.","A whole number can fit in a wider number type. The other direction can lose information, so an explicit cast such as ~(int)~ makes that choice visible.|An ~object~ variable can hold a boxed copy of a value. To unbox, ask for the original value type first. After that you can convert it. A cast does not parse a text string."),
  "object box = 4.8;\ndouble value = (double)box;\nConsole.WriteLine((int)value);",
  T("تبدیل به عدد صحیح بخش کسری را به سمت صفر حذف می‌کند. برای گرد کردن از ~Math.Round~ استفاده کن.","Casting to int drops the fraction toward zero. Use ~Math.Round~ if you need rounding."),
  edit(T("قبل از تبدیل، مقدار را به نزدیک‌ترین عدد صحیح گرد کن.","Round to the nearest whole number before casting."),"5",T("اول ~Math.Round~ را روی مقدار صدا بزن.","Call Math.Round on value first."),["(int)value","(int)Math.Round(value)"]),
  q(T("در متغیر جعبه چه داریم؟","What is inside box?"),T(["عدد بسته‌بندی‌شده از نوع double","عدد صحیح","متن"],["A boxed double","An int","Text"]),T("عدد کسری بدون پسوند در این مثال از نوع دقت دوگانه است.","A fractional literal without a suffix here is a double.")));
lessons.at(-1).trace=T("مقدار ذخیره‌شده از نوع ~double~ است. ابتدا ۴٫۸ را با همان نوع بیرون می‌آوریم و سپس به ۴ تبدیل می‌کنیم. بیرون آوردن مستقیم به صورت ~int~ خطا دارد.","The stored value is a double. Unbox it to 4.8 before converting to 4. A direct unbox as int would fail.");
lessons.at(-1).searchTitles=["Conversions and boxing","تبدیل نوع و بسته‌بندی مقدار"];

// 45
addLesson(T("بلوک، محدوده و ثابت","Blocks, scope and constants"),11,
  T("دو آکولاد می‌توانند چند دستور را در یک بلوک قرار دهند. محدوده جایی از کد است که می‌توانی از یک نام استفاده کنی. بلوک داخلی نام‌های بلوک بیرونی را می‌بیند.|متغیر محلی داخل بلوک پس از بسته شدن آکولاد قابل استفاده نیست. مقدار ~const~ باید هنگام کامپایل مشخص باشد و بعداً تغییر نمی‌کند.","A pair of braces can group statements into a block. Scope is the part of the program where a name is available. An inner block can read names from its enclosing block.|A local declared inside the block cannot be used after the closing brace. A ~const~ must have a value known at compile time. You cannot assign a new value to it later."),
  "const int Limit = 5;\nint used = 2;\n{\n    int remaining = Limit - used;\n    Console.WriteLine(remaining);\n}",
  T("برای استفاده در بیرون، متغیر را پیش از بلوک تعریف کن و در هر مسیری که به خواندن می‌رسد به آن مقدار بده.","To share a result, declare the variable before the block and give it a value on every path that reaches a read."),
  edit(T("هنگام تعریف، سقف را هشت قرار بده.","Set the limit to eight at declaration time."),"6",T("همان مقدار اولیهٔ ثابت را ویرایش کن.","Edit the original constant instead of assigning again."),["Limit = 5","Limit = 8"]),
  q(T("کدام نام پس از این بلوک قابل استفاده است؟","Which name is available after this block?"),T(["used","remaining","هیچ‌کدام"],["used","remaining","Neither"]),T("محدودهٔ متغیر بیرونی هنوز پایان نیافته است.","The outer variable is still in scope.")));
lessons.at(-1).trace=T("متغیر باقی‌مانده فقط داخل آکولادها شناخته می‌شود. چاپ را بیرون ببر تا خطای ~CS0103~ را ببینی و سپس آن را برگردان.","Remaining exists only inside the braces. Move the print outside to see CS0103. Then restore it.");
lessons.at(-1).searchTitles=["Blocks, scope and constants","بلوک، محدوده و ثابت"];

chapter(T("توابع و جریان اجرا","Functions and control flow"),'Workflow','orange',T('راهنمای مایکروسافت','Microsoft Learn'),ms+'dotnet/csharp/methods');

// 46
addLesson(T("تکرار تا تغییر شرط","Loop until a condition changes"),9,
  T("حلقهٔ ~while~ شرط را پیش از بدنه می‌سنجد. حلقهٔ ~do~ شرط را در پایان می‌سنجد و همیشه دست‌کم یک بار اجرا می‌شود. مثلاً یک بار باید فهرست انتخاب را نشان بدهی.|در شمارش معکوس، کم کردن شمارنده را پیش از ~continue~ انجام بده تا دستور پیشروی را ناخواسته رد نکنی.","Use ~while~ to test before a turn. A ~do~ loop checks after the turn, so it always runs once. Think of asking for a menu choice at least once.|Here the loop counts down pending returns. Decrease the number before a possible ~continue~, or you could skip the step that makes progress."),
  "int left = 3;\ndo\n{\n    Console.WriteLine(left);\n    left--;\n} while (left > 0);",
  T("برای خروج کامل از حلقه ~break~ و برای رد کردن بقیهٔ همان دور ~continue~ را به کار ببر.","To leave the whole loop early use break. Continue skips only the rest of the current turn."),
  edit(T("بعد از چاپ ۲ متوقف شو.","Stop after printing 2."),"3\n2",T("مقدار پس از کم شدن را بررسی کن.","Check the value after the subtraction."),["left > 0","left > 1"]),
  q(T("اگر ابتدا صفر باشد چند بار اجرا می‌شود؟","With left initially zero, how often does do run?"),T(["یک بار","هرگز","دو بار"],["Once","Never","Twice"]),T("شرط در پایین حلقه قرار دارد.","It checks at the bottom.")));
lessons.at(-1).trace=T("بدنه عددهای ۳ و ۲ و ۱ را می‌بیند. هر بار یک واحد کم می‌شود. اگر از صفر شروع کنی هم صفر یک بار چاپ می‌شود.","The body sees 3, 2 and 1. Each turn subtracts one. A starting value of 0 still prints 0 once.");
lessons.at(-1).searchTitles=["Loop until a condition changes","تکرار تا تغییر شرط"];

// 47
addLesson(T("آرگومان نام‌دار و اختیاری","Named and optional arguments"),10,
  T("پارامتر نامی در تعریف تابع و آرگومان مقداری در محل فراخوانی است. مقدار پیش‌فرض باعث می‌شود نوشتن پارامتر آخر موقع فراخوانی اختیاری باشد.|آرگومان نام‌دار با نام پارامتر و دو نقطه نوشته می‌شود تا معنی عدد روشن باشد. یک کلاس می‌تواند چند متد هم‌نام با فهرست پارامترهای متفاوت هم داشته باشد. به آن سربارگذاری می‌گویند.","A parameter is a name in a function definition. An argument is a value supplied by the caller. A default value makes the final parameter optional.|A named argument uses the parameter name and a colon. It can make the meaning of a number clear at the call site. A class can also offer overloads, methods with the same name but different parameter lists."),
  "int Cost(int days, int rate = 2) => days * rate;\nConsole.WriteLine(Cost(3));\nConsole.WriteLine(Cost(3, rate: 4));",
  T("فقط تفاوت نوع خروجی برای سربارگذاری کافی نیست.","Return type alone cannot distinguish overloads."),
  edit(T("نرخ پیش‌فرض را ۵ کن و قیمت ویژه را نگه دار.","Change the default rate to 5 but keep the special price."),"15\n12",T("تعریف تابع را ویرایش کن.","Edit the definition."),["rate = 2","rate = 5"]),
  q(T("کدام فراخوانی از نرخ پیش‌فرض استفاده می‌کند؟","Which call uses the default?"),T(["Cost(3)","Cost(3, 4)","Cost(3, rate: 4)"],["Cost(3)","Cost(3, 4)","Cost(3, rate: 4)"]),T("فقط در اولی نرخ ارسال نشده است.","Only the first omits rate.")));
lessons.at(-1).trace=T("اولین فراخوانی از نرخ پیش‌فرض ۲ و دومی از نرخ صریح ۴ استفاده می‌کند. با کامپایل دوباره تغییر پیش‌فرض فقط فراخوانی‌های بدون نرخ را تغییر می‌دهد.","The first call uses the default 2. The second explicitly uses 4. Changing the default affects only calls that omit that argument when compiled again.");
lessons.at(-1).searchTitles=["Named and optional arguments","آرگومان نام‌دار و اختیاری"];

// 48
addLesson(T("ارسال مقدار یا ارجاع","Passing a value or a reference"),9,
  T("در حالت عادی پارامتر یک کپی از مقدار می‌گیرد. تغییر پارامتر عددی، عدد بیرون را عوض نمی‌کند. با ~ref~ تابع همان متغیر فراخواننده را می‌خواند و تغییر می‌دهد.|در تعریف و فراخوانی هر دو ~ref~ می‌آید و متغیر باید از قبل مقدار داشته باشد. در ~out~ خود تابع پیش از بازگشت مقدار می‌نویسد. در ~in~ ارجاع فقط خواندنی است.","By default a parameter receives a copy of the value. Reassigning an integer parameter does not change the original variable. Use ~ref~ for a parameter that must read and update the caller’s variable.|Both the method and its call show ref. The caller must initialize that variable first. With ~out~ the method supplies a value before returning. With ~in~ the method gets a read-only reference."),
  "void Copy(int n) { n++; }\nvoid Increase(ref int n) { n++; }\nint count = 2;\nCopy(count);\nConsole.WriteLine(count);\nIncrease(ref count);\nConsole.WriteLine(count);",
  T("اگر تنها یک نتیجه می‌خواهی برگرداندن آن با ~return~ معمولاً خواناتر است.","A normal return value is often clearer if only one result is needed."),
  edit(T("هر دو بار خود متغیر را تغییر بده.","Make both calls update the original."),"3\n4",T("هر دو بار افزایش با ارجاع را صدا بزن.","Use Increase twice."),["Copy(count);","Increase(ref count);"]),
  q(T("کدام پارامتر پیش از بازگشت عادی باید در تابع مقدار بگیرد؟","Which parameter must be assigned by the method before a normal return?"),T(["out","in","پارامتر عادی"],["out","in","An ordinary value parameter"]),T("تابع متعهد می‌شود در پارامتر خروجی مقدار بنویسد.","Out promises to produce a value.")));
lessons.at(-1).trace=T("تابع اول فقط کپی موقت را زیاد می‌کند. دومی از راه ارجاع خود تعداد را تغییر می‌دهد. اولین چاپ ۲ و دومی ۳ است.","Calling Copy adds one to a temporary copy. Increase writes through the reference to count. The first output is 2 and the second is 3.");
lessons.at(-1).searchTitles=["Passing a value or a reference","ارسال مقدار یا ارجاع"];

// 49
addLesson(T("بازگرداندن دو مقدار با تاپل","Return two values with a tuple"),10,
  T("تاپل چند مقدار را بدون تعریف کلاس تازه کنار هم می‌گذارد. در این مثال نوع خروجی تعداد جعبه‌های کامل و تعداد کتاب‌های باقی‌مانده را نام‌گذاری می‌کند.|دو متغیر سمت چپ مقادیر برگشتی را جدا می‌کنند. به این کار تجزیه می‌گویند. ترتیب مقدارها مشخص می‌کند هر متغیر چه بگیرد.","A tuple groups a few values without declaring a new class. The return type here names a count of full boxes and a count of loose books.|A pair of variables on the left separates the returned values. This is called deconstruction. Position determines which variable gets each value."),
  "(int Full, int Loose) Pack(int n) => (n / 5, n % 5);\nvar (boxes, loose) = Pack(17);\nConsole.WriteLine($\"{boxes}/{loose}\");",
  T("برای قرارداد عمومی یک رکورد نام‌دار معمولاً واضح‌تر است.","For a public API, a named record usually describes the contract more clearly."),
  edit(T("۲۱ کتاب را در بسته‌های پنج‌تایی قرار بده.","Pack 21 books in groups of five."),"4/1",T("فقط آرگومان فراخوانی را تغییر بده.","Only change the argument."),["Pack(17)","Pack(21)"]),
  q(T("کتاب‌های بیرون جعبه را کدام عبارت می‌دهد؟","Which part gives the loose books?"),T(["n % 5","n / 5","n * 5"],["n % 5","n / 5","n * 5"]),T("باقی‌مانده تعداد کتاب‌های اضافه است.","Remainder counts what cannot fill one more box.")));
lessons.at(-1).trace=T("تابع زوج ۳ و ۲ را می‌دهد و برای هر جایگاه نامی انتخاب می‌کنیم. اگر فقط تعداد جعبه مهم است از ~var (boxes, _)~ استفاده کن و چاپ باقی‌مانده را بردار.","The method returns (3, 2). We give those positions new names. Try ~var (boxes, _)~ when you only need one result and remove the use of loose.");
lessons.at(-1).searchTitles=["Return two values with a tuple","بازگرداندن دو مقدار با تاپل"];

// 50
addLesson(T("نام‌گذاری وضعیت با enum","Give states names with enum"),11,
  T("نوع شمارشی برای چند مقدار عددی مرتبط نام می‌گذارد. کتاب می‌تواند موجود، امانت‌داده‌شده یا گم‌شده باشد. خواندن این نام‌ها از عددی مثل ۲ آسان‌تر است.|صفر را به ناشناخته اختصاص می‌دهیم تا پیش‌فرض روشن باشد. عملگر شرطی ابتدا شرط پیش از ~?~ را می‌سنجد و برای درست گزینهٔ اول و برای نادرست گزینهٔ دوم را می‌دهد.","An enum gives names to related numeric values. A book can be available, on loan or missing. A named state makes a condition easier to read than a number such as 2.|We choose zero for Unknown so a default value has a clear meaning. The conditional operator checks the expression before ~?~. It picks the first result for true and the second for false."),
  "Status state = Status.OnLoan;\nConsole.WriteLine(state == Status.Available ? \"Borrow\" : \"Wait\");\n\nenum Status { Unknown, Available, OnLoan, Missing }",
  T("تبدیل عدد به نوع شمارشی ممکن است مقدار بی‌نام تولید کند. عدد ورودی را با ~Enum.IsDefined~ بررسی کن.","A cast from an integer can create an unnamed enum value. Validate incoming numbers with ~Enum.IsDefined~."),
  edit(T("وضعیت اولیه را طوری بگذار که امانت ممکن شود.","Change the initial state so the reader can borrow."),"Borrow",T("نام وضعیت در شرط آمده است.","Use the state named in the test."),["Status.OnLoan","Status.Available"]),
  q(T("مقدار عددی پیش‌فرض این نوع چیست؟","What is the default numeric value of this enum?"),T(["0","1","2"],["0","1","2"]),T("مقدار پیش‌فرض صفر و نام آن در این مثال ناشناخته است.","Default is zero, named Unknown here.")));
lessons.at(-1).trace=T("وضعیت امانت با موجود برابر نیست و نتیجه انتظار است. تعریف نوع زیر دستورهای اجرایی قرار می‌گیرد.","OnLoan is different from Available, so the result is Wait. The type declaration comes below the executable code.");
lessons.at(-1).searchTitles=["Give states names with enum","نام‌گذاری وضعیت با enum"];

chapter(T("مجموعه‌ها و پرس‌وجوهای پیشرفته","Working with collections and LINQ"),'ListFilter','pink',T('راهنمای مایکروسافت','Microsoft Learn'),ms+'dotnet/csharp/linq/');

// 51
addLesson(T("حذف تکرار با مجموعه","Remove duplicates with a set"),9,
  T("فهرست مقادیر تکراری را نگه می‌دارد اما ~HashSet<T>~ هر مقدار را تنها یک بار می‌پذیرد. برای ثبت کسانی که یادآوری دریافت کرده‌اند مناسب است.|اولین افزودن شناسهٔ تازه نتیجهٔ درست می‌دهد و بار دوم نادرست. هنگام ساخت مجموعهٔ رشته‌ها روش مقایسه را هم می‌توانی تعیین کنی.","A list keeps repeated items. A ~HashSet<T>~ keeps a value only once. Use a set for the IDs of readers who already received a reminder.|The first Add of a new ID returns true. Another Add of the same ID returns false. For text you can choose how to compare values when you create the set."),
  "var codes = new HashSet<string>(StringComparer.Ordinal);\ncodes.Add(\"A1\");\ncodes.Add(\"a1\");\nConsole.WriteLine(codes.Count);",
  T("برای نمایش مرتب، مقادیر مجموعه را جداگانه مرتب کن.","Never depend on a set to sort the output. Order the values before displaying them."),
  edit(T("دو شکل را یک کد در نظر بگیر.","Count both forms as the same code."),"1",T("مقایسه‌کنندهٔ زمان ساخت را عوض کن.","Change the comparer when creating the set."),["StringComparer.Ordinal","StringComparer.OrdinalIgnoreCase"]),
  q(T("افزودن مقدار موجود چه نتیجه‌ای دارد؟","What does Add return for an existing value?"),T(["False","True","شمارهٔ خانه"],["False","True","The position"]),T("عضو جدیدی ساخته نمی‌شود.","No new entry was created.")));
lessons.at(-1).trace=T("دو برچسب فقط در بزرگی حرف متفاوت‌اند. حالت عادی آن‌ها را دو مقدار می‌داند. با نادیده گرفتن تفاوت حروف یک مقدار می‌ماند.","The first two labels look similar but differ in case. Using Ordinal gives two entries. Use OrdinalIgnoreCase for one entry.");
lessons.at(-1).searchTitles=["Remove duplicates with a set","حذف تکرار با مجموعه"];

// 52
addLesson(T("صف و پشته","Queues and stacks"),10,
  T("برای رزرو، اولین درخواست را زودتر پاسخ بده. صف از یک سمت عضو می‌گیرد و از سمت دیگر تحویل می‌دهد. برای لغو آخرین کار از پشته استفاده کن که تازه‌ترین عضو را اول می‌دهد.|در صف از ~Enqueue~ و ~Dequeue~ و در پشته از ~Push~ و ~Pop~ استفاده کن. متد ~Peek~ فقط نگاه می‌کند. نسخه‌های ~Try~ حالت خالی را هم پوشش می‌دهند.","For reservations, serve the first reader who joined. A queue adds at one end and takes from the other. For an undo button, a stack takes the most recent action first.|Use Enqueue and Dequeue for a queue, Push and Pop for a stack. Peek looks without removing. TryDequeue and TryPop let you check for an empty collection."),
  "var line = new Queue<string>();\nline.Enqueue(\"Ali\");\nline.Enqueue(\"Sara\");\nvar undo = new Stack<string>();\nundo.Push(\"Add\");\nundo.Push(\"Edit\");\nConsole.WriteLine(line.Dequeue());\nConsole.WriteLine(undo.Pop());\nConsole.WriteLine(line.Count);",
  T("عملیات خروج یک عضو را حذف می‌کند. روی مجموعهٔ خالی خطا می‌دهد.","Dequeue and Pop remove one item. Calling either on an empty collection throws."),
  edit(T("اولین نام را بدون حذف بخوان.","Read the first name without removing it."),"Ali\nEdit\n2",T("از متد نگاه کردن به ابتدای صف استفاده کن.","Use the same action as looking at the front of a line."),["line.Dequeue()","line.Peek()"]),
  q(T("برای لغو آخرین کار کدام مناسب است؟","Which type fits undo?"),T(["Stack","Queue","HashSet"],["Stack","Queue","HashSet"]),T("آخرین کار باید پیش از بقیه خارج شود.","The last action should come out first.")));
lessons.at(-1).trace=T("علی پیش از سارا وارد می‌شود و اول بیرون می‌آید. آخرین کار ویرایش است و همان اول لغو می‌شود.","Ali joins before Sara, so Ali leaves first. The last action was Edit, so that is the first action undone.");
lessons.at(-1).searchTitles=["Queues and stacks","صف و پشته"];

// 53
addLesson(T("اجرای با تأخیر و yield","Deferred queries and yield"),9,
  T("یک دنباله می‌تواند عددها را یکی‌یکی بدهد. در تابع پیمایشگر، ~yield return~ یک مقدار می‌دهد و مکث می‌کند. درخواست بعدی از همان نقطه ادامه می‌دهد.|فراخوانی تابع دنباله را می‌سازد و خواندن آن کار را اجرا می‌کند. اگر نسخه‌ای از مقادیر همین لحظه می‌خواهی نتیجه را به فهرست تبدیل کن.","An ~IEnumerable<int>~ can supply numbers one at a time. In an iterator, ~yield return~ hands one value to the reader and pauses. The next request resumes the loop.|Calling an iterator creates a sequence. Reading it does the work. Save the results in a list when you want a snapshot of the current values."),
  "IEnumerable<int> Twice(List<int> items)\n{\n    foreach (var n in items) yield return n * 2;\n}\nvar ids = new List<int> { 1, 2 };\nvar result = Twice(ids);\nids.Add(3);\nConsole.WriteLine(string.Join(\",\", result));",
  T("خواندن چندبارهٔ دنبالهٔ تنبل ممکن است کار آن را تکرار کند.","Reading a lazy sequence twice can repeat its work."),
  edit(T("فقط مقادیر پیش از افزودن ۳ را نگه دار.","Keep only the values present before adding 3."),"2,4",T("در زمان تعریف نتیجه یک نسخه از مقادیر بگیر.","Take a snapshot on the result line."),["= Twice(ids);","= Twice(ids).ToList();"]),
  q(T("پیمایشگر اصلی چه زمانی فهرست را می‌خواند؟","When does the original iterator read the list?"),T(["هنگام درخواست عضو توسط Join","زمان کامپایل","فقط زمان تعریف"],["When Join asks for items","At compilation","Only at declaration"]),T("خواندن با درخواست اولین عضو شروع می‌شود.","The iterator starts when a reader needs the first value.")));
lessons.at(-1).trace=T("عدد ۳ پیش از شروع خواندن با ~Join~ افزوده می‌شود. در نتیجه پیمایشگر آن را می‌بیند. با ~ToList~ خواندن را زودتر انجام بده.","The number 3 is added before Join starts reading. The iterator therefore sees it. Calling ToList earlier forces the first read before the change.");
lessons.at(-1).searchTitles=["Deferred queries and yield","اجرای با تأخیر و yield"];

// 54
addLesson(T("گروه‌بندی و خلاصه‌سازی","Group and summarize with LINQ"),10,
  T("برای هر قفسه یک ردیف گزارش می‌خواهیم. ~GroupBy~ موارد دارای کلید مشترک را جمع می‌کند. اینجا کلید اولین حرف کد است. هر گروه خودش دنباله‌ای قابل شمارش است.|در حلقه، ~Key~ حرف مشترک را می‌دهد و ~Count~ اندازهٔ گروه را. برای دادهٔ عددی می‌توانی مجموع یا میانگین هم بگیری.","A report needs one line per shelf. ~GroupBy~ collects items with the same key. Here the key is the first character of a code. Each group is also a sequence you can count.|The loop uses ~Key~ for the shared letter. Count gives the size of that group. You can also use Sum or Average with numeric data."),
  "string[] codes = { \"A1\", \"A2\", \"B1\" };\nvar groups = codes.GroupBy(c => c[0]);\nforeach (var g in groups.OrderBy(g => g.Key))\n    Console.WriteLine($\"{g.Key}={g.Count()}\");",
  T("همهٔ کدهای نمونه حرف دارند. رشته‌های خالی را پیش از دسترسی به حرف اول حذف کن.","All codes in this sample have a character. Filter empty strings before indexing real inputs."),
  edit(T("گزارش را بر اساس حرف دوم بساز.","Report counts by the second character."),"1=2\n2=1",T("شمارهٔ حرف دوم یک است.","The index of the second character is one."),["c[0]","c[1]"]),
  q(T("کلید گروه پیش از تغییر چیست؟","What is a group key here before editing?"),T(["اولین حرف","کل کد","تعداد کل"],["First character","Full code","Total count"]),T("تابع انتخاب برای هر کد یک حرف برمی‌گرداند.","The selector chooses one character for each code.")));
lessons.at(-1).trace=T("دو کد اول گروه A را می‌سازند و کد سوم گروه B را. مرتب‌سازی بر اساس کلید خروجی را قابل پیش‌بینی می‌کند.","A1 and A2 share A. B1 forms its own group. Ordering by Key gives a stable report.");
lessons.at(-1).searchTitles=["Group and summarize with LINQ","گروه‌بندی و خلاصه‌سازی"];

// 55
addLesson(T("صفحه‌بندی نتیجه‌ها","Page through results"),11,
  T("یک سرویس می‌تواند هر بار فقط ده رکورد بدهد. ابتدا ترتیب مشخصی بساز. با ~Skip~ از ردیف‌های قبلی رد شو و با ~Take~ فقط اندازهٔ صفحه را بخوان.|شمارهٔ صفحه از یک شروع می‌شود. با اندازهٔ دو، اولین صفحه از صفر ردیف و دومین از دو ردیف می‌گذرد. جست‌وجوی ساده ممکن است همهٔ اعضا را ببیند و مرتب‌سازی هم هزینه دارد. آن را بی‌دلیل در هر دور حلقه تکرار نکن.","An API can return ten records at a time. Put the items in a consistent order first. Skip the items on earlier pages and Take only the page size.|Page numbers here start at one. A page of size two skips zero rows on page one and two rows on page two. Searching a list may visit every item. Sorting also costs work, so avoid repeating it inside a loop."),
  "int[] ids = { 5, 3, 1, 4, 2 };\nint page = 2, size = 2;\nvar rows = ids.OrderBy(x => x)\n    .Skip((page - 1) * size).Take(size);\nConsole.WriteLine(string.Join(\",\", rows));",
  T("اگر عنوان تکراری است با ~ThenBy~ شناسهٔ یکتا را معیار دوم بگذار.","Use a unique tie breaker such as an ID with ThenBy when titles can repeat."),
  edit(T("صفحهٔ آخر را نشان بده.","Show the last page."),"5",T("اندازهٔ دو را نگه دار.","Keep the size at two."),["page = 2","page = 3"]),
  q(T("صفحهٔ اول از چند ردیف می‌گذرد؟","How many rows should page one skip?"),T(["0","1","2"],["0","1","2"]),T("صفحه‌ای پیش از آن وجود ندارد.","There are no earlier pages.")));
lessons.at(-1).trace=T("پس از مرتب‌سازی شناسه‌ها از ۱ تا ۵ هستند. صفحهٔ دوم ۳ و ۴ را دارد. آخرین صفحه می‌تواند کوتاه باشد.","The sorted IDs are 1, 2, 3, 4 and 5. Page two keeps 3 and 4. A final page can be short.");
lessons.at(-1).searchTitles=["Page through results","صفحه‌بندی نتیجه‌ها"];

chapter(T("طراحی نوع‌های سی‌شارپ","Designing C# types"),'CodeXml','purple',T('راهنمای مایکروسافت','Microsoft Learn'),ms+'dotnet/csharp/fundamentals/types/');

// 56
addLesson(T("ساختار، کلاس و کپی","Structs, classes and copies"),9,
  T("انتساب ساختار مقدار آن را کپی می‌کند. انتساب متغیر کلاس یک ارجاع یعنی راه رسیدن به همان شیء را کپی می‌کند. در هر دو حالت کپی رخ می‌دهد اما اثر ویرایش بعدی فرق دارد.|ساختارهای کوچک و تغییرناپذیر برای مقادیری مثل مختصات مناسب‌اند. برای شیء قابل تغییری که چند بخش در آن شریک‌اند کلاس کاربرد دارد.","Assigning a struct copies its value. Assigning a class variable copies a reference, a way to reach the same object. Both assignments copy something, but the result of a later edit differs.|Use small immutable structs for values such as coordinates. Classes are useful when different parts of a program share one changing object."),
  "var a = new Count { N = 1 };\nvar b = a;\nb.N = 9;\nvar x = new Bin { N = 1 };\nvar y = x;\ny.N = 9;\nConsole.WriteLine(a.N);\nConsole.WriteLine(x.N);\nstruct Count { public int N; }\nclass Bin { public int N; }",
  T("اگر ساختار درونش ارجاع داشته باشد همان ارجاع کپی می‌شود و شیء داخلی ممکن است مشترک بماند.","A struct containing a reference still copies that reference. A copy need not clone a nested object."),
  edit(T("کاری کن تعداد نیز شیء مشترک داشته باشد.","Change Count to share its object too."),"9\n9",T("نوع مقداری را به نوع ارجاعی تغییر بده.","Change its declaration from a value type to a reference type."),["struct Count","class Count"]),
  q(T("هنگام انتساب به y چه چیز کپی می‌شود؟","What is copied in the original assignment to y?"),T(["ارجاع","جعبه‌ای مستقل","فقط عدد"],["A reference","An independent Bin","Only the number"]),T("هر دو متغیر به یک جعبه اشاره می‌کنند.","Both variables point to one Bin.")));
lessons.at(-1).trace=T("کپی ساختار فیلد جدا دارد اما متغیر دوم کلاس به همان شیء اول اشاره می‌کند. در چاپ متغیرهای اصلی ۱ و ۹ را می‌بینی.","The copied struct has its own field. The second class variable points at the original object. Printing the originals gives 1 and 9.");
lessons.at(-1).searchTitles=["Structs, classes and copies","ساختار، کلاس و کپی"];

// 57
addLesson(T("کلاس انتزاعی و سطح دسترسی","Abstract classes and access"),10,
  T("کلاس انتزاعی بخشی از کد را مشترک می‌کند و پیاده‌سازی یک متد را به فرزندان می‌سپارد. نمی‌توان مستقیم از آن نمونه ساخت. کلاس ~sealed~ فرزند تازه نمی‌پذیرد.|عضو عمومی در دسترس فراخواننده است. عضو خصوصی برای همان نوع و عضو محافظت‌شده برای نوع و فرزندان است. سطح ~internal~ به همان اسمبلی محدود می‌شود.","An abstract class can share code and leave a method for each child to implement. You cannot create the abstract class directly. A sealed class cannot have more child classes.|Public members are available to callers. Private members belong to the declaring type. Protected members are also available to derived classes. Internal limits access to the same assembly."),
  "Plan plan = new Student();\nConsole.WriteLine(plan.Total(4));\nabstract class Plan\n{\n    protected const int Rate = 3;\n    public abstract int Total(int days);\n}\nsealed class Student : Plan\n{\n    public override int Total(int days) => days * Rate;\n}",
  T("عضو ~static~ متعلق به نوع است. اینجا نرخ، ثابت مشترک همهٔ نمونه‌هاست.","A static member belongs to the type. Here Rate is a constant shared by all instances."),
  edit(T("برای طرح دانشجویی نصف مبلغ را بگیر.","Charge half price for the student plan."),"6",T("مجموع را تقسیم بر دو کن.","Divide the total by two."),["days * Rate","days * Rate / 2"]),
  q(T("از کدام نوع می‌توان نمونه ساخت؟","Which type can you construct here?"),T(["Student","Plan","هیچ‌کدام"],["Student","Plan","Neither"]),T("فقط فرزند همهٔ رفتار لازم را دارد.","Only Student supplies the complete behavior.")));
lessons.at(-1).trace=T("کلاس پایه نرخ محافظت‌شده را تعریف می‌کند. فرزند در فرمول خود از آن استفاده می‌کند و کاربر فقط مجموع را می‌خواهد.","The base class defines a protected daily rate. The child uses it in its own formula. The caller only invokes Total.");
lessons.at(-1).searchTitles=["Abstract classes and access","کلاس انتزاعی و سطح دسترسی"];

// 58
addLesson(T("متد عمومی و محدودیت نوع","Generic methods and constraints"),9,
  T("متد عمومی یک الگوریتم را برای چند نوع به کار می‌گیرد. کامپایلر نوع T را از آرگومان‌ها پیدا می‌کند. برای انتخاب بزرگ‌تر باید راهی برای مقایسه داشته باشیم.|شرط ~where T : IComparable<T>~ وجود متد مقایسه را تضمین می‌کند. نتیجهٔ منفی یعنی کوچک‌تر، صفر یعنی برابر و مثبت یعنی بزرگ‌تر.","A generic method lets one algorithm work with several types. The compiler chooses T from the arguments. We need a way to compare any pair of that type.|The constraint ~where T : IComparable<T>~ promises that CompareTo is available. It gives a negative value for a smaller item, zero for equality and a positive value for a larger one."),
  "T Pick<T>(T a, T b) where T : IComparable<T>\n    => a.CompareTo(b) >= 0 ? a : b;\nConsole.WriteLine(Pick(2, 8));\nConsole.WriteLine(Pick(7, 3));",
  T("بدون محدودیت، کامپایلر نمی‌تواند فرض کند هر نوعی متد مقایسه را دارد.","Without the constraint the compiler cannot assume every possible T knows CompareTo."),
  edit(T("در هر دو زوج مقدار کوچک‌تر را بده.","Choose the smaller value in both pairs."),"2\n3",T("جهت مقایسه با صفر را برعکس کن.","Reverse the comparison to zero."),[">= 0","<= 0"]),
  q(T("محدودیت چه چیزی را تضمین می‌کند؟","What does the constraint guarantee?"),T(["وجود متد مقایسه","مثبت بودن همهٔ مقدارها","صحیح بودن همهٔ عددها"],["A comparison method","All values are positive","The inputs are integers"]),T("هر نوعی که قرارداد را برآورده کند مجاز است.","T can be any type that meets the contract.")));
lessons.at(-1).trace=T("برای ۲ و ۸ نتیجه منفی است و عضو دوم برمی‌گردد. برای ۷ و ۳ عضو اول بزرگ‌تر است.","With 2 and 8 the comparison is negative, so the second item wins. With 7 and 3 the first wins.");
lessons.at(-1).searchTitles=["Generic methods and constraints","متد عمومی و محدودیت نوع"];

// 59
addLesson(T("متدهای توسعه‌ای","Extension methods"),10,
  T("متد توسعه‌ای یک متد ایستا است که می‌توانی با نقطه روی نوع دیگری صدا بزنی. آن را در کلاس ایستا بگذار و پارامتر اول را با ~this~ مشخص کن.|مقدار پیش از نقطه به اولین آرگومان تبدیل می‌شود و بقیه در پرانتز می‌آیند. بسیاری از متدهای LINQ با این روش کار می‌کنند.","An extension method is a static method you can call with dot syntax on another type. Put it in a static class and mark the first parameter with ~this~.|The receiver before the dot becomes the first argument. The remaining arguments go in parentheses. LINQ uses this pattern for many sequence methods."),
  "Console.WriteLine(\"Dune\".Tag(4));\nstatic class Labels\n{\n    public static string Tag(this string title, int id)\n        => $\"{id}: {title}\";\n}",
  T("در فایل دیگر فضای نام متد توسعه‌ای را وارد کن تا در دسترس باشد.","Import the namespace of an extension to make it available in another file."),
  edit(T("شناسه را پس از عنوان داخل پرانتز بگذار.","Move the ID into parentheses after the title."),"Dune (4)",T("قالب رشته را ویرایش کن.","Edit the interpolated string."),["{id}: {title}","{title} ({id})"]),
  q(T("چه چیزی به پارامتر عنوان می‌رسد؟","What value enters title?"),T(["Dune","4","Labels"],["Dune","4","Labels"]),T("مقدار پیش از نقطه آرگومان اول است.","The receiver is the first argument.")));
lessons.at(-1).trace=T("فراخوانی پایین معادل ~Labels.Tag(\"Dune\", 4)~ است. متد رشتهٔ تازه می‌دهد و تعریف کلاس رشته را تغییر نمی‌دهد.","The call below is equivalent to ~Labels.Tag(\"Dune\", 4)~. The method returns a new string. It does not change the string class.");
lessons.at(-1).searchTitles=["Extension methods","متدهای توسعه‌ای"];

// 60
addLesson(T("نماینده‌ها و رویدادها","Delegates and events"),11,
  T("نماینده شکل یک تابع را مشخص می‌کند. ~Action<string>~ متن می‌گیرد و خروجی ندارد. رویداد اجازه می‌دهد بخش‌های دیگر برای دریافت خبر مشترک شوند.|با ~+=~ تابع را وصل و با ~-=~ جدا کن. فقط منتشرکننده رویداد را فعال می‌کند. بررسی تهی بودن در ~?.Invoke~ وقتی مشترکی نیست فراخوانی را رد می‌کند.","A delegate describes a function signature. ~Action<string>~ accepts text and returns nothing. An event lets other objects subscribe to a notification through a delegate.|Add a handler with ~+=~ and remove it with ~-=~. Only the publisher raises the event. The null check in ~?.Invoke~ skips the call when no handler is attached."),
  "var desk = new Desk();\nAction<string> show = Console.WriteLine;\ndesk.Returned += show;\ndesk.Return(\"Dune\");\ndesk.Returned -= show;\ndesk.Return(\"Emma\");\nclass Desk\n{\n    public event Action<string>? Returned;\n    public void Return(string title) => Returned?.Invoke(title);\n}",
  T("وقتی منتشرکننده عمر طولانی دارد و دیگر به شنونده نیازی نیست اشتراک را قطع کن.","Remove subscriptions when a long-lived publisher should stop keeping a listener alive."),
  edit(T("شنونده را برای بازگشت دوم هم نگه دار.","Keep the handler for the second return."),"Dune\nEmma",T("دستور قطع اشتراک را حذف کن.","Remove the unsubscribe statement."),["desk.Returned -= show;","// Keep listening"]),
  q(T("کدام عملگر شنونده را وصل می‌کند؟","What attaches the listener?"),T(["+=","-=","=="],["+=","-=","=="]),T("عملگر افزودن تابع را مشترک می‌کند.","The add operator subscribes a handler.")));
lessons.at(-1).trace=T("بازگشت اول Dune را چاپ می‌کند. پس از قطع اشتراک بازگشت دوم شنونده ندارد. هنگام جدا کردن همان نماینده را استفاده کن.","The first return prints Dune. After removal the second return has no listener. Keep the same delegate when unsubscribing.");
lessons.at(-1).searchTitles=["Delegates and events","نماینده‌ها و رویدادها"];

chapter(T("اشکال‌زدایی، منابع و هم‌زمانی","Debugging, resources and concurrency"),'FlaskConical','teal',T('راهنمای مایکروسافت','Microsoft Learn'),ms+'dotnet/csharp/asynchronous-programming/');

// 61
addLesson(T("پیدا کردن علت خطا","Debug a failing program"),9,
  T("خطای کامپایل جلوی ساخت برنامه را می‌گیرد. استثنا هنگام اجرا رخ می‌دهد. خطای منطقی برنامه را اجرا می‌کند ولی جواب اشتباه می‌دهد. ابتدا ورودی و نتیجهٔ مورد انتظار و واقعی را بنویس.|اینجا با ~throw~ ورودی نادرست را گزارش می‌دهیم. ~nameof~ نام پارامتر را می‌دهد. خطای مشخص را می‌گیریم. در ویرایشگر مجهز به اشکال‌زدا با نقطهٔ توقف می‌توانی متغیرها و مسیر فراخوانی را ببینی.","A compiler error prevents a build. An exception can stop a running program. A logic error runs but gives the wrong answer. Start by writing down the input, the expected result and the result you actually got.|Here we throw an exception to signal a bad argument. ~nameof~ gets the parameter name without hard coding a string. Catch the specific error. In an IDE a breakpoint pauses execution so you can inspect local variables and the call stack."),
  "int Share(int readers)\n{\n    if (readers <= 0) throw new ArgumentOutOfRangeException(nameof(readers));\n    return 12 / readers;\n}\ntry { Console.WriteLine(Share(0)); }\ncatch (ArgumentOutOfRangeException e) { Console.WriteLine(e.ParamName); }",
  T("برای پرتاب دوبارهٔ همان خطا در بخش دریافت از ~throw;~ استفاده کن تا رد فراخوانی اصلی حفظ شود.","When rethrowing a caught exception, ~throw;~ keeps the original stack information."),
  edit(T("دوازده کتاب را بین سه نفر تقسیم کن.","Divide twelve books equally among three readers."),"4",T("آرگومان ورودی را اصلاح کن و شرط را نگه دار.","Fix the argument without removing the guard."),["Share(0)","Share(3)"]),
  q(T("پیش از تقسیم بر صفر چه می‌شود؟","What happens before dividing by zero?"),T(["شرط استثنا پرتاب می‌کند","نتیجه صفر می‌شود","کامپایل متوقف می‌شود"],["The guard throws","The result is zero","The compiler stops"]),T("شرط مقدار را هنگام اجرا بررسی می‌کند.","The guard detects the value at run time.")));
lessons.at(-1).trace=T("با صفر، بررسی اولیه پیش از تقسیم خطا می‌دهد. در محیط توسعه روی شرط توقف بگذار و با عدد ۳ یک گام جلو برو. این بار به تقسیم می‌رسی. در مرورگر مقدار را قبل از شرط چاپ کن تا مسیر را ببینی.","With zero, the guard throws before division. Set a breakpoint on the guard in your IDE. Step over the test with 3. The next line is now the division. In the browser print the value before the guard to trace it.");
lessons.at(-1).searchTitles=["Debug a failing program","پیدا کردن علت خطا"];

// 62
addLesson(T("جریان داده و آزاد کردن منابع","Streams, using and cleanup"),10,
  T("جریان اجازه می‌دهد داده را بخش‌به‌بخش بخوانی یا بنویسی. برخی شیءها منابع محدودی مانند فایل باز دارند. مدیریت خودکار حافظه تضمین نمی‌کند فایل دقیقاً هنگام پایان کار بسته شود.|برای شیء دارای ~IDisposable~ اعلان ~using~ در خروج از محدوده حتی هنگام خطا، ~Dispose~ را فراخوانی می‌کند. با خوانندهٔ متنی همین الگو را در حافظه تمرین کن.","A stream lets code read or write data in parts. Some objects own limited resources such as open files. The garbage collector manages memory but it does not promise to close a file at the exact moment you finish.|For an object implementing ~IDisposable~, a using declaration calls Dispose at the end of the scope even when an exception leaves it. A StringReader lets us practice the pattern with text in memory."),
  "using var reader = new StringReader(\"Dune\\nEmma\");\nwhile (reader.ReadLine() is string line)\n    Console.WriteLine(line);",
  T("برای آزادسازی ناهمگام از ~await using~ و رابط ~IAsyncDisposable~ استفاده می‌شود.","Use ~await using~ for an object with asynchronous cleanup through IAsyncDisposable."),
  edit(T("هر دو خط را با حروف بزرگ چاپ کن.","Print the lines in uppercase."),"DUNE\nEMMA",T("همان موقع چاپ، متن هر خط را تبدیل کن.","Convert each line immediately before printing."),["WriteLine(line)","WriteLine(line.ToUpperInvariant())"]),
  q(T("خواننده چه زمانی آزاد می‌شود؟","When does this using declaration dispose the reader?"),T(["پایان محدوده","پیش از اولین خواندن","فقط با شروع دوباره"],["At the end of its scope","Before the first read","Only on restart"]),T("کامپایلر آزادسازی هنگام خروج را ترتیب می‌دهد.","The compiler arranges cleanup on exit.")));
lessons.at(-1).trace=T("هر بار خواندن یک خط جلو می‌رود. پس از خط آخر مقدار تهی می‌دهد. روی رایانه با ~File.OpenText~ هم می‌توانی همین حلقه را بنویسی.","Each ReadLine moves forward. After the last line it returns null. A reader opened with ~File.OpenText~ on your computer works with the same loop.");
lessons.at(-1).searchTitles=["Streams, using and cleanup","جریان داده و آزاد کردن منابع"];

// 63
addLesson(T("تاریخ، مهلت و فاصلهٔ زمانی","Dates, deadlines and time spans"),9,
  T("برای روز تقویمی از ~DateOnly~ و برای لحظهٔ دقیق با اختلاف از ساعت جهانی از ~DateTimeOffset~ استفاده کن. ~TimeSpan~ یک مدت را نشان می‌دهد. با این نوع‌ها نیازی به حدس تعداد روزهای ماه نداری.|متد افزودن روز تاریخ تازه‌ای می‌دهد. تفریق دو لحظه فاصلهٔ زمانی را به دست می‌دهد. اختلاف ساعت به تنهایی قوانین منطقهٔ زمانی را نگه نمی‌دارد.","Use ~DateOnly~ for a calendar day. Use ~DateTimeOffset~ for a precise instant with its offset from UTC. A ~TimeSpan~ describes a duration. These types help you avoid guessing how many days are in a month.|AddDays returns a new date. Subtracting two DateTimeOffset values gives the time between them. The offset alone does not store a region’s time zone rules."),
  "var start = new DateTimeOffset(2026, 1, 30, 0, 0, 0, TimeSpan.Zero);\nvar due = start.AddDays(2);\nConsole.WriteLine(due.ToString(\"yyyy-MM-dd\"));\nConsole.WriteLine((due - start).TotalHours);",
  T("در تست از تاریخ مشخص استفاده کن تا تغییر روز پاسخ را عوض نکند.","Use a fixed example date for tests so tomorrow does not change the answer."),
  edit(T("مدت امانت را سه روز قرار بده.","Make the loan last three days."),"2026-02-02\n72",T("فقط مدت را تغییر بده تا نوع تاریخ عبور از مرز ماه را انجام دهد.","Change the duration. Let the date type handle the new month."),["AddDays(2)","AddDays(3)"]),
  q(T("نوع اختلاف دو لحظه چیست؟","Which type represents the difference?"),T(["TimeSpan","DateOnly","string"],["TimeSpan","DateOnly","string"]),T("اختلاف دو لحظه یک مدت است.","A difference is a duration.")));
lessons.at(-1).trace=T("دو روز پس از سی‌ام ژانویه وارد فوریه می‌شویم. در الگوی نمایش ~MM~ ماه و ~mm~ دقیقه است.","Adding two days to January 30 crosses into February. The format uses MM for month, while mm means minutes.");
lessons.at(-1).searchTitles=["Dates, deadlines and time spans","تاریخ، مهلت و فاصلهٔ زمانی"];

// 64
addLesson(T("انتظار چند کار و لغو","Wait for several tasks and cancel"),10,
  T("دو درخواست مستقل می‌توانند با هم آغاز شوند. هر کار را نگه دار و با ~Task.WhenAll~ منتظر همه باش. ترتیب آرایهٔ پاسخ مطابق ورودی است حتی اگر دومی زودتر تمام شود.|لغو درخواست توقف است. منبع لغو علامت می‌دهد و عملیات باید نشانه را بررسی کند یا به متدی مثل تأخیر بدهد. لغو را از شکست واقعی جدا کن.","Two independent requests can start together. Keep each Task, then use ~Task.WhenAll~ to wait for all of them. The result array follows input order even if the second finishes first.|Cancellation is a request to stop. A CancellationTokenSource sends a signal. Operations must check the token or pass it to methods such as Task.Delay. Handle cancellation separately from a real failure."),
  "using var stop = new CancellationTokenSource();\nasync Task<int> Read(int n, int delay)\n{\n    await Task.Delay(delay, stop.Token);\n    return n;\n}\nvar first = Read(1, 30);\nvar second = Read(2, 5);\ntry { Console.WriteLine(string.Join(\",\", await Task.WhenAll(first, second))); }\ncatch (OperationCanceledException) { Console.WriteLine(\"Stopped\"); }",
  T("در کد ناهمگام به جای مسدود کردن با ~.Result~ یا ~.Wait()~ از ~await~ استفاده کن.","Avoid blocking on .Result or .Wait(). Await the operation in async code."),
  edit(T("بدون تغییر تأخیر، نتیجهٔ دوم را اول بیاور.","List the second result first without changing either delay."),"2,1",T("ترتیب آرگومان‌های انتظار را عوض کن.","Reverse the arguments of WhenAll."),["WhenAll(first, second)","WhenAll(second, first)"]),
  q(T("آیا علامت لغو همهٔ کارها را به اجبار متوقف می‌کند؟","Does cancellation force every task to stop?"),T(["خیر، عملیات باید همکاری کند","بله فوراً","سرور را دوباره راه می‌اندازد"],["No, operations must cooperate","Yes, immediately","It restarts the server"]),T("کد باید به علامت توجه کند.","A token carries a signal that code must observe.")));
lessons.at(-1).trace=T("کار اول طولانی‌تر است ولی در خروجی اول می‌آید. برای آزمایش لغو پیش از انتظار متد لغو منبع را صدا بزن. تأخیر علامت را می‌بیند و قسمت دریافت خطا پیام توقف را می‌نویسد.","The first task takes longer but is listed first. To test cancellation call Cancel on the source before awaiting. Delay observes the token and the catch prints Stopped.");
lessons.at(-1).searchTitles=["Wait for several tasks and cancel","انتظار چند کار و لغو"];

// 65
addLesson(T("وضعیت مشترک و ایمنی هم‌زمانی","Shared state and thread safety"),11,
  T("برنامهٔ وب هم‌زمان به چند نفر پاسخ می‌دهد. اگر دو درخواست عدد قبلی یکسانی را بخوانند و یک مقدار جدید یکسان بنویسند، یک افزایش گم می‌شود. این مشکل وضعیت رقابتی نام دارد.|متد ~Interlocked.Increment~ یک عدد را در یک عملیات تقسیم‌ناپذیر تغییر می‌دهد. برای تغییرهای وابسته از قفل کوتاه و یک شیء قفل مشترک استفاده کن.","A web app can serve many people at once. Two requests might read the same old counter and write back the same new number. This is called a race condition.|Interlocked.Increment updates one integer as a single operation. Use a short lock around related changes that must happen together. All callers must use the same lock object."),
  "int last = 0;\nint Next() => Interlocked.Increment(ref last);\nConsole.WriteLine(Next());\nConsole.WriteLine(Next());",
  T("درون قفل نمی‌توانی ~await~ بنویسی. چند فرایند سرور برای شناسهٔ یکتا به مرجع مشترکی مثل پایگاه داده نیاز دارند.","Do not await inside a lock. Multiple server processes need a shared authority such as a database for unique IDs."),
  edit(T("شناسه‌ها را پس از ۴۰ شروع کن.","Start the sequence after ID 40."),"41\n42",T("متد افزایش مقدار تازه را پس می‌دهد.","Increment returns the new value."),["last = 0","last = 40"]),
  q(T("متد افزایش چه چیزی را محافظت می‌کند؟","What does Increment protect?"),T(["یک تغییر عدد صحیح","کل تراکنش پایگاه داده","همهٔ فراخوانی‌های بعدی"],["One integer update","An entire database transaction","All future method calls"]),T("یک محل حافظه را به صورت تقسیم‌ناپذیر تغییر می‌دهد.","It changes a single storage location atomically.")));
lessons.at(-1).trace=T("اینجا شمارنده را پشت سر هم صدا می‌زنیم تا مقدارهای برگشتی را ببینیم. این آزمایش رقابت واقعی چند نخ را شبیه‌سازی نمی‌کند. سرویس پایانی از این روش برای شناسهٔ یکتا در یک فرایند استفاده می‌کند.","This browser example calls the counter in order. It shows the returned values, not a race simulation. The final API uses this pattern for unique IDs within one process.");
lessons.at(-1).searchTitles=["Shared state and thread safety","وضعیت مشترک و ایمنی هم‌زمانی"];

chapter(T("ابزارهای دات‌نت و ارتباط با وب","Projects, HTTP and data access"),'Server','orange',T('راهنمای مایکروسافت','Microsoft Learn'),ms+'dotnet/core/extensions/');

// 66
addLesson(T("پروژه، بسته و ارجاع","Projects, packages and references"),9,
  T("راهکار چند پروژه را برای ابزار ساخت و ویرایشگر کنار هم می‌گذارد. هر پروژه نسخهٔ هدف دات‌نت و وابستگی‌های کد را مشخص می‌کند. ارجاع پروژه کد یک پروژهٔ دیگر و ارجاع بسته کتابخانهٔ منتشرشده در NuGet را در دسترس می‌گذارد.|فایل ~project/Library.Tests/Library.Tests.csproj~ را ببین. تست‌ها به پروژهٔ وب و بسته‌های آزمون وابسته‌اند. بازیابی بسته‌های لازم را می‌گیرد و ساخت کد را بررسی می‌کند.","A solution groups projects for an editor and the build tools. A project defines the target framework and what its code depends on. A project reference uses another project in the same codebase. A package reference fetches a published library from NuGet.|Open ~project/Library.Tests/Library.Tests.csproj~. The tests reference the API project and use test packages. Restore reads those declarations and gets missing packages. Build then checks the code."),
  "dotnet sln project/Library.slnx list\ndotnet restore project/Library.slnx\ndotnet build project/Library.slnx --no-restore",
  T("نسخهٔ بسته را سازگار با نسخهٔ هدف انتخاب کن. عبارت ~using~ بسته را نصب نمی‌کند.","Use a package version compatible with the target framework. A using directive alone cannot install a package."),
  gap(T("بسته‌های اعلام‌شده در راهکار را دریافت کن.","Fetch the packages declared in the solution."),"dotnet ___ project/Library.slnx",["restore","new","clean"],T("این مرحله را پیش از ساخت بدون بازیابی انجام بده.","Do this before building with no restore.")),
  q(T("کدام مورد دو پروژهٔ محلی را به هم وصل می‌کند؟","Which item links two local projects?"),T(["ProjectReference","PackageReference","Namespace"],["ProjectReference","PackageReference","Namespace"]),T("تست‌ها از راه ارجاع پروژه به کد سرویس دسترسی دارند.","The tests depend on the API source through a project reference.")),"Terminal");
lessons.at(-1).trace=T("از پوشهٔ اصلی راهنما اجرا کن. فرمان اول دو پروژه را نشان می‌دهد. دومی وابستگی‌ها را می‌گیرد و سومی بدون بازیابی دوباره پروژه را می‌سازد.","Run from the guide root. The first command shows the two projects. The second restores dependencies. The last builds without restoring a second time.");
lessons.at(-1).searchTitles=["Projects, packages and references","پروژه، بسته و ارجاع"];

// 67
addLesson(T("خواندن درخواست و پاسخ وب","Read an HTTP conversation"),10,
  T("پروتکل وب شکل پیام میان مشتری و سرور را مشخص می‌کند. درخواست شامل روش، مسیر، سربرگ‌ها و گاهی بدنه است. پاسخ کد وضعیت، سربرگ و معمولاً بدنه دارد.|روش دریافت برای خواندن و روش ارسال در این مثال برای ساخت کتاب است. ~Content-Type~ قالب بدنهٔ ارسالی و ~Accept~ قالب دلخواه پاسخ را بیان می‌کند. JSON قالب داده است.","HTTP describes messages between a client and a server. A request has a method, a path, headers and sometimes a body. A response has a status, headers and often a body.|GET reads a resource. POST asks the collection to create one here. Content-Type describes the submitted body. Accept tells the server what the client wants back. JSON is a format for the data, not the transport."),
  "POST /books HTTP/1.1\nHost: 127.0.0.1:5182\nContent-Type: application/json\nAccept: application/json\n\n{\"title\":\"Emma\"}",
  T("کدهای بازهٔ ۲۰۰ موفقیت، ۴۰۰ مشکل درخواست و ۵۰۰ ناتوانی سرور در پردازش را نشان می‌دهند.","2xx means success, 4xx indicates a problem with the request and 5xx means the server failed to handle it."),
  gap(T("سربرگ بیان‌کنندهٔ قالب بدنهٔ ارسالی را انتخاب کن.","Name the header that describes the body you send."),"___: application/json",["Content-Type","Location","Host"],T("این سربرگ نوع محتوا را مشخص می‌کند.","It describes the type of content.")),
  q(T("کلمهٔ Emma در کدام بخش است؟","Which part contains Emma?"),T(["بدنهٔ درخواست","کد وضعیت","نشانی میزبان"],["Request body","Status code","Host"]),T("دادهٔ کتاب در بدنهٔ متنی قرار دارد.","The JSON body carries the new book data.")),"HTTP");
lessons.at(-1).trace=T("خط خالی سربرگ‌ها را از بدنهٔ درخواست جدا می‌کند. برای امتحان نمونه، پروژهٔ نهایی را اجرا کن و درخواست را در ~project/requests.http~ ببین. شناسهٔ تازه در پاسخ است.","In the sample request the blank line separates headers from the JSON body. Run the final API to try the request in ~project/requests.http~. The new ID appears in the response.");
lessons.at(-1).searchTitles=["Read an HTTP conversation","خواندن درخواست و پاسخ وب"];

// 68
addLesson(T("طول عمر سرویس‌ها در دات‌نت","Service lifetimes in .NET"),9,
  T("سرویس شیئی است که ساختنش را به چارچوب می‌سپاریم. ثبت به ظرف وابستگی‌ها می‌گوید آن را چطور بسازد. هنگام درخواست نمونه، ظرف شیء مناسب را می‌دهد.|نوع گذرا در هر درخواست نمونه تازه می‌سازد. نوع محدوده‌دار معمولاً در طول یک درخواست وب ثابت می‌ماند. نوع یگانه در کل برنامه مشترک است. سرویس بلندعمر نباید زمینهٔ دادهٔ یک درخواست را در خود نگه دارد.","A service is an object your code asks the framework to supply. Registration tells the container how to build it. Resolution means requesting an instance.|Transient creates a new instance per resolution. Scoped normally gives the same instance within one web request. Singleton shares one across the app. A service that outlives a request should not capture its scoped database context."),
  "builder.Services.AddTransient<LabelMaker>();\nbuilder.Services.AddScoped<LoanService>();\nbuilder.Services.AddSingleton<BookStore>();",
  T("زمینهٔ داده معمولاً عمر یک درخواست را دارد. خود پایگاه می‌تواند داده‌ها را پس از آن نگه دارد.","A database context is usually scoped. The database itself can keep the records beyond that scope."),
  gap(T("برای هر درخواست وب یک سرویس امانت در نظر بگیر.","Use one LoanService per HTTP request."),"builder.Services.___<LoanService>();",["AddScoped","AddTransient","AddSingleton"],T("طول عمر مربوط به محدودهٔ درخواست را انتخاب کن.","Choose the lifetime tied to the request scope.")),
  q(T("کدام طول عمر یک مخزن را بین درخواست‌ها به اشتراک می‌گذارد؟","Which lifetime shares one store across requests?"),T(["Singleton","Scoped","Transient"],["Singleton","Scoped","Transient"]),T("یک نمونه تا توقف میزبان قابل استفاده است.","The same instance can be used until the host stops.")),"ASP.NET Core");
lessons.at(-1).trace=T("این‌ها سه نمونهٔ ثبت در سازندهٔ وب‌اند. مخزن حافظه‌ای نمونه باید بین درخواست‌ها اطلاعات را نگه دارد. ساخت مخزن تازه برای هر درخواست، کتاب‌های قبلی را از دید درخواست بعدی خارج می‌کند.","These are alternative registrations for a web builder. The sample store must keep data between requests. Creating a new store for every request loses earlier additions.");
lessons.at(-1).searchTitles=["Service lifetimes in .NET","طول عمر سرویس‌ها در دات‌نت"];

// 69
addLesson(T("کلید، رابطه و تغییر ساختار داده","Keys, relationships and migrations"),10,
  T("کلید اصلی یک ردیف را مشخص می‌کند. کلید خارجی به ردیفی در جدول دیگر اشاره دارد. چند امانت با ~BookId~ به یک کتاب می‌رسند. ویژگی پیمایشی در کد سی‌شارپ این ارتباط را دنبال می‌کند.|مهاجرت در چارچوب داده تغییر ساختار پایگاه را ثبت می‌کند. در پروژه‌ای جدا با پایگاه پایدار، بستهٔ طراحی و ابزار خط فرمان، ~dotnet ef migrations add AddLoans~ تغییر پیشنهادی را می‌سازد. آن را پیش از اجرای ~dotnet ef database update~ روی پایگاه تمرینی بررسی کن.","A primary key identifies one row. A foreign key refers to a row in another table. Many loans can refer to one Book through BookId. A navigation property lets C# follow that relationship.|EF Core migrations describe changes to a database structure as your model evolves. In a separate persistent project with the design package and dotnet-ef, ~dotnet ef migrations add AddLoans~ creates a proposed change. Inspect it before using ~dotnet ef database update~ on your practice database."),
  "class Loan\n{\n    public int Id { get; set; }\n    public int BookId { get; set; }\n    public required Book Book { get; set; }\n}",
  T("نمونهٔ همراه ساختار موقت را با ~EnsureCreated~ می‌سازد. تمرین مهاجرت را در پروژهٔ جدا انجام بده.","The shipped SQLite demo creates a temporary schema with EnsureCreated. Keep migrations in a separate project."),
  gap(T("نام قراردادی کلید خارجی کتاب را بنویس.","Name the foreign key for the Book reference by convention."),"public int ___ { get; set; }",["BookId","Title","LoanDate"],T("نام ویژگی مربوط به کتاب را با شناسه ترکیب کن.","Combine the navigation name with Id.")),
  q(T("دو امانت می‌توانند به یک کتاب اشاره کنند؟","Can two loans refer to one book?"),T(["بله، با شناسهٔ کتاب مشترک","خیر باید همهٔ شناسه‌ها یکسان باشند","فقط با عنوان خالی"],["Yes, with the same BookId","No, IDs must all match","Only if the titles are empty"]),T("شناسهٔ خود امانت‌ها متفاوت است ولی کلید خارجی می‌تواند مشترک باشد.","The two loan IDs are distinct even when their foreign keys match.")),"EF Core");
lessons.at(-1).trace=T("شناسهٔ امانت و شناسهٔ کتاب دو نقش متفاوت دارند. اگر هر دو مجموعه در مدل باشند، ~db.Loans.Select(x => x.Book.Title)~ می‌تواند به اتصال جدول‌ها تبدیل شود.","Loan.Id identifies a loan. Loan.BookId points to a book. A query like ~db.Loans.Select(x => x.Book.Title)~ can become a join when the model includes both sets.");
lessons.at(-1).searchTitles=["Keys, relationships and migrations","کلید، رابطه و تغییر ساختار داده"];

// 70
addLesson(T("خواندن سرویس وب با سی‌شارپ","Read an API from C#"),11,
  T("کلاس مشتری وب درخواست می‌فرستد. در پروژهٔ وب پیش از ساخت، با ~AddHttpClient~ یک مشتری نام‌دار ثبت کن. کارخانه را به سرویس تزریق کن و با ~CreateClient~ و همان نام مشتری بساز.|متد خواندن JSON درخواست دریافت می‌فرستد، موفقیت را بررسی می‌کند و متن را به نوع خواسته‌شده تبدیل می‌کند. این سرویس آرایه‌ای از کتاب‌ها می‌دهد. نشانهٔ لغو فراخواننده را هم عبور بده.","HttpClient sends requests from C#. In a web project, register a named client with AddHttpClient before Build. Inject IHttpClientFactory in a service or endpoint and use CreateClient with that name.|GetFromJsonAsync sends GET, checks for a successful response and reads JSON as the requested type. Here the server returns Book objects, so the client expects an array of Book. Pass the caller’s cancellation token."),
  "static async Task<Book[]> ReadAsync(IHttpClientFactory factory, CancellationToken ct)\n{\n    using var client = factory.CreateClient(\"library\");\n    var url = \"http://127.0.0.1:5182/books\";\n    return await client.GetFromJsonAsync<Book[]>(url, ct) ?? [];\n}",
  T("اگر باید وضعیت خطا را جدا بررسی کنی اول ~GetAsync~ را به کار ببر.","Use GetAsync first if you need to inspect a specific failure status before reading JSON."),
  gap(T("دریافت و تبدیل متن به شیء را در یک فراخوانی انجام بده.","Choose a method to fetch and read JSON in one call."),"await client.___<Book[]>(url, ct)",["GetFromJsonAsync","PostAsync","ToString"],T("نام متد با روش دریافت شروع می‌شود.","The name starts with the GET method.")),
  q(T("چرا آرایهٔ کتاب می‌خواهیم؟","Why request Book[]?"),T(["پاسخ فهرست کتاب‌هاست","عنوان عدد است","دریافت همیشه آرایه می‌دهد"],["The response is a list of books","The title is a number","GET always returns arrays"]),T("نوع باید با شکل پاسخ هماهنگ باشد.","Match the expected type to the response shape.")),"ASP.NET Core");
lessons.at(-1).trace=T("این متد در پروژهٔ وب مشتری با فضای نام ~System.Net.Http.Json~ قرار می‌گیرد. اول ~builder.Services.AddHttpClient(\"library\");~ را ثبت کن و سرویس نهایی را راه بینداز. آزمایشگاه مرورگر درخواست شبکه نمی‌فرستد.","The example is a method inside a separate web client project using System.Net.Http.Json. Register ~builder.Services.AddHttpClient(\"library\");~ first and start the final API. The browser lab cannot send this request.");
lessons.at(-1).searchTitles=["Read an API from C#","خواندن سرویس وب با سی‌شارپ"];

chapter(T("طراحی و مستندسازی API","API design and documentation"),'Network','blue',T('راهنمای مایکروسافت','Microsoft Learn'),ms+'aspnet/core/fundamentals/?view=aspnetcore-10.0');

// 71
addLesson(T("ویرایش و حذف منبع","Update and delete resources"),9,
  T("برای جایگزینی کامل در نشانی مشخص از ~PUT~ و برای تغییر بخشی از داده از ~PATCH~ استفاده کن. روش ~DELETE~ درخواست حذف است. در سی‌شارپ برای هر عملیات تابع جدا داریم.|برای آزمایش در نسخهٔ تمرینی پروژهٔ نهایی، متد ~public bool Remove(int id) => books.TryRemove(id, out _);~ را به مخزن اضافه کن. مسیر را پیش از اجرای میزبان بگذار. زیرخط مقدار حذف‌شده را کنار می‌گذارد.","Use PUT for a complete replacement at a known URL and PATCH for a defined partial change. DELETE asks to remove the resource. In C# each operation gets a separate handler.|The sample below is a companion to the final API. Add a method ~public bool Remove(int id) => books.TryRemove(id, out _);~ to BookStore. Put the route before Run. The underscore discards the removed value."),
  "app.MapDelete(\"/books/{id:int}\", (int id, BookStore store) =>\n{\n    if (!store.Remove(id)) return Results.NotFound();\n    return Results.NoContent();\n});",
  T("فقط روی دادهٔ تمرینی امتحان کن. در برنامهٔ مشترک واقعی پیش از تغییر باید مجوز را بررسی کنی.","Try this only with practice records. A real shared API must check permission before changes."),
  gap(T("حذف موفق را بدون بدنه پاسخ بده.","Return success without a body for a completed deletion."),"return Results.___();",["NoContent","Created","BadRequest"],T("نتیجهٔ متناظر با ۲۰۴ را انتخاب کن.","Look for the result mapped to 204.")),
  q(T("کدام روش معمولاً کل منبع را در نشانی مشخص جایگزین می‌کند؟","Which verb normally replaces a complete resource at a known path?"),T(["PUT","GET","HEAD"],["PUT","GET","HEAD"]),T("این روش وضعیت مورد نظر منبع را بیان می‌کند.","PUT expresses the intended state at that URL.")),"ASP.NET Core");
lessons.at(-1).trace=T("حذف اول پاسخ بدون بدنهٔ ۲۰۴ می‌دهد و دومی ممکن است ۴۰۴ بگیرد. وضعیت نهایی در هر دو حالت نبودن منبع است. این معنی یکسان بودن اثر درخواست تکراری است.","The first deletion succeeds and returns 204 with no body. A second request can give 404. The resource is absent after either call. This is the idea of an idempotent operation.");
lessons.at(-1).searchTitles=["Update and delete resources","ویرایش و حذف منبع"];

// 72
addLesson(T("هویت و مجوز دسترسی","Identity and permissions"),10,
  T("احراز هویت مشخص می‌کند چه کسی درخواست می‌دهد. مجوزدهی بررسی می‌کند آن فرد اجازهٔ انجام کار را دارد یا خیر. خواننده‌ای که وارد شده ممکن است فقط اجازهٔ مشاهده داشته باشد.|در این قطعه فرض شده روش احراز هویت و ارائه‌دهندهٔ معتبر از قبل پیکربندی شده‌اند. سیاست را پیش از ساخت برنامه ثبت کن. پس از ساخت، احراز هویت را پیش از مجوزدهی قرار بده و سیاست را به مسیر متصل کن.","Authentication establishes who is calling. Authorization decides if that identity may do something. A signed-in reader can be allowed to read but still lack permission to edit.|This fragment assumes an authentication scheme and a trusted identity provider have already been configured. Register the policy before Build. After Build put authentication before authorization. Apply the policy to the endpoint."),
  "builder.Services.AddAuthorization(options =>\n    options.AddPolicy(\"Staff\", p => p.RequireAuthenticatedUser().RequireRole(\"Librarian\")));\n// After builder.Build()\napp.UseAuthentication();\napp.UseAuthorization();\napp.MapGet(\"/staff\", () => \"OK\").RequireAuthorization(\"Staff\");",
  T("نمونهٔ آموزشی ورود ندارد و برای اجرای محلی است. نقش ارسالی در بدنهٔ درخواست را مبنای اعتماد قرار نده.","The bundled teaching API has no sign-in. Keep it local. Never trust a role sent directly in the request body."),
  gap(T("سیاست تعریف‌شده را به مسیر وصل کن.","Apply the existing Staff policy to the route."),"app.MapGet(\"/staff\", () => \"OK\").___(\"Staff\");",["RequireAuthorization","WithName","CacheOutput"],T("فراخوانی الزام سیاست را انتخاب کن.","Choose the call that requires a policy.")),
  q(T("خواننده وارد شده اما نقش لازم را ندارد. کدام پاسخ معمول است؟","A signed-in reader lacks the required role. Which result is typical?"),T(["403","200","201"],["403","200","201"]),T("هویت معلوم است ولی شرط نقش برقرار نیست.","The caller is known but the role requirement fails.")),"ASP.NET Core");
lessons.at(-1).trace=T("قاعدهٔ اول هویت را بررسی می‌کند و نقش شرط دوم است. در API معمولاً ۴۰۱ یعنی احراز هویت لازم است و ۴۰۳ یعنی کاربر شناخته‌شده اجازه ندارد.","RequireAuthenticatedUser checks the identity. RequireRole adds a second rule. An API commonly gives 401 when authentication is required and 403 when a known user lacks access.");
lessons.at(-1).searchTitles=["Identity and permissions","هویت و مجوز دسترسی"];

// 73
addLesson(T("کنترلر و ویژگی‌های توصیفی","Controllers and attributes"),9,
  T("کنترلر چند عملیات وب را در یک کلاس کنار هم قرار می‌دهد. صفت داخل کروشه اطلاعاتی به کد می‌افزاید که چارچوب می‌خواند. صفت‌های مسیر و دریافت نشانی و روش را مشخص می‌کنند.|در یک پروژهٔ وب جدا، پیش از ساخت ~builder.Services.AddControllers();~ و پیش از اجرا ~app.MapControllers();~ را فراخوانی کن. نمونه را در فایل تازه بگذار. کلاس پایه ابزارهایی مثل پاسخ موفق را می‌دهد.","A controller groups HTTP actions in a class. A C# attribute in square brackets adds metadata that the framework can read. Route and HttpGet describe addresses and methods.|In a separate web project register ~builder.Services.AddControllers();~ before Build and call ~app.MapControllers();~ before Run. Put the sample in a new file. The base class supplies helpers such as Ok."),
  "using Microsoft.AspNetCore.Mvc;\n[ApiController]\n[Route(\"catalog\")]\npublic class CatalogController : ControllerBase\n{\n    [HttpGet(\"{id:int}\")]\n    public IActionResult Read(int id) => Ok(new { id });\n}",
  T("برای یک روش و مسیر یک مسئول تعیین کن. مسیرهای یکسان می‌توانند انتخاب را مبهم کنند.","Use one route owner for a method and path. Duplicating the same endpoint can make routing ambiguous."),
  gap(T("عملیات خواندن یک رکورد را مشخص کن.","Mark the action for reading a single record."),"[___(\"{id:int}\")]",["HttpGet","HttpPost","HttpDelete"],T("صفت مربوط به دریافت را انتخاب کن.","Use the GET attribute.")),
  q(T("کدام نشانی به کنترلر می‌رسد؟","Which address fits this controller?"),T(["/catalog/2","/books/2","/catalog/text"],["/catalog/2","/books/2","/catalog/text"]),T("پیشوند مسیر مشخص است و پارامتر باید عدد صحیح باشد.","The prefix is catalog and the parameter must be an integer.")),"ASP.NET Core");
lessons.at(-1).trace=T("مسیر کلاس و متد کنار هم نشانی ~/catalog/2~ را می‌سازند. اتصال مدل عدد ۲ را در پارامتر می‌گذارد. شیء بی‌نام ویژگی شناسه را پاسخ می‌دهد.","The controller path and method path combine to make ~/catalog/2~. Model binding sends the number 2 to the parameter. The anonymous object returns a property named id.");
lessons.at(-1).searchTitles=["Controllers and attributes","کنترلر و ویژگی‌های توصیفی"];

// 74
addLesson(T("پاسخ ساختاریافته برای خطا","Report errors with Problem Details"),10,
  T("مشتری هنگام خطا به پاسخ قابل پیش‌بینی نیاز دارد. قالب استاندارد جزئیات مشکل می‌تواند وضعیت، عنوان کوتاه و توضیح مناسب را در یک پاسخ بدهد.|برای اشتباه ورودی، پاسخ روشن ۴۰۰ بده. استثناهای غیرمنتظره را متمرکز مدیریت کن. در محیط مناسب سرویس ~builder.Services.AddProblemDetails();~ و میان‌افزار ~app.UseExceptionHandler();~ را پیش از مسیرها پیکربندی کن.","A caller needs a predictable response when a request fails. Problem Details is a standard shape for an HTTP error. It can include a status, a short title and details the client may use.|Use a clear 400 response for an input mistake. Handle unexpected exceptions centrally. For a web app register ~builder.Services.AddProblemDetails();~ and configure ~app.UseExceptionHandler();~ before the endpoints in the appropriate environment."),
  "app.MapGet(\"/search\", (int? limit) =>\n{\n    if (limit is null or < 1 or > 50)\n        return Results.Problem(statusCode: 400, title: \"Use a limit from 1 to 50\");\n    return Results.Ok(new { limit });\n});",
  T("جزئیات فنی را در گزارش داخلی بررسی کن. رد اجرای خطا و تنظیمات خصوصی را در پاسخ عمومی قرار نده.","Use internal logs for diagnostics. Keep stack traces and private configuration out of public responses."),
  gap(T("کد وضعیت ورودی نامعتبر را انتخاب کن.","Choose a status for invalid input."),"return Results.Problem(statusCode: ___, title: \"Invalid limit\");",["400","201","204"],T("مشتری می‌تواند ورودی را اصلاح کند.","The client can correct the supplied value.")),
  q(T("کدام مقدار معتبر است؟","Which value passes this guard?"),T(["50","51","0"],["50","51","0"]),T("هر دو مرز ۱ و ۵۰ پذیرفته می‌شوند.","The limits 1 and 50 are included.")),"ASP.NET Core");
lessons.at(-1).trace=T("در درخواست ~/search?limit=0~ شاخهٔ خطا و با مقدار ۵ شاخهٔ موفق اجرا می‌شود. پارامتر ~int?~ اجازه می‌دهد مقدار ارسال‌نشده تهی باشد.","The query ~/search?limit=0~ enters the invalid branch. A limit of 5 gives a success object. Binding a missing optional value to null is why the parameter is ~int?~.");
lessons.at(-1).searchTitles=["Report errors with Problem Details","پاسخ ساختاریافته برای خطا"];

// 75
addLesson(T("مستندسازی رابط با OpenAPI","Describe an API with OpenAPI"),11,
  T("برنامهٔ مشتری باید مسیرها، ورودی‌ها و پاسخ‌های ممکن را بشناسد. قالب OpenAPI آن‌ها را در سندی قابل خواندن برای ابزارها توصیف می‌کند. تیم می‌تواند قرارداد را مرور کند یا از آن برای ساخت مشتری کمک بگیرد.|در یک پروژهٔ وب جدا با دات‌نت ۱۰ نسخهٔ سازگار بستهٔ ~Microsoft.AspNetCore.OpenApi~ را نصب کن. مولد را پیش از ساخت ثبت کن و سند را در محیط توسعه در دسترس بگذار.","A web client needs to know paths, input types and possible responses. OpenAPI describes these in a machine-readable document. A team can review that contract and use it to create tools or client code.|For a separate .NET 10 web project, install a compatible Microsoft.AspNetCore.OpenApi package. Register the generator before Build and map the document in development. Run the app in the Development environment."),
  "var builder = WebApplication.CreateBuilder(args);\nbuilder.Services.AddOpenApi();\nvar app = builder.Build();\nif (app.Environment.IsDevelopment()) app.MapOpenApi();\napp.MapGet(\"/books\", () => new[] { \"Dune\" }).WithSummary(\"List books\");\napp.Run();",
  T("خلاصه رفتار را توضیح می‌دهد و اعتبارسنجی یا مجوزدهی را اجرا نمی‌کند.","WithSummary describes the action. It cannot enforce validation or permissions."),
  gap(T("مولد سند را ثبت کن.","Register the document generator."),"builder.Services.___();",["AddOpenApi","MapOpenApi","Run"],T("متد ثبت سرویس پیش از ساخت را انتخاب کن.","Choose the service registration before Build.")),
  q(T("سند چه چیزی را شرح می‌دهد؟","What does the document describe?"),T(["عملیات و شکل داده‌ها","همهٔ ردیف‌های فعلی","گذرواژهٔ سرور"],["API operations and data shapes","All current table rows","Server passwords"]),T("قرارداد مستقل از محتوای فعلی فهرست کتاب‌هاست.","OpenAPI describes a contract independently of the current list of books.")),"ASP.NET Core");
lessons.at(-1).trace=T("در محیط توسعه سند ~/openapi/v1.json~ را باز کن و مسیر و خلاصهٔ آن را پیدا کن. برای گرفتن داده باید خود ~/books~ را صدا بزنی.","Visit ~/openapi/v1.json~ in development and look for the path and its summary. The JSON describes the service. Call ~/books~ separately to get the data.");
lessons.at(-1).searchTitles=["Describe an API with OpenAPI","مستندسازی رابط با OpenAPI"];

// Display positions can change without altering bookmarks or existing URLs.
const byId=new Map(lessons.map(l=>[l.id,l]));
const original=chapters.slice(0,8), extras=chapters.slice(8);
chapters.splice(0,chapters.length,...original.flatMap((g,i)=>extras[i]?[g,extras[i]]:[g]));
chapters.forEach((g,i)=>g.id=i+1);
lessons.splice(0,lessons.length,...chapters.flatMap(g=>g.items.map(id=>byId.get(id))));
lessons.forEach((l,i)=>{l.number=i+1;l.previous=lessons[i-1]?.id;l.next=lessons[i+1]?.id});

// Expected results for the unedited console examples. The lab runs real code independently.
const exampleResults={
  "1": "Hello, World!",
  "2": "A\n5",
  "3": "Dune / 3",
  "4": "15",
  "6": "3\n2",
  "7": "Wait",
  "8": "Later",
  "9": "1\n2\n3",
  "10": "6\n0",
  "11": "Dune\n3",
  "12": "Emma\nDune\nAtlas",
  "13": "Missing",
  "14": "Bad number\nDone",
  "15": "20, 24",
  "16": "Dune",
  "17": "1",
  "18": "7",
  "19": "Ready",
  "20": "Dune\nEmma",
  "21": "Guest",
  "22": "2, 6, 10",
  "23": "Dune",
  "24": "Wait\nDune",
  "25": "Atlas: 1\nDune: 2",
  "26": "Missing",
  "27": "False\nFalse",
  "28": "Books: 3",
  "36": "True\nFalse",
  "41": "Shelf A",
  "42": "7.50",
  "43": "False",
  "44": "4",
  "45": "3",
  "46": "3\n2\n1",
  "47": "6\n12",
  "48": "2\n3",
  "49": "3/2",
  "50": "Wait",
  "51": "2",
  "52": "Ali\nEdit\n1",
  "53": "2,4,6",
  "54": "A=2\nB=1",
  "55": "3,4",
  "56": "1\n9",
  "57": "12",
  "58": "8\n7",
  "59": "4: Dune",
  "60": "Dune",
  "61": "readers",
  "62": "Dune\nEmma",
  "63": "2026-02-01\n48",
  "64": "1,2",
  "65": "1\n2"
};
for(const lesson of lessons) lesson.output=exampleResults[lesson.id];
