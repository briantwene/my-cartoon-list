

using CartoonList.Api.Entities;
using CartoonList.Api.DTOs;
using Microsoft.AspNetCore.Mvc;

namespace CartoonList.Api.Controllers;





public class CartoonsController : BaseApiController
{

    [HttpGet]
    public async Task<ActionResult<List<CartoonDto>>> Get()
    {

        var response = CartoonData.CartoonList.Select(cartoon => cartoon.ToDto()).ToList();

        return Ok(response);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<CartoonDto>> GetById(int id)
    {
        var response = CartoonData.CartoonList.Find(cartoon => cartoon.Id == id);

        if (response == null)
        {
            return NotFound("Cartoon Not Found!");
        }

        return Ok(response);
    }

}