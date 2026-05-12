from app.graph.state import ResearchState

from app.services.search import search_web


async def search_agent(state: ResearchState):

    topic = state["topic"]

    results = await search_web(topic)

    formatted_results = []

    for result in results:

        formatted_results.append(
            {
                "title": result.get("title"),

                "content": result.get(
                    "content", ""
                )[:3000],

                "url": result.get("url"),
            }
        )

    return {
        "search_results": formatted_results,

        "progress_logs": [
            f"Found {len(formatted_results)} sources"
        ],
    }