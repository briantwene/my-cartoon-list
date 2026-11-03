using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;

public interface IWatchlistService
{
    public Task<Result<IReadOnlyList<WatchlistItemDto>>> GetList(Guid userId);
    public Task<Result<WatchlistItemDto>> AddItem(Guid userId, AddWatchlistItemRequest request);
    // public Task<WatchlistItemDto> UpdateListItem();
    // public Task DeleteListItem();
}