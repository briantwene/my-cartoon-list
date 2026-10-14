namespace CartoonList.Api.DTOs;


public record CartoonDto(
    int Id,
    string Name,
    string? Network,
    int? Year,
    string? Description
);
