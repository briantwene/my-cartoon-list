



using System.Security.Claims;
using CartoonList.Api.Controllers;
using CartoonList.Api.DTOs;
using CartoonList.Api.Entities;
using CartoonList.Api.Enums;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

[Authorize]
[AutoValidateAntiforgeryToken]
public class WatchlistController(IWatchlistService watchlistService, UserManager<User> userManager) : BaseApiController
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<WatchlistItemDto>>> Get()
    {
        var userIdClaim = userManager.GetUserId(User);

        if (!Guid.TryParse(userIdClaim, out var userId))
            return Unauthorized();

        var result = await watchlistService.GetList(userId);

        return Ok(result.Value);
    }


    [HttpGet("{cartoonId}")]
    public async Task<ActionResult<WatchlistItemDto>> GetById(int cartoonId)
    {
        var userIdClaim = userManager.GetUserId(User);

        if (!Guid.TryParse(userIdClaim, out var userId)) return Unauthorized();

        var result = await watchlistService.GetItem(userId, cartoonId);
        Console.WriteLine(result.IsSuccess);
        if (!result.IsSuccess)
        {
            return result.Error switch
            {
                ListError.ListItemNotFound => NotFound("Item doesnt exist"),
                _ => StatusCode(500)
            };
        }

        return Ok(result.Value);
    }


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


    [HttpPatch("{cartoonId}")]
    public async Task<ActionResult<WatchlistItemDto>> Patch(int cartoonId, UpdateWatchlistItemRequest item)
    {
        var userIdClaim = userManager.GetUserId(User);

        if (!Guid.TryParse(userIdClaim, out var userId))
        {
            return Unauthorized("Invalid User");
        }

        var result = await watchlistService.UpdateItem(userId, cartoonId, item);

        if (!result.IsSuccess)
        {
            return result.Error switch
            {
                ListError.CartoonNotFound => NotFound("Cartoon doesn't Exist"),
                ListError.InvalidStatus => BadRequest("Invalid Status"),
                ListError.InvalidRating => BadRequest("InvalidRating"),
                ListError.ListItemNotFound => NotFound("List Item doesnt exist"),
                _ => StatusCode(500)
            };
        }

        return Ok(result.Value);
    }


    [HttpDelete("{cartoonId}")]
    public async Task<ActionResult> Delete(int cartoonId)
    {
        var userIdClaim = userManager.GetUserId(User);

        if (!Guid.TryParse(userIdClaim, out var userId))
        {
            return Unauthorized("Invalid User");
        }

        var result = await watchlistService.DeleteItem(userId, cartoonId);

        if (!result.IsSuccess)
        {
            return result.Error switch
            {
                ListError.ListItemNotFound => NotFound("Item doesn't Exist"),
                _ => StatusCode(500)
            };
        }

        return NoContent();

    }

}