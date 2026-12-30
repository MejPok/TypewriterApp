using Microsoft.AspNetCore.Identity;

namespace TypewriterApp.Server.DB
{
    public class PlayerStatistics
    {
        public int Id { get; set; }

        public string UserId { get; set; } = "";

        public int GamesWon { get; set; }
        public int GamesPlayed { get; set; }
        public int WordsTyped { get; set; }
        public IdentityUser? User { get; set; }
    }
}
