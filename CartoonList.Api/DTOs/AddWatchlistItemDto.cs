using CartoonList.Api.Enums;

namespace CartoonList.Api.DTOs;
public record AddWatchListItemDto(
    int CartoonId,
    WatchStatus Status
);