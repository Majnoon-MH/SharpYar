using Microsoft.AspNetCore.Mvc.Testing;
using System.Net;
using System.Net.Http.Json;
using Xunit;

public class TitleTests
{
    [Theory]
    [InlineData("Dune", true)]
    [InlineData("  ", false)]
    [InlineData(null, false)]
    [InlineData(" A ", false)]
    [InlineData("Ab", true)]
    public void ChecksTitle(string? text, bool expected)
    {
        Assert.Equal(expected, TitleRules.Valid(text));
    }
}
public class ApiTests
{
    [Fact]
    public async Task MissingBook()
    {
        using var host = new WebApplicationFactory<Program>();
        using var client = host.CreateClient();
        var result = await client.GetAsync("/books/9999");
        Assert.Equal(HttpStatusCode.NotFound, result.StatusCode);
    }
    [Fact]
    public async Task RejectsEmptyTitle()
    {
        using var host = new WebApplicationFactory<Program>();
        using var client = host.CreateClient();
        var result = await client.PostAsJsonAsync("/books", new NewBook("  "));
        Assert.Equal(HttpStatusCode.BadRequest, result.StatusCode);
    }
    [Fact]
    public async Task SavesAndRetrievesBook()
    {
        using var host = new WebApplicationFactory<Program>();
        using var client = host.CreateClient();
        var created = await client.PostAsJsonAsync("/books", new NewBook(" Emma "));
        Assert.Equal(HttpStatusCode.Created, created.StatusCode);
        Assert.NotNull(created.Headers.Location);
        var book = await client.GetFromJsonAsync<Book>(created.Headers.Location);
        Assert.Equal("Emma", book?.Title);
    }
}
