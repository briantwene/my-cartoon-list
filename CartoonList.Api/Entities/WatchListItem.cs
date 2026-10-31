namespace CartoonList.Api.Entities;

using CartoonList.Api.Entities;
using CartoonList.Api.Enums;

public class WatchlistItem
{
    public int Id {get; set;}
    public Guid UserId { get; set; }
    public User User { get; set; } = null!;
    public int CartoonId {get; set;}
    public Cartoon Cartoon { get; set; } = null!;
    public WatchStatus Status {get; set;}
    public int? Rating { get; set; }
    public int? NostalgiaRating {get; set;}
    public string? Notes {get; set;}
    public DateTime JoinedListAt {get; set;} = DateTime.UtcNow;
}