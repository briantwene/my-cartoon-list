using CartoonList.Api.Enums;

namespace CartoonList.Api.DTOs;
public record WatchListItemDto(
    int Id,
    int CartoonId,
    string CartoonName,
    WatchStatus Status,
    int? Rating,
    int? NostalgiaRating,
    string? Notes
);