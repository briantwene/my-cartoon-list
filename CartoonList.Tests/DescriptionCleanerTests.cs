namespace CartoonList.Tests;

using CartoonList.Importer;




public class DescriptionCleanerTests
{


    [Fact]
    public void DescriptionCleaner_StripsTags_Successfully()
    {
        var testText = "<p><b>Gravity Falls</b> is an animated mystery series.</p>";

        var result = DescriptionCleaner.CleanDescription(testText);

        Assert.NotNull(result);
        Assert.Equal("Gravity Falls is an animated mystery series.", result);
    }


    [Fact]
    public void DescriptionCleaner_DecodesEntities_Successfully()
    {
        var testText = "<p>Tom &amp; Jerry&#39;s &quot;big&quot; day.</p>";

        var result = DescriptionCleaner.CleanDescription(testText);

        Assert.NotNull(result);
        Assert.Equal("""Tom & Jerry's "big" day.""", result);
    }

    [Fact]
    public void DescriptionCleaner_SeparatesParagraphs_Successfully()
    {
        var testText = "<p>First paragraph.</p><p>Second paragraph.</p>";
        var result = DescriptionCleaner.CleanDescription(testText);

        Assert.NotNull(result);
        Assert.Equal("First paragraph.\nSecond paragraph.", result);
    }

    [Fact]
    public void DescriptionCleaner_SeparatesLinesWithinParagraph_Successfully()
    {
        var testText = "<p>First line.<br>Second line.<br>Third line.</p>";
        var result = DescriptionCleaner.CleanDescription(testText);

        Assert.NotNull(result);
        Assert.Equal("First line.\nSecond line.\nThird line.", result);
    }

    [Theory]
    [InlineData("")]
    [InlineData(null)]
    public void DescriptionCleaner_ReturnsNull_WhenEmpty(string? testData)
    {
        var result = DescriptionCleaner.CleanDescription(testData);

        Assert.Null(result);
    }
}