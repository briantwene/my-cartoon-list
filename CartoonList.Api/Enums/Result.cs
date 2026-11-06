using CartoonList.Api.Enums;


// TODO: Expand on this

public record Result(ListError? Error)
{
    public bool IsSuccess => Error is null;
};
public record Result<T>(T? Value, ListError? Error) : Result(Error);

