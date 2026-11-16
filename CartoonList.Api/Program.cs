using CartoonList.Api.Data;
using CartoonList.Api.Entities;
using CartoonList.Api.Services;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
// Add Auth services to container
builder.Services.AddAuthorization();
// Add other services to the container.
builder.Services.AddScoped<ICatalogueService, CatalogueService>();
builder.Services.AddScoped<IWatchlistService, WatchlistService>();

builder.Services.AddControllersWithViews();
var connectionString = builder.Configuration.GetConnectionString("CartoonListDB") ?? throw new InvalidOperationException("Connection string not found for database");

// Add EF Core
builder.Services.AddDbContext<AppDbContext>(options => options.UseNpgsql(connectionString));

// Add Identity Services
builder.Services.AddIdentityApiEndpoints<User>().AddEntityFrameworkStores<AppDbContext>();
// Configure built-in Identity Cookie
builder.Services.ConfigureApplicationCookie(options =>
{
    // TODO: Configure this more
    options.Cookie.Name = "CartoonList.Api";
    options.Cookie.HttpOnly = true;
});

builder.Services.AddAntiforgery(options =>
{
    options.HeaderName = "x-XSRF-TOKEN";
});

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseCors(setting => setting.AllowCredentials().AllowAnyHeader().AllowAnyMethod().WithOrigins("http://localhost:5173", "https://localhost:5173"));

app.UseAuthentication();
app.UseAuthorization();
app.UseAntiforgery();

app.MapControllers();
app.MapGroup("/api/auth").MapIdentityApi<User>();

app.Run();
