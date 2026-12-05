using System.Text.Json.Serialization;
using CartoonList.Api.Enums;

namespace CartoonList.Api.DTOs;

public record AddWatchlistItemRequest(
    [property: JsonRequired] int CartoonId,
    [property: JsonRequired] WatchStatus Status
);