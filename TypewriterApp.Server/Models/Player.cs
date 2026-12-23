using System.Net.WebSockets;

namespace TypewriterApp.Server.Models
{
    public class Player
    {
        public string Name;
        public int CorrectCharacters = 0;
        public string PlayerToken;
        public WebSocket? Socket;
        public bool IsReady = false;

    }
}
