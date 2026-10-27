using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;
using CartoonList.Api.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace CartoonList.Tests;

public class CatalogueServiceTests : IClassFixture<CatalogueDatabaseFixture>
{

    private readonly CatalogueDatabaseFixture _fixture;
    public CatalogueServiceTests(CatalogueDatabaseFixture fixture)
    {
        _fixture = fixture;
    }

    [Fact]
    public async Task GetCartoonById_WhenCartoonExists_ReturnsCorrectCartoon()
    {


        // Arrange
        /*
            1. Setup database
            2. Load database with test data
            3. Create instance of service
            4. Ready To test
        */

        await using var context = _fixture.CreateContext();

        var cartoon = new Cartoon
        {
            ProviderId = 22084,
            Name = "Ben 10",
            Description = "A young boy discovers a mysterious watch that allows him to transform into different aliens.",
            PosterUrl = null,
            Network = "Cartoon Network",
            Year = 2005
        };

        bool inserted = false;

        try
        {

            context.Cartoons.Add(cartoon);
            await context.SaveChangesAsync();
            inserted = true;

            await using var queryContext = _fixture.CreateContext();
            var service = new CatalogueService(queryContext);

            // Act
            CartoonDto? result = await service.GetCartoonById(cartoon.Id);

            // Assert - cartoon is not null and cartoon is the correct
            Assert.NotNull(result);
            Assert.Equal(cartoon.Id, result.Id);
            Assert.Equal(cartoon.Name, result.Name);
            Assert.Equal(cartoon.ProviderId, result.ProviderId);
            Assert.Equal(cartoon.Description, result.Description);
            Assert.Equal(cartoon.Network, result.Network);
            Assert.Equal(cartoon.PosterUrl, result.PosterUrl);
            Assert.Equal(cartoon.Year, result.Year);
        }
        finally
        {
            if (inserted)
            {
                // Cleanup, even when assertion fails
                context.Cartoons.Remove(cartoon);
                await context.SaveChangesAsync();
            }

        }

    }


    [Fact]
    public async Task GetCartoonById_WhenCartoonDoesNotExist_ReturnsNull()
    {
        // Arrange
        await using var context = _fixture.CreateContext();
        var service = new CatalogueService(context);

        // Act 
        var result = await service.GetCartoonById(-1);
        // Assert
        Assert.Null(result);
    }

    // Testing SearchCartoon()
    /*
        Test cases:

        Searching a string brings out results
        not searching for anything should bring out full
    */

    [Theory]
    [InlineData("Ben")]
    [InlineData("ben")]
    [InlineData("BEN")]
    [InlineData("bEn")]
    public async Task SearchCartoon_WhenCaseDiffers_ReturnsMatchingCartoons(string title)
    {
        // arrange 

        await using var context = _fixture.CreateContext();

        var cartoons = CreateTestCartoons();

        bool inserted = false;

        try
        {
            context.Cartoons.AddRange(cartoons);
            await context.SaveChangesAsync();
            inserted = true;

            // act
            await using var queryContext = _fixture.CreateContext();

            var catalogueService = new CatalogueService(queryContext);

            var result = await catalogueService.SearchCartoon(title);

            // assert
            Assert.Equal(2, result.Count);
            Assert.Contains(result, (cartoon) => cartoon.Name == "Ben 10");
            Assert.Contains(result, (cartoon) => cartoon.Name == "Ben 10: Alien Force");
        }
        finally
        {
            if (inserted)
            {
                context.Cartoons.RemoveRange(cartoons);
                await context.SaveChangesAsync();
            }
        }



    }


    [Fact]
    public async Task SearchCartoon_WhenNoMatches_ReturnsEmpty()
    {
        // arrange 

        await using var context = _fixture.CreateContext();

        var cartoons = CreateTestCartoons();

        bool inserted = false;

        try
        {
            context.Cartoons.AddRange(cartoons);
            await context.SaveChangesAsync();
            inserted = true;

            // act
            await using var queryContext = _fixture.CreateContext();

            var catalogueService = new CatalogueService(queryContext);

            var result = await catalogueService.SearchCartoon("SpongeBob");

            // assert
            Assert.Empty(result);
        }
        finally
        {
            if (inserted)
            {
                context.Cartoons.RemoveRange(cartoons);
                await context.SaveChangesAsync();
            }
        }



    }

    [Theory]
    [InlineData("")]
    [InlineData(null)]
    public async Task SearchCartoon_WhenNullOrEmptyTitle_ReturnsAllResults(string? title)
    {
        // arrange 

        await using var context = _fixture.CreateContext();

        var cartoons = CreateTestCartoons();

        bool inserted = false;

        try
        {
            context.Cartoons.AddRange(cartoons);
            await context.SaveChangesAsync();
            inserted = true;

            // act
            await using var queryContext = _fixture.CreateContext();

            var catalogueService = new CatalogueService(queryContext);

            var result = await catalogueService.SearchCartoon(title);

            // assert
            Assert.Equal(3, result.Count);
        }
        finally
        {
            if (inserted)
            {
                context.Cartoons.RemoveRange(cartoons);
                await context.SaveChangesAsync();
            }
        }

    }


    private static List<Cartoon> CreateTestCartoons()
    {
        return
        [
            new Cartoon
            {
                ProviderId = 22084,
                Name = "Ben 10",
                Description = "A young boy discovers a mysterious watch that allows him to transform into aliens.",
                PosterUrl = null,
                Network = "Cartoon Network",
                Year = 2005
            },
            new Cartoon
            {
                ProviderId = 22085,
                Name = "Ben 10: Alien Force",
                Description = "Ben Tennyson returns to defend Earth against alien threats.",
                PosterUrl = null,
                Network = "Cartoon Network",
                Year = 2008
            },
            new Cartoon
            {
                ProviderId = 22086,
                Name = "Adventure Time",
                Description = "Finn and Jake embark on adventures in the Land of Ooo.",
                PosterUrl = null,
                Network = "Cartoon Network",
                Year = 2010
            }
        ];
    }
}
