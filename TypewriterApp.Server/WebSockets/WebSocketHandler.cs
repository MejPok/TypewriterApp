using System.Net.WebSockets;
using TypewriterApp.Server.Models;

namespace TypewriterApp.Server.WebSockets
{
    public class WebSocketHandler
    {
        public async Task HandleAsync(HttpContext context, Player player) //handles the socket handshake
        {
            if (!context.WebSockets.IsWebSocketRequest)
            {
                context.Response.StatusCode = 400;
                return;
            }

            using var socket = await context.WebSockets.AcceptWebSocketAsync();

            player.Socket = socket;

            var buffer = new byte[1024];
            try
            {
                while (socket.State == WebSocketState.Open)
                {
                    var result = await socket.ReceiveAsync(
                        new ArraySegment<byte>(buffer),
                        CancellationToken.None
                    );

                    if (result.MessageType == WebSocketMessageType.Close)
                        break;




                    await socket.SendAsync(
                        new ArraySegment<byte>(buffer, 0, result.Count),
                        WebSocketMessageType.Text,
                        true,
                        CancellationToken.None
                    );
                }
            } finally
            {
                if (player.Socket == socket)
                    player.Socket = null;

            }
           
        }
    }
}
