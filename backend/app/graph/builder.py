from langgraph.graph import StateGraph, END

from app.graph.state import ResearchState

from app.agents.search_agent import search_agent
from app.agents.summary_agent import summary_agent
from app.agents.synthesis_agent import synthesis_agent
from app.graph.supervisor import route_next, supervisor


def build_graph():

    builder = StateGraph(ResearchState)

    builder.add_node("supervisor", supervisor)

    builder.add_node("search_agent", search_agent)

    builder.add_node("summary_agent", summary_agent)

    builder.add_node("synthesis_agent", synthesis_agent)

    builder.set_entry_point("supervisor")

    builder.add_conditional_edges(
        "supervisor",
        route_next,
        {
            "search_agent": "search_agent",
            "summary_agent": "summary_agent",
            "synthesis_agent": "synthesis_agent",
            "complete": END,
        },
    )

    builder.add_edge("search_agent", "supervisor")

    builder.add_edge("summary_agent", "supervisor")

    builder.add_edge("synthesis_agent", "supervisor")

    return builder.compile()
