using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;
using TypewriterApp.Server.Models;

namespace TypewriterApp.Server.Controllers
{
    [ApiController]
    [Route("api/account")]
    public class AccountController : ControllerBase
    {
        private readonly UserManager<IdentityUser> _userManager;  //manages users

        public AccountController(UserManager<IdentityUser> userManager)
        {
            _userManager = userManager;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(Models.RegisterRequest request)
        {
            var user = new IdentityUser
            {
                UserName = request.Username,
                Email = request.Email,
            };

            var result = await _userManager.CreateAsync(user, request.Password); //create the user with his name and pass

            if (!result.Succeeded) 
            {
                return BadRequest(result.Errors);
            }
            return Ok();
        }
    }
}
