using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;

static class CartoonExtensions
{
    public static CartoonDto ToDto(this Cartoon cartoon)
    => new(cartoon.Id, cartoon.ProviderId, cartoon.Name, cartoon.PosterUrl, cartoon.Network, cartoon.Year, cartoon.Description);
}