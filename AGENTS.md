# AGENTS.md

Guidance for AI coding assistants working in this repository.

## Project

CartoonList is a web app for discovering animated series and tracking them on a personal watchlist with a status, rating, nostalgia rating and notes. Catalogue data comes from the [TVMaze API](https://www.tvmaze.com/api).

| Project                | What it is                                                                                                            |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `CartoonList.Api`      | ASP.NET Core Web API on .NET 10, EF Core 10 with Npgsql, ASP.NET Core Identity                                        |
| `CartoonList.Importer` | Console app that searches TVMaze for a seed list of titles, cleans the HTML out of descriptions and upserts the shows |
| `CartoonList.Tests`    | xUnit tests: services against real PostgreSQL (Testcontainers + Respawn), plus importer unit tests                    |
| `CartoonList.UI`       | React 19 (with React Compiler) + TypeScript + Vite, React Router data APIs, Tailwind CSS 4 + daisyUI 5                |

## Working in this repo

- Explain, review and suggest by default. Only edit files when the request explicitly asks for a change.
- Keep changes small and scoped to the request. Do not reformat or reorganise unrelated code.
- Follow the patterns below for new code, even where older code differs (see "Known inconsistencies").
- Never commit secrets. Connection strings live in user secrets or environment variables, not `appsettings*.json`.

## Commands

There is no solution file, so target projects directly. Run from the repo root unless noted.

| Task                      | Command                                                                                                                            |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Start local Postgres      | `docker compose up -d` (needs `DB_USER`, `DB_PASSWORD`, `DB_NAME` in `.env`)                                                       |
| Set the connection string | `dotnet user-secrets set "ConnectionStrings:CartoonListDB" "<conn>" --project CartoonList.Api` (the importer shares these secrets) |
| Run the API               | `dotnet run --project CartoonList.Api` (http://localhost:5068)                                                                     |
| Apply migrations          | `dotnet ef database update --project CartoonList.Api`                                                                              |
| Add a migration           | `dotnet ef migrations add <PascalCaseName> --project CartoonList.Api --output-dir Data/Migrations`                                 |
| Run tests                 | `dotnet test CartoonList.Tests` (Docker must be running)                                                                           |
| Import the catalogue      | `dotnet run --project CartoonList.Importer` (writes to the configured database; do not run it unasked)                             |
| Run the UI                | in `CartoonList.UI`: `npm install`, then `npm run dev` (http://localhost:5173)                                                     |
| Check the UI              | in `CartoonList.UI`: `npm run build` and `npm run lint`                                                                            |

## Backend

Request flow: Controller -> Service (interface) -> `AppDbContext` -> PostgreSQL.

- **Controllers** inherit `BaseApiController` (route `api/[controller]`) and stay thin: read the user id, call one service method, map the result to an HTTP response.
- **Services** hold business rules and EF Core queries. Each has an interface registered as scoped in `Program.cs` and takes `AppDbContext` through a primary constructor.
- **Entity configuration** goes in `Data/Configurations/` as `IEntityTypeConfiguration<T>` classes, not attributes or `OnModelCreating`.
- **DTOs** are positional `record`s. Requests use `[property: JsonRequired]` for required fields; PATCH requests use nullable properties, where null means "leave unchanged".
- **Mapping** uses `ToDto()` extension methods. `WatchlistItem.ToDto()` reads `item.Cartoon`, so load it with `Include` or project in the query.
- **EF Core:** use async methods, `Select` or `AsNoTracking()` for read-only queries, and `EF.Functions.ILike` for case-insensitive search. Every schema change needs a migration; check it for data loss before applying it.

### Error handling

Expected failures are values, not exceptions. Watchlist services return `Result` or `Result<T>` (`Enums/Result.cs`) carrying a `ListError`, and controllers map it with a `switch` expression:

| `ListError`                           | HTTP |
| ------------------------------------- | ---- |
| `CartoonNotFound`, `ListItemNotFound` | 404  |
| `AlreadyExists`                       | 409  |
| `InvalidStatus`, `InvalidRating`      | 400  |
| anything else                         | 500  |

When adding a failure case, add it to `ListError`, return it from the service, and map it in every action that can receive it.

### Auth

- ASP.NET Core Identity with cookie auth. `MapIdentityApi<User>()` and `AuthController` share the `/api/auth` prefix, so check for route clashes when adding auth endpoints. Login uses `?useCookies=true`.
- Get the current user with `userManager.GetUserId(User)` and `Guid.TryParse`; return `Unauthorized()` on failure. Always filter user-owned data by that id in the service query.
- State-changing endpoints that use the auth cookie need antiforgery: `[AutoValidateAntiforgeryToken]` on the controller, token from `GET /api/auth/antiforgery-token`, sent as the `X-XSRF-TOKEN` header.
- Keep `AddControllersWithViews()` in `Program.cs`. It looks unnecessary for an API, but it registers the filters behind the antiforgery attributes; `AddControllers()` does not.

## Testing

- Database tests use `DatabaseFixture` (`IClassFixture<DatabaseFixture>`), which starts `postgres:18-alpine`, applies migrations and resets data with Respawn. Test classes implement `IAsyncLifetime` and reset between tests.
- Use separate contexts from `_fixture.CreateContext()` for arrange, act and assert, so assertions read the database rather than the change tracker.
- Name tests `Method_WhenCondition_ExpectedResult` and lay them out as Arrange / Act / Assert.
- For each service method, cover the happy path and each `ListError` it can return, and assert the database state as well as the result.

## Frontend

- Feature folders under `src/features/<feature>/` hold API calls (`*Api.ts`), loaders, actions, types, pages and `components/`.
- Route data loading and mutations go through loaders and actions wired up in `src/app/router.ts`, not `useEffect`.
- API calls use `fetch`, with `credentials: "include"` on authenticated calls, throw `ApiError` (`src/utils/ApiError.ts`) on non-2xx, and send the antiforgery token on watchlist POST, PATCH and DELETE and on logout.
- Loaders for signed-in pages redirect to `/login` on a 401 `ApiError`.
- Use daisyUI components and the `midnight-nostalgia` theme colours in `src/index.css` instead of hardcoded colours.

## Known inconsistencies (do not copy into new code)

- UI API files hardcode `http://localhost:5068`. Vite proxies `/api`, so new code should use relative `/api/...` URLs.
- Some types, including `WatchlistService` and `Result`, sit in the global namespace. New types use `CartoonList.Api.<Folder>`.
- `npm run format:check` fails on existing files because most use double quotes and `.oxfmtrc.json` asks for single. Do not mix a reformat into another change.
- `WeatherForecast.cs`, `Entities/CartoonData.cs` and the unused `src/app/ProtectedLoader.ts` are leftovers.
- Catalogue search has no pagination yet.
- `login`, `logout` and `createAntiForgeryToken` in `authApi.ts` throw a plain `Error`; new code should throw `ApiError`.
