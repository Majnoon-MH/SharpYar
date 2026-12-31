<p align="center">
  <img src="assets/mark.svg" width="64" alt="SharpYar logo">
</p>

<h1 align="center">SharpYar | شارپ‌یار</h1>

<p align="center">
  <strong>Learn C# by building a library API</strong><br>
  15 chapters · 76 interactive lessons · 10 coding challenges · ASP.NET Core project
</p>

<p align="center">
  <a href="README.fa.md" lang="fa" dir="rtl"><strong>راهنمای فارسی</strong></a> · <a href="https://github.com/Majnoon-MH/SharpYar/archive/refs/heads/main.zip">Download ZIP</a>
</p>

![English learning path with a chapter list, progress and a daily challenge](docs/screenshots/dashboard-en.png)

If you know a little programming and have never written C#, start here. First you store a book title and a count. Later you find a book by its ID. By the end, you can explain how a web request reaches your C# code and write tests for a book that exists and one that is missing.

## Start in three steps

1. [Download the ZIP](https://github.com/Majnoon-MH/SharpYar/archive/refs/heads/main.zip) and extract the whole folder, or clone this repository.
2. Open [index.html](index.html) from the extracted folder in Chrome or Edge. Keep the scripts and the `assets` folder next to it. The lessons and C# console editor work offline without installing .NET.
3. Choose **English** at the top, then **Start learning**. Change the text inside the quotes in `Console.WriteLine("Hello, World!");` and press `Ctrl+Enter`. The first run can take a few seconds.

The guide opens in Persian on your first visit. Choose **فارسی** or **English** to switch languages at the same step. You can also open `index.html?lang=en` or `index.html?lang=fa` in the address bar. Both languages share your progress, saved lessons, notes and code in the same browser.

## From your first variable to a web API

| Chapter | Lessons | What you will practise |
| --- | --- | --- |
| 1 | 1–5 | Print a message, store values, read input and start a .NET project with Git. |
| 2 | 6–10 | Read a C# file, calculate prices, compare text, convert values and understand scope. |
| 3 | 11–15 | Use conditions, loops and methods to calculate late fees. |
| 4 | 16–20 | Pass arguments, work with references, return a tuple and name states with an enum. |
| 5 | 21–25 | Find books using arrays, lists, dictionaries and LINQ. Handle errors. |
| 6 | 26–30 | Remove duplicates, use a queue or stack, and group or page query results. |
| 7 | 31–35 | Model a book with classes, constructors, inheritance, interfaces and records. |
| 8 | 36–40 | Compare structs and classes. Use abstraction, generics, extension methods and events. |
| 9 | 41–45 | Handle missing values, use lambdas, read JSON and build a stock report with async code. |
| 10 | 46–50 | Debug problems, close streams, check dates, cancel tasks and protect shared data. |
| 11 | 51–55 | Validate input, pass in a service and see how EF Core turns LINQ into SQL. |
| 12 | 56–60 | Work with packages, HTTP, service lifetimes, database relationships and HttpClient. |
| 13 | 61–65 | Add a book through a Minimal API. Learn about middleware, settings, logs and caching. |
| 14 | 66–70 | Update and delete resources. Learn about permissions, controllers, errors and OpenAPI. |
| 15 | 71–76 | Separate responsibilities, test and publish your API, then create and debug your own project in VS Code. |

## Learn to write your own code

**Start with a sentence.** For example, “I have three books at 20 each. What should I pay?” Name the inputs, write the calculation and decide what to show. Open **Grammar** to see how C# puts these parts together.

- Change the variable and number in the live example. Notice which parts of the two lines change together.
- Look up a goal such as *store*, or select a symbol such as `=>`. In **C# sentence patterns**, replace each marked slot with your own choice.
- Open **One calculation from console to web**. Follow the same price rule through a calculation, named values, a function and an ASP.NET Core endpoint.

![Grammar guide with an interactive variable example and a searchable reference](docs/screenshots/grammar-en.png)

### Take one step at a time

Each lesson has a goal and a **How do I write it?** explanation. **Read one part at a time** shows a short section and remembers your place. Use **Show all text** whenever you want the whole page.

In console lessons choose **Write from scratch**. Read the problem, plan one line and type it in the blank editor. You can reveal a hint or check the syntax without replacing your work. Save a reminder in **My next step** and reopen the draft from **Saved**. These drafts are separate from practice answers.

![An independent writing problem with a blank editor and optional hints](docs/screenshots/writing-en.png)

## How to study

Read the example and predict the result. Follow the explanation one step at a time. Try the exercise before opening its hint. Finish the exercise and the quiz to earn 10 points.

- **53 console lessons** let you edit and run real C# in your browser. The editor checks your output. For `Console.ReadLine()`, open **Program input** and put each answer on its own line.
- **23 guided lessons** ask you to fill in missing code or commands. Use the local projects below to run the database and web examples.
- **15 chapter projects** ask you to solve a problem on your own. Expand **Chapter project** at the end of each chapter and use the checks to test your work. These projects are self-assessed.

In **lesson 25**, change the filter to include 8. The program sorts 8, 10 and 12, then doubles each value. The editor compares the output with `16, 20, 24`.

![Lesson 25 with the LINQ exercise, expected result and output from the editor](docs/screenshots/exercise-en.png)

In **Code lab**, start with an example or a blank file. Download your work as `Program.cs`. Try the ten coding challenges to test one function with several inputs. For example, the late fee challenge checks negative days, the last free day and the maximum fee.

<details>
<summary><strong>See the late fee challenge in dark mode</strong></summary>

![Late fee function and results of five test cases](docs/screenshots/challenge-en.png)

</details>

Press `/` to find a lesson. Use **Glossary** to look up words in either language and jump to a related lesson. Open **Saved** to see your notes and bookmarks.

**Progress stays in your browser.** Moving the file, using another browser or clearing browser data may make your saved work unavailable. Keep a separate copy of code you want to keep.

### On a phone

<p align="center">
  <img src="docs/screenshots/mobile-en.png" width="31%" alt="Mobile learning path">
  <img src="docs/screenshots/quiz-en.png" width="31%" alt="Quiz with an explanation of the correct answer">
  <img src="docs/screenshots/glossary-en.png" width="31%" alt="Glossary with links to lessons">
</p>

## Run the companion projects

Install the [.NET 10 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/10.0). Open a terminal in the folder that contains `index.html`. The first run needs internet access to get NuGet packages.

### Lessons 54 and 55 · From LINQ to SQL

The [EF Core example](data-example/Program.cs) shows the SQL for a query, reads available books from SQLite, and changes a title. Each run creates a fresh database in memory.

```sh
dotnet run --project data-example
```

Look for `Dune, Atlas` before the change and `Dune, World Atlas` after it. Find the line in C# that saves the change.

### Final chapter · Library API

The first command runs [eight unit and integration tests](project/Library.Tests/Tests.cs). The second starts the [library API](project/Library.Api/Program.cs) on your computer.

```sh
dotnet test project/Library.slnx
dotnet run --project project/Library.Api --urls http://127.0.0.1:5182
```

Open [the book list](http://127.0.0.1:5182/books) in your browser. Try the requests in [requests.http](project/requests.http).

| Request | Expected result |
| --- | --- |
| `GET /books` | List of books |
| `GET /books/1` | The first book, Dune |
| `GET /books/9999` | `404` for a missing ID |
| `POST /books` with `{"title":"Emma"}` | `201` and the address of the new book |

Press `Ctrl+C` to stop the server. It stores books in memory, so new books disappear when it stops. For lesson 75, add a route to delete a book and write a test for it.

### Lesson 76 · Start coding in VS Code

Open the last lesson for a six-step setup checklist. It covers [VS Code](https://code.visualstudio.com/docs/csharp/get-started), the .NET SDK, C# Dev Kit, creating a console project, editing `Program.cs`, running it and [using a breakpoint](https://code.visualstudio.com/docs/csharp/debugging). You can go there early when you want to move from the browser to a local project.

## Can I build a feature on my own?

Try adding a route to borrow a book. Return `404` if the book is missing and `409` if someone has already borrowed it. Test both cases and a successful loan. Explain which part of your code makes the decision and which part sends the HTTP response.

This course takes you through a first tested API. Plan more practice with persistent storage, full sign-in and permission checks, and operating a live service before using it with real users.

## Project files

| File or folder | Purpose |
| --- | --- |
| [index.html](index.html) and [style.css](style.css) | Page and responsive layout |
| [locale.js](locale.js) | Language choice and text direction |
| [course.js](course.js), [core.en.js](core.en.js) and [modules.js](modules.js) | Lessons, examples, exercises and quizzes |
| [glossary.js](glossary.js) and [checkpoints.js](checkpoints.js) | Bilingual terms and chapter projects |
| [patterns.js](patterns.js), [guide.js](guide.js), [setup.js](setup.js) | Writing goals, grammar, reference, independent prompts and VS Code lesson |
| [app.js](app.js) | Navigation, code editor, feedback and progress |
| [compiler](compiler/) and [assets](assets/) | Browser compiler using Roslyn and WebAssembly, fonts, icons, artwork and licenses |
| [data-example](data-example/) and [project](project/) | EF Core demo, library API and tests |

## Checking the guide

If you change the guide, you can run the [browser tests](tests/guide.cjs) with Node.js and Google Chrome. From the project folder run the following commands. Only the package installation needs internet access.

```sh
npm install --no-save --package-lock=false playwright-core
node tests/guide.cjs
```

The test opens the guide offline, checks progress across languages, runs the console examples and solutions, completes the quizzes and challenges, and checks both layouts at phone and desktop widths.

## Sources and credits

The [ASP.NET Core developer roadmap](https://github.com/moientajik/aspnetcore-developer-roadmap) helped shape the topics. The short lessons and immediate feedback were inspired by [Finca](https://finca.ir/).

For more detail, see Microsoft Learn on [C#](https://learn.microsoft.com/en-us/dotnet/csharp/), [EF Core](https://learn.microsoft.com/en-us/ef/core/get-started/overview/first-app), [Minimal APIs](https://learn.microsoft.com/en-us/aspnet/core/tutorials/min-web-api?view=aspnetcore-10.0) and [integration tests](https://learn.microsoft.com/en-us/aspnet/core/test/integration-tests?view=aspnetcore-10.0).

The repository includes licenses for [.NET](assets/dotnet-LICENSE.txt), [Roslyn](assets/Roslyn-LICENSE.txt), [Vazirmatn](assets/Vazirmatn-LICENSE.txt), [JetBrains Mono](assets/JetBrainsMono-LICENSE.txt) and [Lucide](assets/Lucide-LICENSE.txt), plus the [cover prompt](assets/cover-prompt.txt) and [screenshots](docs/screenshots/).
