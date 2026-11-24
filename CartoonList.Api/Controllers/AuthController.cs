namespace CartoonList.Api.Controllers;

using CartoonList.Api.Entities;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

[Authorize]
public class AuthController(SignInManager<User> signInManager) : BaseApiController
{

    [HttpPost("logout")]
    [ValidateAntiForgeryToken]
    public async Task<ActionResult> LogOut()
    {
        await signInManager.SignOutAsync();
        return NoContent();
    }

    [HttpGet("antiforgery-token")]
    public IActionResult GetAntiforgeryToken([FromServices] IAntiforgery antiforgery)
    {
        var token = antiforgery.GetAndStoreTokens(HttpContext);

        return Ok(new { token = token.RequestToken });
    }

}