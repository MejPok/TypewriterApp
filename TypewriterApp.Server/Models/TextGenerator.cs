namespace TypewriterApp.Server.Models
{
    public class TextGenerator
    {
        public async Task<string> GenerateRandomWordsAsync(int count)
        {
            string path = Path.Combine(
                AppContext.BaseDirectory,
                "Texts",
                "wordsList.txt"
            );

            var words = await File.ReadAllTextAsync(path);
            var splitwords = words.Split(" ");

            var random = new Random();
            string wholeText = "";
            for(int i = 0; i < count; i++)
            {
                wholeText += splitwords[ random.Next(0, splitwords.Length) ];
                if(i != count - 1 )
                {
                    wholeText += " ";
                }
            }

            return wholeText;

        }
    }
}
