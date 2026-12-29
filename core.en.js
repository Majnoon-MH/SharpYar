'use strict';
// Preserve the IDs of the first release so notes, bookmarks, drafts and links survive.
const englishChapters=[
 ['Getting started with C#','Tour of C#'],
 ['Decisions, loops and methods','C# statements'],
 ['Collections and queries','C# collections'],
 ['Object-oriented programming','Object-oriented fundamentals'],
 ['Practical C# skills','Asynchronous programming'],
 ['From C# to a data service','EF Core tutorial'],
 ['Web APIs with ASP.NET Core','Minimal API tutorial'],
 ['Test and deliver your API','Integration tests']
];
if(english) chapters.forEach((g,i)=>{[g.title,g.ref]=englishChapters[i]});
const coreTranslations=[
  { // 1
    title:"Your first C# program",
    text:"C# is the language you write. .NET supplies tools and ready-made code. A compiler checks your text and turns it into instructions that .NET can run. This page has both tools built in. Click Run code.|A console is a text window. ~Console~ names a .NET class, a group of related tools. The dot selects one of them. ~WriteLine~ is a method, a named action. The parentheses hold what you give it. The quotes mark the start and end of some text.|A statement is one complete instruction. Here it ends in ~;~. Remove it and run again. The compiler points to the problem with ~CS1002~. Put it back before you continue.",
    tip:"Case matters. Write ~WriteLine~ with two capital letters. Use straight double quotes around the text.",
    prompt:"Change the message to ~Hello, C#!~ and run the code.",hint:"Replace only ~World~ with ~C#~ inside the quotes.",
    quiz:q("Where does the second message appear after two calls to ~Console.WriteLine~?",["On the next line","Beside the first message","In place of the first message"],"Each call ends the current line. Use ~Console.Write~ to stay on the same line."),
    trace:T("سی‌شارپ زبان نوشتن برنامه است. کامپایلر کد را بررسی و به دستورهای قابل اجرا برای دات‌نت تبدیل می‌کند. این صفحه هر دو ابزار را دارد. خط ~Console.WriteLine(2 + 3);~ را اضافه کن. حالا دور ~2 + 3~ نقل‌قول بگذار. در حالت اول برنامه جمع را حساب می‌کند و در حالت دوم خود متن را چاپ می‌کند.","The compiler reads the quotes, but only the characters between them reach the output. Add ~Console.WriteLine(2 + 3);~ below the first line. Now put quotes around ~2 + 3~. Why does the second version show symbols instead of 5?")
  },
  { // 2
    title:"Variables and types",
    text:"A variable gives a name to a value. In ~int books = 4;~ the type ~int~ means a whole number. ~books~ is the name and 4 is its starting value. The compiler uses the type to check what you can do with the value.|Choose ~string~ for text, ~bool~ for true or false, and ~decimal~ for prices. The letter ~m~ in ~12.5m~ marks a decimal number. The quotes around ~\"A\"~ tell C# this is text.|Declare a variable once. To change it later, use its name alone. In ~books = books + 1~ C# works out the right side before storing it in the variable on the left.",
    tip:"With ~var books = 4;~ the compiler works out the type from 4. The type stays ~int~.",
    prompt:"Start with nine books. After adding one, shelf A should have ten.",hint:"Change the number on line two. The next line already adds one.",
    quiz:q("Which type fits a yes or no answer about a book being on loan?",["bool","decimal","int"],"A ~bool~ has exactly two values, ~true~ and ~false~."),
    trace:T("برنامه را از بالا به پایین بخوان. قفسه نام A را می‌گیرد و تعداد ابتدا ۴ است. خط بعدی ۴ به‌علاوهٔ ۱ را در همان متغیر می‌گذارد. دو دستور چاپ به‌ترتیب A و ۵ را نشان می‌دهند. به‌جای عدد، متن ~\"five\"~ را به تعداد نسبت بده و خطای نوع داده را بخوان.","Read the program in order. The shelf stores A. The count starts at 4. The new value is 4 + 1, so the two calls print A and 5. Try assigning ~\"five\"~ to the count and read the type error.")
  },
  { // 3
    title:"Build a label with strings",
    text:"A string is a sequence of text. A book label needs the title and shelf number in one message. Put ~$~ before the opening quote to let C# fill in values between braces. This is called string interpolation.|The expression ~{title}~ inserts the current title. Try ~{shelf + 1}~ in the second pair of braces. C# works out the value for the message only. It does not update the shelf.|Use ~Length~ to count UTF-16 units and ~Trim()~ to remove spaces at the ends. Strings cannot change in place. Keep the new string that a method returns.",
    tip:"Single quotes mark one ~char~ such as ~'A'~. Double quotes mark a ~string~ such as ~\"A\"~.",
    prompt:"Label the book ~Atlas~ on shelf 7. Keep the same spacing.",hint:"Change the first two values. Keep a space on each side of the slash.",
    quiz:q("What prints if you remove ~$~ from the original message?",["{title} / {shelf}","Dune / 3","A compiler error"],"Without ~$~ the braces and names are ordinary text."),
    trace:T("ابتدا نام و شماره جای عبارت‌های داخل آکولاد می‌نشینند. ممیز و فاصله‌ها عیناً چاپ می‌شوند. بعد از امتحان کردن ~{shelf + 1}~ با دستور جداگانه‌ای ~shelf~ را چاپ کن. هنوز ۳ است چون مقدار جدیدی به آن نداده‌ای.","First the two expressions become Dune and 3. The slash and spaces are literal text. Print ~shelf~ again after trying ~{shelf + 1}~. It still holds 3.")
  },
  { // 4
    title:"Read and convert input",
    text:"Put a value in Program input before running. ~Console.ReadLine()~ reads one line as text, even when you type digits. If no line is left, it returns ~null~, meaning no value. The question mark in ~string?~ allows this case.|Use ~int.TryParse~ to check if the text is a whole number that fits an ~int~. It returns a yes or no answer and puts the number in ~count~ through the ~out~ parameter.|The ~if~ line asks whether conversion worked. If so, the next line multiplies by the price. Otherwise the ~else~ line gives another path. Try ~two~ as input.",
    tip:"A negative number can pass conversion. A real order also needs a check that the quantity is positive.",
    prompt:"Use input 3. Change the unit price from 5 to 8. The total should be 24.",hint:"Change the number after the multiplication sign.",
    quiz:q("What does the example print for ~abc~?",["Invalid","0","abc"],"Conversion fails, so C# follows the ~else~ path."),
    trace:T("ورودی ۳ ابتدا یک رشته است. پس از تبدیل، عدد ۳ داخل ~count~ قرار می‌گیرد و حاصل ضرب آن در ۵ برابر ۱۵ می‌شود. برای دیدن دلیل تبدیل، خروجی ~\"3\" + \"5\"~ را با ~3 + 5~ مقایسه کن. اولی متن‌ها را کنار هم می‌گذارد و دومی عددها را جمع می‌کند.","For input 3, conversion puts the number 3 in count, then 3 times 5 gives 15. Compare ~\"3\" + \"5\"~ with ~3 + 5~. One joins text and the other adds numbers.")
  },
  { // 5
    title:"Start a .NET project and use Git",
    text:"The console examples run here. To work on your computer, open a terminal in an empty folder. The first command checks the SDK, the tools that build programs. Install the .NET 10 SDK from Resources if needed. Run each line separately.|The template creates a folder called ~Shelf~. The command ~cd~ enters it. Open ~Program.cs~ in an editor, paste the first example, save and run ~dotnet run~. The ~.csproj~ file tells .NET how to build this project.|Git remembers earlier versions of your work. With Git installed, the last three lines start a repository, create an ignore list and stage files. Check ~git status~. After setting your Git name and email, save a snapshot with ~git commit -m \"First program\"~.",
    tip:"Use ~dotnet build~ to check the code without starting it. Keep the generated ~bin~ and ~obj~ directories out of Git.",
    prompt:"Choose the template for a console project.",hint:"The word after ~new~ names the project template.",
    quiz:q("Which command builds and starts your project?",["dotnet run","git init","dotnet --version"],"Run starts the program. The version option prints the tool version. Git init creates a local repository."),
    trace:T("ترمینال جایی برای دستورهایی مثل ~cd~ است و فایل سی‌شارپ محل نوشتن ~Console.WriteLine~ است. اگر ابزار دات‌نت می‌گوید پروژه را پیدا نمی‌کند، فهرست فایل‌ها را با ~dir~ ببین. پوشهٔ فعلی باید فایلی با پسوند ~.csproj~ داشته باشد.","The terminal accepts commands such as ~cd~. The C# editor accepts statements like ~Console.WriteLine~. If .NET cannot find a project, list the current folder and look for the file ending in ~.csproj~.")
  },
  { // 6
    title:"Arithmetic and remainders",
    text:"You have 17 books and space for 5 per box. When both sides of ~/~ are integers, C# drops the fractional part toward zero. The ~%~ operator gives the remainder.|Three full boxes use 15 books. Two remain. To keep the fraction, convert one number before dividing, for example ~(double)books / size~.|Multiplication, division and remainder come before addition and subtraction. Parentheses let you say which part should happen first.",
    tip:"Dividing an integer by zero fails. Check the box size first.",
    prompt:"Keep 17 books and put four in each box.",hint:"Change ~size~ from 5 to 4.",
    quiz:q("What is ~7 / 2~ in C#?",["3","3.5","4"],"Both numbers are integers. Use ~7.0 / 2~ to keep the fraction."),
    trace:T("برای کنترل پاسخ، تعداد بسته‌های کامل را در اندازهٔ هر بسته ضرب کن و باقی‌مانده را جمع کن. در نمونه ~3 * 5 + 2~ دوباره ۱۷ می‌شود. حالا ۱۵ کتاب را امتحان کن. وقتی آخرین بسته دقیقاً پر شود باقی‌مانده صفر است.","You can check the answer by multiplying the number of full boxes by their size, then adding the remainder. For the original values, ~3 * 5 + 2~ gives 17 again.")
  },
  { // 7
    title:"Conditions and decisions",
    text:"A loan needs an active card and a count below the limit. Use ~&&~ when both conditions must be true. Use ~||~ when one true condition is enough.|Comparisons such as ~<~, ~>=~ and ~==~ give a ~bool~. The operator ~!~ reverses that answer. One equals sign assigns a value. Two compare values.|An ~if~ checks the value between parentheses. Braces group the instructions for that path. Change ~active~ and see which message prints.",
    tip:"With ~a && b~, C# skips ~b~ when ~a~ is false. This is called short-circuit evaluation.",
    prompt:"Increase the limit from three to four. A member with three loans should be allowed one more.",hint:"Change only the upper limit in ~loans < 3~.",
    quiz:q("How do you check that the count is exactly zero?",["loans == 0","loans = 0","loans > 0"],"Two equals signs compare the values."),
    trace:T("در شرط اول عضویت معتبر است. شرط دوم می‌پرسد آیا ۳ از ۳ کوچک‌تر است. خیر، پس پیام انتظار چاپ می‌شود. تعداد ۲ و ۳ و ۴ را جداگانه امتحان کن تا تفاوت مرز مجاز را ببینی.","The first check passes. The second asks whether 3 is smaller than 3. It is not, so you get Wait. Try counts 2, 3 and 4 with the original limit.")
  },
  { // 8
    title:"Choose a result with switch",
    text:"A book can be late, due today or due later. A ~switch~ expression maps the number of days to one of these messages. It checks patterns from top to bottom.|Each line has a pattern and a result separated by ~=>~. The pattern ~< 0~ accepts any negative number. The second matches exactly zero. The last pattern ~_~ accepts anything left.|Since the whole expression gives a value, you can store it in ~message~. The semicolon after the closing brace ends that assignment.",
    tip:"Put the general case last. A pattern that can never be reached will cause a compiler error.",
    prompt:"Set the number of days so the book is due today.",hint:"Look at the pattern that matches zero.",
    quiz:q("What happens for ~days = -2~?",["Late","Today","Later"],"The first pattern matches because negative two is less than zero."),
    trace:T("با دو روز باقی‌مانده، هیچ‌یک از دو الگوی اول جور نیست و نوبت به خط آخر می‌رسد. پیش از آن ~1 => \"Tomorrow\",~ را اضافه کن. مقدارهای ۱ و ۲ را امتحان کن و ببین چگونه ترتیب الگوها پاسخ را تعیین می‌کند.","With two days left, the first two checks fail and the last one wins. Add ~1 => \"Tomorrow\",~ before the last line. Test with one day and with two.")
  },
  { // 9
    title:"Repeat with for and while",
    text:"A loop repeats a block. A ~for~ header has three parts. The first sets a starting value once. The middle tests whether another turn is allowed. The last changes the counter after each turn.|Here ~i++~ adds one. Because the condition says ~i <= 3~, the number 3 also prints. Change it to ~i < 3~ and predict the last line.|Use ~while~ when the number of turns depends on a condition. For example ~while (n > 0) { n--; }~ counts down. Use ~break~ to leave a loop and ~continue~ to skip to the next turn.",
    tip:"Before running a loop, name the starting value, the last allowed value and what changes each time.",
    prompt:"Print the even numbers from 2 through 6 on separate lines.",hint:"Start at 2, stop after 6 and use ~i += 2~.",
    quiz:q("How often does the body of a ~while~ loop run if its condition starts false?",["Zero times","Once","Until the program closes"],"The condition is checked before the first turn."),
    trace:T("شمارنده را روی کاغذ دنبال کن. در ۱ و ۲ و ۳ شرط برقرار است و دستور چاپ اجرا می‌شود. در ۴ شرط رد می‌شود و حلقه پایان می‌یابد. اگر شمارنده تغییر نکند ممکن است حلقه تمام نشود. در این حالت از دکمهٔ توقف اجرا استفاده کن.","Follow the counter. At 1, 2 and 3, the check passes and the body runs. At 4 the condition fails. If the counter never changes the loop may never stop. The Stop button can end a run.")
  },
  { // 10
    title:"Functions and return values",
    text:"Write the fee rule once so you can reuse it. ~Fee~ is the name of a local function. ~days~ is its parameter, a name for the value that arrives when you call it. In ~Fee(3)~, 3 is the argument.|The type before the name tells us what the function returns. ~return~ ends this call and sends its answer back. A function with ~void~ returns no value.|The early return keeps a fee from going below zero. A function defined as part of a class is a method. You have already called one named ~WriteLine~.",
    tip:"A parameter like ~days~ belongs to the function. You cannot read it outside that function.",
    prompt:"Charge five units per late day. Keep the result zero for negative days.",hint:"Change only the multiplication in the function.",
    quiz:q("What does ~Fee(0)~ return?",["0","2","-1"],"The first condition includes zero, so the function exits before multiplication."),
    trace:T("عبارت ~Console.WriteLine(Fee(3))~ را از داخل به بیرون بخوان. ابتدا تابع با ورودی ۳ عدد ۶ را برمی‌گرداند. سپس دستور چاپ این عدد را نشان می‌دهد. اگر فقط ~Fee(3);~ بنویسی، نتیجه حساب می‌شود ولی چیزی چاپ نمی‌شود.","Think of ~Console.WriteLine(Fee(3))~ from the inside out. First work out ~Fee(3)~. Replace that call with 6, then print it. Calling the function alone would calculate a result without displaying it.")
  },
  { // 11
    title:"Arrays and positions",
    text:"An array keeps items of one type in order. ~string[]~ means that each position holds a string. After creation you can replace a title, but the array has a fixed length.|Positions start at zero. In a three-item array, the valid indices are 0, 1 and 2. ~Length~ gives the count.|Use ~titles[^1]~ to read the last item. Going past the end causes an ~IndexOutOfRangeException~ when the code runs.",
    tip:"You will return an array from a web endpoint later. ASP.NET Core can turn it into a JSON list.",
    prompt:"Show the last title instead of the first. Keep the count.",hint:"Use index 2 or count back from the end.",
    quiz:q("What is the last index of a four-item array?",["3","4","5"],"Indices go from zero through length minus one."),
    trace:T("سه خانه بکش و بالای آن‌ها از صفر تا دو بنویس. عنوان Dune در خانهٔ صفر است. پیش از چاپ خانهٔ دوم بنویس ~titles[1] = \"Atlas\";~. محتوای خانهٔ شمارهٔ یک عوض می‌شود ولی تعداد خانه‌ها همچنان سه است.","Draw three boxes and write the indices above them. Dune is in box 0. Try ~titles[1] = \"Atlas\";~ before printing box 1. Its value changes but the total stays 3.")
  },
  { // 12
    title:"Lists and foreach",
    text:"An array is awkward when readers can add books at any time. A ~List<string>~ can grow. The name inside the angle brackets says what kind of item is allowed.|Use ~Add~ to append an item and ~Remove~ to take away the first matching item. The ~Count~ property gives the current number of items.|A ~foreach~ loop places the next title in ~book~ on each turn. Finish adding or removing items before walking this list.",
    tip:"~books.Contains(\"Emma\")~ checks for an item without removing it.",
    prompt:"Remove ~Dune~ before the loop.",hint:"Call ~books.Remove(\"Dune\");~ after adding the new title.",
    quiz:q("Which expression tells you how many items the list holds?",["books.Count","books.Length","books.Add"],"A list has Count. An array has Length."),
    trace:T("تعداد ابتدا دو است. افزودن Atlas آن را پس از Dune قرار می‌دهد و حلقه سه عنوان می‌بیند. یک عنوان را دو بار حذف کن و مقدار بازگشتی ~Remove~ را چاپ کن. اگر نسخهٔ دیگری باقی نمانده باشد بار دوم پاسخ نادرست می‌گیری.","Count starts at two. Adding Atlas puts it after Dune. The loop now sees three strings. Try removing a title twice. The second call returns false if no copy is left.")
  },
  { // 13
    title:"Look up a book by key",
    text:"A dictionary connects each key to a value. Use the book ID as the key so you can look up the title directly.|In ~Dictionary<int, string>~ the first type describes the key and the second describes the value. Setting ~map[7]~ adds a missing key or replaces the old value.|Use ~TryGetValue~ for a key that may be missing. The method tells you whether it found the key and puts the result in the ~out~ variable. Lookup normally takes constant time on average.",
    tip:"Reading ~map[9]~ directly when the key is missing causes an exception. Later you will turn a failed lookup into a 404 response.",
    prompt:"Add ~Emma~ with key 9 before the lookup.",hint:"Follow the example for key 7.",
    quiz:q("What does ~map[7] = \"Atlas\";~ do if key 7 already exists?",["Replaces its old value","Creates a second key 7","Clears the dictionary"],"Assignment with brackets updates that key."),
    trace:T("نمونه مقدار را زیر کلید ۷ ذخیره می‌کند ولی سراغ ۹ می‌رود. جست‌وجو ناموفق است و شاخهٔ دوم اجرا می‌شود. فقط عدد جست‌وجو را به ۷ عوض کن. حالا نام Dune را می‌بینی.","The example writes key 7 but asks for 9. The failed lookup takes the else path. Change only the lookup to 7, and it prints Dune.")
  },
  { // 14
    title:"Handle errors with try and catch",
    text:"An exception reports a problem during execution. ~int.Parse~ cannot turn the word ~ten~ into digits. When it throws, the rest of that block is skipped.|Put the risky operation in ~try~. A ~catch~ names the type of error you know how to handle. The ~finally~ block runs on normal exit and during exception handling.|Try one valid and one invalid value. Notice which message appears both times. Use ~TryParse~ for normal input mistakes.",
    tip:"Handle only errors you can act on. An empty catch hides useful clues.",
    prompt:"Fix the text so the program prints 20 and then the final message.",hint:"Put the digits 10 inside the quotes.",
    quiz:q("Which block is skipped when conversion succeeds?",["catch","finally","try"],"A successful conversion throws no exception. The finally block still runs."),
    trace:T("کامپایلر مشکلی با واژهٔ ten ندارد چون رشته‌ای معتبر است. خطا هنگام اجرای تبدیل رخ می‌دهد. دستور ضرب کنار گذاشته می‌شود و به‌ترتیب پیام خطای عدد و پیام پایان را می‌بینی. این تفاوت خطای زمان اجرا و خطای کامپایل است.","A compiler can accept this program because ten is legal text. The failure happens only when Parse reads it. For the original input the two lines are Bad number and Done.")
  },
  { // 15
    title:"Filter and sort with LINQ",
    text:"LINQ lets you build a query in small steps. ~Where~ keeps items that pass a test. In ~x => x >= 10~ the name ~x~ stands for one number at a time.|~OrderBy~ sorts from low to high. ~Select~ maps each item to a new value. The original prices stay unchanged.|Many queries wait until you read their results. ~ToArray()~ reads the results now. ~string.Join~ builds one line with a separator between the items.",
    tip:"Try ~OrderByDescending~ for high to low. Later the same style of query will read database rows.",
    prompt:"Lower the limit to 8. Include 8 before doubling each number.",hint:"Only change the test in ~Where~.",
    quiz:q("Which method keeps items that pass a test?",["Where","Select","OrderBy"],"Where filters. Select changes the value or shape of each item."),
    trace:T("بعد از فیلتر، ۱۲ و ۱۰ می‌مانند. مرتب‌سازی ترتیب را به ۱۰ و ۱۲ تبدیل می‌کند. در پایان دو برابرشان یعنی ۲۰ و ۲۴ را می‌بینی. اگر قبل از فیلتر دو برابر کنی، حتی عدد ۸ به ۱۶ می‌رسد و از مرز ۱۰ عبور می‌کند.","After filtering, 12 and 10 remain. Sorting gives 10 and 12. Doubling produces 20 and 24. If you double first, the original 8 becomes 16 and can pass a different test.")
  },
  { // 16
    title:"Classes, objects and properties",
    text:"A class defines what an object can hold and do. A book has a title. Each use of ~new Book~ creates a separate object from that definition.|A property is a named part of the object. In ~Title~, ~get~ allows reading and ~set~ allows writing. Use the dot in ~book.Title~ to access it.|Create another book with another title. The objects stay separate unless both variables point to the same object.",
    tip:"In a file with top-level statements, put the program steps above class definitions. Class and property names normally start with capital letters.",
    prompt:"After making the book, set its title to ~Emma~ with a separate statement.",hint:"Assign to ~book.Title~ before printing.",
    quiz:q("What does ~new Book()~ create?",["An instance of the class","A property name","An array of books"],"The class defines the common shape and new creates an object."),
    trace:T("در تعریف کلاس مقدار اولیهٔ عنوان رشتهٔ خالی است. هنگام ساختن شیء، بخش داخل آکولاد مقدار را به Dune تغییر می‌دهد. شیء را فقط با ~new Book()~ بساز و ببین چرا یک خط خالی چاپ می‌شود.","The empty string in the class is the starting value. The initializer sets the title to Dune before the next statement reads it. Remove the initializer and try ~new Book()~ to see the default.")
  },
  { // 17
    title:"Constructors and safe changes",
    text:"A stock count must never be negative. A constructor runs when an object is made. It has the class name and no return type. It sets the starting state.|With ~private set~, other code can read Copies but only the class can set it. ~Borrow~ reduces it when at least one copy is available.|This is encapsulation. The rule and the data it protects live together. Call Borrow several times and watch the count stop at zero.",
    tip:"~Math.Max~ takes the larger number. A negative starting value becomes zero.",
    prompt:"Borrow once more before printing. Leave the constructor unchanged.",hint:"Call ~book.Borrow();~ a second time.",
    quiz:q("Why can code outside this class not write ~book.Copies = -2;~?",["The setter is private","Integers cannot be negative","The class has a constructor"],"The public getter allows reading. The private setter limits writing."),
    trace:T("دستور ~new Stock(2)~ سازنده را با مقدار ۲ صدا می‌زند. بزرگ‌تر از میان صفر و ۲ همان ۲ است. یک امانت آن را به ۱ می‌رساند. حالا با منفی ۳ شروع کن و هم مقدار پس از سازنده و هم شرط قبل از کم کردن را بررسی کن.","~new Stock(2)~ calls the constructor with 2. The maximum of 0 and 2 is 2. One loan leaves 1. Try starting with negative 3 and follow both checks.")
  },
  { // 18
    title:"Inheritance and different behavior",
    text:"Printed books and digital books are both items, but their loan periods can differ. The colon in ~EBook : Item~ means EBook inherits from Item.|The word ~virtual~ lets a child class replace the behavior of a method. Use ~override~ in the child to supply its version.|The variable has type Item but the actual object is an EBook. For a virtual method, the object determines which behavior runs. This is polymorphism.",
    tip:"Use inheritance when one type really is a kind of the other. When a class only needs a service, it can hold a reference to it instead.",
    prompt:"Give electronic books 21 days without changing the base rule.",hint:"Change the return value on the override line.",
    quiz:q("How many days does ~new Item()~ give?",["14","7","0"],"An Item object uses the original method."),
    trace:T("کامپایلر اول بررسی می‌کند نوع پایه متد ~Days~ را دارد یا خیر. هنگام اجرا شیء واقعی از نوع کتاب الکترونیکی است، پس پیاده‌سازی مربوط به آن عدد ۷ را برمی‌گرداند. این دو تصمیم در دو زمان مختلف گرفته می‌شوند.","The compiler checks whether Item has a Days method. At run time, the EBook object selects the version that returns 7. Both steps matter when you read code through a base type.")
  },
  { // 19
    title:"Interfaces as contracts",
    text:"The loan code needs to send a message. It should work with a screen now and an email sender later. An interface describes the action the caller needs.|The ~INotice~ contract declares ~Send~. It says what input is required and what it returns. ~Screen~ supplies the code that performs the action.|The calling code only knows Send. It can stay the same when the way you display a message changes.",
    tip:"An interface name usually starts with a capital I. A class can implement more than one interface.",
    prompt:"Change Screen so it adds ~Book: ~ before the message.",hint:"Join the label and ~text~ with ~+~ inside WriteLine.",
    quiz:q("What can replace Screen without changing the contract?",["Another class implementing INotice","A class named Screen2 with no interface","A constant string"],"Any object implementing INotice can be used through that interface."),
    trace:T("پیام Ready از محل فراخوانی به پارامتر ~text~ می‌رسد. کلاس دومی با همین رابط بنویس که در متد خود ~text.ToUpperInvariant()~ را چاپ کند. در خط اول فقط شیء را عوض کن. خط ارسال پیام بدون تغییر کار می‌کند.","Follow the message Ready from the call to the text parameter. Try adding a second class that implements Send by printing ~text.ToUpperInvariant()~. Replace the object on the first line.")
  },
  { // 20
    title:"Records and generic types",
    text:"A record is useful for data that travels between parts of an app. This record creates two properties. Two records of the same type compare by the values of their members.|Use ~with~ to make a copy with selected changes. The first title stays unchanged. A reference to a mutable child object can still be shared between copies.|In ~Box<T>~, T stands for a type chosen later. In ~Box<Book>~ the value must be a Book. This is a generic type.",
    tip:"Try putting a string in a ~Box<int>~. The compiler catches the mismatch.",
    prompt:"Change only the second title to ~Atlas~. Keep the first one.",hint:"Change the title inside the with expression.",
    quiz:q("What type is ~box.Value~ in this example?",["Book","string","int"],"Book replaces T when this box is created."),
    trace:T("از جعبه شروع کن. ویژگی ~Value~ تو را به کتاب دوم می‌رساند. سپس ~Title~ رشتهٔ Emma را برمی‌گرداند. هر نقطه یک مرحله است. به همین دلیل نوع مقدار داخل جعبه کتاب است اما نتیجهٔ عبارت کامل رشته است.","Start at box. Value takes you to the second Book. Title then takes you to the string Emma. Each dot moves one step, so the final expression is a string even though Value is a Book.")
  },
  { // 21
    title:"Missing values and null",
    text:"Sometimes you do not know a reader’s name yet. ~string?~ says this reference may have no value. With nullable checks enabled, the compiler warns when a reference might be null.|Use ~?.~ to call Trim only when the name exists. Otherwise the expression gives null. The ~??~ operator supplies a fallback for null.|Replace null with ~\"\"~. An empty string exists, so the fallback does not run. Use ~string.IsNullOrWhiteSpace~ to check for null, empty text or spaces.",
    tip:"A final ~!~ can silence a warning. It does not create an object at run time.",
    prompt:"Use ~\"  Sara  \"~ as the name and observe the cleaned result.",hint:"Replace null on the second line.",
    quiz:q("Which operator supplies a fallback for null?",["??","?.","&&"],"When the left side of ?? is null, C# evaluates the right side."),
    trace:T("سه ورودی را امتحان کن. مقدار تهی نام مهمان می‌دهد. چند فاصله بعد از پاک‌سازی به رشتهٔ خالی تبدیل می‌شوند. نام میان فاصله‌ها به نام پاک‌شده تبدیل می‌شود. در فرم وب باید دربارهٔ پذیرش هر سه حالت تصمیم بگیری.","Check three inputs. Null gives Guest. Spaces become empty text. A name with outer spaces becomes the clean name. Decide which cases your web form should accept.")
  },
  { // 22
    title:"Functions as values and lambdas",
    text:"Two branches may charge different late fees. Keep the rule in a variable that holds a function. ~Func<int, int>~ takes one integer and gives one integer back.|In ~days => days * 2~ the name before the arrow is the input. The expression after it produces the result. This short function is a lambda. ~Select(fee)~ uses it once for each value as you read the results.|The last type in ~Func~ is always the result. Use ~Action<string>~ for a function that takes text and returns nothing.",
    tip:"A lambda can use variables outside it. Changing them before reading a query can change the results.",
    prompt:"Add a fixed charge of one after doubling each number of days.",hint:"Add one at the end of the lambda expression.",
    quiz:q("What does ~Func<string, int>~ return?",["int","string","void"],"The last type is the return type."),
    trace:T("به ~Select~ خود تابع را می‌دهی. اگر ~fee(3)~ بنویسی تابع همان‌جا اجرا می‌شود و عدد ۶ به دست می‌آید. پرس‌وجو به قاعده‌ای نیاز دارد که بتواند جداگانه روی ۱ و ۳ و ۵ اجرا کند.","Select receives the function itself. Writing ~fee(3)~ would run it once and pass the number 6. The query needs a rule it can apply to 1, 3 and 5.")
  },
  { // 23
    title:"Files and JSON",
    text:"Two programs can exchange data as text. JSON describes values using names, strings, numbers, arrays and objects. ~JsonSerializer.Serialize~ turns a Book into JSON. ~Deserialize<Book>~ reads that text and builds a Book.|In a desktop console project, ~File.WriteAllText(\"book.json\", json)~ writes the text to a file. ~File.ReadAllText(\"book.json\")~ reads it later. The browser example works in memory.|Outside data may be invalid or contain null. The sample reads the title with ~?.~ in case there is no object.",
    tip:"WriteAllText replaces an existing file. Practice with a new name in a test folder.",
    prompt:"Print the JSON text itself instead of the restored title.",hint:"Print the variable named ~json~.",
    quiz:q("Which method turns JSON back into an object?",["Deserialize","Serialize","WriteAllText"],"Deserialization reads a text representation and creates an object of the requested type."),
    trace:T("خط اول نام‌های کتابخانه را در دسترس می‌گذارد. سپس متغیر ~book~ یک شیء، ~json~ یک رشته و ~copy~ شیء دیگری است. داشتن عنوان یکسان به این معنی نیست که هر دو متغیر به یک شیء اشاره می‌کنند.","The first line imports names from a library. Follow the three values that come next. Book is an object, json is a string, and copy is another object. Two objects can hold the same title.")
  },
  { // 24
    title:"Wait with async and await",
    text:"Reading a file or waiting for a service can take time. A ~Task<string>~ represents work that can finish with text. ~await~ lets the method pause without keeping a thread busy waiting.|~Task.Delay~ simulates a short wait. Calling FindAsync starts the work. The next line prints Wait. Code after ~await pending~ can continue once the result is ready.|The ~async~ keyword lets you use await in this method. It does not guarantee a separate thread.",
    tip:"Put the await inside a try block to handle a failure from the operation.",
    prompt:"Return ~Atlas~ from the search. Keep the order of the messages.",hint:"Change the string after return.",
    quiz:q("What type do you get from ~await pending~?",["string","Task<string>","bool"],"The task represents work. Awaiting this task gives the string it produced."),
    trace:T("فراخوانی جست‌وجو تا انتظار کوتاه پیش می‌رود و یک کار در حال انجام پس می‌دهد. پیام انتظار چاپ می‌شود و بعد با پایان کار نام کتاب را می‌گیری. محل ~await~ را جابه‌جا کن تا نقش ترتیب دستورهای خودت را در نتیجه ببینی.","Calling FindAsync reaches the delay and returns a task. Print Wait now. Later that task completes with Dune. Move the await earlier to see how the order of your own statements controls the output.")
  },
  { // 25
    title:"Mini project — stock report",
    text:"Build a report of available books. Each record has a title and a count. Before running, mark which records should appear.|First filter out empty stock with ~Where~. Use ~OrderBy~ to set the order and ~Select~ to format one line per record. These separate steps let you change just one rule at a time.|Set all counts to zero. The loop prints no rows. Try using ~Any()~ to show a message when there are no results.",
    tip:"Save this console example as Program.cs. Write a second report showing only titles that are out of stock.",
    prompt:"Sort by count from highest to lowest. Keep empty stock out.",hint:"Use ~OrderByDescending~ with Count instead of sorting by Title.",
    quiz:q("Which test keeps only books with no stock?",["b.Count == 0","b.Count > 0","b.Count != 0"],"Equality with zero selects empty stock."),
    trace:T("موجودی Emma صفر است و حذف می‌شود. در حالت اولیه Atlas زودتر چاپ می‌شود چون ترتیب بر اساس نام است. در حالت جدید Dune دو نسخه دارد و بالاتر می‌آید. شرط حذف کتاب ناموجود در هر دو گزارش ثابت است.","Emma has zero copies, so only Dune and Atlas remain. In the original query Atlas prints first because titles are sorted. With the new rule Dune comes first because it has two copies.")
  },
  { // 26
    title:"Find one book by ID",
    text:"An endpoint will receive an ID and return at most one book. Accept ~IEnumerable<Book>~ so the function works with an array or a list. It only needs to read items in order.|~FirstOrDefault~ finds the first matching book. If none matches, the default for this reference type is null. The return type ~Book?~ tells the caller to handle that case.|For now we print Missing. A web handler can turn the same result into an HTTP 404 response.",
    tip:"If duplicate matches should fail, ~SingleOrDefault~ throws when there is more than one.",
    prompt:"Pass the correct ID to find ~Emma~.",hint:"Check the ID of the second record.",
    quiz:q("What does Find return for an unknown ID?",["null","A book with ID zero","The first book"],"FirstOrDefault gives the default value for the reference type."),
    trace:T("شناسهٔ ۳ را به‌ترتیب با ۲ و ۴ مقایسه کن. هیچ‌کدام برابر نیستند. نتیجهٔ تهی باعث می‌شود دسترسی به عنوان رد شود و پیام جایگزین چاپ شود. برای شناسهٔ ۲ جست‌وجو در اولین کتاب متوقف می‌شود.","Compare ID 3 with 2, then with 4. Neither matches. The null result skips Title and picks Missing. If you ask for 2, the search stops at the first book.")
  },
  { // 27
    title:"Validate input with patterns",
    text:"A reader might send a missing title or a bad quantity. Put the rule in one method so you can test it in a console and reuse it on the web.|A property pattern like ~is { Count: > 0 }~ needs an object with a positive count. With ~&&~ the title is read only after that test passes.|~IsNullOrWhiteSpace~ returns true for null, empty text or spaces. The ~!~ operator reverses the result, so the title must have real content.",
    tip:"Check values below, at and above each boundary.",
    prompt:"Allow zero copies as well. Keep rejecting a blank title.",hint:"Use greater than or equal to zero.",
    quiz:q("What happens when the request itself is null?",["False","True","An error when reading Title"],"The property pattern fails. The second part is skipped."),
    trace:T("درخواست اول در بررسی تعداد رد می‌شود و نوبت به عنوان معتبرش نمی‌رسد. درخواست دوم تعداد مناسبی دارد اما عنوان آن فقط فاصله است. حالت سومی با نام واقعی و تعداد مثبت اضافه کن تا هر دو شرط برقرار شوند.","The first request fails on count, so its good title is never checked. The second passes the count test but fails on spaces. Try a third with a name and a positive count.")
  },
  { // 28
    title:"Constructor injection",
    text:"A library service needs a source of books. If it creates one itself, changing that source also changes the service. Instead, give the service a store through its constructor. This is dependency injection.|Shelf only knows ~IStore~. The program supplies a MemoryStore when it builds Shelf. A test could supply another store with known data.|In ASP.NET Core, ~builder.Services.AddScoped<IStore, MemoryStore>()~ tells the framework how to create that service. One instance is used for that registration within a scope, usually one HTTP request.",
    tip:"A singleton is shared for the life of an app. Shared changing data needs a plan for requests running at the same time.",
    prompt:"Change only the store so the report shows seven books.",hint:"Find Count in MemoryStore.",
    quiz:q("Which part asks directly for the IStore contract?",["The Shelf constructor","WriteLine","The string type"],"The constructor accepts the interface. It can receive different implementations."),
    trace:T("پارامتر و فیلد هم‌نام‌اند. در ~this.store = store~ نام سمت چپ به فیلد همین شیء اشاره دارد و نام سمت راست پارامتر ورودی است. پس از پایان سازنده هم متد گزارش به مخزن نگهداری‌شده در فیلد دسترسی دارد.","The parameter and field have the same name. In ~this.store = store~ the left name belongs to the object. The right name is the argument. Later Summary uses that stored object.")
  },
  { // 29
    title:"From LINQ to SQL with EF Core",
    text:"A service needs only the titles of available books. EF Core connects C# objects to database rows. A ~DbContext~ tracks work with a database. Here ~db.Books~ is a ~DbSet<Book>~, the starting point for our query.|A relational provider translates supported operations like Where and Select to SQL. The comment shows the idea. The exact SQL depends on the provider.|~ToListAsync~ runs the query. If you load everything before filtering, many extra rows can cross into memory. Inspect the SQL with ~query.ToQueryString()~ before running it.",
    tip:"From the guide folder run ~dotnet run --project data-example~. The first restore needs internet access. Change the count test to ~b.Count > 1~ and compare the results.",
    prompt:"Choose the method that filters before loading rows.",hint:"Keep all rows with stock.",
    quiz:q("Why use ~Select(b => b.Title)~ when you only need titles?",["Fetch only the data you need","Delete every book","Sort titles automatically"],"Select sets the columns to return. OrderBy controls the order."),
    trace:T("در دستور پایگاه داده ~WHERE~ ردیف‌ها و ~SELECT~ ستون‌ها را مشخص می‌کند. برای موجودی‌های ۲ و صفر و ۱ فقط دو ردیف باقی می‌ماند و از هر ردیف فقط عنوان خوانده می‌شود. نمونهٔ همراه پایگاه SQLite را در حافظه می‌سازد.","WHERE chooses rows. SELECT chooses columns. For stock counts 2, 0 and 1, two rows remain but each contains just a title. The sample uses an in-memory SQLite database.")
  },
  { // 30
    title:"Save changes and cancel work",
    text:"A web request supplies a new title. ~FindAsync~ looks up the primary key, the unique ID of a row. If there is no match it returns null, so check before editing.|This Book is a class with a writable Title property. EF Core tracks the object. After assignment, call ~SaveChangesAsync~ to send the change to the database.|A ~CancellationToken~ can signal that the caller no longer needs the result. Pass it to each async operation so the provider has a chance to stop work.",
    tip:"In ~data-example/Program.cs~ change ID 3 to 9 in the RenameAsync call. Run the project again. Each run starts with a new database.",
    prompt:"Choose the async method that saves the change.",hint:"Look for the method that writes tracked changes.",
    quiz:q("Why test ~book is null~ here?",["The ID may be missing","The title is always missing","Every ID is zero"],"If lookup fails the method returns before reading a property on null."),
    trace:T("با شناسهٔ ۳ عنوان Atlas به World Atlas تغییر می‌کند و اجرای دوبارهٔ پرس‌وجو مقدار ثبت‌شده را می‌خواند. شناسهٔ ۹ بدون ذخیره کردن، پاسخ نادرست می‌دهد. در سرویس واقعی عنوان را پیش از تغییر بررسی کن و عملیات هم‌زمان را روی یک نمونهٔ مشترک از زمینهٔ داده اجرا نکن.","With ID 3, the example changes Atlas to World Atlas. Running the query again shows the saved value. ID 9 returns false without saving. In a real service validate the title before the update.")
  },
  { // 31
    title:"Your first Minimal API",
    text:"Now the C# program will answer web requests. In a practice folder run ~dotnet new web -n BooksApi~. Enter BooksApi and replace Program.cs with this example.|The builder prepares settings and services. After Build, ~MapGet~ connects an address to a function. The final Run starts the host, which waits for requests.|Start it with ~dotnet run~. Copy the listening address from the terminal to your browser and add ~/books~. Stop the service with ~Ctrl+C~ in the terminal.",
    tip:"The browser sends a GET request. The framework turns the returned array into JSON.",
    prompt:"Create a route that reads the service status.",hint:"Opening a page sends GET.",
    quiz:q("What does the function after the route in MapGet do?",["Builds the response","Creates the project file","Starts the database"],"The function runs when the HTTP method and path match."),
    trace:T("ثبت مسیر و اجرای آن دو زمان متفاوت دارند. هنگام شروع برنامه، ~MapGet~ یک قاعده ثبت می‌کند. بعداً با هر درخواست مناسب، تابع آرایه را می‌سازد. یک مسیر دوم پیش از ~Run~ تعریف کن و ببین چگونه تغییر نشانی، پاسخ دیگری می‌دهد.","Registration and execution are separate. MapGet adds a rule when the app starts. The text array is created later, each time someone requests that path. Try adding a second path with a different message before Run.")
  },
  { // 32
    title:"Route parameters and 404",
    text:"A request such as ~GET /books/2~ asks for one book. The pattern ~{id:int}~ accepts a whole number at this position. ASP.NET Core passes that value to the parameter ~id~.|Add this code before ~app.Run()~ in the previous project. Open the route with 2 and then 9. Use the Network tab in browser developer tools to see the status.|When the book is missing, ~Results.NotFound()~ sends 404. ~Results.Ok~ returns status 200 and the data. The caller can understand the result without reading a message.",
    tip:"The exclamation mark reverses the lookup result. A path containing abc instead of an integer fails to match this route at all.",
    prompt:"Return the correct result for a valid ID with no matching book.",hint:"Tell the caller that the resource does not exist.",
    quiz:q("Which status is returned for ~/books/2~?",["200","404","500"],"The dictionary contains key 2, so the handler returns success."),
    trace:T("مسیر عدد ۲ را جدا می‌کند. جست‌وجو موفق است و Dune را در عنوان می‌گذارد. علامت تعجب نتیجه را برعکس می‌کند، پس شرط خطا رد می‌شود. در پایان دو ویژگی شناسه و عنوان به صورت یک شیء در پاسخ می‌آیند.","The route extracts 2. TryGetValue returns true and supplies Dune. The exclamation mark makes the failure branch false, so the last line returns an object with id and title.")
  },
  { // 33
    title:"POST data with a DTO",
    text:"To create a book the client sends JSON with a title to ~/books~. The NewBook type describes what the app accepts. A small object that carries data between layers is a data transfer object, or DTO.|This example replaces the whole program. Requests share a store, so we use a ConcurrentDictionary and an Interlocked counter. Blank text gets 400. A valid title is stored and gets 201 with a location.|See ~project/requests.http~ for sample calls to the final API. To read a new record you need a GET route using the same store.",
    tip:"The server chooses the ID. Leave fields that users should not change out of the input type.",
    prompt:"Which result sends status 201 and a location?",hint:"A new resource was created.",
    quiz:q("What status does a title made only of spaces receive?",["400","201","404"],"The title check runs before the record is created."),
    trace:T("بدنهٔ ~{\"title\":\" Emma \"}~ را تصور کن. شیء ورودی هنوز فاصله‌ها را دارد. پیش از ثبت، آن‌ها حذف می‌شوند. پاسخ شناسهٔ تعیین‌شده را می‌دهد و سربرگ ~Location~ نشانی مربوط به کتاب را به مشتری اعلام می‌کند.","Send ~{\"title\":\" Emma \"}~. The input object holds the original spaces. Trim removes them before storing Emma. The response includes the assigned ID. A Location header tells you where to look for it.")
  },
  { // 34
    title:"Middleware and settings",
    text:"A request can pass through several steps before it reaches the handler. Each step is middleware. Register one with ~app.Use~ to see the request and response.|Put this fragment after Build and before Run. It reads a name from configuration or uses a default. It sets a response header before the response starts.|Calling ~await next(context)~ passes control to the next step. When that step finishes, this method continues. Order matters because later code sees the work of earlier steps.",
    tip:"Try setting ~Library__Name~ as an environment variable. The double underscore stands for a level inside the configuration.",
    prompt:"Call the next part of the pipeline.",hint:"Use the second argument of the middleware function.",
    quiz:q("When does this code log the status?",["After the next step returns","Before adding the header","During compilation"],"The log call follows await next."),
    trace:T("فرض کن مرحلهٔ بعدی برای یک کتاب ناموجود پاسخ ۴۰۴ می‌دهد. نیمهٔ اول سربرگ را افزوده است و نیمهٔ دوم اکنون ۴۰۴ را ثبت می‌کند. اگر مرحلهٔ بعد را صدا نزنی، درخواست اصلاً به تابع جست‌وجوی کتاب نمی‌رسد.","Imagine the next step returns 404. The first half already added the header. The second half now logs 404. Forgetting to call next would stop the request before the book handler.")
  },
  { // 35
    title:"Logs and output caching",
    text:"Many readers may request the same report. An output cache keeps a copy of a response for a short time. Register the cache service before Build, then enable the middleware.|Here the response can be reused for ten seconds. Request the time twice quickly. Compare the values and the messages in the terminal. Try again after ten seconds.|~LogInformation~ records an event. A name inside braces such as ~{Time}~ lets logging tools keep that value as a named field.",
    tip:"Choose a short lifetime or clear the cache when readers must see recent changes.",
    prompt:"Register the output cache service before building the app.",hint:"Service registration usually starts with Add.",
    quiz:q("What is a cost of caching the time for ten seconds?",["The time may be old","The program runs only ten seconds","Every request rebuilds the app"],"A valid cached response can be reused without calling the function."),
    trace:T("در درخواست اول تابع زمان را می‌خواند و یک پیام ثبت می‌کند. اگر درخواست بعدی از کش پاسخ بگیرد، همان زمان را می‌بینی و تابع پیام تازه‌ای نمی‌نویسد. تعداد پیام‌های ترمینال را پیش و پس از پایان اعتبار کش مقایسه کن.","For a first request the handler reads the clock and logs once. A matching cache hit can give the same time with no extra handler log. Count the messages before and after the cache expires.")
  },
  { // 36
    title:"Separate responsibilities with SOLID",
    text:"A handler that checks titles, stores data and creates responses is hard to test. The single responsibility principle asks each part to have one main reason to change.|In the final project TitleRules owns the rule. The endpoint builds the HTTP result. BookStore keeps the books. Test just the rule in this example.|A change to the length limit affects one method. Depending on an interface in the earlier injection example also illustrates dependency inversion.",
    tip:"You can test a method with no web dependencies by passing boundary values directly.",
    prompt:"Change the rule to accept a one-letter title.",hint:"Lower the minimum length from two to one.",
    quiz:q("Which part needs editing if the length limit changes?",["TitleRules","The store","Host setup"],"The rule belongs in the validation class."),
    trace:T("دو فاصلهٔ اطراف Dune حذف می‌شوند و طول چهار در محدوده قرار می‌گیرد. عنوان A فقط یک حرف دارد و رد می‌شود. ورودی تهی را هم امتحان کن. الگو به یک عدد در محدوده نیاز دارد و مقدار تهی این شرط را ندارد.","Trim removes one space on each side of Dune. Four letters pass. A has one letter and fails. Also try null. The pattern needs a number in range, so no value fails the check.")
  },
  { // 37
    title:"Unit tests with xUnit",
    text:"A unit test checks one small behavior with known input and a clear expected result. The title rule needs no database or network. Open Library.Tests in the final project.|~Theory~ repeats the same test for different inputs. Each InlineData supplies a case. Call the method to get the actual result, then compare it with the expectation using ~Assert.Equal~.|From the project directory run ~dotnet test Library.Tests~. Change one expected value to see a failure. Put it back and run again.",
    tip:"Test one letter and two letters. The boundary catches mistakes between greater than and greater than or equal.",
    prompt:"Compare the expected and actual results.",hint:"Choose the method that checks equality.",
    quiz:q("What does this unit test check directly?",["The title rule","An HTTP response","Network speed"],"The test passes text directly into the method and reads a Boolean result."),
    trace:T("سه گام آزمون را جدا کن. ورودی مثلاً دو فاصله را آماده کن، متد بررسی را صدا بزن و در پایان نادرست بودن جواب را بسنج. اگر تست شکست خورد ابتدا مقدار مورد انتظار و واقعی را مقایسه کن و بعد سراغ تغییر کد برو.","Arrange an input like two spaces. Act by calling Valid. Assert that the result is false. Read a failing test by comparing its expected value with its actual value before changing code.")
  },
  { // 38
    title:"Integration tests with HttpClient",
    text:"Check the route, the handler and the response together. The test project uses ~Microsoft.AspNetCore.Mvc.Testing~. A ~WebApplicationFactory<Program>~ builds a test host for the app.|CreateClient provides a client connected to that host. GetAsync follows the real rules of the web application. Now the assertion checks a response status instead of a Boolean.|A public partial Program declaration in the API lets the tests name its entry point. The ~using var~ declarations release resources when the method ends.",
    tip:"Create a book with ~PostAsJsonAsync~. Read the returned Location using the same client.",
    prompt:"Send an asynchronous request to read the book.",hint:"Reading uses GET.",
    quiz:q("What does this test cover beyond calling the title rule?",["Routing and the HTTP response","No application code","Only the time taken"],"The request passes through multiple parts of the application."),
    trace:T("میزبان آزمایشی با کتاب Dune شروع می‌کند. شناسهٔ ۹۹۹۹ در آن وجود ندارد. اینجا دریافت خطای ۴۰۴ یعنی آزمون موفق بوده است چون دقیقاً همان رفتاری است که برای منبع ناموجود انتظار داشتیم.","The test host starts with Dune. There is no ID 9999, so the expected result is NotFound. A passing test here means the app handled the missing case as designed.")
  },
  { // 39
    title:"Build, test and publish",
    text:"Run these commands from the project directory. Restore gets required packages. Build compiles both projects in Release mode. The first restore needs internet access.|Test uses the build you just made because of ~--no-build~. Continue only after tests pass. Publish prepares the API files in the release directory.|Run ~dotnet release/Library.Api.dll~ on a computer with a compatible runtime. Continuous integration can repeat these checks every time shared code changes.",
    tip:"Publishing here creates files locally. A public deployment also needs hosting and configuration.",
    prompt:"Which command prepares files for deployment?",hint:"Look at the last command in the example.",
    quiz:q("Why run tests before publishing?",["To catch incorrect behavior","To store library data","To choose a domain"],"Code can compile successfully yet give the wrong answer."),
    trace:T("بعد از ساخت پروژه یک تست را تغییر بده. اگر با گزینهٔ ~--no-build~ تست بگیری هنوز خروجی قبلی را می‌سنجی. ابتدا دوباره پروژه را بساز یا این گزینه را بردار تا نتیجه مربوط به آخرین کد باشد.","Try changing a test after building. Running with no build still tests the old compiled code. Build again or drop the option before trusting that result.")
  },
  { // 40
    title:"Final project — library API",
    text:"Open the project folder in a terminal. The first command starts the API. Open a second PowerShell window for the remaining commands. The file ~requests.http~ also contains example requests.|Create a book and read it by ID. Try a one-letter title for 400 and a missing ID for 404. Find each behavior in ~Library.Api/Program.cs~. Data lives in memory and disappears when the server stops.|Add a delete method using ~TryRemove~ in the store. Map a DELETE endpoint. Return ~Results.NoContent()~ for success and ~Results.NotFound()~ if missing. Test deleting the same book twice. Expect 204 then 404.",
    tip:"A later project can replace the memory store with EF Core and SQLite. Run the same behavior tests against it.",
    prompt:"Which method maps a DELETE request?",hint:"Combine Map with the HTTP method.",
    quiz:q("Why do new books disappear after restarting the supplied server?",["The store lives in process memory","The title is a string","The response uses 201"],"A new process creates a new store. A database on disk could keep records across restarts."),
    trace:T("اول فهرست را بخوان. پس از ساخت کتاب، شناسهٔ برگشتی را یادداشت کن و بر اساس حدس نشانی نساز. همان کتاب را با شناسه بخوان و عنوان را مقایسه کن. با ~Ctrl+C~ سرویس را ببند. پس از راه‌اندازی دوباره همان شناسه را بخوان تا تفاوت حافظه و ذخیرهٔ پایدار را ببینی.","Start with GET. Record the assigned ID after POST instead of guessing it. Read that ID and compare the title. Stop with Ctrl+C. Repeat after restarting to tell the difference between storage in memory and storage on disk.")
  }
];
lessons.forEach((l,i)=>{
  const {title,text,tip,prompt,hint,quiz,trace}=coreTranslations[i];
  l.trace=trace;
  l.searchTitles=[title,l.title];
  if(english){
    Object.assign(l,{title,text,tip,quiz});
    Object.assign(l.task,{prompt,hint});
  }
});