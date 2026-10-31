

using CartoonList.Api.Entities;
using CartoonList.Api.DTOs;
using Microsoft.AspNetCore.Mvc;
using CartoonList.Api.Services;
using Microsoft.AspNetCore.Authorization;

namespace CartoonList.Api.Controllers;




[Authorize]
public class CartoonsController(ICatalogueService catalogueService) : BaseApiController
{

    [HttpGet]
    public async Task<ActionResult<List<CartoonDto>>> Get(string? title)
    {

        var response = await catalogueService.SearchCartoon(title);

        return Ok(response);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<CartoonDto>> GetById(int id)
    {

        var response = await catalogueService.GetCartoonById(id);

        if (response is null)
        {
            return NotFound("Cartoon Not Found!");
        }

        return Ok(response);
    }


}