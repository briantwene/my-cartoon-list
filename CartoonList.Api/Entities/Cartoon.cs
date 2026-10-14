

namespace CartoonList.Api.Entities;


public class Cartoon
{
    public required int Id {get; set;}
    public required int ProviderId { get; set; }
    public required string Name {get; set;}
    public string? Description { get; set; }
    public string? Network {get; set;}
    public int? Year { get; set; }
}