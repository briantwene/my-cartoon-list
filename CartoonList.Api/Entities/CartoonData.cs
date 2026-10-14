using CartoonList.Api.Entities;

public static class CartoonData
{

    public static readonly List<Cartoon> CartoonList = new()
{

    new() {Id = 1, ProviderId = 410, Name = "Regular Show", Network = "Cartoon Network", Year = 2010, Description = "A blue jay named Mordecai and a raccoon named Rigby work as groundskeepers at a local park and get into surreal misadventures whenever they attempt to slack off."},
    new () {Id = 2, ProviderId = 411, Name = "Ben 10", Network = "Cartoon Network", Year = 2005, Description = "Ten-year-old Ben Tennyson discovers a mysterious device, the Omnitrix, on a family vacation. The device allows him to transform into ten different alien forms replete with unique superpowers."},
    new () {Id = 3, ProviderId = 412, Name = "Adventure Time", Network = "Cartoon Network", Year = 2010, Description = "Twelve- year-old Finn battles evil in the Land of Ooo. Assisted by his magical dog, Jake, Finn roams the Land of Ooo righting wrongs and battling evil. Usually that evil comes in the form of the Ice King, who is in search of a wife. He's decided he should wed Princess Bubblegum, though she doesn't want to marry him. Still, he persists in trying to steal her away, and Finn and Jake, along with Lady Raincorn (a cross between a unicorn and a rainbow) do their best to keep her from harm."}
};
}

