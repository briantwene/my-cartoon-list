namespace CartoonList.Tests;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Internal;
using Microsoft.Extensions.Configuration;
using Npgsql;

public class CatalogueDatabaseFixture : IAsyncLifetime
{
    DbContextOptions<AppDbContext> Options { get; }


    public CatalogueDatabaseFixture()
    {
        // get the connectionstring from configuration
        IConfiguration configuration = new ConfigurationBuilder()
        .AddUserSecrets<CatalogueDatabaseFixture>()
        .Build();

        var connectionString = configuration
        .GetConnectionString("CartoonListDB_Test")
        ?? throw new InvalidOperationException("Test database string not configured");

        var databaseName = new NpgsqlConnectionStringBuilder(connectionString).Database;

        if (databaseName != "cartoonlistdb_test") throw new InvalidOperationException("Refusing to use a database other than cartoonlist_test");

        Options = new DbContextOptionsBuilder<AppDbContext>()
            .UseNpgsql(connectionString)
            .Options;
    }


    public AppDbContext CreateContext()
    {
        return new AppDbContext(Options);
    }

    public async Task InitializeAsync()
    {
        await using var context = CreateContext();
        await context.Database.MigrateAsync();
    }

    public Task DisposeAsync()
    {
        return Task.CompletedTask;
    }
}