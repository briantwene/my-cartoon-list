



using System.Security.Claims;
using CartoonList.Api.Controllers;
using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;
using CartoonList.Api.Enums;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http.Features;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

public class WatchListController(IWatchlistService watchlistService, UserManager<User> userManager) : BaseApiController
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<WatchlistItemDto>>> Get()
    {
        var userIdClaim = userManager.GetUserId(User);

        if (!Guid.TryParse(userIdClaim, out var userId))
            return Unauthorized();

        var result = await watchlistService.GetList(userId);

        if (!result.IsSuccess)
        {
            return result.Error switch
            {
                ListError.AlreadyExists => Conflict(),
                ListError.CartoonNotFound => NotFound(),
                _ => StatusCode(500)
            };
        }

        return Ok(result.Value);
    }

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<WatchlistItemDto>> Post(AddWatchlistItemRequest item)
    {

        var userIdClaim = userManager.GetUserId(User);

        if (!Guid.TryParse(userIdClaim, out var userId))
            return Unauthorized();

        var result = await watchlistService.AddItem(userId, item);

        if (!result.IsSuccess)
        {
            return result.Error switch
            {
                ListError.AlreadyExists => Conflict("List item already exists"),
                ListError.CartoonNotFound => NotFound("Cartoon doesn't Exist"),
                ListError.InvalidStatus => BadRequest("Invalid Status"),
                _ => StatusCode(500)
            };
        }

        return Created("", result.Value);
    }
}