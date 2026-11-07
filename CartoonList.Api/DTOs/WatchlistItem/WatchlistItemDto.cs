using CartoonList.Api.Enums;

namespace CartoonList.Api.DTOs;

public record WatchlistItemDto(
    int CartoonId,
    string CartoonName,
    WatchStatus Status,
    int? Rating,
    int? NostalgiaRating,
    string? Notes
);