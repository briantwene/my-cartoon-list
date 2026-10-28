namespace CartoonList.Api.Services;

using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;

public interface ICatalogueService
{
    Task<IReadOnlyList<CartoonDto>>SearchCartoon(string? title);
    Task<CartoonDto?> GetCartoonById(int id);
}