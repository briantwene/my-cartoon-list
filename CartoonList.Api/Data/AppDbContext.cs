using CartoonList.Api.Entities;
using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext
{
    public DbSet<Cartoon> Cartoons { get; set; }
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {



    }


    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Cartoon>().ToTable(name: "cartoons").HasIndex(cartoon => cartoon.ProviderId).IsUnique();
        base.OnModelCreating(modelBuilder);
    }


}