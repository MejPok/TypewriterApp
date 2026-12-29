namespace TypewriterApp.Server.Models
{
    public class GameSession
    {
        public int roomCode;
        public bool sessionStarted = false;
        public List<Player> playersJoined = new List<Player>();
        public int NumberOfWords;
    }
}
