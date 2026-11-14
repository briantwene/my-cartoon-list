/*
Models for deserialsiation
TvMazeSearchResult - search result from the TV Maze API
TvMazeShow - the show object
TvMazeShowImage - image property
*/
public record TvMazeSearchResult (
    double Score,
    TvMazeShow Show
);


public record TvMazeShowImage(string? Original);
public record TvMazeNetwork(string? Name);

public record TvMazeShow (
    int Id,
    string Name,
    string? Summary,
    DateTime? Premiered,
    string Type,
    TvMazeShowImage? Image,
    TvMazeNetwork? Network
);





