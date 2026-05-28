


using CartoonList.Api.Entities;
using Microsoft.AspNetCore.Mvc;

namespace CartoonList.Api.Controllers;

public class TestController : BaseApiController
{
    [HttpGet]
    public async Task<ActionResult<string>> Get()
    {

        var message = new TestResponse("Hello from the API");
        return Ok(message);
    }
}
