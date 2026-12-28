namespace CartoonList.Importer;

using HtmlAgilityPack;

public class DescriptionCleaner
{
    public static string? CleanDescription(string? html)
    {
        if (html is null) return null;
        if (html.Length == 0) return null;


        var document = new HtmlDocument();

        document.LoadHtml(html);

        var paragraphs = document.DocumentNode.SelectNodes("//p");
        var lineBreaks = document.DocumentNode.SelectNodes("//br");

        if (paragraphs is not null)
        {
            var lastNode = paragraphs.Last();
            foreach (HtmlNode node in paragraphs)
            {
                if (node.Equals(lastNode)) continue;
                var newLineNode = HtmlNode.CreateNode("\n");
                document.DocumentNode.InsertAfter(newLineNode, node);
            }
        }

        if (lineBreaks is not null)
        {
            foreach (HtmlNode node in lineBreaks)
            {
                var newLineNode = HtmlNode.CreateNode("\n");
                var parent = node.ParentNode
                    ?? throw new InvalidOperationException("Selected node has no parent.");

                parent.InsertAfter(newLineNode, node);
            }
        }


        return HtmlEntity.DeEntitize(document.DocumentNode.InnerText);
    }
}