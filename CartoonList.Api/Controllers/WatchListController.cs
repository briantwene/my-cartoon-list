



using CartoonList.Api.Controllers;
using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;
using Microsoft.AspNetCore.Http.Features;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Mvc;

public class WatchListController : BaseApiController
{
    // [HttpGet]
    // public async Task<IEnumerable<WatchListItemDto>> Get()
    // {
    //     // for this due to the relationship between the list item and cartoon need to get the name for the DTO
    //     var response = WatchListData.WatchList.Select(item =>
    //     {
    //         var cartoon = CartoonData.CartoonList.First(cartoon => cartoon.Id == item.CartoonId);
    //         // do the creation of the DTO here
    //         return item.ToDto(cartoon);
    //     }).ToList();

    //     return response;
    // }

    // [HttpPost]
    // public async Task<IActionResult> Post(AddWatchListItemDto item)
    // {
    //     var cartoon = CartoonData.CartoonList.FirstOrDefault(cartoon => cartoon.Id == item.CartoonId);


    //     if (cartoon is null)
    //     {
    //         return NotFound("doesn't Exist");
    //     }

    //     var itemExists = WatchListData.WatchList.Exists(listItem => listItem.CartoonId == item.CartoonId);
    //     if (itemExists)
    //     {
    //         return Conflict("Item already exists");
    //     }


    //     // generate the ID based off its number in the list
    //     var nextId = WatchListData.WatchList.Count == 0 ? 1 : WatchListData.WatchList.Max(item => item.Id) + 1;
    //     var watchListItem = new WatchListItem
    //     {
    //         Id = nextId,
    //         CartoonId = item.CartoonId,
    //         Status = item.Status,
    //         Rating = null,
    //         NostalgiaRating = null,
    //         Notes = null
    //     };

    //     WatchListData.WatchList.Add(watchListItem);

    //     return Ok(watchListItem.ToDto(cartoon));
    // }
}