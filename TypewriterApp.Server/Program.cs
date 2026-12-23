using TypewriterApp.Server.Controllers;
using TypewriterApp.Server.Models;
using TypewriterApp.Server.WebSockets;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();



builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        policy
            .WithOrigins("http://127.0.0.1:5500", "https://localhost:59160", "http://localhost:5173", "http://localhost:59160", "http://localhost:59160", "https://mindmatch-lukasprogram.runasp.net") //for it to work with every page, even if its debug or hosted
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();
app.UseCors("Frontend");

app.UseWebSockets();
app.UseDefaultFiles();
app.MapStaticAssets();


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseAuthorization();

app.Map("/ws", async context =>
{
    var token = context.Request.Query["playerToken"].ToString();

    var player = SessionController.gameSessions
        .Values
        .SelectMany(s => s.playersJoined)
        .FirstOrDefault(p => p.PlayerToken == token);

    if (player == null)
    {
        context.Response.StatusCode = 401;
        return;
    }


    var socketHandler = new WebSocketHandler();

    var session = SessionController.gameSessions.FirstOrDefault(pair => pair.Value.playersJoined.Contains(player)).Value;

    foreach (var otherPlayers in session.playersJoined)
    {
        if(otherPlayers.Socket != null)
        {
            await socketHandler.SendMessageAsync(otherPlayers.Socket, "PlayerJoined", player.Name);

        }
    }

    var handler = new WebSocketHandler();
    await handler.HandleAsync(context, player);

    
});

app.MapControllers();

app.MapFallbackToFile("/index.html");

app.Run();
