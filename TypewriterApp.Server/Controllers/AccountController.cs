using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.Data;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using TypewriterApp.Server.DB;
using TypewriterApp.Server.Models;
using Microsoft.EntityFrameworkCore;

namespace TypewriterApp.Server.Controllers
{
    [ApiController]
    [Route("api/account")]
    public class AccountController : ControllerBase
    {
        private readonly UserManager<IdentityUser> _userManager;  //manages users
        private readonly SignInManager<IdentityUser> _singInManager;  //manages sing in
        private readonly ApplicationDbContext _context; //database queries


        public AccountController(UserManager<IdentityUser> userManager, SignInManager<IdentityUser> signInManager, ApplicationDbContext context)
        {
            _userManager = userManager;
            _singInManager = signInManager;
            _context = context;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register(Models.RegisterRequest request)
        {
            var user = new IdentityUser
            {
                UserName = request.Username,
                Email = request.Email,
            };

            var result = await _userManager.CreateAsync(user, request.Password); //creates the user with his name and pass

            if (!result.Succeeded) 
            {
                return BadRequest(result.Errors);
            }

            var statistics = new PlayerStatistics
            {
                UserId = user.Id,
                GamesWon = 0
            };

            _context.PlayerStatistics.Add(statistics); //creates the user data
            await _context.SaveChangesAsync();
            return Ok();
        }

        [AllowAnonymous]
        [HttpPost("login")]
        public async Task<IActionResult> Login(Models.LoginRequest request)
        {
            var result = await _singInManager.PasswordSignInAsync(
                request.Username,
                request.Password,
                true,
                false
                );

            if (!result.Succeeded)
                return Unauthorized("Invalid username or password");

            return Ok("Success logging in");

        }

        [Authorize]
        [HttpPost("logout")]
        public async Task<IActionResult> Logout()
        {
            await _singInManager.SignOutAsync();
            return Ok("Logged out.");
        }

        [Authorize]
        [HttpGet("me")]
        public IActionResult GetCurrentUser() //gets the user if he is logged in
        {
            return Ok(new
            {
                UserId = User.FindFirstValue(ClaimTypes.NameIdentifier),
                Username = User.Identity?.Name
            });
        }

        [Authorize]
        [HttpGet("stats")]
        public async Task<IActionResult> GetCurrentUserStats() //gets the user statistics i he is logged in
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

            var userStat = await _context.PlayerStatistics.FirstOrDefaultAsync(s => s.UserId == userId);
            if(userStat == null)
            {
                return NotFound("Cant find your statistics.. Too bad xd...");
            }

            return Ok(userStat);


        }
    }
}
