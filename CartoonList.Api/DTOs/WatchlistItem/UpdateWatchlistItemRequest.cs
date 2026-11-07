using CartoonList.Api.Enums;

public record UpdateWatchlistItemRequest(
    WatchStatus? Status,
    int? NostalgiaRating,
    int? Rating,
    string? Notes
);