from app.graph.state import ResearchState

from app.services.llm import generate_completion


async def synthesis_agent(state: ResearchState):

    topic = state["topic"]

    summaries = state["summaries"]

    combined = ""

    for summary in summaries:

        combined += f"""
        Source: {summary["title"]}

        Summary:
        {summary["summary"]}

        URL:
        {summary["url"]}

        --------------------
        """

    prompt = f"""
    Create a professional research report.

    Topic:
    {topic}

    Research Material:
    {combined}

    Structure:
    - Executive Summary
    - Key Findings
    - Important Trends
    - Challenges
    - Conclusion

    Use markdown formatting.
    """

    final_report = await generate_completion(prompt,max_tokens=1500)

    return {
        "final_report": final_report,

        "progress_logs": [
            "Final synthesis completed"
        ],
    }