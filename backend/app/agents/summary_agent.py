from app.graph.state import ResearchState

from app.services.llm import generate_completion


async def summary_agent(state: ResearchState):

    summaries = []

    results = state["search_results"]

    for index, result in enumerate(results):

        prompt = f"""
        Summarise this research source.

        Title:
        {result["title"]}

        Content:
        {result["content"]}

        Provide:
        - key points
        - important findings
        - concise explanation
        """

        summary = await generate_completion(prompt,max_tokens=700)

        summaries.append(
            {
                "title": result["title"],

                "summary": summary,

                "url": result["url"],
            }
        )

    return {
        "summaries": summaries,

        "progress_logs": [
            f"Summarised {len(summaries)} sources"
        ],
    }