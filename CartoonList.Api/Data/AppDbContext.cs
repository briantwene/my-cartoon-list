namespace CartoonList.Api.Data;

using CartoonList.Api.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

public class AppDbContext : IdentityDbContext<User, IdentityRole<Guid>, Guid>
{
    public DbSet<Cartoon> Cartoons { get; set; }
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }


    // TODO: Use fluent API configurations
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Cartoon>().ToTable(name: "cartoons").HasIndex(cartoon => cartoon.ProviderId).IsUnique();
        base.OnModelCreating(modelBuilder);
    }


}