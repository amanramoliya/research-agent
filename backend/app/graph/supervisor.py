from app.graph.state import ResearchState


def supervisor(state: ResearchState):
    if not state.get("search_results"):
        return {
            "next_agent": "search_agent",
            "progress_logs": [
                "Planning source discovery"
            ],
        }

    if not state.get("summaries"):
        return {
            "next_agent": "summary_agent",
            "progress_logs": [
                "Preparing source review"
            ],
        }

    if not state.get("final_report"):
        return {
            "next_agent": "synthesis_agent",
            "progress_logs": [
                "Preparing final synthesis"
            ],
        }

    return {
        "next_agent": "complete",
        "progress_logs": [
            "Research workflow completed"
        ],
    }


def route_next(state: ResearchState):
    return state["next_agent"]
