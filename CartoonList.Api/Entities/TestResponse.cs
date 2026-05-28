

namespace CartoonList.Api.Entities;


public class TestResponse
{
    public string Message {get; set;} = "Default test message";

    public TestResponse(string message)
    {
        Message = message;
    }
}