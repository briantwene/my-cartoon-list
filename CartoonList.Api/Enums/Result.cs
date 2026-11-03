using CartoonList.Api.Enums;

public record Result<T>(T? Value, ListError? Error)
{
    public bool IsSuccess => Error is null;
};