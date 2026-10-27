namespace CartoonList.Api.DTOs;


public record CartoonDto(
    int Id,
    int ProviderId,
    string Name,
    string? PosterUrl,
    string? Network,
    int? Year,
    string? Description
);
