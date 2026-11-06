using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CartoonList.Api.Data.Migrations
{
    /// <inheritdoc />
    public partial class addRatingConstraintsForWatchlist : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddCheckConstraint(
                name: "CK_WatchlistItem_NostalgiaRating",
                table: "WatchlistItems",
                sql: "\"NostalgiaRating\" BETWEEN 1 AND 10");

            migrationBuilder.AddCheckConstraint(
                name: "CK_WatchlistItem_Rating",
                table: "WatchlistItems",
                sql: "\"Rating\" BETWEEN 1 AND 10");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropCheckConstraint(
                name: "CK_WatchlistItem_NostalgiaRating",
                table: "WatchlistItems");

            migrationBuilder.DropCheckConstraint(
                name: "CK_WatchlistItem_Rating",
                table: "WatchlistItems");
        }
    }
}
