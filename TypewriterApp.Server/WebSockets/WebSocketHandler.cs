using Microsoft.EntityFrameworkCore;
using System.Diagnostics;
using System.Net.WebSockets;
using System.Text;
using System.Text.Json;
using TypewriterApp.Server.Controllers;
using TypewriterApp.Server.DB;
using TypewriterApp.Server.Models;
using static System.Collections.Specialized.BitVector32;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace TypewriterApp.Server.WebSockets
{
    public class WebSocketHandler
    {
        private readonly ApplicationDbContext _context;

        public WebSocketHandler(ApplicationDbContext context)
        {
            _context = context;
        }
        public async Task HandleAsync(HttpContext context, Player player) //handles the socket handshake
        {
            if (!context.WebSockets.IsWebSocketRequest)
            {
                context.Response.StatusCode = 400;
                return;
            }


            using var socket = await context.WebSockets.AcceptWebSocketAsync();

            int connectionVersion;

            lock (player.SyncRoot)
            {
                player.Socket = socket;
                connectionVersion = ++player.ConnectionVersion;
            }

            Debug.WriteLine($"CONNECTED: {player.Name} | Version: {player.ConnectionVersion}" );
            var buffer = new byte[1024];

            var session = GetSession(player);

            await SendMessageAsync(
                socket,
                "PlayersSnapshot",
                session.playersJoined.Select(p => new
                {
                    name = p.Name
                })
            );

            try
            {
                while (socket.State == WebSocketState.Open)
                {
                    var result = await socket.ReceiveAsync(
                        new ArraySegment<byte>(buffer),
                        CancellationToken.None
                    );

                    if (result.MessageType == WebSocketMessageType.Close) //if the socket is closed, close the socket and break the loop
                    {
                        await socket.CloseAsync(
                            result.CloseStatus ?? WebSocketCloseStatus.NormalClosure,
                            result.CloseStatusDescription,
                            CancellationToken.None
                        );

                        break;
                    }

                    await DecideBasedOnMessage(buffer , result, player);
                }
            }
            catch (Exception ex)
            {
                Debug.WriteLine($"WEBSOCKET ERROR: {ex}");
            }
            finally
            {
                Debug.WriteLine($"FINALLY: {player.Name}");
                Debug.WriteLine($"Socket is current: {player.Socket == socket}");
                Debug.WriteLine($"Connection version: {connectionVersion}");
                Debug.WriteLine($"Current player version: {player.ConnectionVersion}");


                bool disconnected = false;

                lock (player.SyncRoot) //lock is pretty cool, its like locking some code for other threads
                    //race condition is unecpected behaviour when order of execution of threads changes the result.
                {
                    if (player.Socket == socket)
                    {
                        player.Socket = null;

                        disconnected = true;
                    }
                }
                if (disconnected)
                {
                    await Task.Delay(10000); //wait a 10 second before broadcasting the disconnect message, so that the player can reconnect if he wants to

                    bool shouldRemove = false;
                    lock (player.SyncRoot) 
                    {
                        if (player.ConnectionVersion == connectionVersion && player.Socket == null)
                        {
                            shouldRemove = true;
                        }
                    }

                    if (shouldRemove)
                    {
                        session.playersJoined.Remove(player);
                        Debug.WriteLine($"{player.Name} disconnected permanently.");

                        foreach (var playerInSession in session.playersJoined)
                        {
                            if (playerInSession.Socket != null &&
                                playerInSession.Socket.State == WebSocketState.Open)
                            {
                                await SendMessageAsync(
                                    playerInSession.Socket,
                                    "PlayerLeft",
                                    player.Name
                                );
                            }
                        }
                    }
                }
                
            }
        }

        public async Task DecideBasedOnMessage(byte[] buffer, WebSocketReceiveResult result, Player player)
        {
            var messageText = Encoding.UTF8.GetString(buffer, 0, result.Count);
            var message = JsonSerializer.Deserialize<GameMessage>(messageText);

            Debug.WriteLine($"Received message: {message.Type}");
            switch (message.Type)
            {
                case "PlayerReady":
                    bool newIsReady = message.Data.GetProperty("isReady").GetBoolean();
                    player.IsReady = newIsReady;
                    Debug.WriteLine("new ready change");
                    await BroadcastMessage(player, "PlayerReadyChanged", new { playerName = player.Name, isReady = player.IsReady });

                    var session = GetSession(player);
                    bool everyoneIsReady = true;
                    foreach (var playerInSession in session.playersJoined)
                    {
                        if (!playerInSession.IsReady)
                        {
                            everyoneIsReady = false;
                            break;
                        }
                    }

                    if (everyoneIsReady)
                    {
                        DateTimeOffset startTime = DateTimeOffset.UtcNow.AddSeconds(3);
                        var gen = new TextGenerator();

                        await BroadcastMessage(player, "GameStarting", new
                        {
                            startTime = startTime.ToUnixTimeMilliseconds(),
                            typeText =  await gen.GenerateRandomWordsAsync(session.NumberOfWords)
                        });
                    }

                    break;
                case "UpdateProgress":
                    decimal progressPercentage = message.Data.GetProperty("progress").GetDecimal();
                    player.Progress = progressPercentage;
                    Debug.WriteLine($"{player.Name} reached progress {progressPercentage}");

                    if(((int)progressPercentage) == 100)
                    {
                        Debug.WriteLine("Player finished");
                        player.Completed = true;
                        var sessionPlayer = GetSession(player);
                        player.CompletedOrder = sessionPlayer.playersJoined.Max(p => p.CompletedOrder) + 1;
                        await BroadcastMessage(player,"PlayerFinished", new {playerName = player.Name, order = player.CompletedOrder});

                        bool everyoneFinished = true;
                        foreach(var p in sessionPlayer.playersJoined)
                        {
                            if (!p.Completed)
                            {
                                everyoneFinished = false;
                                break;
                            }
                        }

                        if (everyoneFinished)
                        {
                            await BroadcastMessage(player, "GameOver");

                            var winner = sessionPlayer.playersJoined
                            .OrderBy(p => p.CompletedOrder)
                            .First();

                            string? winnerUserId = winner.UserId;

                            foreach (var p in sessionPlayer.playersJoined)
                            {
                                if (p.UserId != null)
                                {
                                    var playerStats = await _context.PlayerStatistics.FirstOrDefaultAsync(stats => stats.UserId == p.UserId);

                                    if (playerStats != null)
                                    {
                                        if (p == winner)
                                        {
                                            playerStats.GamesWon++;
                                        }
                                        playerStats.GamesPlayed++;
                                        playerStats.WordsTyped += sessionPlayer.NumberOfWords;
                                        Debug.WriteLine($"Updating stats for player {p.Name}: GamesPlayed={playerStats.GamesPlayed}, GamesWon={playerStats.GamesWon}, WordsTyped={playerStats.WordsTyped}");
                                        await _context.SaveChangesAsync();
                                    }
                                }
                            }
                        }
                    }

                    await BroadcastMessage(player, "PlayerProgressChanged", new { playerName = player.Name, progress = player.Progress  } );


                    break;
            }

        }

        public async Task BroadcastMessage(
            Player player,
            string type,
            object? data = null)
        {
            var session = GetSession(player);

            foreach (var playerInSession in session.playersJoined)
            {
                if (playerInSession.Socket != null && playerInSession.Socket.State == WebSocketState.Open)
                {
                    await SendMessageAsync(playerInSession.Socket, type, data);
                }
            }
        }

        public async Task SendMessageAsync(
            WebSocket socket,
            string type,
            object? data = null)
        {
            var message = new
            {
                type,
                data
            };

            var json = JsonSerializer.Serialize(message); //serializes the gamemessage into json
            var bytes = Encoding.UTF8.GetBytes(json);

            if (socket != null && socket.State == WebSocketState.Open)
            {

                await socket.SendAsync( //send the socked
                    bytes,
                    WebSocketMessageType.Text,
                    true,
                    CancellationToken.None
                );
            } else
            {
                Debug.WriteLine("Socket is null or not open, cannot send message.");
            }
        }

        private GameSession? GetSession(Player player)
        {
            return SessionController.gameSessions.Values.FirstOrDefault(s =>
                    s.playersJoined.Any(p => p.PlayerToken == player.PlayerToken));
        }

    }
}
