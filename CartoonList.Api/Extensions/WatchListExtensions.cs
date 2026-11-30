using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;

static class WatchlistItemExtensions
{
    public static WatchlistItemDto ToDto(this WatchlistItem item)
    {
        return new(item.CartoonId, item.Cartoon.Name, item.Status, item.Cartoon.PosterUrl, item.Rating, item.NostalgiaRating, item.Notes);
    }

}