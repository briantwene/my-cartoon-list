namespace CartoonList.Api.Entities;
using Microsoft.AspNetCore.Identity;


public class User : IdentityUser<Guid>
{
    public ICollection<WatchListItem> WatchList {get; set;} = [];
}