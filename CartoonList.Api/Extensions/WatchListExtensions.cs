using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;

static class WatchListExtensions
{
    public static WatchListItemDto ToDto(this WatchListItem item, Cartoon cartoon)
    {
        return new(item.Id, item.CartoonId, cartoon.Name, item.Status, item.Rating, item.NostalgiaRating, item.Notes);
    }

}