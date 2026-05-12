import os

from tavily import TavilyClient

client = TavilyClient(
    api_key=os.getenv("TAVILY_API_KEY")
)


async def search_web(query: str):

    response = client.search(
        query=query,
        search_depth="advanced",
        max_results=3,
    )

    return response["results"]