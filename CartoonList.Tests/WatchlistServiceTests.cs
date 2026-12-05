using System.Net.Mime;
using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;
using CartoonList.Api.Enums;
using CartoonList.Tests;
using Microsoft.EntityFrameworkCore;


public class WatchlistServiceTests : IClassFixture<DatabaseFixture>, IAsyncLifetime
{


    private readonly DatabaseFixture _fixture;
    public WatchlistServiceTests(DatabaseFixture fixture)
    {
        _fixture = fixture;
    }

    /*
        Add Item:

        Happy path: item is added successfully - passes the validation AND it is present in DB
        Unhappy: returns result with expected messageing depedning on the validation that failed AND not present in DB
    */
    [Fact]
    public async Task AddItem_WhenValidRequest_AddsItemToWatchlist()
    {
        // Arrange
        var user = CreateTestUser();
        var cartoon = CreateTestCartoon();

        await using var context = _fixture.CreateContext();

        context.Users.Add(user);
        context.Cartoons.Add(cartoon);
        await context.SaveChangesAsync();

        var request = new AddWatchlistItemRequest(cartoon.Id, WatchStatus.PlanToWatch);

        await using var queryContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(queryContext);

        // Act
        var result = await watchlistService.AddItem(user.Id, request);

        // Assert

        // output of service method
        Assert.True(result.IsSuccess);
        Assert.NotNull(result.Value);
        Assert.Equal(cartoon.Id, result.Value.CartoonId);
        Assert.Equal(request.Status, result.Value.Status);
        Assert.Equal(cartoon.Name, result.Value.CartoonName);

        // data saved to database correctly
        await using var assertContext = _fixture.CreateContext();
        var savedItem = await assertContext.WatchlistItems.
            SingleOrDefaultAsync(item => item.UserId == user.Id && item.CartoonId == cartoon.Id);


        Assert.NotNull(savedItem);
        Assert.Equal(request.Status, savedItem.Status);
    }

    [Fact]
    public async Task AddItem_WhenCartoonDoesNotExist_ReturnsCartoonNotFound()
    {
        // Arrange
        var user = CreateTestUser();

        var nonExistentCartoonId = 999;

        await using var context = _fixture.CreateContext();
        context.Users.Add(user);
        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);
        var request = new AddWatchlistItemRequest(nonExistentCartoonId, WatchStatus.PlanToWatch);

        // Act
        var result = await watchlistService.AddItem(user.Id, request);

        // Assert
        Assert.False(result.IsSuccess);
        Assert.Equal(ListError.CartoonNotFound, result.Error);

        await using var assertContext = _fixture.CreateContext();
        Assert.False(await assertContext.WatchlistItems.AnyAsync());
    }

    [Fact]
    public async Task AddItem_WhenCartoonAlreadyInWatchlist_ReturnsAlreadyExists()
    {
        // Arrange
        var user = CreateTestUser();
        var cartoon = CreateTestCartoon();


        await using var context = _fixture.CreateContext();
        context.Users.Add(user);
        context.Cartoons.Add(cartoon);

        await context.SaveChangesAsync();

        var testWatchlistItem = new WatchlistItem()
        {
            CartoonId = cartoon.Id,
            UserId = user.Id,
            Status = WatchStatus.PlanToWatch,
        };

        context.WatchlistItems.Add(testWatchlistItem);
        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);
        var request = new AddWatchlistItemRequest(cartoon.Id, WatchStatus.Completed);

        // Act
        var result = await watchlistService.AddItem(user.Id, request);

        // Assert
        Assert.False(result.IsSuccess);
        Assert.Equal(ListError.AlreadyExists, result.Error);

        await using var assertContext = _fixture.CreateContext();

        var savedItem = await assertContext.WatchlistItems.SingleAsync(item => item.UserId == user.Id && item.CartoonId == cartoon.Id);

        Assert.Equal(WatchStatus.PlanToWatch, savedItem.Status);
    }

    [Fact]
    public async Task AddItem_WhenAnotherUserHasCartoon_AddsItemSuccessfully()
    {
        // Arrange
        var userA = CreateTestUser();
        var userB = CreateTestUser();

        var cartoon = CreateTestCartoon();

        await using var context = _fixture.CreateContext();

        context.Users.AddRange([userA, userB]);
        context.Cartoons.Add(cartoon);
        await context.SaveChangesAsync();

        var testWatchlistItem = new WatchlistItem()
        {
            CartoonId = cartoon.Id,
            UserId = userA.Id,
            Status = WatchStatus.Completed
        };

        context.WatchlistItems.Add(testWatchlistItem);
        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);

        var request = new AddWatchlistItemRequest(cartoon.Id, WatchStatus.PlanToWatch);

        // Act
        var result = await watchlistService.AddItem(userB.Id, request);
        // Assert
        Assert.True(result.IsSuccess);


        await using var assertContext = _fixture.CreateContext();

        var itemA = await assertContext.WatchlistItems.SingleAsync(item => item.UserId == userA.Id && item.CartoonId == cartoon.Id);
        var itemB = await assertContext.WatchlistItems.SingleAsync(item => item.UserId == userB.Id && item.CartoonId == cartoon.Id);

        Assert.Equal(WatchStatus.Completed, itemA.Status);
        Assert.Equal(WatchStatus.PlanToWatch, itemB.Status);
    }

    [Fact]
    public async Task AddItem_WhenStatusIsInvalid_ReturnsInvalidStatus()
    {
        // Arrange
        var user = CreateTestUser();

        var cartoon = CreateTestCartoon();

        await using var context = _fixture.CreateContext();
        context.Users.Add(user);
        context.Cartoons.Add(cartoon);
        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);
        var request = new AddWatchlistItemRequest(cartoon.Id, (WatchStatus)10000);

        // Act
        var result = await watchlistService.AddItem(user.Id, request);

        // Assert
        Assert.False(result.IsSuccess);
        Assert.Equal(ListError.InvalidStatus, result.Error);

        await using var assertContext = _fixture.CreateContext();
        Assert.False(await assertContext.WatchlistItems.AnyAsync());
    }

    [Fact]
    public async Task GetList_WhenUserHasItems_ReturnsOnlyTheirItems()
    {
        // Arrange
        var userA = CreateTestUser();
        var userB = CreateTestUser();

        var ben10 = new Cartoon
        {
            ProviderId = 22084,
            Name = "Ben 10",
            Description = "A young boy discovers a mysterious watch that allows him to transform into aliens.",
            PosterUrl = null,
            Network = "Cartoon Network",
            Year = 2005
        };
        var ben10AlienForce = new Cartoon
        {
            ProviderId = 22085,
            Name = "Ben 10: Alien Force",
            Description = "Ben Tennyson returns to defend Earth against alien threats.",
            PosterUrl = null,
            Network = "Cartoon Network",
            Year = 2008
        };
        var adventureTime = new Cartoon
        {
            ProviderId = 22086,
            Name = "Adventure Time",
            Description = "Finn and Jake embark on adventures in the Land of Ooo.",
            PosterUrl = null,
            Network = "Cartoon Network",
            Year = 2010
        };

        await using var context = _fixture.CreateContext();

        context.Users.AddRange([userA, userB]);
        context.Cartoons.AddRange([ben10, ben10AlienForce, adventureTime]);
        await context.SaveChangesAsync();

        context.WatchlistItems.AddRange(
            new WatchlistItem
            {
                UserId = userA.Id,
                CartoonId = ben10.Id,
                Status = WatchStatus.Watching
            },
            new WatchlistItem
            {
                UserId = userA.Id,
                CartoonId = ben10AlienForce.Id,
                Status = WatchStatus.Completed
            },
            new WatchlistItem
            {
                UserId = userB.Id,
                CartoonId = adventureTime.Id,
                Status = WatchStatus.PlanToWatch
            }
        );

        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);

        // Act
        var result = await watchlistService.GetList(userA.Id);

        // Assert
        Assert.True(result.IsSuccess);
        Assert.NotNull(result.Value);

        Assert.Equal(2, result.Value.Count);

        Assert.Contains(result.Value, item => item.CartoonId == ben10.Id &&
            item.CartoonName == "Ben 10" &&
            item.Status == WatchStatus.Watching
        );
        Assert.Contains(result.Value, item => item.CartoonId == ben10AlienForce.Id &&
            item.CartoonName == "Ben 10: Alien Force" &&
            item.Status == WatchStatus.Completed
        );
        Assert.DoesNotContain(result.Value, item => item.CartoonId == adventureTime.Id);
    }

    [Fact]
    public async Task GetList_WhenUserHasNoItems_ReturnsEmptyList()
    {
        // Arrange
        var userA = CreateTestUser();
        var userB = CreateTestUser();

        var cartoon = CreateTestCartoon();

        await using var context = _fixture.CreateContext();

        context.Users.AddRange([userA, userB]);
        context.Cartoons.Add(cartoon);
        await context.SaveChangesAsync();

        context.WatchlistItems.Add(
            new WatchlistItem
            {
                UserId = userB.Id,
                CartoonId = cartoon.Id,
                Status = WatchStatus.Watching
            }
        );
        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);

        // Act
        var result = await watchlistService.GetList(userA.Id);

        // Assert
        Assert.True(result.IsSuccess);
        Assert.NotNull(result.Value);
        Assert.Empty(result.Value);
    }

    [Theory]
    [InlineData(WatchStatus.Completed, null, null, null)]
    [InlineData(null, 8, null, null)]
    [InlineData(null, null, 6, null)]
    [InlineData(null, null, null, "Updated notes")]
    public async Task UpdateItem_WhenSingleFieldProvided_PreservesOtherFields(WatchStatus? status, int? nostalgiaRating, int? rating, string? notes)
    {
        // Arrange

        await using var context = _fixture.CreateContext();

        var user = CreateTestUser();
        var cartoon = CreateTestCartoon();

        context.Users.Add(user);
        context.Cartoons.Add(cartoon);

        await context.SaveChangesAsync();

        context.WatchlistItems.Add(new()
        {
            UserId = user.Id,
            CartoonId = cartoon.Id,
            Status = WatchStatus.Watching,
            Rating = 5,
            NostalgiaRating = 9,
            Notes = "Remember this on saturday mornings"
        });

        await context.SaveChangesAsync();
        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);
        var request = new UpdateWatchlistItemRequest(
            Status: status,
            NostalgiaRating: nostalgiaRating,
            Rating: rating,
            Notes: notes
        );

        // act

        var result = await watchlistService.UpdateItem(user.Id, cartoon.Id, request);

        // Assert

        Assert.True(result.IsSuccess);
        Assert.NotNull(result.Value);

        await using var assertContext = _fixture.CreateContext();

        var savedItem = await assertContext.WatchlistItems.SingleAsync(item => item.UserId == user.Id && item.CartoonId == cartoon.Id);

        Assert.Equal(status ?? WatchStatus.Watching, savedItem.Status);
        Assert.Equal(notes ?? "Remember this on saturday mornings", savedItem.Notes);
        Assert.Equal(rating ?? 5, savedItem.Rating);
        Assert.Equal(nostalgiaRating ?? 9, savedItem.NostalgiaRating);

    }

    [Theory]
    [InlineData(11, null)]
    [InlineData(0, null)]
    [InlineData(null, 11)]
    [InlineData(null, 0)]
    public async Task UpdateItem_WhenRatingIsInvalid_ReturnsInvalidRating(int? rating, int? nostalgiaRating)
    {
        // Arrange
        await using var context = _fixture.CreateContext();

        var user = CreateTestUser();
        var cartoon = CreateTestCartoon();

        context.Users.Add(user);
        context.Cartoons.Add(cartoon);

        await context.SaveChangesAsync();

        context.WatchlistItems.Add(new()
        {
            UserId = user.Id,
            CartoonId = cartoon.Id,
            Status = WatchStatus.Watching,
            Rating = 5,
            NostalgiaRating = 9,
            Notes = "Remember this on saturday mornings"
        });

        await context.SaveChangesAsync();
        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);
        var request = new UpdateWatchlistItemRequest(
            NostalgiaRating: nostalgiaRating,
            Rating: rating,
            Notes: null,
            Status: WatchStatus.Completed
        );

        // act

        var result = await watchlistService.UpdateItem(user.Id, cartoon.Id, request);

        // Assert

        Assert.False(result.IsSuccess);
        Assert.Null(result.Value);

        Assert.Equal(ListError.InvalidRating, result.Error);

        await using var assertContext = _fixture.CreateContext();

        var savedItem = await assertContext.WatchlistItems.SingleAsync(item => item.UserId == user.Id && item.CartoonId == cartoon.Id);

        Assert.Equal(5, savedItem.Rating);
        Assert.Equal(9, savedItem.NostalgiaRating);
        Assert.Equal("Remember this on saturday mornings", savedItem.Notes);
        Assert.Equal(WatchStatus.Watching, savedItem.Status);
    }

    [Fact]
    public async Task UpdateItem_WhenStatusIsInvalid_ReturnsInvalidStatus()
    {
        // Arrange
        var user = CreateTestUser();

        var cartoon = CreateTestCartoon();

        await using var context = _fixture.CreateContext();
        context.Users.Add(user);
        context.Cartoons.Add(cartoon);
        await context.SaveChangesAsync();

        context.WatchlistItems.Add(new()
        {
            UserId = user.Id,
            CartoonId = cartoon.Id,
            Status = WatchStatus.Watching,
            Rating = 5,
            NostalgiaRating = 9,
            Notes = "Remember this on saturday mornings"
        });

        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);
        var request = new UpdateWatchlistItemRequest(
            NostalgiaRating: null,
            Rating: 8,
            Notes: null,
            Status: (WatchStatus)10000
        );

        // Act
        var result = await watchlistService.UpdateItem(user.Id, cartoon.Id, request);

        // Assert
        Assert.False(result.IsSuccess);
        Assert.Null(result.Value);
        Assert.Equal(ListError.InvalidStatus, result.Error);

        await using var assertContext = _fixture.CreateContext();

        var savedItem = await assertContext.WatchlistItems.SingleAsync(item => item.UserId == user.Id && item.CartoonId == cartoon.Id);

        Assert.Equal(5, savedItem.Rating);
        Assert.Equal(9, savedItem.NostalgiaRating);
        Assert.Equal("Remember this on saturday mornings", savedItem.Notes);
        Assert.Equal(WatchStatus.Watching, savedItem.Status);
    }

    [Fact]
    public async Task UpdateItem_WhenItemDoesNotExist_ReturnsListItemNotFound()
    {
        var user = CreateTestUser();
        var cartoon = CreateTestCartoon();

        await using var context = _fixture.CreateContext();

        context.Users.Add(user);
        context.Cartoons.Add(cartoon);
        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);
        var request = new UpdateWatchlistItemRequest(WatchStatus.Completed, null, null, null);

        // act
        var result = await watchlistService.UpdateItem(user.Id, cartoon.Id, request);

        // assert

        Assert.False(result.IsSuccess);
        Assert.Null(result.Value);

        Assert.Equal(ListError.ListItemNotFound, result.Error);

        await using var assertContext = _fixture.CreateContext();

        var itemExists = await assertContext.WatchlistItems.AnyAsync(item => item.UserId == user.Id && item.CartoonId == cartoon.Id);

        Assert.False(itemExists);
    }

    [Fact]
    public async Task UpdateItem_WhenMultipleFieldsUpdated_IsSuccessful()
    {
        // Arrange

        await using var context = _fixture.CreateContext();

        var user = CreateTestUser();
        var cartoon = CreateTestCartoon();

        context.Users.Add(user);
        context.Cartoons.Add(cartoon);

        await context.SaveChangesAsync();

        context.WatchlistItems.Add(new()
        {
            UserId = user.Id,
            CartoonId = cartoon.Id,
            Status = WatchStatus.Watching,
            Rating = 5,
            NostalgiaRating = 9,
            Notes = "Original notes"
        });

        await context.SaveChangesAsync();
        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);
        var request = new UpdateWatchlistItemRequest(
            Status: WatchStatus.Completed,
            NostalgiaRating: 8,
            Rating: 10,
            Notes: "Finished rewatching"
        );

        // act

        var result = await watchlistService.UpdateItem(user.Id, cartoon.Id, request);

        // Assert

        Assert.True(result.IsSuccess);
        Assert.NotNull(result.Value);

        Assert.Equal(WatchStatus.Completed, result.Value.Status);
        Assert.Equal("Finished rewatching", result.Value.Notes);
        Assert.Equal(10, result.Value.Rating);
        Assert.Equal(8, result.Value.NostalgiaRating);

        await using var assertContext = _fixture.CreateContext();

        var savedItem = await assertContext.WatchlistItems.SingleAsync(item => item.UserId == user.Id && item.CartoonId == cartoon.Id);

        Assert.Equal(WatchStatus.Completed, savedItem.Status);
        Assert.Equal("Finished rewatching", savedItem.Notes);
        Assert.Equal(10, savedItem.Rating);
        Assert.Equal(8, savedItem.NostalgiaRating);

    }

    [Fact]
    public async Task UpdateItem_WhenItemBelongsToAnotherUser_ReturnsListItemNotFound()
    {
        // Arrange
        var userA = CreateTestUser();
        var userB = CreateTestUser();
        var cartoon = CreateTestCartoon();

        await using var context = _fixture.CreateContext();

        context.Users.AddRange([userA, userB]);
        context.Cartoons.Add(cartoon);
        await context.SaveChangesAsync();
        var testWatchlistItem = new WatchlistItem()
        {
            UserId = userA.Id,
            CartoonId = cartoon.Id,
            Status = WatchStatus.Completed
        };

        context.WatchlistItems.Add(testWatchlistItem);
        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);
        var request = new UpdateWatchlistItemRequest(WatchStatus.PlanToWatch, null, null, null);

        // Act
        var result = await watchlistService.UpdateItem(userB.Id, cartoon.Id, request);

        Assert.False(result.IsSuccess);
        Assert.Null(result.Value);
        Assert.Equal(ListError.ListItemNotFound, result.Error);

        await using var assertContext = _fixture.CreateContext();

        var userAItem = await assertContext.WatchlistItems.SingleAsync(item => item.UserId == userA.Id && item.CartoonId == cartoon.Id);

        Assert.Equal(WatchStatus.Completed, userAItem.Status);
    }

    [Fact]
    public async Task DeleteItem_WhenItemExists_RemovesItemFromWatchlist()
    {
        // Arrange
        await using var context = _fixture.CreateContext();

        var user = CreateTestUser();
        var cartoon = CreateTestCartoon();

        context.Users.Add(user);
        context.Cartoons.Add(cartoon);

        await context.SaveChangesAsync();

        context.WatchlistItems.Add(new()
        {
            UserId = user.Id,
            CartoonId = cartoon.Id,
            Status = WatchStatus.Watching,
            Rating = 5,
            NostalgiaRating = 9,
            Notes = "Original notes"
        });

        await context.SaveChangesAsync();
        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);

        // Act
        var result = await watchlistService.DeleteItem(user.Id, cartoon.Id);

        // Assert
        Assert.True(result.IsSuccess);
        Assert.Null(result.Error);

        await using var assertContext = _fixture.CreateContext();

        var itemExists = await assertContext.WatchlistItems.AnyAsync(item => item.UserId == user.Id && item.CartoonId == cartoon.Id);
        var cartoonExists = await assertContext.Cartoons.AnyAsync(c => c.Id == cartoon.Id);
        Assert.False(itemExists);
        Assert.True(cartoonExists);

    }

    [Fact]
    public async Task DeleteItem_WhenItemDoesNotExist_ReturnsListItemNotFound()
    {
        // Arrange
        await using var context = _fixture.CreateContext();

        var user = CreateTestUser();
        var cartoon = CreateTestCartoon();

        context.Users.Add(user);
        context.Cartoons.Add(cartoon);

        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);

        // Act
        var result = await watchlistService.DeleteItem(user.Id, cartoon.Id);

        // Assert
        Assert.False(result.IsSuccess);
        Assert.Equal(ListError.ListItemNotFound, result.Error);

        await using var assertContext = _fixture.CreateContext();

        var cartoonExists = await assertContext.Cartoons.AnyAsync(c => c.Id == cartoon.Id);
        Assert.True(cartoonExists);

    }

    [Fact]
    public async Task DeleteItem_WhenItemBelongsToAnotherUser_ReturnsListItemNotFound()
    {
        // Arrange
        var userA = CreateTestUser();
        var userB = CreateTestUser();
        var cartoon = CreateTestCartoon();

        await using var context = _fixture.CreateContext();

        context.Users.AddRange([userA, userB]);
        context.Cartoons.Add(cartoon);
        await context.SaveChangesAsync();
        var testWatchlistItem = new WatchlistItem()
        {
            UserId = userA.Id,
            CartoonId = cartoon.Id,
            Status = WatchStatus.Completed
        };

        context.WatchlistItems.Add(testWatchlistItem);
        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);


        // Act
        var result = await watchlistService.DeleteItem(userB.Id, cartoon.Id);

        Assert.False(result.IsSuccess);
        Assert.Equal(ListError.ListItemNotFound, result.Error);

        await using var assertContext = _fixture.CreateContext();

        var cartoonExists = await assertContext.Cartoons.AnyAsync(c => c.Id == cartoon.Id);
        var userAItemExists = await assertContext.WatchlistItems.AnyAsync(item => item.UserId == userA.Id && item.CartoonId == cartoon.Id);
        Assert.True(cartoonExists);
        Assert.True(userAItemExists);
    }

    [Fact]
    public async Task GetItem_WhenUserHasItem()
    {
        // Arrange
        var user = CreateTestUser();
        var cartoon = CreateTestCartoon();

        await using var context = _fixture.CreateContext();

        context.Users.Add(user);
        context.Cartoons.Add(cartoon);

        await context.SaveChangesAsync();

        var testWatchlistItem = new WatchlistItem()
        {
            UserId = user.Id,
            CartoonId = cartoon.Id,
            Status = WatchStatus.Watching
        };

        context.WatchlistItems.Add(testWatchlistItem);

        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);

        // act
        var result = await watchlistService.GetItem(user.Id, cartoon.Id);

        // Assert
        Assert.True(result.IsSuccess);
        Assert.NotNull(result.Value);

        Assert.Equal(cartoon.Id, result.Value.CartoonId);
        Assert.Equal(WatchStatus.Watching, result.Value.Status);
    }

    [Fact]
    public async Task GetItem_WhenItemDoesntExist()
    {
        // Arrange
        var user = CreateTestUser();
        var cartoon = CreateTestCartoon();

        await using var context = _fixture.CreateContext();

        context.Users.Add(user);
        context.Cartoons.Add(cartoon);

        await context.SaveChangesAsync();

        await using var serviceContext = _fixture.CreateContext();
        var watchlistService = new WatchlistService(serviceContext);

        // act
        var result = await watchlistService.GetItem(user.Id, cartoon.Id);

        // Assert
        Assert.False(result.IsSuccess);
        Assert.Null(result.Value);
    }
    private static User CreateTestUser()
    {
        return new User
        {
            Id = Guid.NewGuid(),
            UserName = $"testuser-{Guid.NewGuid():N}",
            Email = "test@example",
        };
    }

    private static Cartoon CreateTestCartoon()
    {
        return new Cartoon()
        {
            ProviderId = 22084,
            Name = "Ben 10",
            Description = "A young boy discovers a mysterious watch that allows him to transform into aliens.",
            PosterUrl = null,
            Network = "Cartoon Network",
            Year = 2005
        };

    }


    public async Task InitializeAsync()
    {
        await _fixture.ResetDatabaseAsync();
    }

    public Task DisposeAsync()
    {
        return Task.CompletedTask;
    }
}