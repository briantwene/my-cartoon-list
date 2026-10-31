using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;

static class WatchlistItemExtensions
{
    public static WatchListItemDto ToDto(this WatchlistItem item, Cartoon cartoon)
    {
        return new(item.Id, item.CartoonId, cartoon.Name, item.Status, item.Rating, item.NostalgiaRating, item.Notes);
    }

}