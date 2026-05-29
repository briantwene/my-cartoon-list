

namespace CartoonList.Api.Entities;


public class Cartoon
{
    public required int Id {get; set;}
    public required string Name {get; set;}
    public required string Description {get; set;}
    
    public required string Network {get; set;}
    public required int Year {get; set;}
    
}