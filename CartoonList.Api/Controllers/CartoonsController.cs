

using CartoonList.Api.Entities;
using CartoonList.Api.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace CartoonList.Api.Controllers;


public class CartoonsController : BaseApiController
{

    [HttpGet]
    public async Task<ActionResult<List<CartoonDto>>> Get()
    {
        List<string> cartoons = ["Ben 10", "Regular Show", "Adventure Time"];

        var response = cartoons.Select(cartoon => new CartoonDto(cartoon)).ToList();

        return Ok(response);
    }
}