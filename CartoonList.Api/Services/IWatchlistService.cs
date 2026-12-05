using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;

public interface IWatchlistService
{
    public Task<Result<IReadOnlyList<WatchlistItemDto>>> GetList(Guid userId);
    public Task<Result<WatchlistItemDto>> AddItem(Guid userId, AddWatchlistItemRequest request);
    public Task<Result<WatchlistItemDto>> UpdateItem(Guid userId, int cartoonId, UpdateWatchlistItemRequest request);
    public Task<Result> DeleteItem(Guid userId, int cartoonId);
    public Task<Result<WatchlistItemDto>> GetItem(Guid userId, int cartoonId);

}