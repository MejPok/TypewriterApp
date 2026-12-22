using System.Net.WebSockets;

namespace TypewriterApp.Server.Models
{
    public class Player
    {
        public string Name;
        public int correctCharacters;
        public WebSocket? socket;
    }
}
