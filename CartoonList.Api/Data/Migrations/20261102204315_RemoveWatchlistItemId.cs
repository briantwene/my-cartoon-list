using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CartoonList.Api.Data.Migrations
{
    /// <inheritdoc />
    public partial class RemoveWatchlistItemId : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Id",
                table: "WatchlistItems");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "Id",
                table: "WatchlistItems",
                type: "integer",
                nullable: false,
                defaultValue: 0);
        }
    }
}
