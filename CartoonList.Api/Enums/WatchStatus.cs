namespace CartoonList.Api.Enums;

using System.Text.Json.Serialization;

[JsonConverter(typeof(JsonStringEnumConverter))]
public enum WatchStatus
{
    PlanToWatch,
    Watching,
    Completed,
    OnHold,
    Dropped
}