namespace CartoonList.Api.Services;

using CartoonList.Api.Data;
using CartoonList.Api.DTOs;
using Microsoft.EntityFrameworkCore;

// Responsiblity of this class is to handle business logic with the Catalogue featurev
public class CatalogueService(AppDbContext db) : ICatalogueService
{
    public async Task<CartoonDto?> GetCartoonById(int id)
    {
        return await db.Cartoons
        .Where(cartoon => cartoon.Id == id)
        .Select(c => c.ToDto())
        .FirstOrDefaultAsync();
    }


    // TODO: Implement pagination
    public async Task<IReadOnlyList<CartoonDto>> SearchCartoon(string? title)
    {
        return await db.Cartoons
        .Where(c => EF.Functions.ILike(c.Name, $"%{title}%"))
        .Select(c => new CartoonDto(c.Id, c.ProviderId, c.Name, c.PosterUrl, c.Network, c.Year, c.Description))
        .ToListAsync();

    }
}