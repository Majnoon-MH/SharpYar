'use strict';
// Each open-ended checkpoint is independent of the automatically graded progress.
const checkpoints = [
  {prompt:T("عنوان و تعداد را در دو خط بخوان و یک برچسب همراه تعداد بساز. اگر به جای عدد کلمه وارد شد برنامه نباید متوقف شود.","Read a title and a count on two lines. Print a label with the total number of books. Handle a word in the count field without a crash."),
   verify:T("با ورودی Dune و ۳ خروجی ~Dune (3)~ و با ورودی سه به حروف، پیام Invalid بده. دلیل استفاده از ~TryParse~ را توضیح بده.","With Dune and 3, print Dune (3). With Dune and three, print Invalid. Explain why TryParse helps.")},
  {prompt:T("برای دو نسخه با قیمت ۴٫۲۵ برنامهٔ محاسبهٔ مبلغ بنویس. نوع مناسب را انتخاب کن و دو رقم اعشار نمایش بده.","Write a price calculator for two copies at 4.25 each. Choose a type and format the total with two decimal places."),
   verify:T("اول ۸٫۵۰ و با سه نسخه ۱۲٫۷۵ باید به دست بیاید. بگو چرا پسوند ~m~ را به کار بردی.","Check for 8.50. Change only the quantity to three and expect 12.75. Can you explain the m suffix?")},
  {prompt:T("متدی برای بررسی اجازهٔ امانت بنویس. سقف سه کتاب است و کارت باید فعال باشد.","Write a method that checks whether a member may borrow another book. The limit is three and the card must be active."),
   verify:T("کارت فعال با دو امانت مجاز است و با سه امانت مجاز نیست. کارت غیرفعال حتی با صفر امانت رد می‌شود.","Try an active card with 2 and 3 loans. Only the first passes. An inactive card with zero loans also fails.")},
  {prompt:T("در یک حلقه تعدادها را تا رسیدن به عدد منفی بخوان. تعداد ورودی‌های معتبر و مجموع آن‌ها را در یک تاپل پس بده.","Use a loop to process successive counts until a negative number ends the input. Return a tuple containing the number of valid entries and their sum."),
   verify:T("برای ورودی ~2, 0, 5, -1, 8~ جواب ~(3, 7)~ است. صفر معتبر است و عدد منفی و پس از آن را نباید جمع کنی.","For 2, 0, 5, -1, 8 the answer is (3, 7). Count zero. Stop before adding the negative number.")},
  {prompt:T("با دو شناسه یک جست‌وجوگر کتاب بساز. برای شناسهٔ درست نام و برای بقیه پیام روشن بده.","Build a lookup with two book IDs. Return a name for a known ID and a clear message for an unknown one."),
   verify:T("اولین شناسه را دو بار بخوان. هنوز باید موجود باشد. شناسهٔ ناموجود نباید استثنا ایجاد کند.","Look up the first ID twice. It should still be there. An absent key must not throw an exception.")},
  {prompt:T("شناسه‌های تکراری را حذف کن و بعد از مرتب‌سازی، صفحهٔ دوم با اندازهٔ دو را بده.","Remove duplicate IDs and sort them. Return the second page with two items per page."),
   verify:T("برای ~5, 2, 2, 1, 4~ پاسخ ۴ و ۵ است. مجموعهٔ خالی را هم امتحان کن. توضیح بده چرا حذف تکراری‌ها پیش از صفحه‌بندی است.","For 5, 2, 2, 1, 4 expect 4 and 5. Try an empty collection too. Explain why you remove duplicates before paging.")},
  {prompt:T("کلاسی برای کتاب بساز که موجودی فقط درون آن تغییر کند. متد امانت باید موفقیت یا شکست را بگوید.","Create a book with private control of its stock. A borrowing method must report success or failure."),
   verify:T("با یک نسخه شروع کن. دو درخواست باید به‌ترتیب درست و نادرست بدهند. موجودی با تکرار درخواست نباید از صفر کمتر شود.","Start with one copy. Two calls should return true then false. Stock must end at zero, even if the caller retries.")},
  {prompt:T("فقط پس از امانت موفق یک رویداد بفرست. تابعی را وصل کن که نام کتاب را ثبت کند.","Raise an event only when borrowing succeeds. Attach a handler that records the book title."),
   verify:T("با یک نسخه و دو درخواست، فقط یک خبر باید برسد. اشتراک را قطع کن و بررسی کن که دیگر خبری به تابع نرسد.","With one copy and two attempts, expect exactly one notification. Unsubscribe and check that later events no longer reach the handler.")},
  {prompt:T("فهرستی از رکوردهای کتاب را به JSON تبدیل کن. دوباره بخوان و عنوان‌های موجود را فهرست کن.","Turn a list of book records into JSON. Read it back, then list titles that have stock."),
   verify:T("عنوان و تعدادها را پیش و پس از تبدیل مقایسه کن. برای فهرست خالی نباید نامی در گزارش باشد.","Compare the titles and counts before and after the round trip. With an empty list your report must contain no book names.")},
  {prompt:T("دو گزارش با زمان انتظار متفاوت و نشانهٔ لغو مشترک بخوان. برای لغو پیام جداگانه نشان بده.","Load two reports with different delays and a shared cancellation token. Show a separate message if the user cancels."),
   verify:T("با وجود پایان زودتر کار کوتاه، ترتیب چاپ باید ترتیب درخواستی باشد. یک بار پیش از شروع و یک بار در حین انتظار لغو کن.","The shorter task can finish first but the printed results should follow your input order. Cancel once before starting and once during the wait.")},
  {prompt:T("نمونهٔ پایگاه را تغییر بده تا فقط کتاب‌های دارای دست‌کم دو نسخه را نشان بدهد. متن SQL را چاپ کن و بگو خواندن در کدام خط انجام می‌شود.","Modify the SQLite demo to show only books with at least two copies. Print the SQL and explain which line reads the rows."),
   verify:T("در شروع فقط Dune باید دیده شود. تغییر عنوان نباید تعداد را عوض کند. شناسهٔ ناموجود را هم امتحان کن.","The starting data should produce Dune alone. A title change must not change its stock. Try looking up a missing ID.")},
  {prompt:T("نوع‌های خواننده و امانت را در سی‌شارپ بنویس. کدام فیلدها باید از مشتری بیایند و کدام را سرور تعیین می‌کند؟","Sketch the C# types for a reader and a loan. Decide which fields belong in a create request and which values the server supplies."),
   verify:T("دو امانت می‌توانند خوانندهٔ مشترک داشته باشند ولی هر امانت شناسهٔ خودش را دارد. مشتری شناسهٔ داخلی سرور را انتخاب نمی‌کند.","Two loans can point to the same reader. Each loan needs its own ID. The client should not set the ID assigned by the server.")},
  {prompt:T("سرویس کتابخانه را راه بینداز و کتابی بساز. با نشانی برگشتی در سربرگ پاسخ، عنوان ثبت‌شده را بخوان.","Start the library API and add a new book. Use the Location response header to read the saved title."),
   verify:T("پاسخ ساخت ۲۰۱، خواندن ۲۰۰، عنوان خالی ۴۰۰ و شناسهٔ ناموجود ۴۰۴ است.","Check 201 on creation, 200 on the next read, 400 on a blank title and 404 for a missing ID.")},
  {prompt:T("یک مسیر تغییر اطلاعات ویژهٔ کارکنان طراحی کن. پیش از نوشتن تابع، ورودی‌ها، حالت‌های شکست و پاسخ موفق را یادداشت کن.","Design an endpoint that only library staff can change. List its inputs, failure cases and success response before writing the handler."),
   verify:T("تفاوت هویت نامشخص با نداشتن نقش را توضیح بده و پاسخ ورودی نامعتبر و رکورد ناموجود را مشخص کن.","Explain how a missing identity differs from a missing role. State how invalid input and a missing record should appear to the caller.")},
  {prompt:T("مسیر حذف را تکمیل کن و تستی بنویس که کتابی بسازد، دو بار حذف کند و دوباره آن را بخواند. پیش از انتشار محلی همهٔ تست‌ها را اجرا کن.","Finish the delete route and add a test that creates a book, deletes it twice and tries to read it. Run the entire test suite before publishing locally."),
   verify:T("به‌ترتیب انتظار ۲۰۱، ۲۰۴، ۴۰۴ و ۴۰۴ داشته باش. با دو کتاب هم امتحان کن تا مطمئن شوی حذف یکی به دیگری آسیب نمی‌زند.","Expect 201, 204, 404 and 404 in order. Then create a second book and confirm that deleting the first left it untouched.")}
];
function chapterProject(g){
  const item=checkpoints[g.id-1];
  return `<details class="checkpoint">
    <summary>${ico('Target',19)} ${T('پروژهٔ کوچک فصل','Chapter project')} ${ico('ChevronDown',17)}</summary>
    <p>${fmt(item.prompt)}</p>
    <h3>${T('چطور نتیجه را بررسی کنم؟','How to check your work')}</h3>
    <p>${fmt(item.verify)}</p>
    ${g.id<11?btn('#lab',T('محیط کدنویسی','Code lab')):`<a class="source" href="${g.id===11?'data-example/Program.cs':'project/Library.Api/Program.cs'}" target="_blank">${T('کد نمونه','Sample source')} ${ico('FileCode2',17)}</a>`}
  </details>`;
}
