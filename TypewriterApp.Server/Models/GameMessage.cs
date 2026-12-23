using System.Text.Json;

namespace TypewriterApp.Server.Models
{
    public class GameMessage
    {
        public string? Type { get; set; }
        public JsonElement Data { get; set; }
    }
}
