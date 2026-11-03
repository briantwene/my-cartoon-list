using CartoonList.Api.Data;
using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;
using CartoonList.Api.Enums;
using Microsoft.EntityFrameworkCore;

public class WatchlistService(AppDbContext db) : IWatchlistService
{

    public async Task<Result<IReadOnlyList<WatchlistItemDto>>> GetList(Guid userId)
    {
        var items = await db.WatchlistItems.Where(item => item.UserId == userId)
            .Select(item => new WatchlistItemDto(
                item.CartoonId,
                item.Cartoon.Name,
                item.Status,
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


}