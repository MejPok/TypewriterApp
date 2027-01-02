using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using TypewriterApp.Server.Controllers;
using TypewriterApp.Server.Models;
using TypewriterApp.Server.WebSockets;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(); //creates swagger

builder.Services.AddSingleton<TextGenerator>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
    {
        policy
            .WithOrigins("http://127.0.0.1:5500", "https://localhost:59160", "http://localhost:5173", "http://localhost:59160", "http://localhost:59160", "https://mindmatch-lukasprogram.runasp.net") //for it to work with every page, even if its debug or hosted
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
            
    });
});

//db stuff

builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlite("Data Source=typewriter.db"));

builder.Services
    .AddIdentity<IdentityUser, IdentityRole>(options =>
    {
        options.Password.RequireDigit = true;
        options.Password.RequireLowercase = true;
        options.Password.RequireUppercase = true;
        options.Password.RequireNonAlphanumeric = false;
        options.Password.RequiredLength = 6;
    })
    .AddEntityFrameworkStores<ApplicationDbContext>()
    .AddDefaultTokenProviders();

builder.Services.AddScoped<WebSocketHandler>();
var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("Frontend");

app.UseWebSockets();
app.UseDefaultFiles();
app.MapStaticAssets();


// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseAuthentication();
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


    var socketHandler = context.RequestServices
        .GetRequiredService<WebSocketHandler>();


    await socketHandler.BroadcastMessage(player, "PlayerJoined", new
    {
        name = player.Name,
        isReady = player.IsReady
    });



    var handler = context.RequestServices
        .GetRequiredService<WebSocketHandler>();

    await handler.HandleAsync(context, player);

    
});

app.MapControllers();

app.MapFallbackToFile("/index.html");

app.Run();
