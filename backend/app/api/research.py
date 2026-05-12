import json

from fastapi import APIRouter
from sse_starlette.sse import EventSourceResponse

from app.graph.builder import build_graph
from app.services.redis_service import get_cached_research, set_cached_research

router = APIRouter()

graph = build_graph()


async def graph_stream(topic: str):

    cached = await get_cached_research(topic)

    if cached:
        yield {
            "event": "message",

            "data": json.dumps({
                "type": "agent_update",

                "agent": "cache",

                "data": {
                    "search_results": cached.get("search_results", []),

                    "summaries": cached.get("summaries", []),

                    "progress_logs": [
                        "Loaded recent research from Redis cache"
                    ],
                },
            }),
        }

        yield {
            "event": "message",

            "data": json.dumps({
                "type": "final_report",

                "content": cached.get("final_report", ""),

                "cached": True,
            }),
        }

        return

    initial_state = {
        "topic": topic,
        "search_results": [],
        "summaries": [],
        "final_report": "",
        "progress_logs": [],
    }

    final_state = dict(initial_state)

    async for event in graph.astream(initial_state):

        for node_name, node_output in event.items():

            final_state.update(node_output)

            yield {
                "event": "message",

                "data": json.dumps({
                    "type": "agent_update",

                    "agent": node_name,

                    "data": node_output,
                }),
            }

    await set_cached_research(topic, final_state)

    yield {
        "event": "message",

        "data": json.dumps({
            "type": "final_report",

            "content": final_state["final_report"],
        }),
    }


@router.get("/stream")
async def stream_research(topic: str):

    return EventSourceResponse(
        graph_stream(topic)
    )
