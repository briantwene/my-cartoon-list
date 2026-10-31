namespace CartoonList.Tests;

using CartoonList.Api.Data;
using Microsoft.EntityFrameworkCore;
using Npgsql;
using Respawn;
using Testcontainers.PostgreSql;

public class CatalogueDatabaseFixture : IAsyncLifetime
{

    private readonly PostgreSqlContainer _postgreSqlContainer = new PostgreSqlBuilder("postgres:18-alpine").Build();
    private DbContextOptions<AppDbContext> _options = null!;
    private Respawner _respawner = null!;


    public AppDbContext CreateContext()
    {
        return new AppDbContext(_options);
    }

    public async Task ResetDatabaseAsync()
    {
        await using var conn = new NpgsqlConnection(_postgreSqlContainer.GetConnectionString());
        await conn.OpenAsync();
        await _respawner.ResetAsync(conn);

    }

    public async Task InitializeAsync()
    {

        await _postgreSqlContainer.StartAsync();
        _options = new DbContextOptionsBuilder<AppDbContext>()
            .UseNpgsql(_postgreSqlContainer.GetConnectionString())
            .Options;


        await using var context = CreateContext();
        await context.Database.MigrateAsync();


        await using var conn = new NpgsqlConnection(_postgreSqlContainer.GetConnectionString());
        await conn.OpenAsync();
        _respawner = await Respawner.CreateAsync(conn, new RespawnerOptions
        {
            DbAdapter = DbAdapter.Postgres,
            TablesToIgnore = ["__EFMigrationsHistory"]
        });
    }

    public async Task DisposeAsync()
    {
        await _postgreSqlContainer.DisposeAsync();
    }
}