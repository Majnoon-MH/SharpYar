using Microsoft.EntityFrameworkCore;

// Keep the connection open. Closing it deletes this in-memory database.
// با بسته شدن اتصال، این پایگاه دادهٔ درون حافظه پاک می‌شود.
await using var db = new LibraryDb();
await db.Database.OpenConnectionAsync();
await db.Database.EnsureCreatedAsync();
db.Books.AddRange(
    new Book { Id = 1, Title = "Dune", Count = 2 },
    new Book { Id = 2, Title = "Emma", Count = 0 },
    new Book { Id = 3, Title = "Atlas", Count = 1 }
);
await db.SaveChangesAsync();
db.ChangeTracker.Clear();

// Lesson 54. Build a query. Only ToListAsync reads the results.
// درس ۵۴. ابتدا پرس‌وجو را می‌سازیم و سپس نتایج را می‌خوانیم.
var query = db.Books
    .Where(b => b.Count > 0)
    .OrderBy(b => b.Id)
    .Select(b => b.Title);

Console.WriteLine(query.ToQueryString());
var titles = await query.ToListAsync();
Console.WriteLine("Before: " + string.Join(", ", titles));

// Lesson 55. Change the title and read from SQLite again.
// درس ۵۵. بعد از ویرایش، نتیجه را دوباره از پایگاه داده بخوان.
bool updated = await RenameAsync(db, 3, "World Atlas", CancellationToken.None);
Console.WriteLine("Updated: " + updated);
Console.WriteLine("After: " + string.Join(", ", await query.ToListAsync()));

static async Task<bool> RenameAsync(
    LibraryDb db, int id, string title, CancellationToken ct)
{
    if (string.IsNullOrWhiteSpace(title)) return false;
    var book = await db.Books.FindAsync(new object[] { id }, ct);
    if (book is null) return false;
    book.Title = title.Trim();
    await db.SaveChangesAsync(ct);
    return true;
}

class Book
{
    public int Id { get; set; }
    public required string Title { get; set; }
    public int Count { get; set; }
}

class LibraryDb : DbContext
{
    public DbSet<Book> Books => Set<Book>();
    protected override void OnConfiguring(DbContextOptionsBuilder options)
        => options.UseSqlite("Data Source=:memory:");
}