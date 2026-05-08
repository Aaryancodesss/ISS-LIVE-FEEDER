const categories = [
  { label: "space", query: '("space exploration" OR nasa OR spacex OR "international space station")' },
  { label: "science", query: "(science OR astronomy OR astrophysics)" },
  { label: "technology", query: "(technology OR ai OR robotics OR satellite)" },
];

export default async function handler(request, response) {
  const apiKey = process.env.VITE_NEWS_API_KEY;

  if (!apiKey) {
    return response.status(500).json({
      message: "Missing VITE_NEWS_API_KEY environment variable.",
    });
  }

  try {
    const results = await Promise.all(
      categories.map(async (category) => {
        const url = new URL("https://newsapi.org/v2/everything");
        url.searchParams.set("q", category.query);
        url.searchParams.set("language", "en");
        url.searchParams.set("pageSize", "4");
        url.searchParams.set("sortBy", "publishedAt");

        const newsResponse = await fetch(url, {
          headers: {
            "X-Api-Key": apiKey,
          },
        });

        if (!newsResponse.ok) {
          throw new Error(`News request failed: ${newsResponse.status}`);
        }

        const data = await newsResponse.json();
        return data.articles.map((article, index) => ({
          id: `${category.label}-${index}-${article.url}`,
          category: category.label,
          title: article.title,
          description: article.description,
          image: article.urlToImage,
          source: article.source?.name || "Unknown source",
          author: article.author || "Staff writer",
          publishedAt: article.publishedAt,
          url: article.url,
        }));
      })
    );

    const articles = results
      .flat()
      .filter((article) => article.title && article.description)
      .slice(0, 10);

    response.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=900");
    return response.status(200).json({ articles });
  } catch (error) {
    return response.status(500).json({
      message: "Unable to load latest space intelligence news.",
      detail: error.message,
    });
  }
}
