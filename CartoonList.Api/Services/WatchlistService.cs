using CartoonList.Api.Data;
using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;
using CartoonList.Api.Enums;
using Microsoft.EntityFrameworkCore;

public class WatchlistService(AppDbContext db) : IWatchlistService
{

    public async Task<Result<IReadOnlyList<WatchlistItemDto>>> GetList(Guid userId)
    {
        var items = await db.WatchlistItems.Include(item => item.Cartoon).Where(item => item.UserId == userId)
            .Select(item => new WatchlistItemDto(
                item.CartoonId,
                item.Cartoon.Name,
                item.Status,
                item.Cartoon.PosterUrl,
                item.Rating,
                item.NostalgiaRating,
                item.Notes
            ))
            .ToListAsync();

        return new Result<IReadOnlyList<WatchlistItemDto>>(items, null);
    }

    public async Task<Result<WatchlistItemDto>> AddItem(Guid userId, AddWatchlistItemRequest request)
    {
        if (!Enum.IsDefined(request.Status))
            return new Result<WatchlistItemDto>(null, ListError.InvalidStatus);

        var cartoon = await db.Cartoons.FindAsync(request.CartoonId);

        if (cartoon == null)
            return new Result<WatchlistItemDto>(null, ListError.CartoonNotFound);

        // check if cartoon already exists with user
        var exists = await db.WatchlistItems
            .AnyAsync(
                item => item.UserId == userId &&
                item.CartoonId == request.CartoonId
            );

        if (exists)
        {
            return new Result<WatchlistItemDto>(null, ListError.AlreadyExists);
        }

        var newItem = new WatchlistItem()
        {
            CartoonId = request.CartoonId,
            UserId = userId,
            Status = request.Status,
            Cartoon = cartoon
        };

        db.WatchlistItems.Add(newItem);
        await db.SaveChangesAsync();

        return new Result<WatchlistItemDto>(newItem.ToDto(), null);


    }

    public async Task<Result<WatchlistItemDto>> UpdateItem(Guid userId, int cartoonId, UpdateWatchlistItemRequest request)
    {

        var item = await db.WatchlistItems.Include(item => item.Cartoon)
            .FirstOrDefaultAsync(item =>
                item.UserId == userId &&
                item.CartoonId == cartoonId);

        if (item == null)
        {
            return new Result<WatchlistItemDto>(null, ListError.ListItemNotFound);
        }

        if (request.Status is { } status && !Enum.IsDefined(status))
            return new(null, ListError.InvalidStatus);

        if (request.Rating is { } rating && rating is < 1 or > 10)
            return new(null, ListError.InvalidRating);

        if (request.NostalgiaRating is { } nostalgiaRating && nostalgiaRating is < 1 or > 10)
            return new(null, ListError.InvalidRating);



        if (request.Status is { } newStatus)
        {
            item.Status = newStatus;
        }

        if (request.NostalgiaRating is { } newNostalgiaRating)
        {
            item.NostalgiaRating = newNostalgiaRating;
        }

        if (request.Rating is { } newRating)
        {
            item.Rating = newRating;
        }

        if (request.Notes is not null)
        {
            item.Notes = request.Notes;
        }


        await db.SaveChangesAsync();

        return new Result<WatchlistItemDto>(item.ToDto(), null);
    }

    public async Task<Result> DeleteItem(Guid userId, int cartoonId)
    {
        var item = await db.WatchlistItems.FindAsync(userId, cartoonId);

        if (item is null)
        {
            return new(ListError.ListItemNotFound);
        }

        db.WatchlistItems.Remove(item);

        await db.SaveChangesAsync();

        return new(null);
    }

    public async Task<Result<WatchlistItemDto>> GetItem(Guid userId, int cartoonId)
    {
        var item = await db.WatchlistItems.Include(item => item.Cartoon).FirstOrDefaultAsync((item) => item.UserId == userId && item.CartoonId == cartoonId);

        if (item == null)
        {
            return new(null, ListError.ListItemNotFound);
        }

        return new(item.ToDto(), null);
    }
} 