namespace CartoonList.Api.Data;
using CartoonList.Api.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

public class CartoonConfiguration : IEntityTypeConfiguration<Cartoon>
{
    public void Configure(EntityTypeBuilder<Cartoon> builder)
    {
        builder.ToTable(name: "cartoons").HasIndex(cartoon => cartoon.ProviderId).IsUnique();
    }
}