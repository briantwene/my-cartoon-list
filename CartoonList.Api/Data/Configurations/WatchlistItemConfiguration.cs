namespace CartoonList.Api.Data;
using CartoonList.Api.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

public class WatchlistItemConfiguration : IEntityTypeConfiguration<WatchlistItem>
{
    public void Configure(EntityTypeBuilder<WatchlistItem> builder)
    {
        /*
            things to configure:
            - table name
            - composite key
            - relationship between User and cartoon

            cartoon <> user -> many to many
        */

        // composite key userId-cartoonId
        builder.HasKey(watchlist => new {watchlist.UserId, watchlist.CartoonId});

        builder.HasOne(watchlist => watchlist.User)
            .WithMany(user => user.Watchlist)
            .HasForeignKey(watchlist => watchlist.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne(watchlist => watchlist.Cartoon)
            .WithMany(cartoon => cartoon.Watchlists)
            .HasForeignKey(watchlist => watchlist.CartoonId)
            .OnDelete(DeleteBehavior.Cascade);

        builder.ToTable(table =>
        {
            table.HasCheckConstraint("CK_WatchlistItem_Rating", "\"Rating\" BETWEEN 1 AND 10");
            table.HasCheckConstraint("CK_WatchlistItem_NostalgiaRating", "\"NostalgiaRating\" BETWEEN 1 AND 10");
        });


    }
}