using Microsoft.AspNetCore.Mvc;
using TypewriterApp.Server.Models;
using TypewriterApp.Server.WebSockets;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;

namespace TypewriterApp.Server.Controllers
{
    [ApiController]
    [Route("api/session")]
    public class SessionController : Controller
    {
        private readonly WebSocketHandler _webSocketHandler;
        public SessionController(WebSocketHandler webSocketHandler)
        {
            _webSocketHandler = webSocketHandler;
        }
        public static Dictionary<int, GameSession> gameSessions = new();
        [HttpGet]
        public IActionResult Index()
        {
            return View();
        }

        [HttpPost("createRoom")]
        public async Task<IActionResult> CreateRoom(int wordCount)
        {
            var newSession = new GameSession();
            var roomcode = Random.Shared.Next(1000, 10000);

            if (wordCount > 0)
            {
                newSession.NumberOfWords = wordCount;
            } else
            {
                newSession.NumberOfWords = 30;
            }
            
            if (!gameSessions.ContainsKey(roomcode)){
                newSession.roomCode = roomcode;
                gameSessions.Add(newSession.roomCode, newSession);
                return Ok(newSession.roomCode);
            } else
            {
                return BadRequest();
            }
        }

        [HttpPost("joinRoom")]
        public async Task<IActionResult> JoinRoom(int roomCode, string name)
        {
            if (gameSessions.ContainsKey(roomCode))
            {
                if (!gameSessions[roomCode].sessionStarted)
                {
                    var newPlayer = new Player();
                    newPlayer.Name = name;

                    newPlayer.UserId = User.FindFirstValue(ClaimTypes.NameIdentifier); //gets logged in users id

                    gameSessions[roomCode].playersJoined.Add(newPlayer);

                    newPlayer.PlayerToken = Guid.NewGuid().ToString();

                    return Ok(newPlayer.PlayerToken);
                } else
                {
                    return BadRequest("this session started already");
                }
            }
            else
            { 
                return BadRequest("session with this roomcode doesnt exist");
            }

        }

        [HttpGet("practice")]
        public async Task<IActionResult> PracticeWords(int wordCount)
        {
            var gen = new TextGenerator();
            return Ok(await gen.GenerateRandomWordsAsync(wordCount));
        }


        
    }
}
