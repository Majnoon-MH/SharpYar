using System.Collections.Concurrent;

var builder = WebApplication.CreateBuilder(args);
// یک مخزن مشترک برای همهٔ درخواست‌ها تا وقتی برنامه اجرا می‌شود
builder.Services.AddSingleton<BookStore>();
var app = builder.Build();

app.MapGet("/", () => Results.Redirect("/books"));
app.MapGet("/books", (BookStore store) => store.All());

app.MapGet("/books/{id:int}", (int id, BookStore store) =>
{
    var book = store.Find(id);
    return book is null ? Results.NotFound() : Results.Ok(book);
});

app.MapPost("/books", (NewBook input, BookStore store) =>
{
    if (!TitleRules.Valid(input.Title))
        return Results.BadRequest(new { error = "Title must have 2 to 80 characters." });

    var book = store.Add(input.Title!.Trim());
    return Results.Created($"/books/{book.Id}", book);
});

// تمرین پایانی را پیش از این خط اضافه کنید
app.Run();

public record NewBook(string? Title);
public record Book(int Id, string Title);

public static class TitleRules
{
    public static bool Valid(string? text) => text?.Trim().Length is >= 2 and <= 80;
}

public class BookStore
{
    private readonly ConcurrentDictionary<int, Book> books = new();
    private int lastId;
    public BookStore() => Add("Dune");
    public Book[] All() => books.Values.OrderBy(b => b.Id).ToArray();
    public Book? Find(int id) => books.GetValueOrDefault(id);
    public Book Add(string title)
    {
        var book = new Book(Interlocked.Increment(ref lastId), title);
        books[book.Id] = book;
        return book;
    }
}

public partial class Program { }
