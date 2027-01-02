using System.Net.WebSockets;

namespace TypewriterApp.Server.Models
{
    public class Player
    {
        public string Name;
        public decimal Progress;
        public string PlayerToken;
        public WebSocket? Socket;
        public bool IsReady = false;
        public bool Completed = false;
        public int CompletedOrder;
        public string? UserId { get; set; }
        public int ConnectionVersion { get; set; }

        public object SyncRoot { get; } = new object(); //used for synchronizing access
    }
}
