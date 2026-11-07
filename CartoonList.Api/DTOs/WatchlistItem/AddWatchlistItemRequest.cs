using CartoonList.Api.Enums;

namespace CartoonList.Api.DTOs;
public record AddWatchlistItemRequest(
    int CartoonId,
    WatchStatus Status
);