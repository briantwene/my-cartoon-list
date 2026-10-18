using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace CartoonList.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddPosterUrlToCartoon : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "PosterUrl",
                table: "cartoons",
                type: "text",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PosterUrl",
                table: "cartoons");
        }
    }
}
