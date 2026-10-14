public class WatchListItem
{
    public int Id {get; set;}
    public int CartoonId {get; set;}
    public WatchStatus Status {get; set;}
    public int? Rating {get; set;}

    public int? NostalgiaRating {get; set;}
    public string? Notes {get; set;}
}