using CartoonList.Api.Enums;

namespace CartoonList.Api.DTOs;

public record WatchlistItemDto(
    int CartoonId,
    string CartoonName,
    WatchStatus Status,
    string? PosterUrl,
    int? Rating,
    int? NostalgiaRating,
    string? Notes
);