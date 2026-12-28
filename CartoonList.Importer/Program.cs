/*
Cartoon List importer script
Idea: Get a bunch of cartoons into the database to start

Steps:

Make a call to TV API

Parse the results

Load them into database
*/


// HTTP Client
using System.Net.Http.Json;
using CartoonList.Api.Data;
using CartoonList.Api.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;

namespace CartoonList.Importer;


class Program
{

    /*
    TODO: Add error handling try catch
    Want to handle if there is an error with a HTTP request - let it continue on instead of stopping can put the error out at the end
    The other thing is for when the user presses Ctrl+C - this can be done using cancellation token

    Two errors - HttpRequestException, TaskCancledException -> OperationCanceledException
    And a general Catch all exception
    Look at making the text colored here and there.

    TODO: Show progress during the import:
    - processed seed count (e.g. 12/154) and current title
    - final counts for cartoons added, updated, and searches that failed or found no matches
    */
    static async Task Main(string[] args)
    {
        var configuration = new ConfigurationBuilder().AddUserSecrets<Program>().Build();

        var connectionString = configuration.GetConnectionString("CartoonListDB") ?? throw new InvalidOperationException("ConnectionString 'CartoonListDB' was not found.");

        var options = new DbContextOptionsBuilder<AppDbContext>()
            .UseNpgsql(connectionString)
            .Options;

        await using var db = new AppDbContext(options);

        using HttpClient requester = new()
        {
            BaseAddress = new Uri("https://api.tvmaze.com")
        };


        Console.WriteLine("Fetching data from TVMaze API.....");

        List<Cartoon> results = [];


        foreach (var show in SeedTitles.Shows)
        {
            await Task.Delay(1000);
            using HttpResponseMessage response = await requester.GetAsync($"/search/shows?q={Uri.EscapeDataString(show.Title)}");

            if (!response.IsSuccessStatusCode)
            {
                Console.WriteLine($"Problem with searching show: {show.Title}, {show.PremiereYear}\n");
                Console.WriteLine($"HTTP STATUS {response.StatusCode}\n\n");
                continue;
            }

            // get the search results
            TvMazeSearchResult[] searchResults = await response.Content.ReadFromJsonAsync<TvMazeSearchResult[]>() ?? [];

            var filteredResults = searchResults.Where(cartoon => string.Equals(cartoon.Show.Type, "Animation", StringComparison.OrdinalIgnoreCase)).ToList();


            if (filteredResults is null)
            {
                Console.WriteLine($"No match found for {show.Title}");
                continue;
            }


            foreach (var cartoon in filteredResults)
            {

                results.Add(new Cartoon()
                {
                    ProviderId = cartoon.Show.Id,
                    Name = cartoon.Show.Name,
                    Network = cartoon.Show.Network?.Name,
                    Description = DescriptionCleaner.CleanDescription(cartoon.Show.Summary),
                    Year = cartoon.Show.Premiered?.Year,
                    PosterUrl = cartoon.Show.Image?.Original,

                });
            }

        }

        Console.WriteLine("Completed Fetching!");
        Console.WriteLine("Results:");
        Console.WriteLine($"Seed List Count: {SeedTitles.Shows.Length}");
        Console.WriteLine($"Results Found: {results.Count}");



        // collect ids  remove duplicates
        var newCartoons = results.DistinctBy(cartoon => cartoon.ProviderId).ToList();
        var ids = newCartoons.Select(cartoon => cartoon.ProviderId).ToList();

        Console.WriteLine($"Disticnt IDs: {newCartoons.Count}");


        Console.WriteLine("Inserting into Database....");


        // EF core is tracking this
        var existing = await db.Cartoons.Where(cartoon => ids.Contains(cartoon.ProviderId)).ToDictionaryAsync(cartoon => cartoon.ProviderId);


        foreach (var incomingCartoon in newCartoons)
        {
            // check if it exists in the database - if it does update the record
            if (existing.TryGetValue(incomingCartoon.ProviderId, out var row))
            {
                row.Name = incomingCartoon.Name;
                row.Network = incomingCartoon.Network;
                row.Description = incomingCartoon.Description;
                row.PosterUrl = incomingCartoon.PosterUrl;
                row.ProviderId = incomingCartoon.ProviderId;
                row.Year = incomingCartoon.Year;
            }
            // create new record
            else
            {
                db.Cartoons.Add(incomingCartoon);
            }
        }
        // save the changes
        await db.SaveChangesAsync();


        Console.WriteLine("Completed!");

    }
}

