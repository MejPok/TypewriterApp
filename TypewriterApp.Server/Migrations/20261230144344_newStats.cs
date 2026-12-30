using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TypewriterApp.Server.Migrations
{
    /// <inheritdoc />
    public partial class newStats : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "GamesPlayed",
                table: "PlayerStatistics",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "WordsTyped",
                table: "PlayerStatistics",
                type: "INTEGER",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "GamesPlayed",
                table: "PlayerStatistics");

            migrationBuilder.DropColumn(
                name: "WordsTyped",
                table: "PlayerStatistics");
        }
    }
}
